"use client";

import { useState } from "react";
import { sendMessage } from "@/server/actions";

export function ContactForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="border border-decide/50 bg-panel p-6" role="status">
        <p className="display text-4xl text-decide">Message sent</p>
        <p className="mt-3 text-sm leading-6 text-muted">
          {message} This preview stores the message in a local file. It does not send email yet.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4"
      action={async (formData) => {
        const result = await sendMessage(formData);
        setMessage(result.ok ? `Reference ${result.id}.` : result.message);
        setDone(result.ok);
      }}
    >
      <Field label="Name" name="fullName" />
      <Field label="Email" name="email" type="email" />
      <label className="grid gap-2 text-sm">
        Message
        <textarea
          name="message"
          required
          minLength={10}
          rows={6}
          className="border border-line bg-field px-3 py-3 outline-none focus:border-account"
        />
      </label>
      <button type="submit" className="bg-do px-4 py-3 text-sm font-semibold text-white">
        Send message
      </button>
      {message && !done ? <p className="text-sm text-do">{message}</p> : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm">
      {label}
      <input
        name={name}
        type={type}
        required
        className="border border-line bg-field px-3 py-3 outline-none focus:border-account"
      />
    </label>
  );
}
