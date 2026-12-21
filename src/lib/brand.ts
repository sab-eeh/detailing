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
