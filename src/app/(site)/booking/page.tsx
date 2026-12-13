import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking-flow";
import { services } from "@/content/catalog";
import type { BookingIntent } from "@/domain/records";

export const metadata: Metadata = { title: "Book" };

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string }>;
}) {
  const { intent } = await searchParams;
  const initialIntent: BookingIntent = intent === "book" ? "book" : "coaching";

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="text-xs tracking-[0.2em] text-faint uppercase">Checkout</p>
        <h1 className="display mt-3 text-6xl sm:text-7xl">No account required.</h1>
        <p className="mt-4 text-sm leading-6 text-muted">
          Three steps: what you want, the details needed to confirm it, then Stripe or PayPal. Confirm stays disabled until a method is chosen.
        </p>
      </div>
      <div className="lg:col-span-8">
        <BookingFlow services={services} initialIntent={initialIntent} />
      </div>
    </div>
  );
}
