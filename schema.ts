import { boolean, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// Tracks which syllabus-checklist topics the student has finished revising.
export const progress = pgTable("progress", {
  topicId: text("topic_id").primaryKey(),
  done: boolean("done").notNull().default(false),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
