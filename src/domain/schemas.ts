import { z } from "zod";

export const uploadSchema = z.object({
  maxMb: z.number().optional()
});

export const evaluateSchema = z
  .object({
    cvDocumentId: z.string().min(1).optional(),
    text: z.string().min(80).optional(),
    includeRewriteSuggestions: z.boolean().optional()
  })
  .refine((v) => Boolean(v.cvDocumentId || v.text), {
    message: "Either cvDocumentId or text is required"
  });

export const jobDescriptionSchema = z.object({
  userId: z.string().optional(),
  title: z.string().min(2),
  text: z.string().min(40)
});

export const fitSchema = z.object({
  evaluationId: z.string().min(1),
  jobDescriptionId: z.string().min(1)
});

export const evaluationResultSchema = z.object({
  overallScore: z.number().min(0).max(100),
  categoryScores: z
    .array(
      z.object({
        category: z.enum(["ATS", "Impact", "Clarity", "Skills", "Experience", "Formatting"]),
        score: z.number().min(0).max(100)
      })
    )
    .min(3),
  strengths: z.array(z.string().min(4)).min(1),
  issues: z.array(
    z.object({
      severity: z.enum(["low", "medium", "high"]),
      title: z.string().min(3),
      evidence: z.string().min(3),
      suggestion: z.string().min(5)
    })
  ),
  rewriteSuggestions: z.array(z.string().min(8)).optional()
});

export type EvaluationResultPayload = z.infer<typeof evaluationResultSchema>;
