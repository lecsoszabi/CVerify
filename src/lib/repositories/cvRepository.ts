import { CvDocument } from "@/domain/entities";
import { readJsonArray, writeJsonArray } from "@/lib/utils/jsonStore";

const FILE = "cvs.json";

export class CvRepository {
  async create(cv: CvDocument): Promise<CvDocument> {
    const all = await readJsonArray<CvDocument>(FILE);
    all.push(cv);
    await writeJsonArray(FILE, all);
    return cv;
  }

  async findById(id: string): Promise<CvDocument | null> {
    const all = await readJsonArray<CvDocument>(FILE);
    return all.find((c) => c.id === id) ?? null;
  }
}
