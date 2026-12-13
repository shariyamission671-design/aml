"use server";

import type { ActionResult, BookingIntent, PaymentMethod } from "@/domain/records";
import { services } from "@/content/catalog";
import { memoryStore } from "@/server/memory-store";

function clean(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function createBooking(formData: FormData): Promise<ActionResult> {
  const intent = clean(formData.get("intent")) as BookingIntent;
  const serviceId = clean(formData.get("serviceId"));
  const quantity = Number(clean(formData.get("quantity")) || "1");
  const fullName = clean(formData.get("fullName"));
  const email = clean(formData.get("email"));
  const phone = clean(formData.get("phone"));
  const preferredDate = clean(formData.get("preferredDate"));
  const note = clean(formData.get("note"));
  const paymentMethod = clean(formData.get("paymentMethod")) as PaymentMethod;

  if (intent !== "coaching" && intent !== "book") {
    return { ok: false, message: "Choose coaching or the book." };
  }
  if (fullName.length < 2) {
    return { ok: false, message: "Enter the name for the booking." };
  }
  if (!isEmail(email)) {
    return { ok: false, message: "Enter a valid email." };
  }
  if (phone && phone.length < 8) {
    return { ok: false, message: "Phone number looks too short." };
  }
  if (paymentMethod !== "stripe" && paymentMethod !== "paypal") {
    return { ok: false, message: "Choose Stripe or PayPal before confirming." };
  }
  if (intent === "coaching") {
    if (!services.some((service) => service.id === serviceId)) {
      return { ok: false, message: "Choose a coaching service." };
    }
    if (!preferredDate) {
      return { ok: false, message: "Choose a preferred date." };
    }
  }
  if (intent === "book" && (!Number.isInteger(quantity) || quantity < 1 || quantity > 10)) {
    return { ok: false, message: "Quantity must be between 1 and 10." };
  }

  const record = memoryStore.addBooking({
    intent,
    serviceId: intent === "coaching" ? serviceId : null,
    quantity: intent === "book" ? quantity : 1,
    fullName,
    email,
    phone,
    preferredDate,
    note,
    paymentMethod,
  });

  return { ok: true, id: record.id };
}

export async function subscribeNewsletter(formData: FormData): Promise<ActionResult> {
  const email = clean(formData.get("email"));
  if (!isEmail(email)) {
    return { ok: false, message: "Enter a valid email for The DDA Weekly." };
  }
  const record = memoryStore.addSubscriber(email);
  return { ok: true, id: record.id };
}

export async function sendMessage(formData: FormData): Promise<ActionResult> {
  const fullName = clean(formData.get("fullName"));
  const email = clean(formData.get("email"));
  const message = clean(formData.get("message"));
  if (fullName.length < 2) return { ok: false, message: "Enter your name." };
  if (!isEmail(email)) return { ok: false, message: "Enter a valid email." };
  if (message.length < 10) {
    return { ok: false, message: "Write a short message so AML knows what you need." };
  }
  const record = memoryStore.addMessage({ fullName, email, message });
  return { ok: true, id: record.id };
}
