import type { Metadata } from "next";
import Link from "next/link";
import { coachingFaqs, services } from "@/content/catalog";

export const metadata: Metadata = { title: "Coaching" };

export default function CoachingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <p className="text-xs tracking-[0.2em] text-faint uppercase">Coaching and advisory</p>
      <h1 className="display mt-3 max-w-3xl text-7xl">Plain offers. No price list.</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted">
        Fees are not printed on these cards. They describe the work and who it is for, then go straight to a booking.
      </p>
      <div className="mt-12 grid gap-6">
        {services.map((service, index) => (
          <article key={service.id} className="service-row grid gap-4 border-t border-line py-8 md:grid-cols-12">
            <p className="text-sm text-faint md:col-span-2">0{index + 1}</p>
            <div className="md:col-span-7">
              <h2 className="text-2xl font-semibold">
                <Link href={`/coaching/${service.id}`}>{service.name}</Link>
              </h2>
              <p className="mt-3 leading-7 text-muted">{service.summary}</p>
              <p className="mt-3 text-sm">Best suited for {service.suitedFor}</p>
            </div>
            <div className="md:col-span-3 md:text-right">
              <p className="text-sm text-faint">{service.durationMinutes} minutes</p>
              <Link href={`/coaching/${service.id}`} className="btn btn-ghost mt-4">
                Read the session
              </Link>
            </div>
          </article>
        ))}
      </div>
      <section className="mt-8">
        <h2 className="display text-5xl">Questions</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {coachingFaqs.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer font-medium">{item.q}</summary>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
