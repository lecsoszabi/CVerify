import { Evaluation } from "@/domain/entities";
import { readJsonArray, writeJsonArray } from "@/lib/utils/jsonStore";

const FILE = "evaluations.json";

export class EvaluationRepository {
  async create(evaluation: Evaluation): Promise<Evaluation> {
    const all = await readJsonArray<Evaluation>(FILE);
    all.push(evaluation);
    await writeJsonArray(FILE, all);
    return evaluation;
  }

  async findById(id: string): Promise<Evaluation | null> {
    const all = await readJsonArray<Evaluation>(FILE);
    return all.find((e) => e.id === id) ?? null;
  }

  async listByCvDocument(cvDocumentId: string): Promise<Evaluation[]> {
    const all = await readJsonArray<Evaluation>(FILE);
    return all.filter((e) => e.cvDocumentId === cvDocumentId);
  }
}
