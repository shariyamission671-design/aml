import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/content/catalog";

export const metadata: Metadata = { title: "Journal" };

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs tracking-[0.2em] text-faint uppercase">Journal</p>
      <h1 className="display mt-3 text-7xl">Notes between sessions.</h1>
      <p className="mt-4 max-w-xl text-muted">
        Seed articles stand in for this demo. The same records show on the journal list.
      </p>
      <ul className="mt-12 divide-y divide-line border-y border-line">
        {articles.map((article) => (
          <li key={article.slug} className="grid gap-3 py-8 md:grid-cols-12">
            <time className="text-sm text-faint md:col-span-3" dateTime={article.publishedAt}>
              {article.publishedAt}
            </time>
            <div className="md:col-span-9">
              <h2 className="text-2xl font-semibold">
                <Link href={`/blog/${article.slug}`}>{article.title}</Link>
              </h2>
              <p className="mt-2 text-muted">{article.excerpt}</p>
              <p className="mt-3 text-xs tracking-[0.14em] text-faint uppercase">{article.tags.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
