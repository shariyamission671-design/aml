import type { Metadata } from "next";
import Link from "next/link";
import { bookFaqs, coachingFaqs, siteFaqs } from "@/content/catalog";

export const metadata: Metadata = { title: "Questions" };

const groups = [
  { title: "The practice", items: siteFaqs },
  { title: "Coaching", items: coachingFaqs },
  { title: "The book", items: bookFaqs },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs tracking-[0.2em] text-faint uppercase">Questions</p>
      <h1 className="display mt-3 text-6xl sm:text-7xl">Before you book or buy.</h1>
      <p className="mt-4 leading-7 text-muted">
        Short answers from the current build. If a point is still open, the answer says so.
      </p>
      {groups.map((group) => (
        <section key={group.title} className="mt-12">
          <h2 className="display text-4xl">{group.title}</h2>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {group.items.map((item) => (
              <details key={item.q} className="py-4">
                <summary className="cursor-pointer font-medium">{item.q}</summary>
                <p className="mt-3 text-sm leading-6 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <p className="mt-10 text-sm">
        <Link href="/contact" className="underline decoration-account underline-offset-4">
          A question that is not here
        </Link>
      </p>
    </div>
  );
}
