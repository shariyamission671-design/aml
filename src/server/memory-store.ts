import fs from "node:fs";
import path from "node:path";
import type {
  BookingRecord,
  MessageRecord,
  SubscriberRecord,
} from "@/domain/records";

/**
 * File stand-in for Supabase.
 * A process-memory array is invisible across Next.js render workers.
 * This file is the shared store until the SQL migration is applied.
 * It is local only and is wiped by deleting .data.
 */
type StoreFile = {
  bookings: BookingRecord[];
  subscribers: SubscriberRecord[];
  messages: MessageRecord[];
};

const dataDir = process.env.VERCEL
  ? path.join("/tmp", "aml-data")
  : path.join(process.cwd(), ".data");
const filePath = path.join(dataDir, "requests.json");

function emptyStore(): StoreFile {
  return { bookings: [], subscribers: [], messages: [] };
}

function readStore(): StoreFile {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as StoreFile;
  } catch {
    return emptyStore();
  }
}

function writeStore(store: StoreFile) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(store, null, 2));
}

function id(prefix: string) {
  const token = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${token}`;
}

export const memoryStore = {
  addBooking(input: Omit<BookingRecord, "id" | "createdAt" | "status">) {
    const store = readStore();
    const record: BookingRecord = {
      ...input,
      id: id("AML"),
      status: "requested",
      createdAt: new Date().toISOString(),
    };
    store.bookings.unshift(record);
    writeStore(store);
    return record;
  },
  listBookings() {
    return readStore().bookings;
  },
  addSubscriber(email: string) {
    const store = readStore();
    const existing = store.subscribers.find(
      (row) => row.email.toLowerCase() === email.toLowerCase(),
    );
    if (existing) return existing;
    const record: SubscriberRecord = {
      id: id("SUB"),
      email,
      createdAt: new Date().toISOString(),
    };
    store.subscribers.unshift(record);
    writeStore(store);
    return record;
  },
  listSubscribers() {
    return readStore().subscribers;
  },
  addMessage(input: Omit<MessageRecord, "id" | "createdAt">) {
    const store = readStore();
    const record: MessageRecord = {
      ...input,
      id: id("MSG"),
      createdAt: new Date().toISOString(),
    };
    store.messages.unshift(record);
    writeStore(store);
    return record;
  },
  listMessages() {
    return readStore().messages;
  },
};
