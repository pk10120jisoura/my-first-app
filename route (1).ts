import { NextResponse } from "next/server";
import { allItems } from "@/content/checklist";
import { getDoneIds, setDone } from "@/lib/progress";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ done: await getDoneIds() });
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { topicId?: string; done?: boolean } | null;
  if (!body || typeof body.topicId !== "string" || typeof body.done !== "boolean") {
    return NextResponse.json({ error: "topicId (string) and done (boolean) required" }, { status: 400 });
  }
  if (!allItems.some((i) => i.id === body.topicId)) {
    return NextResponse.json({ error: "Unknown topic" }, { status: 404 });
  }
  try {
    await setDone(body.topicId, body.done);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
