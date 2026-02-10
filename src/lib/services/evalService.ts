import { EvaluationResultPayload, evaluationResultSchema } from "@/domain/schemas";

interface EvalOptions {
  includeRewriteSuggestions?: boolean;
}

interface RubricLite {
  version: string;
  criteria: Array<{ category: string; weight: number; description: string }>;
}

export class EvalService {
  async evaluateCv(text: string, rubric: RubricLite, options: EvalOptions = {}): Promise<EvaluationResultPayload> {
    const started = Date.now();

    if (process.env.OPENAI_API_KEY) {
      try {
        const payload = await this.evaluateWithLLM(text, rubric, options);
        return this.validateSchema(payload);
      } catch {
        // Continue with deterministic fallback.
      }
    }

    const fallback = this.fallbackEval(text, options);
    const latencyMs = Date.now() - started;
    return {
      ...fallback,
      issues: fallback.issues,
      rewriteSuggestions: options.includeRewriteSuggestions ? fallback.rewriteSuggestions : undefined
    };
  }

  validateSchema(result: unknown): EvaluationResultPayload {
    return evaluationResultSchema.parse(result);
  }

  private fallbackEval(text: string, options: EvalOptions): EvaluationResultPayload {
    const len = text.length;
    const hasNumbers = /\d/.test(text);
    const hasBullets = /(^|\n)\s*[-*•]/.test(text);
    const scoreBase = Math.min(95, Math.max(40, Math.floor(len / 90)));

    const categoryScores = [
      { category: "ATS" as const, score: hasBullets ? scoreBase : scoreBase - 8 },
      { category: "Impact" as const, score: hasNumbers ? scoreBase : scoreBase - 15 },
      { category: "Clarity" as const, score: scoreBase },
      { category: "Skills" as const, score: scoreBase - 4 },
      { category: "Experience" as const, score: scoreBase - 2 },
      { category: "Formatting" as const, score: hasBullets ? scoreBase + 2 : scoreBase - 10 }
    ];

    const overallScore = Math.round(categoryScores.reduce((sum, c) => sum + c.score, 0) / categoryScores.length);

    return {
      overallScore,
      categoryScores,
      strengths: [
        "The CV includes role-specific terminology that supports ATS matching.",
        "Content appears concise enough for recruiter scanning."
      ],
      issues: [
        {
          severity: hasNumbers ? "low" : "high",
          title: "Limited quantified impact",
          evidence: hasNumbers ? "Some numeric outcomes found, but sparse." : "No measurable outcomes detected.",
          suggestion: "Add metrics for delivery speed, savings, revenue, or quality improvements."
        },
        {
          severity: hasBullets ? "low" : "medium",
          title: "Formatting readability",
          evidence: hasBullets ? "Bullet structure present in sections." : "Sections are paragraph-heavy.",
          suggestion: "Use bullet points for achievements with one result per line."
        }
      ],
      rewriteSuggestions: options.includeRewriteSuggestions
        ? [
            "Rephrase each experience bullet as: action + scope + measurable outcome.",
            "Move core skills into a compact top section aligned with target roles."
          ]
        : undefined
    };
  }

  private async evaluateWithLLM(text: string, rubric: RubricLite, options: EvalOptions): Promise<unknown> {
    const prompt = [
      "You are an expert CV reviewer.",
      "Return only JSON with keys: overallScore, categoryScores, strengths, issues, rewriteSuggestions.",
      "Use categoryScores categories exactly: ATS, Impact, Clarity, Skills, Experience, Formatting.",
      `Rubric version: ${rubric.version}`,
      `Criteria: ${JSON.stringify(rubric.criteria)}`,
      `Include rewriteSuggestions: ${Boolean(options.includeRewriteSuggestions)}`,
      `CV text:\n${text.slice(0, 14_000)}`
    ].join("\n");

    const res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
        input: prompt,
        response_format: { type: "json_object" }
      })
    });

    if (!res.ok) {
      throw new Error(`LLM request failed: ${res.status}`);
    }

    const data = await res.json();
    const raw = data.output_text ?? data.output?.[0]?.content?.[0]?.text;
    if (!raw) {
      throw new Error("No text output from LLM");
    }
    return JSON.parse(raw);
  }
}
