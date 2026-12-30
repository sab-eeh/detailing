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
  /** wa.me number, when the business takes bookings on WhatsApp. Wins over SMS and Instagram. */
  whatsapp?: string;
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
  /** The business drives to the customer, so booking copy says "visit" instead of "drop-off". */
  comesToYou?: boolean;
  /** Extra Google Fonts stylesheet, used by the brand's overrides in styles.css. */
  fontCss?: string;
  /** Theme for first-time visitors; dark when unset. */
  defaultTheme?: "light" | "dark";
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
  /**
   * Replaces the hero film with a car visitors wipe clean: two cut-outs of the same car from the
   * same angle, the foamed one drawn on a canvas over the clean one.
   */
  foam?: {
    clean: string;
    foamed: string;
    /** Glove and cloth that follow the pointer. */
    hand: string;
    alt: string;
    /** Logo lettering behind the car. */
    word: Mark;
  };
  footerLine: string;
  closing: { title: string; text: string };
  /** Only things the business says about itself; no counts or ratings we cannot back up. */
  ticker: string[];
  facts: { title: string; text: string }[];
  /** Public reviews, quoted word for word, with a link so anyone can check them. */
  reviews?: {
    summary: string;
    url: string;
    lead: { quote: string; name: string };
    more: { quote: string; name: string }[];
  };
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
