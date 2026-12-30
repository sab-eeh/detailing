import type { Brand } from "./types";

const PHONE = "469-655-4407";
/** Cities the business has posted jobs from. */
const CITIES = ["Dallas", "Irving", "Plano", "Carrollton", "Little Elm", "Hurst", "Balch Springs"];

export const radiant: Brand = {
  id: "radiant",
  productName: "Radiant Rides",
  agencyName: "Operant Scale",
  footerAttribution: "Concept site by Operant Scale. Not yet the official Radiant Rides website.",
  tagline: "Where your car feels brand new again.",
  positioning: ["Interior", "Exterior", "Ceramic coating"],
  location: "Dallas-Fort Worth, TX",
  // Contact details as published on the business's own Instagram.
  phone: { display: PHONE, tel: "+14696554407" },
  instagram: {
    handle: "radiantrides2025",
    url: "https://www.instagram.com/radiantrides2025/",
    dmUrl: "https://ig.me/m/radiantrides2025",
    avatar: "/brand/instagram-avatar.webp",
  },
  cities: CITIES,
  logo: {
    sprite: "/brand/radiant-rides.svg",
    emblem: { id: "emblem", viewBox: "0 0 386 188" },
    wordmark: { id: "wordmark", viewBox: "0 0 404 48" },
    full: { id: "logo", viewBox: "0 0 416 268" },
  },
  favicon: "/favicon.svg",
  isConcept: true,
  hasBackend: true,
  bookingMethod: "Book online",
  demoBusiness: {
    name: "Radiant Rides",
    disclaimer: "Workspace sample data is fictional and used for product demonstration.",
  },
  seo: {
    title: "Radiant Rides Auto Detailing | Dallas-Fort Worth, TX",
    description:
      "Where your car feels brand new again. Mobile and drop-off interior, exterior and ceramic detailing in Dallas-Fort Worth, TX.",
    image: "/images/hero-foam.webp",
  },
  nav: [
    { hash: "reels", label: "Reels" },
    { hash: "services", label: "Services" },
    { hash: "faq", label: "FAQ" },
  ],
  hero: {
    lead: "Interior, exterior and ceramic coating across Dallas-Fort Worth. We come to you, or you drop it off.",
    video: { wide: "/videos/hero-foam-1080.mp4", mobile: "/videos/hero-foam-mobile.mp4" },
    poster: { wide: "/images/hero-foam.webp", mobile: "/images/hero-foam-mobile.webp" },
    mobileMedia: "(max-width: 767px)",
  },
  footerLine:
    "Where your car feels brand new again. Mobile and drop-off detailing, booked online or by text.",
  closing: {
    title: "Send a photo, get a price.",
    text: "Text a few pictures with your year, make, model and ZIP code. Or pick a time online now.",
  },
  ticker: [
    "Ceramic coating",
    "Paint correction",
    "Interior detailing",
    "Exterior detailing",
    "Swirl removal",
    "Stain removal",
  ],
  facts: [
    { title: "Mobile or drop-off", text: "We drive to your home or work, or you bring it to us." },
    { title: "3-year ceramic", text: "Coatings that hold their gloss long after the first wash." },
    {
      title: "All across DFW",
      text: `${CITIES.slice(0, -1).join(", ")}, ${CITIES.at(-1)} and nearby.`,
    },
    { title: "English y español", text: "Call, text or DM in either one. Hablamos español." },
  ],
  reels: [
    {
      id: "escalade",
      post: "https://www.instagram.com/reel/DhiQgi9TWl9/",
      title: "Black Escalade, swirls out",
      note: "Paint corrected, then sealed with a 3-year ceramic coating",
    },
    {
      id: "camry",
      post: "https://www.instagram.com/reel/DhSymUzz9_6/",
      title: "Camry stain rescue",
      note: "Deep cleaned in Irving, ready to sell",
    },
    {
      id: "truck",
      post: "https://www.instagram.com/reel/DhfmY05zgXb/",
      title: "Trail Boss after a road trip",
      note: "Washed, inspected and polished in the driveway",
    },
    {
      id: "vitos",
      post: "https://www.instagram.com/reel/DhatX60znPA/",
      title: "Vito's Pizzeria van",
      note: "A working van in Irving, floor to foam",
    },
    {
      id: "elm",
      post: "https://www.instagram.com/reel/DhQWlRgTQth/",
      title: "Family SUV in Little Elm",
      note: "Kids, pets and daily driving, cleaned up at home",
    },
    {
      id: "worktruck",
      post: "https://www.instagram.com/reel/DhItk97T7Yw/",
      title: "Work truck reset",
      note: "A landscaping crew's truck, detailed in Hurst",
    },
  ],
  reelFiles: { video: "/videos/reel-<id>.mp4", poster: "/images/reel-<id>.webp" },
  services: [
    {
      slug: "full-detail",
      name: "Full Detail",
      short: "Complete interior and exterior reset for daily drivers and weekend cars.",
      description:
        "A meticulous top-to-bottom detail: hand wash, decontamination, machine-applied sealant, and a full interior deep clean with steam and leather care.",
      ideal:
        "Owners who want their vehicle back to showroom condition before a sale, trip, or season change.",
      includes: [
        "Two-bucket hand wash and foam pre-soak",
        "Iron and tar decontamination",
        "Clay bar treatment",
        "6-month paint sealant",
        "Interior vacuum, steam and shampoo",
        "Leather clean and condition",
        "Glass, trim and tire dressing",
      ],
      durationHours: 4,
      priceFrom: 349,
      priceTo: 549,
    },
    {
      slug: "ceramic-coating",
      name: "Ceramic Coating",
      short: "Multi-year gloss and protection bonded to your paint.",
      description:
        "Professional-grade ceramic coating applied after full paint preparation. Delivers deep gloss, hydrophobic protection and easier maintenance for years.",
      ideal:
        "Owners of new or well-kept vehicles who want long-term protection and less time washing.",
      includes: [
        "Paint preparation",
        "Surface decontamination",
        "Paint correction where required",
        "Ceramic coating application",
        "Wheel faces and glass coating",
        "Final inspection",
      ],
      durationHours: 6,
      priceFrom: 899,
      priceTo: 2400,
    },
    {
      slug: "paint-correction",
      name: "Paint Correction",
      short: "Remove swirls, haze and light scratches with machine polishing.",
      description:
        "Single- or multi-stage machine polishing to restore clarity and depth. Every vehicle is paint-depth measured before correction begins.",
      ideal:
        "Dark-colored vehicles with visible swirl marks, or anyone preparing for ceramic coating.",
      includes: [
        "Paint depth measurement",
        "Test spot to set the process",
        "One- to three-stage machine polish",
        "Panel wipe and inspection",
        "Sealant top coat",
      ],
      durationHours: 8,
      priceFrom: 499,
      priceTo: 1500,
    },
    {
      slug: "paint-protection-film",
      name: "Paint Protection Film",
      short: "Self-healing film against rock chips and road debris.",
      description:
        "Precision-cut, self-healing urethane film installed on high-impact areas or the full vehicle. Nearly invisible and backed by manufacturer warranty.",
      ideal: "Performance and highway-driven vehicles exposed to rock chips.",
      includes: [
        "Front-end or full-body coverage options",
        "Computer-cut patterns",
        "Wrapped edges where possible",
        "Self-healing top coat",
        "Post-install inspection",
      ],
      durationHours: 12,
      priceFrom: 1800,
      priceTo: 6500,
    },
    {
      slug: "interior-detail",
      name: "Interior Detail",
      short: "Deep clean and protection for every interior surface.",
      description:
        "Steam cleaning, extraction, and conditioning for seats, carpets, and trim. Ideal for family vehicles and lease returns.",
      ideal: "Families, pet owners, and lease returns.",
      includes: [
        "Full vacuum and compressed-air blowout",
        "Steam clean of vents and crevices",
        "Carpet and seat extraction",
        "Leather clean and condition",
        "Interior UV protectant",
        "Odor treatment",
      ],
      durationHours: 3,
      priceFrom: 199,
      priceTo: 349,
    },
    {
      slug: "maintenance-detail",
      name: "Maintenance Detail",
      short: "Keep coated and protected vehicles looking new.",
      description:
        "A safe maintenance wash and refresh designed for vehicles that already have coating or PPF. Recommended every 4–6 weeks.",
      ideal: "Existing ceramic coating and PPF customers.",
      includes: [
        "pH-neutral hand wash",
        "Coating-safe decontamination",
        "Ceramic booster top-up",
        "Quick interior refresh",
        "Wheel and tire clean",
      ],
      durationHours: 2,
      priceFrom: 129,
      priceTo: 199,
    },
    {
      slug: "fleet-detailing",
      name: "Fleet / Commercial Detailing",
      short: "Scheduled detailing for company vehicles and dealer inventory.",
      description:
        "Recurring on-site detailing for fleets, dealerships, and commercial vehicles with consolidated invoicing.",
      ideal: "Dealerships, property managers, and service companies with 5+ vehicles.",
      includes: [
        "On-site service",
        "Recurring schedule",
        "Per-vehicle condition notes",
        "Consolidated monthly invoicing",
      ],
      durationHours: 2,
      priceFrom: 79,
      priceTo: 149,
    },
  ],
  // Stills from Radiant Rides' own reels.
  serviceImages: [
    [/ceramic|coating/, "detail-ceramic"],
    [/correction|polish/, "detail-polish"],
    [/film|ppf|protection/, "detail-film"],
    [/interior|odor|odour|upholstery/, "detail-interior"],
    [/maintenance/, "detail-maintenance"],
    [/express|wash/, "detail-wash"],
    [/fleet/, "detail-fleet"],
    [/executive|full|premium/, "detail-full"],
  ],
  serviceImageFallback: "detail-full",
  addons: [
    {
      slug: "engine-bay",
      name: "Engine bay detail",
      description: "Degrease, steam and dress the engine bay.",
      price: 79,
      durationHours: 0.5,
    },
    {
      slug: "headlight-restoration",
      name: "Headlight restoration",
      description: "Remove haze and yellowing, then UV-seal.",
      price: 99,
      durationHours: 0.5,
    },
    {
      slug: "pet-hair-removal",
      name: "Pet hair removal",
      description: "Extra extraction for embedded pet hair.",
      price: 59,
      durationHours: 0.5,
    },
    {
      slug: "odor-treatment",
      name: "Odor treatment",
      description: "Ozone treatment for smoke and lingering odors.",
      price: 89,
      durationHours: 0.5,
    },
    {
      slug: "glass-coating",
      name: "Glass coating",
      description: "Hydrophobic coating on all exterior glass.",
      price: 69,
      durationHours: 0.5,
    },
    {
      slug: "wheel-off-coating",
      name: "Wheels-off ceramic coating",
      description: "Wheels removed and coated inside and out.",
      price: 249,
      durationHours: 1,
    },
  ],
  faq: [
    {
      q: "Do you come to me?",
      a: `Yes. We detail at your home or workplace across Dallas-Fort Worth, including ${CITIES.join(", ")}. You can also drop your car off.`,
    },
    {
      q: "How do I get an exact price?",
      a: `Text photos to ${PHONE} with the year, make, model and your ZIP code. Size and condition decide the final price.`,
    },
    {
      q: "How long does ceramic coating last?",
      a: "We offer a 3-year ceramic coating. Regular maintenance washes help it keep its gloss.",
    },
    {
      q: "Do I need paint correction before ceramic coating?",
      a: "A coating locks in whatever is underneath, so swirls and haze should come out first. We check the paint and only recommend correction when it needs it.",
    },
    {
      q: "How should I prepare my vehicle?",
      a: "Take personal items out of the cabin and trunk. No need to wash it first.",
    },
    {
      q: "¿Hablan español?",
      a: "Sí. Llámanos, mándanos un texto o escríbenos por Instagram en español.",
    },
  ],
};
