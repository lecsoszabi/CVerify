export class ParseService {
  parsePdf(buffer: Buffer): string {
    return buffer.toString("utf8");
  }

  parseDocx(buffer: Buffer): string {
    return buffer.toString("utf8");
  }

  normalize(text: string): string {
    return text.replace(/\u0000/g, "").replace(/\s+/g, " ").trim();
  }

  detectLanguage(text: string): string {
    const asciiRatio = (text.match(/[\x20-\x7E]/g)?.length ?? 0) / Math.max(text.length, 1);
    return asciiRatio > 0.8 ? "en" : "unknown";
  }
}
