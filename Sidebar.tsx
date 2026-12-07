"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { docs } from "@/content/checklist";

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const groups: Record<string, { slug: string; title: string }[]> = {};
  for (const d of docs) (groups[d.group] ??= []).push(d);

  const linkCls = (href: string) =>
    `block rounded-md px-3 py-1.5 text-sm ${
      pathname === href ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-indigo-50"
    }`;

  return (
    <>
      <div className="sticky top-0 z-20 flex items-center justify-between border-b bg-white px-4 py-3 md:hidden print:hidden">
        <span className="font-semibold text-indigo-700">Organic Synthesis-A</span>
        <button onClick={() => setOpen((o) => !o)} className="rounded border px-3 py-1 text-sm">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <aside
        className={`${open ? "block" : "hidden"} w-full shrink-0 border-r bg-white p-4 md:sticky md:top-0 md:block md:h-screen md:w-72 md:overflow-y-auto print:hidden`}
      >
        <Link href="/" className="mb-1 block text-lg font-bold text-indigo-700" onClick={() => setOpen(false)}>
          Organic Synthesis-A
        </Link>
        <p className="mb-4 text-xs text-slate-500">CCSU B.Sc. 5th Sem (NEP) · B020501T</p>
        <nav className="space-y-4" onClick={() => setOpen(false)}>
          <div>
            <Link href="/" className={linkCls("/")}>Dashboard</Link>
            <Link href="/syllabus" className={linkCls("/syllabus")}>Syllabus Checklist ✔</Link>
          </div>
          {Object.entries(groups).map(([g, items]) => (
            <div key={g}>
              <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">{g}</p>
              {items.map((d) => (
                <Link key={d.slug} href={`/${d.slug}`} className={linkCls(`/${d.slug}`)}>
                  {d.title}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
