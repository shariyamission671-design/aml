"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { legalPages } from "@/content/catalog";

export const nav = [
  { href: "/dda", label: "Framework" },
  { href: "/coaching", label: "Coaching" },
  { href: "/book", label: "The book" },
  { href: "/blog", label: "Journal" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-all duration-500 ${
        scrolled ? "border-line/80 bg-field/85 backdrop-blur-xl" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
        <Link href="/" className="display text-4xl tracking-wide" aria-label="AML home">
          AML
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={pathname.startsWith(item.href)}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/booking" className="btn btn-do hidden sm:inline-flex">
            Book a session
            <span aria-hidden>→</span>
          </Link>
          <button
            type="button"
            className="btn btn-ghost px-3 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-nav" className="menu-panel border-t border-line bg-field px-5 py-4 md:hidden">
          <div className="grid gap-1">
            {nav.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="display py-2 text-5xl"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/booking" className="btn btn-do mt-3">
              Book a session
            </Link>
          </div>
        </nav>
      ) : null}
      <div className="dda-stripe" />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="kicker">AML</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
            Coaching for body, mind, and life — and a demo book, The Ordinary Week. A story you can see from the first screen.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="kicker">Visit</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link className="nav-link" href="/contact">Contact</Link></li>
            <li><Link className="nav-link" href="/booking">Book without an account</Link></li>
            <li><Link className="nav-link" href="/blog">Journal</Link></li>
            <li><Link className="nav-link" href="/stories">Stories</Link></li>
            <li><Link className="nav-link" href="/faq">Questions</Link></li>
            <li><Link className="nav-link" href="/dda">The framework</Link></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="kicker">Legal</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
            {legalPages.map((page) => (
              <li key={page.slug}>
                <Link href={`/legal/${page.slug}`} className="transition-colors hover:text-ink">
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="display pointer-events-none -mb-6 select-none px-5 text-[22vw] leading-none text-ink/[0.08] md:text-[14vw]">
        Body. Mind. Life.
      </p>
    </footer>
  );
}
