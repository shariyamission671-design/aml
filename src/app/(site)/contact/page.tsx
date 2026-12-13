import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2">
      <div>
        <p className="text-xs tracking-[0.2em] text-faint uppercase">Contact</p>
        <h1 className="display mt-3 text-7xl">Write to AML.</h1>
        <p className="mt-4 leading-7 text-muted">
          Sessions, the book, speaking, or a correction to something on the site. The form confirms on this page. It does not pretend an email has left the building.
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
