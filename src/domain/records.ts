export type PaymentMethod = "stripe" | "paypal";
export type BookingIntent = "coaching" | "book";

export type BookingRecord = {
  id: string;
  intent: BookingIntent;
  serviceId: string | null;
  quantity: number;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  note: string;
  paymentMethod: PaymentMethod;
  status: "requested";
  createdAt: string;
};

export type SubscriberRecord = {
  id: string;
  email: string;
  createdAt: string;
};

export type MessageRecord = {
  id: string;
  fullName: string;
  email: string;
  message: string;
  createdAt: string;
};

export type ActionResult =
  | { ok: true; id: string }
  | { ok: false; message: string };
