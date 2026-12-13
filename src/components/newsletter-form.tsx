"use client";

import { useState } from "react";
import { subscribeNewsletter } from "@/server/actions";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  return (
    <form
      className={compact ? "mt-4 flex flex-wrap gap-3" : "mt-6 flex max-w-xl flex-wrap gap-3"}
      action={async (formData) => {
        const result = await subscribeNewsletter(formData);
        if (result.ok) {
          setDone(true);
          setMessage("You are on the list. The address is saved locally for this preview.");
        } else {
          setMessage(result.message);
        }
      }}
    >
      <label className="sr-only" htmlFor={compact ? "news-email-compact" : "news-email"}>
        Email for The DDA Weekly
      </label>
      <input
        id={compact ? "news-email-compact" : "news-email"}
        name="email"
        type="email"
        required
        placeholder="Email address"
        disabled={done}
        className="w-full border border-line bg-field px-3 py-3 text-sm outline-none focus:border-account"
      />
      <button
        type="submit"
        disabled={done}
        className="bg-account px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {done ? "Subscribed" : "Subscribe"}
      </button>
      {message ? <p className="text-sm text-muted sm:basis-full">{message}</p> : null}
    </form>
  );
}
