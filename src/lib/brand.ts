/**
 * Central branding configuration.
 *
 * White-label onboarding: change these values to rebrand the platform — no other
 * code should need to change.
 */
export const BRAND = {
  /** Business identity shown on the site, dashboard, auth screen and metadata. */
  productName: "Radiant Rides",
  /** Agency providing the solution. */
  agencyName: "Operant Scale",
  /** Subtle footer attribution. */
  footerAttribution: "Concept site by Operant Scale. Not yet the official Radiant Rides website.",
  tagline: "Where your car feels brand new again.",
  positioning: ["Interior", "Exterior", "Ceramic coating"],
  location: "Dallas-Fort Worth, TX",
  /** Contact details as published on the business's own Instagram. */
  phone: { display: "469-655-4407", tel: "+14696554407" },
  instagram: {
    handle: "radiantrides2025",
    url: "https://www.instagram.com/radiantrides2025/",
    dmUrl: "https://ig.me/m/radiantrides2025",
    avatar: "/brand/instagram-avatar.webp",
  },
  /** Cities the business has posted jobs from. */
  cities: ["Dallas", "Irving", "Plano", "Carrollton", "Little Elm", "Hurst", "Balch Springs"],
  /** SVG sprite with #emblem, #wordmark and #logo; ink follows currentColor. */
  logoSprite: "/brand/radiant-rides.svg",
  /** Pitch demo: keeps the site out of search results until the owner adopts it. */
  isConcept: true,
  /** How customers book. */
  bookingMethod: "Book online",
  /** The business whose sample data fills the demo. */
  demoBusiness: {
    name: "Radiant Rides",
    disclaimer: "Workspace sample data is fictional and used for product demonstration.",
  },
} as const;

export const SMS_HREF = `sms:${BRAND.phone.tel}`;
export const TEL_HREF = `tel:${BRAND.phone.tel}`;
