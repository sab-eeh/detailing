/**
 * Central branding configuration.
 *
 * White-label onboarding: change these values (and the logo files in
 * public/brand/) to rebrand the platform — no other code should need to change.
 */
export const BRAND = {
  /** Business identity shown on the site, dashboard, auth screen and metadata. */
  productName: "Vincent On Point Detailing",
  /** Short name for tight spaces (SMS, calendar titles). */
  shortName: "Vincent On Point",
  /** Agency providing the solution. */
  agencyName: "Operant Scale",
  /** Subtle footer attribution. */
  footerAttribution: "Vincent On Point Detailing",
  tagline: "We don't cut corners. We clean them.",
  positioning: ["Mobile service", "Quality work you can see"],
  location: "Orange County, CA",
  /** Mobile service: we come to the customer. */
  serviceModel: "Mobile detailing — we come to your home or work",
  /** Public demo URL (Vercel). Used for canonical links and share previews. */
  siteUrl: "https://vincent-on-point-detailing.vercel.app",
  instagram: {
    handle: "@vincentonpointdetailing",
    url: "https://www.instagram.com/vincentonpointdetailing/",
    /**
     * Featured posts (shortcodes from instagram.com/p/<code>), shown as official embeds.
     * Empty: the section shows a follow card instead. Add shortcodes once chosen with the owner.
     */
    featuredPosts: [] as { code: string; label: string }[],
  },
  threads: {
    handle: "@vincentonpointdetailing",
    url: "https://www.threads.net/@vincentonpointdetailing",
  },
  /** How customers book. */
  bookingMethod: "DM to book",
  logo: {
    full: "/brand/vincent-logo.webp",
    fullSmall: "/brand/vincent-logo-640.webp",
    wordmark: "/brand/vincent-wordmark.webp",
    mark: "/brand/vincent-mark.png",
    og: "/brand/vincent-og.jpg",
  },
  /** The business whose sample data fills the demo. */
  demoBusiness: {
    name: "Vincent On Point Detailing",
    disclaimer:
      "Vincent On Point Detailing sample data is fictional and used for product demonstration.",
  },
} as const;
