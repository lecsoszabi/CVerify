import { NextRequest, NextResponse } from "next/server";
import { fitSchema } from "@/domain/schemas";
import { EvaluationRepository } from "@/lib/repositories/evaluationRepository";
import { JobRepository } from "@/lib/repositories/jobRepository";
import { FitRepository } from "@/lib/repositories/fitRepository";
import { FitService } from "@/lib/services/fitService";
import { createId } from "@/lib/utils/id";
import { badRequest } from "@/lib/utils/http";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = fitSchema.safeParse(body);
  if (!parsed.success) {
    return badRequest("Invalid body", parsed.error.flatten());
  }

  const evalRepo = new EvaluationRepository();
  const jobRepo = new JobRepository();
  const [evaluation, job] = await Promise.all([
    evalRepo.findById(parsed.data.evaluationId),
    jobRepo.findById(parsed.data.jobDescriptionId)
  ]);

  if (!evaluation) {
    return badRequest("Evaluation not found");
  }
  if (!job) {
    return badRequest("Job description not found");
  }

  const fit = new FitService().evaluateFit(
    [
      ...evaluation.strengths,
      ...evaluation.issues.map((i) => `${i.title} ${i.evidence} ${i.suggestion}`),
      ...(evaluation.rewriteSuggestions ?? [])
    ].join("\n"),
    job.text
  );

  const repo = new FitRepository();
  const result = await repo.create({
    id: createId(),
    evaluationId: evaluation.id,
    jobDescriptionId: job.id,
    ...fit
  });

  return NextResponse.json(result);
}
