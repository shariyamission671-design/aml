import { articles, services, testimonials } from "@/content/catalog";
import { deferredModules } from "@/config/architecture";
import { memoryStore } from "@/server/memory-store";

export default function AdminHome() {
  const bookings = memoryStore.listBookings();
  const subscribers = memoryStore.listSubscribers();
  const messages = memoryStore.listMessages();

  return (
    <div>
      <h1 className="display text-6xl">Overview</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        Counts below mix the seed catalogue with requests captured in this server process. Nothing here is a live analytics dashboard yet. Google Analytics is the planned source for visits.
      </p>
      <dl className="mt-8 grid gap-px bg-line sm:grid-cols-3">
        <Stat label="Booking requests" value={String(bookings.length)} />
        <Stat label="Newsletter" value={String(subscribers.length)} />
        <Stat label="Messages" value={String(messages.length)} />
        <Stat label="Services" value={String(services.length)} />
        <Stat label="Articles" value={String(articles.length)} />
        <Stat label="Testimonials" value={String(testimonials.length)} />
      </dl>
      <h2 className="mt-12 text-sm tracking-[0.16em] text-faint uppercase">Held out of this build</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
        {deferredModules.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-field p-5">
      <dt className="text-xs tracking-[0.14em] text-faint uppercase">{label}</dt>
      <dd className="display mt-2 text-5xl">{value}</dd>
    </div>
  );
}
