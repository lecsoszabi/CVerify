import { JobDescription } from "@/domain/entities";
import { readJsonArray, writeJsonArray } from "@/lib/utils/jsonStore";

const FILE = "jobs.json";

export class JobRepository {
  async create(job: JobDescription): Promise<JobDescription> {
    const all = await readJsonArray<JobDescription>(FILE);
    all.push(job);
    await writeJsonArray(FILE, all);
    return job;
  }

  async findById(id: string): Promise<JobDescription | null> {
    const all = await readJsonArray<JobDescription>(FILE);
    return all.find((j) => j.id === id) ?? null;
  }
}
