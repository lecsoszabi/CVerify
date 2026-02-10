import { NextRequest, NextResponse } from "next/server";
import { evaluateSchema } from "@/domain/schemas";
import { CvRepository } from "@/lib/repositories/cvRepository";
import { EvaluationRepository } from "@/lib/repositories/evaluationRepository";
import { EvalService } from "@/lib/services/evalService";
import { RedactionService } from "@/lib/services/redactionService";
import { RubricService } from "@/lib/services/rubricService";
import { createId } from "@/lib/utils/id";
import { badRequest, serverError } from "@/lib/utils/http";
import { checkRateLimit } from "@/lib/utils/rateLimit";
import { getClientIp } from "@/lib/controllers/requestContext";
import { logError, logInfo } from "@/lib/utils/logger";

export async function POST(req: NextRequest) {
  const started = Date.now();
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`evaluate:${ip}`, 8, 60_000);
    if (!rate.ok) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const body = await req.json();
    const parsed = evaluateSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest("Invalid body", parsed.error.flatten());
    }

    const input = parsed.data;
    const cvRepo = new CvRepository();
    let text = input.text ?? "";
    let cvDocumentId = input.cvDocumentId ?? "direct-text";

    if (!text && input.cvDocumentId) {
      const cv = await cvRepo.findById(input.cvDocumentId);
      if (!cv) {
        return badRequest("cvDocument not found");
      }
      text = cv.extractedText;
      cvDocumentId = cv.id;
    }

    if (!text) {
      return badRequest("No CV text available");
    }

    const rubric = new RubricService().getCurrentRubric();
    const redactedText = new RedactionService().maskPII(text);
    const service = new EvalService();
    const result = await service.evaluateCv(redactedText, rubric, {
      includeRewriteSuggestions: input.includeRewriteSuggestions
    });

    const evaluationId = createId();
    const repo = new EvaluationRepository();
    await repo.create({
      id: evaluationId,
      cvDocumentId,
      rubricVersion: rubric.version,
      overallScore: result.overallScore,
      categoryScores: result.categoryScores,
      strengths: result.strengths,
      issues: result.issues,
      rewriteSuggestions: result.rewriteSuggestions,
      metadata: {
        modelName: process.env.OPENAI_MODEL ?? "heuristic-fallback",
        latencyMs: Date.now() - started
      },
      createdAt: new Date().toISOString()
    });

    logInfo("cv.evaluated", { evaluationId, cvDocumentId, latencyMs: Date.now() - started });

    return NextResponse.json({
      evaluationId,
      summary: {
        overallScore: result.overallScore,
        strengths: result.strengths.slice(0, 3),
        issues: result.issues.length
      }
    });
  } catch (error) {
    logError("cv.evaluate.failed", { error: String(error), latencyMs: Date.now() - started });
    return serverError("Evaluation failed");
  }
}
