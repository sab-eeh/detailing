/**
 * Central branding configuration.
 *
 * White-label onboarding: change these values to rebrand the platform — no other
 * code should need to change.
 */
export const BRAND = {
  /** Business identity shown on the site, dashboard, auth screen and metadata. */
  productName: "Demo Detailing",
  /** Agency providing the solution. */
  agencyName: "Operant Scale",
  /** Subtle footer attribution. */
  footerAttribution: "Demo Detailing",
  tagline: "Making every ride look its best.",
  positioning: ["Quick", "Affordable", "Quality Results"],
  location: "Your City",
  /** How customers book. */
  bookingMethod: "Book online",
  /** The business whose sample data fills the demo. */
  demoBusiness: {
    name: "Demo Detailing",
    disclaimer: "Demo Detailing sample data is fictional and used for product demonstration.",
  },
} as const;
