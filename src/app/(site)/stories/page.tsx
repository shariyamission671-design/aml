import type { Metadata } from "next";
import Link from "next/link";
import { testimonials } from "@/content/catalog";

export const metadata: Metadata = { title: "Stories" };

export default function StoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs tracking-[0.2em] text-faint uppercase">Stories</p>
      <h1 className="display mt-3 max-w-3xl text-6xl sm:text-7xl">What people keep from the work.</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">
        These lines are provisional. Until a name is confirmed, every credit stays unnamed.
      </p>
      <div className="mt-12 grid gap-px bg-line md:grid-cols-2">
        {testimonials.map((item) => (
          <blockquote key={item.id} className="bg-field p-8">
            <p className="text-xs tracking-[0.16em] text-account uppercase">{item.category}</p>
            <p className="mt-5 text-xl leading-8">&ldquo;{item.quote}&rdquo;</p>
            <footer className="mt-6 text-sm text-faint">{item.attribution}</footer>
          </blockquote>
        ))}
      </div>
      <p className="mt-10 text-sm">
        <Link href="/contact" className="underline decoration-do underline-offset-4">
          Ask before a name is used
        </Link>
      </p>
    </div>
  );
}
