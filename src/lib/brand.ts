/**
 * Central branding configuration.
 *
 * White-label onboarding: change these values to rebrand the platform — no other
 * code should need to change.
 */
export const BRAND = {
  /** Business identity shown on the site, dashboard, auth screen and metadata. */
  productName: "Detailing",
  /** Agency providing the solution. */
  agencyName: "Operant Scale",
  /** Subtle footer attribution. */
  footerAttribution: "Detailing",
  tagline: "Making every ride look its best.",
  positioning: ["Quick", "Affordable", "Quality Results"],
  location: "Your City",
  /** Google Business Profile shown in the home page review sections. Replace with the real place. */
  google: {
    rating: 5.0,
    reviewCount: 214,
    reviewsUrl: "https://www.google.com/maps",
    writeReviewUrl: "https://www.google.com/maps",
  },
  /** How customers book. */
  bookingMethod: "Book online",
  /** The business whose sample data fills the demo. */
  demoBusiness: {
    name: "Detailing",
    disclaimer: "Detailing sample data is fictional and used for product demonstration.",
  },
} as const;

/**
 * The client whose landing page is served at "/" on this branch.
 *
 * Everything here comes from the business's own Instagram, Canva page and Google
 * listing. Prices are deliberately absent: none are published.
 */
export const CLIENT = {
  name: "Radiant Rides",
  fullName: "Radiant Rides Auto Detailing",
  siteUrl: "https://radiant-rides-detailing.vercel.app",
  phone: "(469) 655-4407",
  phoneE164: "+14696554407",
  instagram: { handle: "radiantrides2025", url: "https://www.instagram.com/radiantrides2025/" },
  tiktokUrl: "https://www.tiktok.com/@radiantrides4",
  facebookUrl: "https://www.facebook.com/share/19cLMoKBYw/",
  google: { rating: "5.0", reviewCount: 18, url: "https://share.google/xKVqAL0FNeOiPy4ok" },
  hours: [
    { days: "Monday to Friday", time: "7 am to 8:30 pm" },
    { days: "Saturday", time: "8 am to 6 pm" },
    { days: "Sunday", time: "9 am to 2 pm" },
  ],
  areas: [
    "Dallas",
    "Irving",
    "Las Colinas",
    "Plano",
    "Carrollton",
    "Little Elm",
    "Hurst",
    "Balch Springs",
    "Seagoville",
  ],
} as const;
