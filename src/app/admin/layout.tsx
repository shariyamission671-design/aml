import Link from "next/link";
import { adminRoutes } from "@/config/architecture";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const unlocked = process.env.NODE_ENV !== "production" || process.env.ADMIN_PREVIEW === "true";

  if (!unlocked) {
    return (
      <main className="mx-auto max-w-xl px-5 py-24">
        <h1 className="display text-6xl">Admin is locked</h1>
        <p className="mt-4 text-muted">
          Phase 1 does not ship public accounts. This admin area is a frontend preview only.
        </p>
      </main>
    );
  }

  return (
    <div className="min-h-screen md:grid md:grid-cols-[220px_1fr]">
      <aside className="border-b border-line p-5 md:border-r md:border-b-0">
        <Link href="/" className="display text-3xl">AML</Link>
        <p className="mt-1 text-xs tracking-[0.16em] text-faint uppercase">Preview console</p>
        <nav className="mt-6 flex gap-4 overflow-x-auto text-sm md:grid md:gap-2">
          {adminRoutes.map((route) => (
            <Link key={route.path} href={route.path} className="hover:text-do">
              {route.name}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="px-5 py-8 md:px-10">{children}</div>
    </div>
  );
}
