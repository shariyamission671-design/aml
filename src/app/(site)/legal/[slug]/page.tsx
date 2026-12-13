import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLegal, legalPages } from "@/content/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return legalPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: getLegal(slug)?.title ?? "Legal" };
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  const page = getLegal(slug);
  if (!page) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs tracking-[0.18em] text-do uppercase">Draft · needs a lawyer</p>
      <h1 className="display mt-3 text-6xl">{page.title}</h1>
      <p className="mt-4 text-muted">{page.summary}</p>
      <div className="mt-8 space-y-4 leading-7">
        {page.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
