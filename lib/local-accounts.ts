import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

type LocalUser = { id: string; name: string; email: string; passwordHash: string; role: "USER" | "DEALER" };
const directory = path.join(process.cwd(), ".local-accounts");
const accountPath = (email: string) => path.join(directory, `${createHash("sha256").update(email.toLowerCase()).digest("hex")}.json`);
export async function findLocalUser(email: string): Promise<LocalUser | null> {
  try { return JSON.parse(await readFile(accountPath(email), "utf8")) as LocalUser; }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return null; throw error; }
}
export async function createLocalUser(data: Omit<LocalUser, "id">): Promise<LocalUser> {
  await mkdir(directory, { recursive: true });
  const user = { ...data, id: randomUUID() };
  await writeFile(accountPath(data.email), JSON.stringify(user), { flag: "wx", mode: 0o600 });
  return user;
}
