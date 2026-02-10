import { NextRequest, NextResponse } from "next/server";
import { EvaluationRepository } from "@/lib/repositories/evaluationRepository";

export async function GET(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const repo = new EvaluationRepository();
  const evaluation = await repo.findById(id);

  if (!evaluation) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(evaluation);
}
