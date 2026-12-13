import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/catalog";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ id: service.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const service = getService(id);
  return { title: service?.name ?? "Coaching" };
}

export default async function ServicePage({ params }: Props) {
  const { id } = await params;
  const service = getService(id);
  if (!service) notFound();
  const index = services.findIndex((item) => item.id === service.id);

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs tracking-[0.2em] text-faint uppercase">Coaching · 0{index + 1}</p>
      <h1 className="display mt-3 text-6xl sm:text-7xl">{service.name}</h1>
      <p className="mt-4 text-sm tracking-[0.16em] text-faint uppercase">{service.durationMinutes} minutes</p>
      <p className="mt-6 text-lg leading-8 text-muted">{service.summary}</p>
      <p className="mt-4 leading-7">Best suited for {service.suitedFor}</p>

      <h2 className="display mt-12 text-4xl">What the session holds</h2>
      <ol className="mt-6 divide-y divide-line border-y border-line">
        {service.outline.map((step, stepIndex) => (
          <li key={step} className="grid grid-cols-[auto_1fr] gap-4 py-4">
            <span className="text-sm text-faint">0{stepIndex + 1}</span>
            <span className="leading-7">{step}</span>
          </li>
        ))}
      </ol>

      <p className="mt-8 text-sm leading-6 text-muted">
        Fees are not printed here. A booking on this site is a request. It does not confirm the appointment and it does not charge a card.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href="/booking" className="btn btn-do">
          Book this <span aria-hidden>→</span>
        </Link>
        <Link href="/coaching" className="btn btn-ghost">
          All services
        </Link>
      </div>
    </article>
  );
}
