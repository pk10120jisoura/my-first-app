import { sql } from "drizzle-orm";
import { db } from "@/db";
import { progress } from "@/db/schema";

let ready: Promise<unknown> | null = null;

// Create the table lazily so the app works on a fresh database.
export function ensureProgressTable() {
  if (!ready) {
    ready = db.execute(sql`
      CREATE TABLE IF NOT EXISTS progress (
        topic_id text PRIMARY KEY,
        done boolean NOT NULL DEFAULT false,
        updated_at timestamp NOT NULL DEFAULT now()
      )
    `);
  }
  return ready;
}

export async function getDoneIds(): Promise<string[]> {
  try {
    await ensureProgressTable();
    const rows = await db.select().from(progress);
    return rows.filter((r) => r.done).map((r) => r.topicId);
  } catch {
    ready = null;
    return [];
  }
}

export async function setDone(topicId: string, done: boolean) {
  await ensureProgressTable();
  await db
    .insert(progress)
    .values({ topicId, done })
    .onConflictDoUpdate({ target: progress.topicId, set: { done, updatedAt: new Date() } });
}
