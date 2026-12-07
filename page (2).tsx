import Link from "next/link";
import { allItems, docs } from "@/content/checklist";
import { getDoneIds } from "@/lib/progress";

export const dynamic = "force-dynamic";

const top7 = [
  ["Baeyer strain theory", "2024 Q9 · 2025 Q9(ii)", "notes-1"],
  ["Free-radical halogenation", "2024 Q10 · 2025 Q9(i)", "notes-1"],
  ["Pinacol–Pinacolone", "2024 Q7 · 2025 Q6", "notes-4"],
  ["Phenol – what happens when", "2024 Q8 · 2025 Q13 (+Q7)", "notes-4"],
  ["Aromatic / antiaromatic", "2024 Q4 · 2025 Q4", "notes-3"],
  ["Benzene electrophilic substitution", "2024 Q11 · 2025 Q10–11", "notes-3"],
  ["Alcohols (acidity, dehydration, properties)", "2024 Q5, Q12 · 2025 Q5", "notes-4"],
];

export default async function Home() {
  const done = await getDoneIds();
  const pct = Math.round((done.length / allItems.length) * 100);

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">CCSU Meerut · B.Sc. 5th Semester (NEP) · B020501T</p>
        <h1 className="mt-1 text-4xl font-extrabold text-slate-900">Organic Synthesis-A: 2-Day Exam Kit</h1>
        <p className="mt-2 text-slate-600">
          Syllabus checklist, PYQ analysis, exam-ready notes, reaction notebook, question bank, revision sheet and a practice paper – all in one place.
        </p>
      </header>

      <section className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-semibold">Read this first</p>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li>You sent the <strong>2025</strong> and <strong>2024</strong> papers only. The <strong>official syllabus text was not included</strong>, so the checklist is reconstructed – compare it with your printed syllabus.</li>
          <li>&quot;Repeated&quot; below means appeared in <strong>both</strong> available years. Long-term trends cannot be proven from two papers.</li>
        </ul>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Your progress</h2>
          <Link href="/syllabus" className="text-sm text-indigo-600 underline">Open checklist →</Link>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full bg-indigo-600" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-sm text-slate-600">{done.length} of {allItems.length} topics revised ({pct}%)</p>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Examiner favourites (asked in both 2024 &amp; 2025)</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {top7.map(([t, y, d]) => (
            <Link key={t} href={`/${d}`} className="rounded-lg border bg-white p-3 hover:border-indigo-400 hover:shadow">
              <p className="font-semibold text-slate-900">{t}</p>
              <p className="text-xs text-slate-500">{y}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Paper pattern (same in both years)</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse rounded-lg bg-white text-sm shadow-sm">
            <thead className="bg-indigo-100 text-left">
              <tr><th className="p-2">Section</th><th className="p-2">Type</th><th className="p-2">Attempt</th><th className="p-2">Marks</th></tr>
            </thead>
            <tbody>
              <tr className="border-t"><td className="p-2">A</td><td className="p-2">Very short</td><td className="p-2">All 5</td><td className="p-2">5 × 3 = 15</td></tr>
              <tr className="border-t"><td className="p-2">B</td><td className="p-2">Short</td><td className="p-2">2 of 3</td><td className="p-2">2 × 7.5 = 15</td></tr>
              <tr className="border-t"><td className="p-2">C</td><td className="p-2">Detailed</td><td className="p-2">3 of 5</td><td className="p-2">3 × 15 = 45</td></tr>
              <tr className="border-t bg-slate-50 font-semibold"><td className="p-2" colSpan={3}>Total (3 hours)</td><td className="p-2">75</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">All study material</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {docs.map((d) => (
            <Link key={d.slug} href={`/${d.slug}`} className="rounded-lg border bg-white p-3 hover:border-indigo-400">
              <p className="text-[11px] font-semibold uppercase text-slate-400">{d.group}</p>
              <p className="font-medium">{d.title}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-indigo-700 p-5 text-white">
        <h2 className="text-lg font-bold">Two-day plan</h2>
        <p className="mt-2 text-sm"><strong>Day 1:</strong> Unit I + II (morning) → Unit III (afternoon) → Question Bank Part 1 &amp; 3 (evening).</p>
        <p className="mt-1 text-sm"><strong>Day 2:</strong> Unit IV (morning) → Unit V, Reaction Notebook, Conversions (afternoon) → timed Practice Paper, then the One-Day Sheet (evening).</p>
      </section>
    </div>
  );
}
