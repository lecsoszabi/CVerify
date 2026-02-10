export class FitService {
  evaluateFit(cvText: string, jdText: string) {
    const tokenize = (text: string) =>
      new Set(
        text
          .toLowerCase()
          .split(/[^a-z0-9+#.]+/)
          .filter((x) => x.length > 2)
      );

    const cvTokens = tokenize(cvText);
    const jdTokens = tokenize(jdText);
    const matched: string[] = [];
    const missing: string[] = [];

    for (const token of jdTokens) {
      if (cvTokens.has(token)) {
        matched.push(token);
      } else {
        missing.push(token);
      }
    }

    const ratio = jdTokens.size ? matched.length / jdTokens.size : 0;
    return {
      matchScore: Math.round(ratio * 100),
      matchedSkills: matched.slice(0, 25),
      missingSkills: missing.slice(0, 25),
      notes: [
        "Lexical overlap based comparison was used.",
        "Use semantic skill extraction for production-grade matching."
      ]
    };
  }
}
