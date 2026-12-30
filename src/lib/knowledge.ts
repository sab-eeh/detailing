// Structured knowledge source for the public site and the AI assistant.
// The assistant may only answer from this data.

import { BRAND } from "./brand";

export const BUSINESS = {
  name: BRAND.productName,
  city: BRAND.location,
  address: BRAND.location,
  phone: BRAND.phone?.display ?? "",
  email: "",
  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  serviceArea: BRAND.cities.join(", "),
};

export type ServiceInfo = {
  slug: string;
  name: string;
  short: string;
  description: string;
  ideal: string;
  includes: string[];
  durationHours: number;
  priceFrom: number;
  priceTo: number;
};

export const SERVICES: ServiceInfo[] = BRAND.services;

export const FAQ = BRAND.faq;

export const POLICIES = [
  "Appointments are available Monday–Saturday during business hours.",
  "Ceramic coating and paint correction are performed with an on-site or indoor setup based on the booking.",
  "Final pricing is confirmed after an in-person paint inspection.",
  "Please provide 24 hours' notice to reschedule or cancel.",
];

export const TIME_SLOTS = ["8:00 AM", "10:00 AM", "1:00 PM", "3:00 PM"];

export function serviceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export type AddonInfo = {
  slug: string;
  name: string;
  description: string;
  price: number;
  durationHours: number;
};

// Optional extras that can be added to any booking. Prices are flat, in USD.
export const ADDONS: AddonInfo[] = BRAND.addons;

export const addonBySlug = (slug: string) => ADDONS.find((a) => a.slug === slug);

/** Service prices scale with vehicle size; add-ons are flat. "sedan" is the catalog base price. */
export const VEHICLE_SIZES = [
  { id: "coupe", name: "2 Door Coupe", note: "Sports cars & 2-doors", factor: 1 },
  { id: "sedan", name: "4 Door Sedan", note: "Sedans & hatchbacks", factor: 1 },
  { id: "suv", name: "5 Seater SUV", note: "Compact & mid-size SUVs", factor: 1.15 },
  { id: "suv-xl", name: "6+ Seater SUV", note: "3-row SUVs & minivans", factor: 1.25 },
  { id: "truck", name: "Truck", note: "Pickups, all cab sizes", factor: 1.3 },
] as const;
export type VehicleSizeId = (typeof VEHICLE_SIZES)[number]["id"];
export const VEHICLE_SIZE_IDS = VEHICLE_SIZES.map((v) => v.id) as [
  VehicleSizeId,
  ...VehicleSizeId[],
];
export const vehicleSize = (id: VehicleSizeId) =>
  VEHICLE_SIZES.find((v) => v.id === id) ?? VEHICLE_SIZES[1];
export const sizedPrice = (price: number, size: VehicleSizeId) =>
  Math.round(price * vehicleSize(size).factor);

/** Combined price and duration for a set of services and add-ons. */
export function bookingCart(
  serviceSlugs: string[],
  addonSlugs: string[],
  catalog: ServiceInfo[] = SERVICES,
  size: VehicleSizeId = "sedan",
) {
  const services = [...new Set(serviceSlugs)]
    .map((s) => catalog.find((item) => item.slug === s))
    .filter((s): s is ServiceInfo => !!s);
  const addons = addonSlugs.map((s) => addonBySlug(s)).filter((a): a is AddonInfo => !!a);
  const price =
    services.reduce((t, s) => t + sizedPrice(s.priceFrom, size), 0) +
    addons.reduce((t, a) => t + a.price, 0);
  const durationHours =
    services.reduce((t, s) => t + s.durationHours, 0) +
    addons.reduce((t, a) => t + a.durationHours, 0);
  return { services, addons, price, durationHours };
}
