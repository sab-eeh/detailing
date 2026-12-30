import { CLIENT } from "@/lib/brand";
import { SERVICES, type ServiceId } from "../content";

export const VEHICLE_TYPES = ["Car", "SUV", "Truck", "Van"] as const;
export const LOCATIONS = ["Come to me", "I'll drop it off"] as const;
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export interface QuoteRequest {
  year: string;
  make: string;
  model: string;
  type: string;
  services: (ServiceId | "unsure")[];
  zip: string;
  location: string;
  days: string[];
  notes: string;
  name: string;
}
export type QuoteField = keyof QuoteRequest;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

export const EMPTY_QUOTE: QuoteRequest = {
  year: "",
  make: "",
  model: "",
  type: "",
  services: [],
  zip: "",
  location: "",
  days: [],
  notes: "",
  name: "",
};

export const QUOTE_STEPS = [
  { id: "vehicle", label: "Vehicle", title: "What are you driving?" },
  { id: "services", label: "Services", title: "What does it need?" },
  { id: "location", label: "Location", title: "Where is the vehicle?" },
  { id: "photos", label: "Photos", title: "Show us its condition" },
  { id: "review", label: "Review", title: "Check and send" },
] as const;

export const LAST_STEP = QUOTE_STEPS.length - 1;
const OLDEST_YEAR = 1920;

/** Problems on one step, keyed by field. Each message says how to fix it. */
export function validateStep(step: number, q: QuoteRequest, now = new Date()): QuoteErrors {
  const e: QuoteErrors = {};
  switch (QUOTE_STEPS[step].id) {
    case "vehicle": {
      const newest = now.getFullYear() + 1;
      const year = Number(q.year);
      if (!/^\d{4}$/.test(q.year.trim()) || year < OLDEST_YEAR || year > newest)
        e.year = `Enter a 4-digit year up to ${newest}.`;
      if (!q.make.trim()) e.make = "Enter the make, such as Honda.";
      if (!q.model.trim()) e.model = "Enter the model, such as Accord.";
      break;
    }
    case "services":
      if (!q.services.length) e.services = "Choose at least one, or pick “Not sure yet”.";
      break;
    case "location":
      if (!/^\d{5}$/.test(q.zip.trim())) e.zip = "Enter a 5-digit ZIP code.";
      if (!q.location) e.location = "Choose where you'd like the work done.";
      break;
    case "photos":
      break;
    case "review":
      if (!q.name.trim()) e.name = "Enter your name so we know who's texting.";
      break;
  }
  return e;
}

/** The first step that still has a problem, or -1 when the request is ready to send. */
export const firstIncompleteStep = (q: QuoteRequest, now?: Date) =>
  QUOTE_STEPS.findIndex((_, i) => Object.keys(validateStep(i, q, now)).length > 0);

const clean = (s: string) => s.trim().replace(/\s+/g, " ");

export function vehicleLabel(q: QuoteRequest): string {
  const name = [q.year, q.make, q.model].map(clean).filter(Boolean).join(" ");
  return name && q.type ? `${name} (${q.type})` : name;
}

export const serviceLabel = (q: QuoteRequest) =>
  q.services
    .map((id) => SERVICES.find((s) => s.id === id)?.name ?? "Not sure yet, please advise")
    .join(", ");

export function quoteMessage(q: QuoteRequest, photoCount = 0): string {
  return [
    `Hi ${CLIENT.name}, I'd like a quote.`,
    `Name: ${clean(q.name)}`,
    `Vehicle: ${vehicleLabel(q)}`,
    `Service: ${serviceLabel(q)}`,
    `ZIP: ${q.zip.trim()}`,
    `Where: ${q.location}`,
    ...(q.days.length ? [`Preferred days: ${q.days.join(", ")}`] : []),
    ...(q.notes.trim() ? [`Notes: ${q.notes.trim()}`] : []),
    photoCount
      ? `I'm adding ${photoCount} ${photoCount === 1 ? "photo" : "photos"} to this message.`
      : "I can send photos if you need them.",
  ].join("\n");
}

/** `?&body=` is the one form both iOS and Android messaging apps accept. */
export const smsHref = (body: string) =>
  `sms:${CLIENT.phoneE164}?&body=${encodeURIComponent(body)}`;

export const MAX_PHOTOS = 6;
export const MAX_PHOTO_MB = 15;

/** Splits picked files into the ones we keep and one message per problem. */
export function checkPhotos(files: File[], alreadyAdded: number) {
  const accepted: File[] = [];
  const problems: string[] = [];
  for (const f of files) {
    if (!f.type.startsWith("image/") && !/\.(heic|heif)$/i.test(f.name))
      problems.push(`${f.name} isn't a photo.`);
    else if (f.size > MAX_PHOTO_MB * 1024 * 1024)
      problems.push(`${f.name} is larger than ${MAX_PHOTO_MB} MB.`);
    else if (alreadyAdded + accepted.length >= MAX_PHOTOS) {
      problems.push(`You can add up to ${MAX_PHOTOS} photos.`);
      break;
    } else accepted.push(f);
  }
  return { accepted, problems };
}
