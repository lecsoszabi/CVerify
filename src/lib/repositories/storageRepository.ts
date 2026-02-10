import { promises as fs } from "fs";
import path from "path";

const ROOT = path.join(process.cwd(), "src", "data", "uploads");

export class StorageRepository {
  async put(fileName: string, bytes: Uint8Array): Promise<string> {
    await fs.mkdir(ROOT, { recursive: true });
    const filePath = path.join(ROOT, fileName);
    await fs.writeFile(filePath, bytes);
    return filePath;
  }

  async get(filePath: string): Promise<Buffer> {
    return fs.readFile(filePath);
  }

  async delete(filePath: string): Promise<void> {
    await fs.rm(filePath, { force: true });
  }
}
