import { NextRequest, NextResponse } from "next/server";
import { CvRepository } from "@/lib/repositories/cvRepository";
import { StorageRepository } from "@/lib/repositories/storageRepository";
import { ParseService } from "@/lib/services/parseService";
import { createId } from "@/lib/utils/id";
import { badRequest, tooLarge, serverError } from "@/lib/utils/http";
import { checkRateLimit } from "@/lib/utils/rateLimit";
import { getClientIp, getUserId } from "@/lib/controllers/requestContext";
import { logError, logInfo } from "@/lib/utils/logger";

const MAX_MB = 4;
const ALLOWED = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain"
]);

export async function POST(req: NextRequest) {
  const started = Date.now();
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`upload:${ip}`, 12, 60_000);
    if (!rate.ok) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    const form = await req.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
      return badRequest("Missing file");
    }

    if (!ALLOWED.has(file.type)) {
      return badRequest("Unsupported file type");
    }

    if (file.size > MAX_MB * 1024 * 1024) {
      return tooLarge(`File exceeds ${MAX_MB} MB`);
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const parse = new ParseService();
    const storage = new StorageRepository();
    const repository = new CvRepository();

    const id = createId();
    const storedPath = await storage.put(`${id}-${file.name}`, bytes);
    const buffer = Buffer.from(bytes);

    let text = "";
    if (file.type === "application/pdf") {
      text = parse.parsePdf(buffer);
    } else if (file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      text = parse.parseDocx(buffer);
    } else {
      text = buffer.toString("utf8");
    }

    const normalized = parse.normalize(text);
    const language = parse.detectLanguage(normalized);

    await repository.create({
      id,
      userId: getUserId(req),
      originalFileName: file.name,
      mimeType: file.type,
      storageKey: storedPath,
      extractedText: normalized,
      language,
      createdAt: new Date().toISOString()
    });

    logInfo("cv.uploaded", { cvDocumentId: id, latencyMs: Date.now() - started, size: file.size });

    return NextResponse.json({ cvDocumentId: id, language });
  } catch (error) {
    logError("cv.upload.failed", { error: String(error), latencyMs: Date.now() - started });
    return serverError("Upload failed");
  }
}
