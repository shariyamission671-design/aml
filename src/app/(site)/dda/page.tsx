import type { Metadata } from "next";
import Link from "next/link";
import { DdaExplorer } from "@/components/dda-explorer";

export const metadata: Metadata = { title: "The framework" };

export default function DdaPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs tracking-[0.2em] text-faint uppercase">Framework</p>
      <h1 className="display mt-3 text-7xl">Three words. One standard.</h1>
      <p className="mt-4 max-w-2xl text-muted leading-7">
        The home page shows the idea. This page is the longer version. Open each word. You should not need a coaching session to understand the shape of it.
      </p>
      <div className="mt-10">
        <DdaExplorer />
      </div>
      <p className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:gap-8">
        <Link href="/booking" className="underline decoration-do underline-offset-4">
          Practise it with a session
        </Link>
        <Link href="/blog" className="underline decoration-account underline-offset-4">
          Read the notes
        </Link>
        <Link href="/book" className="underline decoration-decide underline-offset-4">
          The book
        </Link>
      </p>
    </div>
  );
}
