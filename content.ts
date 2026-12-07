import { readFile } from "node:fs/promises";
import path from "node:path";
import { docs } from "@/content/checklist";

export function findDoc(slug: string) {
  return docs.find((d) => d.slug === slug);
}

export async function readDoc(slug: string): Promise<string | null> {
  const doc = findDoc(slug);
  if (!doc) return null;
  return readFile(path.join(process.cwd(), "content", doc.file), "utf8");
}
