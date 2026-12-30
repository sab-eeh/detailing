/** Business facts below come from sunlightdetailing.com and @sunlightdetailing on Instagram. */
export const BUSINESS = {
  name: "Sunlight Detailing",
  phone: "239-378-2249",
  phoneAlt: "239-378-2252",
  email: "sunlightdoesdetailing@sunlightdoesdetailing.com",
  site: "https://sunlightdetailing.com",
  instagram: "https://www.instagram.com/sunlightdetailing/",
  dm: "https://ig.me/m/sunlightdetailing",
  location: "Naples, FL",
} as const;
export const TEL = `tel:+1${BUSINESS.phone.replace(/\D/g, "")}`;

export const TZ = "America/New_York";
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

type Kind = "car" | "boat";

/** Size factors are samples for the demo; the business publishes "from" prices only. */
export const VEHICLE_SIZES = [
  { id: "coupe", name: "2 Door Coupe", note: "Sports cars & 2-doors", factor: 1 },
  { id: "sedan", name: "4 Door Sedan", note: "Sedans & hatchbacks", factor: 1 },
  { id: "suv", name: "5 Seater SUV", note: "Compact & mid-size SUVs", factor: 1.15 },
  { id: "suv-xl", name: "6+ Seater SUV", note: "3-row SUVs & minivans", factor: 1.25 },
  { id: "truck", name: "Truck", note: "Pickups, all cab sizes", factor: 1.3 },
  { id: "boat", name: "Boat", note: "At the dock or on a trailer", factor: 1 },
] as const;
export type VehicleSizeId = (typeof VEHICLE_SIZES)[number]["id"];
export const kindOf = (size: VehicleSizeId | null): Kind => (size === "boat" ? "boat" : "car");
export const vehicleSize = (id: VehicleSizeId) => VEHICLE_SIZES.find((v) => v.id === id)!;
export const sizedPrice = (price: number, size: VehicleSizeId) =>
  Math.round(price * vehicleSize(size).factor);

export interface Service {
  slug: string;
  kind: Kind;
  name: string;
  short: string;
  priceFrom: number;
  durationHours: number;
}
export const SERVICES: Service[] = [
  {
    slug: "full",
    kind: "car",
    name: "Full detail",
    short: "Interior and exterior in one visit.",
    priceFrom: 205,
    durationHours: 5,
  },
  {
    slug: "interior",
    kind: "car",
    name: "Interior detail",
    short: "Shampoo, leather, stains, odors and glass.",
    priceFrom: 120,
    durationHours: 3,
  },
  {
    slug: "exterior",
    kind: "car",
    name: "Exterior detail",
    short: "Hand wash, clay bar, wax or sealant, wheels.",
    priceFrom: 85,
    durationHours: 2,
  },
  {
    slug: "membership",
    kind: "car",
    name: "Membership visit",
    short: "Weekly, bi-weekly or monthly upkeep.",
    priceFrom: 50,
    durationHours: 1,
  },
  {
    slug: "boat",
    kind: "boat",
    name: "Full boat detail",
    short: "Salt removal, polish, marine wax, cabin and upholstery.",
    priceFrom: 200,
    durationHours: 5,
  },
];

export interface Addon {
  slug: string;
  kind: Kind;
  name: string;
  description: string;
  price: number;
  durationHours: number;
}
/** Sample prices: these jobs are on the business's service list without a price of their own. */
export const ADDONS: Addon[] = [
  ["engine", "car", "Engine bay cleaning", "Degreased, rinsed and dressed.", 45, 0.5],
  ["headlights", "car", "Headlight restoration", "Clears yellowed, hazy lenses.", 60, 0.75],
  ["clay", "car", "Clay bar treatment", "Lifts bonded grit before wax.", 40, 0.5],
  ["odor", "car", "Odor elimination", "For smoke, pets and spills.", 50, 0.5],
  ["teak", "boat", "Teak cleaning and brightening", "Brings grey teak back to color.", 90, 1],
  ["metal", "boat", "Metal polishing", "Rails, cleats and hardware.", 60, 0.75],
  ["nonskid", "boat", "Non-skid deep clean", "Scrubs grime out of the texture.", 70, 0.75],
  ["mildew", "boat", "Mold and mildew treatment", "Cushions, lockers and seams.", 65, 0.75],
].map(([slug, kind, name, description, price, durationHours]) => ({
  slug,
  kind,
  name,
  description,
  price,
  durationHours,
})) as Addon[];

export function bookingCart(serviceSlugs: string[], addonSlugs: string[], size: VehicleSizeId) {
  const services = SERVICES.filter((s) => serviceSlugs.includes(s.slug));
  const addons = ADDONS.filter((a) => addonSlugs.includes(a.slug));
  return {
    services,
    addons,
    price:
      services.reduce((t, s) => t + sizedPrice(s.priceFrom, size), 0) +
      addons.reduce((t, a) => t + a.price, 0),
    durationHours: [...services, ...addons].reduce((t, x) => t + x.durationHours, 0),
  };
}

/** A full detail already contains the interior and exterior, so picking one clears the other. */
export function toggleService(list: string[], slug: string) {
  if (list.includes(slug)) return list.filter((x) => x !== slug);
  const clash = slug === "full" ? ["interior", "exterior"] : slug === "boat" ? [] : ["full"];
  return [...list.filter((x) => !clash.includes(x)), slug];
}

const SLOTS = [
  ["7:00 AM", 7],
  ["10:00 AM", 10],
  ["1:00 PM", 13],
  ["4:00 PM", 16],
] as const;
const CLOSE_HOUR = 20;
/** Demo calendar: the same day always shows the same open times. Nothing is fetched. */
export function demoAvailability(date: string, durationHours: number) {
  const seed = Number(date.replace(/\D/g, "")) % 97;
  return SLOTS.map(([time, hour], i) => ({
    time,
    available: hour + durationHours <= CLOSE_HOUR && (seed * 7 + i * 5) % 4 !== 0,
  }));
}

/** Business-local "2026-01-31" + "10:00 AM" as a Date. */
export function localToDate(date: string, label: string) {
  const m = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(label);
  if (!m) throw new Error("Bad time");
  const hour = (Number(m[1]) % 12) + (m[3] === "PM" ? 12 : 0);
  const target = Date.parse(`${date}T${String(hour).padStart(2, "0")}:${m[2]}:00Z`);
  let t = target;
  for (let i = 0; i < 3; i++) {
    const shown = new Date(t).toLocaleString("sv-SE", { timeZone: TZ }).replace(" ", "T") + "Z";
    t += target - Date.parse(shown);
  }
  return new Date(t);
}
