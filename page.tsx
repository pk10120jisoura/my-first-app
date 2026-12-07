import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { docs } from "@/content/checklist";
import { findDoc, readDoc } from "@/lib/content";

export function generateStaticParams() {
  return docs.map((d) => ({ slug: d.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = findDoc(slug);
  return { title: doc ? `${doc.title} – Organic Synthesis-A` : "Not found" };
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const source = await readDoc(slug);
  if (!source) notFound();

  const idx = docs.findIndex((d) => d.slug === slug);
  const prev = docs[idx - 1];
  const next = docs[idx + 1];

  return (
    <div>
      <Markdown source={source} />
      <div className="mt-10 flex justify-between gap-4 border-t pt-4 text-sm print:hidden">
        {prev ? (
          <Link href={`/${prev.slug}`} className="rounded-md border bg-white px-3 py-2 hover:bg-indigo-50">
            ← {prev.title}
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/${next.slug}`} className="rounded-md border bg-white px-3 py-2 hover:bg-indigo-50">
            {next.title} →
          </Link>
        ) : <span />}
      </div>
    </div>
  );
}
