"use client";

import Link from "next/link";
import { useState } from "react";
import { allItems, units, type Priority } from "@/content/checklist";

const badge: Record<Priority, string> = {
  "VERY HIGH": "bg-red-100 text-red-700",
  HIGH: "bg-orange-100 text-orange-700",
  MODERATE: "bg-amber-100 text-amber-700",
  REMAINING: "bg-slate-100 text-slate-600",
};

export default function Checklist({ initialDone }: { initialDone: string[] }) {
  const [done, setDone] = useState<Set<string>>(new Set(initialDone));
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Priority | "ALL">("ALL");

  async function toggle(id: string) {
    const next = new Set(done);
    const value = !next.has(id);
    if (value) next.add(id); else next.delete(id);
    setDone(next);
    setError("");
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topicId: id, done: value }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setError("Could not save progress to the database. Your tick is shown locally only.");
    }
  }

  const pct = Math.round((done.size / allItems.length) * 100);

  return (
    <div>
      <div className="mb-4 rounded-xl bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-semibold">{done.size} of {allItems.length} topics revised</span>
          <span className="font-bold text-indigo-700">{pct}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full bg-indigo-600 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {(["ALL", "VERY HIGH", "HIGH", "MODERATE", "REMAINING"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setFilter(p)}
              className={`rounded-full border px-3 py-1 ${filter === p ? "bg-indigo-600 text-white" : "bg-white hover:bg-indigo-50"}`}
            >
              {p}
            </button>
          ))}
        </div>
        {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
      </div>

      <div className="space-y-6">
        {units.map((u) => {
          const items = u.items.filter((i) => filter === "ALL" || i.priority === filter);
          if (!items.length) return null;
          return (
            <section key={u.id}>
              <h2 className="mb-2 text-lg font-bold text-indigo-800">{u.title}</h2>
              <ul className="space-y-2">
                {items.map((i) => (
                  <li key={i.id} className="flex items-start gap-3 rounded-lg bg-white p-3 shadow-sm">
                    <input
                      type="checkbox"
                      checked={done.has(i.id)}
                      onChange={() => toggle(i.id)}
                      className="mt-1 h-5 w-5 accent-indigo-600"
                      aria-label={`Mark ${i.title} as revised`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className={`font-medium ${done.has(i.id) ? "text-slate-400 line-through" : ""}`}>{i.title}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                        <span className={`rounded px-2 py-0.5 font-semibold ${badge[i.priority]}`}>{i.priority}</span>
                        <span className="text-slate-500">Needs: {i.needs}</span>
                        <span className="text-slate-500">· Seen: {i.years}</span>
                        <Link href={`/${i.doc}`} className="text-indigo-600 underline">open notes</Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
