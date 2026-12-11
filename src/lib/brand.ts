/**
 * Central branding configuration.
 *
 * White-label onboarding: change these values (and the logo files in
 * public/brand/) to rebrand the platform — no other code should need to change.
 */
export const BRAND = {
  /** Business identity shown on the site, dashboard, auth screen and metadata. */
  productName: "Kadin Street Detail",
  /** Agency providing the solution. */
  agencyName: "Operant Scale",
  /** Subtle footer attribution. */
  footerAttribution: "Kadin Street Detail",
  tagline: "Making every ride look its best.",
  positioning: ["Quick", "Affordable", "Quality Results"],
  location: "San Antonio, TX",
  instagram: {
    handle: "@kadin_streetdetail",
    url: "https://www.instagram.com/kadin_streetdetail/",
    /** Featured posts (shortcodes from instagram.com/p/<code>), shown as official embeds. */
    featuredPosts: [
      { code: "DgnfEvdxG-z", label: "#1 detailer in SATX — DM to book" },
      { code: "DcHPv7Co73X", label: "Seat deep clean — dirt out" },
      { code: "DgLr9gLIHVv", label: "DM to book today" },
    ],
  },
  /** How customers book. */
  bookingMethod: "DM to book",
  logo: {
    full: "/brand/kadin-logo.webp",
    fullSmall: "/brand/kadin-logo-640.webp",
    wordmark: "/brand/kadin-wordmark.webp",
    mark: "/brand/kadin-mark.png",
    og: "/brand/kadin-og.jpg",
  },
  /** Show the demo-mode indicator in the dashboard header. */
  demoMode: true,
  /** The business whose sample data fills the demo. */
  demoBusiness: {
    name: "Kadin Street Detail",
    disclaimer: "Kadin Street Detail sample data is fictional and used for product demonstration.",
  },
} as const;
