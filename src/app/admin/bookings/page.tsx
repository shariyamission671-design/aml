import { services } from "@/content/catalog";
import { memoryStore } from "@/server/memory-store";

export default function AdminBookingsPage() {
  const bookings = memoryStore.listBookings();

  return (
    <div>
      <h1 className="display text-6xl">Bookings</h1>
      <p className="mt-3 text-sm text-muted">Guest requests saved in the local .data file. They stay until that file is deleted. Supabase replaces this file.</p>
      {bookings.length === 0 ? (
        <p className="mt-8 border border-dashed border-line p-6 text-sm text-muted">No requests yet. Submit the public checkout to see one here.</p>
      ) : (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {bookings.map((booking) => {
            const service = services.find((item) => item.id === booking.serviceId);
            return (
              <li key={booking.id} className="grid gap-1 py-4 text-sm">
                <p className="font-semibold">{booking.id} · {booking.fullName}</p>
                <p className="text-muted">
                  {booking.intent === "coaching" ? service?.name : `Book × ${booking.quantity}`} · {booking.paymentMethod} · {booking.email}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
