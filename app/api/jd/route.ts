import { NextRequest, NextResponse } from "next/server";
import { jobDescriptionSchema } from "@/domain/schemas";
import { JobRepository } from "@/lib/repositories/jobRepository";
import { createId } from "@/lib/utils/id";
import { badRequest } from "@/lib/utils/http";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = jobDescriptionSchema.safeParse(body);
  if (!parsed.success) {
    return badRequest("Invalid body", parsed.error.flatten());
  }

  const repo = new JobRepository();
  const job = await repo.create({
    id: createId(),
    userId: parsed.data.userId,
    title: parsed.data.title,
    text: parsed.data.text,
    createdAt: new Date().toISOString()
  });

  return NextResponse.json({ jobDescriptionId: job.id });
}
