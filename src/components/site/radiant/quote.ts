import { CLIENT } from "@/lib/brand";

export interface QuoteRequest {
  name: string;
  vehicle: string;
  zip: string;
  service: string;
  location: string;
  notes: string;
}

export function quoteMessage(q: QuoteRequest): string {
  return [
    `Hi ${CLIENT.name}, I'd like to book a detail.`,
    `Name: ${q.name.trim()}`,
    `Vehicle: ${q.vehicle.trim()}`,
    `ZIP: ${q.zip.trim()}`,
    `Service: ${q.service}`,
    `Where: ${q.location}`,
    ...(q.notes.trim() ? [`Notes: ${q.notes.trim()}`] : []),
    "I'll add photos of the vehicle here.",
  ].join("\n");
}

/** `?&body=` is the one form both iOS and Android messaging apps accept. */
export const smsHref = (body: string) =>
  `sms:${CLIENT.phoneE164}?&body=${encodeURIComponent(body)}`;
