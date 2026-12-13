import type { Metadata } from "next";
import Link from "next/link";
import { bookChapters, bookFaqs, testimonials } from "@/content/catalog";

export const metadata: Metadata = { title: "The book" };

export default function BookPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs tracking-[0.2em] text-faint uppercase">Demo book · The Ordinary Week</p>
      <h1 className="display mt-3 max-w-4xl text-7xl">A sample book you can still sell.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        The Ordinary Week stands in for a client title. It still carries Do, Decide, Account. Coaching is one way to practise what the book already says.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <section id="overview">
          <h2 className="display text-4xl">Overview</h2>
          <p className="mt-3 leading-7 text-muted">
            Three moves, repeated. Do the action. Decide the standard. Account for whether you kept it. The book is written so a reader can use that without booking AML first.
          </p>
        </section>
        <section id="author">
          <h2 className="display text-4xl">Why it exists</h2>
          <p className="mt-3 leading-7 text-muted">
            AML is a coaching practice around that same standard. This demo book puts the framework in the reader&apos;s hands without using anyone else&apos;s published work.
          </p>
        </section>
        <section id="launch">
          <h2 className="display text-4xl">Launch</h2>
          <p className="mt-3 leading-7 text-muted">
            Date given to the team: 26 September 2026. City: not confirmed. Canberra was a guess in Meeting 3 and is not printed here as fact.
          </p>
        </section>
        <section id="buy">
          <h2 className="display text-4xl">Pre-order and purchase</h2>
          <p className="mt-3 leading-7 text-muted">
            Guest checkout. No account. Payment providers are Stripe and PayPal once the live keys exist. This build records the order request and does not charge a card.
          </p>
          <Link href="/booking?intent=book" className="btn btn-do mt-5">
            Continue to checkout
          </Link>
        </section>
      </div>

      <section id="chapters" className="mt-16">
        <h2 className="display text-5xl">Inside the book</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          A reading order for the demo book. Swap this list if a later title is locked.
        </p>
        <ol className="mt-6 divide-y divide-line border-y border-line">
          {bookChapters.map((chapter, index) => (
            <li key={chapter.title} className="grid gap-2 py-5 md:grid-cols-12">
              <p className="text-sm text-faint md:col-span-2">0{index + 1}</p>
              <div className="md:col-span-10">
                <h3 className="text-xl font-semibold">{chapter.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{chapter.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="reviews" className="mt-16">
        <h2 className="display text-5xl">Reviews</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.id} className="border border-line p-5">
              <p className="text-xs tracking-[0.16em] text-faint uppercase">{item.category}</p>
              <p className="mt-3 text-sm leading-6">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-4 text-xs text-faint">{item.attribution}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section id="faq" className="mt-16">
        <h2 className="display text-5xl">FAQ</h2>
        <div className="mt-4 divide-y divide-line border-y border-line">
          {bookFaqs.map((item) => (
            <details key={item.q} className="py-4">
              <summary className="cursor-pointer">{item.q}</summary>
              <p className="mt-2 text-sm text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="speaking" className="mt-16 grid gap-4 border border-line bg-panel p-8 md:grid-cols-2">
        <div>
          <h2 className="display text-5xl">Speaking</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Media and speaking enquiries use the contact form. Say the room, the date, and whether you want the framework or a private advisory brief.
          </p>
        </div>
        <Link href="/contact" className="self-end text-sm underline decoration-account underline-offset-4">
          Speaking enquiry
        </Link>
      </section>
    </div>
  );
}
