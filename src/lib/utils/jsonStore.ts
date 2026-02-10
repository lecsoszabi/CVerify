import { promises as fs } from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "src", "data");

async function ensureFile(fileName: string) {
  await fs.mkdir(dataDir, { recursive: true });
  const fullPath = path.join(dataDir, fileName);
  try {
    await fs.access(fullPath);
  } catch {
    await fs.writeFile(fullPath, "[]", "utf8");
  }
  return fullPath;
}

export async function readJsonArray<T>(fileName: string): Promise<T[]> {
  const fullPath = await ensureFile(fileName);
  const raw = await fs.readFile(fullPath, "utf8");
  try {
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

export async function writeJsonArray<T>(fileName: string, data: T[]): Promise<void> {
  const fullPath = await ensureFile(fileName);
  await fs.writeFile(fullPath, JSON.stringify(data, null, 2), "utf8");
}
