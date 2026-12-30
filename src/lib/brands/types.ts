import type { AddonInfo, ServiceInfo } from "../knowledge";

/** SVG symbol in the logo sprite with its viewBox. Ink follows currentColor. */
type Mark = { id: string; viewBox: string };

export type Brand = {
  /** Matches VITE_BRAND and the data-brand attribute that scopes colour overrides in styles.css. */
  id: string;
  /** Business identity shown on the site, dashboard, auth screen and metadata. */
  productName: string;
  /** Agency providing the solution. */
  agencyName: string;
  /** Subtle footer attribution. */
  footerAttribution: string;
  tagline: string;
  positioning: string[];
  location: string;
  /** Published phone number, or null when the business only takes messages on Instagram. */
  phone: { display: string; tel: string } | null;
  instagram: { handle: string; url: string; dmUrl: string; avatar: string };
  cities: string[];
  logo: { sprite: string; emblem: Mark; wordmark: Mark | null; full: Mark };
  favicon: string;
  /** Pitch demo: keeps the site out of search results until the owner adopts it. */
  isConcept: boolean;
  /**
   * True: bookings are stored in Supabase and the account/admin areas are on.
   * False: no database. The booking flow writes a message the customer sends by Instagram DM.
   */
  hasBackend: boolean;
  /** How customers book. */
  bookingMethod: string;
  /** The business whose sample data fills the demo. */
  demoBusiness: { name: string; disclaimer: string };
  seo: { title: string; description: string; image: string };
  /** Header, menu and footer links to home page sections. */
  nav: { hash: string; label: string }[];
  hero: {
    lead: string;
    video: { wide: string; mobile: string };
    poster: { wide: string; mobile: string };
    /** Screens that get the mobile (vertical) clip. */
    mobileMedia: string;
  };
  footerLine: string;
  closing: { title: string; text: string };
  /** Only things the business says about itself; no counts or ratings we cannot back up. */
  ticker: string[];
  facts: { title: string; text: string }[];
  reels: { id: string; post: string; title: string; note: string }[];
  /** Where reel files live; "<id>" is replaced with the reel id. */
  reelFiles: { video: string; poster: string };
  /** Sample catalog, used when no database is connected. Prices are placeholders. */
  services: ServiceInfo[];
  /** Service photo by slug keyword; first hit wins. Names resolve through <Img>. */
  serviceImages: [RegExp, string][];
  serviceImageFallback: string;
  addons: AddonInfo[];
  faq: { q: string; a: string }[];
};
