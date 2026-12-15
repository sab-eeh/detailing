// Structured knowledge source for the public site and the AI assistant.
// The assistant may only answer from this data.

import { BRAND } from "./brand";

export const BUSINESS = {
  name: BRAND.productName,
  city: BRAND.location,
  address: `${BRAND.serviceModel} across ${BRAND.location}`,
  phone: "",
  email: "",
  instagram: BRAND.instagram.url,
  hours: [
    { day: "Monday – Saturday", time: "8:00 AM – 6:00 PM" },
    { day: "Sunday", time: "By request" },
  ],
  serviceArea: `${BRAND.location} — mobile service at your home or work`,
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

// Mirrors the published Vincent On Point service menu. Sedan prices are the base;
// the live catalog is read from the database (see public.functions.ts).
export const SERVICES: ServiceInfo[] = [
  {
    slug: "express-detail",
    name: "Express Detail",
    short: "The essential clean — inside and out, right in your driveway.",
    description:
      "A quick, thorough refresh: hand wash, tire shine, a light interior vacuum and a wipe-down of the dash, doors and console, finished with clean windows inside and out.",
    ideal: "Daily drivers that need a regular clean without a full-day appointment.",
    includes: [
      "Exterior hand wash and dry",
      "Wheels cleaned and tire shine",
      "Light interior vacuum",
      "Wipe-down of dash, doors and console",
      "Interior and exterior windows",
      "Door jambs wiped",
    ],
    durationHours: 1.5,
    priceFrom: 75,
    priceTo: 105,
  },
  {
    slug: "executive-detail",
    name: "Executive Detail",
    short: "The complete experience — a full interior and exterior detail.",
    description:
      "Our most complete package: a deep interior vacuum and shampoo, full interior and exterior detail, leather conditioning and every tight spot and mat cleaned before tire dressing.",
    ideal: "Owners who want the car back to like-new before a trip, a sale or just because.",
    includes: [
      "Everything in the Express Detail",
      "Deep interior vacuum and shampoo",
      "Full interior and exterior detail",
      "Leather cleaned and conditioned",
      "Tight spots, vents and mats detailed",
      "Interior and exterior windows",
      "Tire shine and dressing",
    ],
    durationHours: 3.5,
    priceFrom: 135,
    priceTo: 175,
  },
  {
    slug: "ceramic-coating",
    name: "Ceramic Coating",
    short: "Long-lasting gloss and protection bonded to your paint.",
    description:
      "Paint is washed, decontaminated and prepped, then sealed with a ceramic coating for deep gloss, water beading and easier washes for the long haul.",
    ideal: "New or well-kept vehicles that should stay glossy with less upkeep.",
    includes: [
      "Hand wash and decontamination",
      "Paint prep and panel wipe",
      "Ceramic coating application",
      "Wheel faces and glass protection",
      "Final inspection under light",
    ],
    durationHours: 6,
    priceFrom: 350,
    priceTo: 800,
  },
  {
    slug: "paint-correction",
    name: "Paint Correction",
    short: "Machine polishing to remove swirls, haze and light scratches.",
    description:
      "One- or multi-stage machine polishing that brings back clarity and depth. A test spot sets the process before the whole vehicle is corrected.",
    ideal:
      "Dark or daily-driven paint with visible swirl marks, or cars getting a ceramic coating.",
    includes: [
      "Wash and decontamination",
      "Test spot to set the process",
      "One- to multi-stage machine polish",
      "Panel wipe and inspection",
      "Sealant top coat",
    ],
    durationHours: 5,
    priceFrom: 250,
    priceTo: 600,
  },
  {
    slug: "odor-removal",
    name: "Odor Removal",
    short: "Eliminate smoke, pet and food odors at the source.",
    description:
      "Deep cleaning of the cabin surfaces that hold odor, followed by an odor treatment so the car smells clean — not just covered up.",
    ideal: "Smokers, pet owners, rideshare drivers and used-car purchases.",
    includes: [
      "Odor source inspection",
      "Carpet and seat extraction where needed",
      "Vents and headliner treatment",
      "Odor elimination treatment",
    ],
    durationHours: 1.5,
    priceFrom: 75,
    priceTo: 150,
  },
];

export const FAQ = [
  {
    q: "Do you come to me?",
    a: `Yes — ${BRAND.productName} is fully mobile across ${BRAND.location}. We detail at your home or workplace; just make sure we can park next to the vehicle.`,
  },
  {
    q: "What's the difference between Express and Executive?",
    a: "Express is the essential clean: wash, tire shine, light vacuum, wipe-down and windows. Executive is the complete experience: a deep vacuum and shampoo, leather conditioning, tight spots and mats, plus everything in Express.",
  },
  {
    q: "How is pricing set?",
    a: "Prices are by vehicle size — sedan, SUV or truck. Specialty services like ceramic coating and paint correction start at the listed price and are confirmed after we see the paint.",
  },
  {
    q: "How do I book?",
    a: `${BRAND.bookingMethod} — send a DM to ${BRAND.instagram.handle} on Instagram, or pick a time online.`,
  },
  {
    q: "Do I need to provide water or power?",
    a: "Tell us in your booking notes if water or an outlet isn't available and we'll plan around it.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Please give at least 24 hours' notice to reschedule or cancel so the time can go to another customer.",
  },
];

export const POLICIES = [
  "Mobile appointments are available Monday–Saturday across Orange County.",
  "Prices are by vehicle size; specialty services start at the listed price.",
  "Final pricing for ceramic coating and paint correction is confirmed after inspection.",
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

// Optional extras that can be added to any booking. Prices are flat, in USD (menu "starting at").
export const ADDONS: AddonInfo[] = [
  {
    slug: "stain-extraction",
    name: "Stain extraction",
    description: "Hot-water extraction for set-in seat and carpet stains.",
    price: 25,
    durationHours: 0.5,
  },
  {
    slug: "pet-hair-removal",
    name: "Pet hair removal",
    description: "Extra time to pull embedded pet hair from carpets and seats.",
    price: 30,
    durationHours: 0.5,
  },
  {
    slug: "spray-wax",
    name: "Spray wax",
    description: "Quick gloss and a layer of protection after the wash.",
    price: 40,
    durationHours: 0.5,
  },
  {
    slug: "leather-conditioner",
    name: "Leather conditioner",
    description: "Clean and condition leather seats to keep them soft.",
    price: 25,
    durationHours: 0.5,
  },
  {
    slug: "engine-bay",
    name: "Engine bay cleaning",
    description: "Degrease, rinse and dress the engine bay.",
    price: 50,
    durationHours: 0.5,
  },
  {
    slug: "headlight-restoration",
    name: "Headlight restoration",
    description: "Remove haze and yellowing, then UV-seal.",
    price: 75,
    durationHours: 0.5,
  },
];

export const addonBySlug = (slug: string) => ADDONS.find((a) => a.slug === slug);

/** Service prices scale with vehicle size; add-ons are flat. "sedan" is the catalog base price. */
export const VEHICLE_SIZES = [
  { id: "coupe", name: "2 Door Coupe", note: "Sports cars & 2-doors", factor: 1 },
  { id: "sedan", name: "4 Door Sedan", note: "Sedans & hatchbacks", factor: 1 },
  { id: "suv", name: "SUV", note: "Compact & mid-size SUVs", factor: 1.2 },
  { id: "suv-xl", name: "3-Row SUV / Van", note: "3-row SUVs & minivans", factor: 1.3 },
  { id: "truck", name: "Truck", note: "Pickups, all cab sizes", factor: 1.3 },
] as const;
export type VehicleSizeId = (typeof VEHICLE_SIZES)[number]["id"];
export const VEHICLE_SIZE_IDS = VEHICLE_SIZES.map((v) => v.id) as [
  VehicleSizeId,
  ...VehicleSizeId[],
];
export const vehicleSize = (id: VehicleSizeId) =>
  VEHICLE_SIZES.find((v) => v.id === id) ?? VEHICLE_SIZES[1];

/**
 * Packages with published sedan / SUV / truck prices scale by the menu's own ratios
 * (Express $75/$95/$105, Executive $135/$160/$175), so the sedan price stays editable
 * in the catalog and larger sizes follow it. Other services use the generic factor.
 */
const MENU_SIZE_RATIOS: Record<string, Partial<Record<VehicleSizeId, number>>> = {
  "express-detail": { suv: 95 / 75, "suv-xl": 105 / 75, truck: 105 / 75 },
  "executive-detail": { suv: 160 / 135, "suv-xl": 175 / 135, truck: 175 / 135 },
};
export const sizedPrice = (price: number, size: VehicleSizeId, slug?: string) => {
  const ratio = slug ? MENU_SIZE_RATIOS[slug]?.[size] : undefined;
  return Math.round(price * (ratio ?? vehicleSize(size).factor));
};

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
    services.reduce((t, s) => t + sizedPrice(s.priceFrom, size, s.slug), 0) +
    addons.reduce((t, a) => t + a.price, 0);
  const durationHours =
    services.reduce((t, s) => t + s.durationHours, 0) +
    addons.reduce((t, a) => t + a.durationHours, 0);
  return { services, addons, price, durationHours };
}
