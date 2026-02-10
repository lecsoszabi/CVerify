export type CategoryName = "ATS" | "Impact" | "Clarity" | "Skills" | "Experience" | "Formatting";

export interface CvDocument {
  id: string;
  userId?: string;
  originalFileName: string;
  mimeType: string;
  storageKey?: string;
  extractedText: string;
  language: string;
  createdAt: string;
}

export interface CategoryScore {
  category: CategoryName;
  score: number;
}

export interface EvaluationIssue {
  severity: "low" | "medium" | "high";
  title: string;
  evidence: string;
  suggestion: string;
}

export interface Evaluation {
  id: string;
  cvDocumentId: string;
  rubricVersion: string;
  overallScore: number;
  categoryScores: CategoryScore[];
  strengths: string[];
  issues: EvaluationIssue[];
  rewriteSuggestions?: string[];
  metadata: {
    tokenUsage?: number;
    modelName: string;
    latencyMs: number;
  };
  createdAt: string;
}

export interface JobDescription {
  id: string;
  userId?: string;
  title: string;
  text: string;
  createdAt: string;
}

export interface FitResult {
  id: string;
  evaluationId: string;
  jobDescriptionId: string;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  notes: string[];
}
