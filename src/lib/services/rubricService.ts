export interface Rubric {
  version: string;
  criteria: Array<{ category: string; weight: number; description: string }>;
}

export class RubricService {
  getCurrentRubric(): Rubric {
    return {
      version: "v1.0.0",
      criteria: [
        { category: "ATS", weight: 0.2, description: "Keyword alignment and machine readability" },
        { category: "Impact", weight: 0.2, description: "Quantified achievements and outcomes" },
        { category: "Clarity", weight: 0.15, description: "Readability and concise writing" },
        { category: "Skills", weight: 0.15, description: "Relevant technical and domain skills" },
        { category: "Experience", weight: 0.2, description: "Depth and relevance of experience" },
        { category: "Formatting", weight: 0.1, description: "Structure, consistency, and scannability" }
      ]
    };
  }
}
