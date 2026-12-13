import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/content/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return { title: article?.title ?? "Journal" };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs tracking-[0.16em] text-faint uppercase">{article.tags.join(" · ")}</p>
      <h1 className="display mt-3 text-6xl">{article.title}</h1>
      <time className="mt-4 block text-sm text-muted" dateTime={article.publishedAt}>
        {article.publishedAt}
      </time>
      <div className="mt-8 space-y-5 text-lg leading-8">
        {article.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
