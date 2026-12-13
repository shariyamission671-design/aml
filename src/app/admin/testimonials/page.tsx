import { testimonials } from "@/content/catalog";

export default function AdminTestimonialsPage() {
  return (
    <div>
      <h1 className="display text-6xl">Testimonials</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        Every attribution stays on &quot;Name pending confirmation&quot; until a full name or initials is confirmed. Do not invent reviewer names.
      </p>
      <ul className="mt-8 grid gap-4">
        {testimonials.map((item) => (
          <li key={item.id} className="border border-line p-4 text-sm">
            <p className="text-xs tracking-[0.14em] text-faint uppercase">{item.category}</p>
            <p className="mt-2">{item.quote}</p>
            <p className="mt-2 text-muted">{item.attribution}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
