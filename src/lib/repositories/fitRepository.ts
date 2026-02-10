import { FitResult } from "@/domain/entities";
import { readJsonArray, writeJsonArray } from "@/lib/utils/jsonStore";

const FILE = "fit-results.json";

export class FitRepository {
  async create(item: FitResult): Promise<FitResult> {
    const all = await readJsonArray<FitResult>(FILE);
    all.push(item);
    await writeJsonArray(FILE, all);
    return item;
  }
}
