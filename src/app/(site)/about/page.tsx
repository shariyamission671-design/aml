import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs tracking-[0.2em] text-faint uppercase">About</p>
      <h1 className="display mt-3 text-7xl">Built around a standard, not a personality.</h1>
      <div className="mt-8 space-y-5 leading-8 text-muted">
        <p>
          AML is a coaching practice for body, mind, and life. The work is accountability: Do, Decide, Account.
        </p>
        <p>
          The practice came first. The book puts the same framework in front of people who are not in the room. Speaking, advisory, and a future app sit around that centre. They are not the centre.
        </p>
        <p>
          A visitor can read the framework, the services, the journal, and the book page without creating an account. Booking asks for the details needed to confirm a request. It does not open a membership.
        </p>
        <p>
          This build is a public site for coaching, a demo book, and guest booking. It does not use a client brand or a client manuscript.
        </p>
      </div>
      <ul className="mt-10 divide-y divide-line border-y border-line text-sm">
        <li className="flex justify-between gap-4 py-3">
          <span>The standard</span>
          <Link href="/dda" className="underline decoration-do underline-offset-4">Framework</Link>
        </li>
        <li className="flex justify-between gap-4 py-3">
          <span>The offers</span>
          <Link href="/coaching" className="underline decoration-do underline-offset-4">Coaching</Link>
        </li>
        <li className="flex justify-between gap-4 py-3">
          <span>Notes between sessions</span>
          <Link href="/blog" className="underline decoration-do underline-offset-4">Journal</Link>
        </li>
      </ul>
      <p className="mt-8">
        <Link href="/contact" className="text-sm underline decoration-do underline-offset-4">
          Contact AML
        </Link>
      </p>
    </div>
  );
}
