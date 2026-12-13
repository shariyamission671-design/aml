import { articles } from "@/content/catalog";

export default function AdminArticlesPage() {
  return (
    <div>
      <h1 className="display text-6xl">Articles</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        Read-only seed for this frontend preview. Live editing waits on a later CMS.
      </p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {articles.map((article) => (
          <li key={article.slug} className="py-4">
            <p className="font-semibold">{article.title}</p>
            <p className="text-sm text-muted">{article.slug} · {article.publishedAt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
