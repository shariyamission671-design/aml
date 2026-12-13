"use client";

import { useState } from "react";
import type { Service } from "@/content/catalog";
import type { BookingIntent, PaymentMethod } from "@/domain/records";
import { createBooking } from "@/server/actions";

const steps = ["What", "Details", "Payment"];
const fieldClass = "w-full border border-line bg-field/80 px-3 py-3 outline-none focus:border-account";

export function BookingFlow({
  services,
  initialIntent,
}: {
  services: Service[];
  initialIntent: BookingIntent;
}) {
  const [step, setStep] = useState(0);
  const [intent, setIntent] = useState<BookingIntent>(initialIntent);
  const [serviceId, setServiceId] = useState(services[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">("");
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const service = services.find((item) => item.id === serviceId);

  if (reference) {
    return (
      <div className="step-in border border-decide/40 bg-panel p-8" role="status">
        <p className="text-xs tracking-[0.18em] text-decide uppercase">Request received</p>
        <h2 className="display mt-3 text-5xl sm:text-6xl">Reference {reference}</h2>
        <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
          No card was charged. Stripe and PayPal are not connected yet. The request is saved locally so the admin preview can list it.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-8 border border-line bg-panel/50 p-5 sm:p-8"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError(null);
        const formData = new FormData(event.currentTarget);
        const result = await createBooking(formData);
        setPending(false);
        if (result.ok) setReference(result.id);
        else setError(result.message);
      }}
    >
      <input type="hidden" name="intent" value={intent} />
      <input type="hidden" name="serviceId" value={serviceId} />
      <input type="hidden" name="quantity" value={quantity} />
      <input type="hidden" name="fullName" value={fullName} />
      <input type="hidden" name="email" value={email} />
      <input type="hidden" name="phone" value={phone} />
      <input type="hidden" name="preferredDate" value={preferredDate} />
      <input type="hidden" name="note" value={note} />
      <input type="hidden" name="paymentMethod" value={paymentMethod} />

      <ol className="grid grid-cols-3 gap-2 text-xs tracking-[0.16em] uppercase">
        {steps.map((label, index) => (
          <li
            key={label}
            className={index <= step ? "border-b-2 border-do pb-2 text-ink" : "border-b border-line pb-2 text-faint"}
            aria-current={index === step ? "step" : undefined}
          >
            0{index + 1} {label}
          </li>
        ))}
      </ol>

      {step === 0 ? (
        <fieldset key="what" className="step-in grid gap-3">
          <legend className="display text-5xl">What do you need?</legend>
          <Choice pressed={intent === "coaching"} onClick={() => setIntent("coaching")} title="A coaching session" body="Guest booking. No account. The fee is not shown here." />
          <Choice pressed={intent === "book"} onClick={() => setIntent("book")} title="The book" body="The Ordinary Week — a demo title carrying Do, Decide, Account." />
          {intent === "coaching" ? (
            <div className="mt-2 grid gap-3">
              {services.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setServiceId(item.id)}
                  className={`border p-4 text-left ${item.id === serviceId ? "border-do bg-panel" : "border-line"}`}
                >
                  <span className="block text-sm font-semibold">{item.name}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {item.durationMinutes} minutes · {item.suitedFor}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <label className="mt-2 grid max-w-xs gap-2 text-sm">
              Quantity
              <input
                type="number"
                min={1}
                max={10}
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
                className={fieldClass}
              />
            </label>
          )}
        </fieldset>
      ) : null}

      {step === 1 ? (
        <fieldset key="details" className="step-in grid gap-4">
          <legend className="display text-5xl">Your details</legend>
          <p className="text-sm text-muted">
            {intent === "coaching"
              ? `${service?.name ?? "Coaching"}. Only what is needed to confirm the session.`
              : `${quantity} ${quantity === 1 ? "copy" : "copies"} of the book.`}
          </p>
          <label className="grid gap-2 text-sm">
            Full name
            <input value={fullName} onChange={(event) => setFullName(event.target.value)} required className={fieldClass} />
          </label>
          <label className="grid gap-2 text-sm">
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required className={fieldClass} />
          </label>
          <label className="grid gap-2 text-sm">
            Phone
            <input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className={fieldClass} />
          </label>
          {intent === "coaching" ? (
            <label className="grid gap-2 text-sm">
              Preferred date
              <input type="date" value={preferredDate} onChange={(event) => setPreferredDate(event.target.value)} required className={fieldClass} />
            </label>
          ) : null}
          <label className="grid gap-2 text-sm">
            Note, optional
            <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={4} className={fieldClass} />
          </label>
        </fieldset>
      ) : null}

      {step === 2 ? (
        <fieldset key="pay" className="step-in grid gap-3">
          <legend className="display text-5xl">Payment method</legend>
          <p className="text-sm text-muted">
            Confirm stays off until you choose Stripe or PayPal. This preview does not charge anything.
          </p>
          <Choice pressed={paymentMethod === "stripe"} onClick={() => setPaymentMethod("stripe")} title="Stripe" body="Card payment, once the live key is connected." />
          <Choice pressed={paymentMethod === "paypal"} onClick={() => setPaymentMethod("paypal")} title="PayPal" body="Second provider. Same checkout, not a second form." />
        </fieldset>
      ) : null}

      {error ? <p className="text-sm text-do">{error}</p> : null}

      <div className="flex flex-wrap gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((value) => value - 1)} className="border border-line px-4 py-3 text-sm">
            Back
          </button>
        ) : null}
        {step < 2 ? (
          <button
            type="button"
            onClick={() => {
              if (step === 1 && (fullName.trim().length < 2 || !email.includes("@"))) {
                setError("Name and a valid email are required before payment.");
                return;
              }
              if (step === 1 && intent === "coaching" && !preferredDate) {
                setError("Choose a preferred date.");
                return;
              }
              setError(null);
              setStep((value) => value + 1);
            }}
            className="bg-ink px-4 py-3 text-sm font-semibold text-field"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            disabled={!paymentMethod || pending}
            className="bg-do px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-panel-2 disabled:text-faint"
          >
            {pending ? "Sending" : "Confirm and pay"}
          </button>
        )}
      </div>
    </form>
  );
}

function Choice({
  pressed,
  onClick,
  title,
  body,
}: {
  pressed: boolean;
  onClick: () => void;
  title: string;
  body: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`border p-4 text-left transition-all duration-300 ${pressed ? "translate-x-1 border-do bg-field" : "border-line hover:-translate-y-0.5 hover:border-muted"}`}
    >
      <span className="block font-semibold">{title}</span>
      <span className="mt-1 block text-sm text-muted">{body}</span>
    </button>
  );
}
