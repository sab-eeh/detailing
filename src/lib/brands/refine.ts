import type { Brand } from "./types";

const ASSETS = "/brands/refine";

/**
 * Refine Detail, Aubrey TX. Every fact here comes from @refinedetailtexas. They publish no phone,
 * email or street address (the address goes out by DM), so contact runs through Instagram.
 * Not related to Refine Detailing in Spring/Houston or Refined Detailing in Colleyville.
 */
export const refine: Brand = {
  id: "refine",
  productName: "Refine Detail",
  agencyName: "Operant Scale",
  footerAttribution: "Concept site by Operant Scale. Not yet the official Refine Detail website.",
  tagline: "Driven by perfection.",
  positioning: ["Paint protection film", "Wraps", "Ceramic coating", "Detailing"],
  location: "Aubrey, TX",
  phone: null,
  instagram: {
    handle: "refinedetailtexas",
    url: "https://www.instagram.com/refinedetailtexas/",
    dmUrl: "https://ig.me/m/refinedetailtexas",
    avatar: `${ASSETS}/avatar.webp`,
  },
  cities: ["Aubrey"],
  logo: {
    sprite: `${ASSETS}/logo.svg`,
    emblem: { id: "emblem", viewBox: "0 0 250 196" },
    wordmark: null,
    full: { id: "logo", viewBox: "0 0 1320 323" },
  },
  favicon: `${ASSETS}/favicon.svg`,
  isConcept: true,
  hasBackend: false,
  bookingMethod: "Book by Instagram DM",
  demoBusiness: {
    name: "Refine Detail",
    disclaimer: "Workspace sample data is fictional and used for product demonstration.",
  },
  seo: {
    title: "Refine Detail | PPF, Wraps, Ceramic and Detailing in Aubrey, TX",
    description:
      "Driven by perfection. Paint protection film, vinyl wraps, ceramic coating, paint correction and detailing in Aubrey, Texas.",
    image: `${ASSETS}/shop.webp`,
  },
  nav: [
    { hash: "about", label: "About" },
    { hash: "services", label: "Services" },
    { hash: "faq", label: "FAQ" },
    { hash: "contact", label: "Contact" },
  ],
  hero: {
    lead: "Paint protection film, wraps, ceramic and detailing in Aubrey, Texas. Professional results without premium prices.",
    video: { wide: `${ASSETS}/hero-wide.mp4`, mobile: `${ASSETS}/hero-mobile.mp4` },
    poster: { wide: `${ASSETS}/hero-wide.webp`, mobile: `${ASSETS}/hero-mobile.webp` },
    // The wide film would lose most of the car on an upright tablet.
    mobileMedia: "(max-width: 767px), (orientation: portrait)",
  },
  footerLine: "Paint protection film, wraps, ceramic and detailing in Aubrey, Texas.",
  closing: {
    title: "Send a photo, get a price.",
    text: "Message a few pictures with your year, make and model. Or build your request online now.",
  },
  ticker: [
    "Paint protection film",
    "Color change",
    "Vinyl wrap",
    "Ceramic coating",
    "Paint correction",
    "Detailing",
    "Custom stripes",
    "Chrome delete",
  ],
  facts: [
    { title: "8 years in", text: "Eight years in the industry, now in a shop of our own." },
    { title: "2,000 sq ft shop", text: "A new indoor space in Aubrey, open since November 2026." },
    {
      title: "All in one place",
      text: "Film, vinyl, ceramic, correction and detailing under one roof.",
    },
    { title: "Car, truck or bike", text: "Daily drivers, work trucks, track cars and exotics." },
  ],
  reels: [
    {
      id: "darkhorse",
      post: "https://www.instagram.com/reel/Dg06ZD-g9zo/",
      title: "2027 Dark Horse",
      note: "Paint protection film on a track pack Mustang",
    },
    {
      id: "recap",
      post: "https://www.instagram.com/reel/DhG71OFgjuz/",
      title: "First week at the shop",
      note: "A Lamborghini, a Mustang and a Colorado",
    },
    {
      id: "cyberbeast",
      post: "https://www.instagram.com/reel/Dfky8_6PEQz/",
      title: "CyberBeast, new color",
      note: "Full color change film, then ceramic on body and glass",
    },
    {
      id: "opening",
      post: "https://www.instagram.com/reel/DhdwTMWyZn5/",
      title: "Inside Refine",
      note: "Cars, bikes and foam at the new shop in Aubrey",
    },
    {
      id: "bimmer",
      post: "https://www.instagram.com/reel/Dg8ucIIt6cc/",
      title: "BMW F32, blacked out",
      note: "Grille, chrome delete and spoiler. Filmed by @slow.b48_",
    },
    {
      id: "colorado",
      post: "https://www.instagram.com/reel/Dhkx_1jJsSc/",
      title: "Colorado headlights",
      note: "Darker headlights on a daily truck. Filmed by @skinjogger",
    },
  ],
  reelFiles: { video: `${ASSETS}/reel-<id>.mp4`, poster: `${ASSETS}/reel-<id>.webp` },
  services: [
    {
      slug: "paint-protection-film",
      name: "Paint Protection Film",
      short: "A clear layer that takes the rock chips so your paint doesn't.",
      description:
        "Clear film over the front end, the track-exposed panels or the whole car. It takes the chips and scuffs instead of your paint.",
      ideal: "New cars, track cars and highway miles.",
      includes: ["Paint cleaned and prepped", "Partial or full coverage", "Final inspection"],
      durationHours: 8,
      priceFrom: 1800,
      priceTo: 6500,
    },
    {
      slug: "color-change-wrap",
      name: "Color Change and Wraps",
      short: "A new color in film or vinyl, from custom stripes to the full car.",
      description:
        "Full color change film, vinyl wraps and custom stripes. The paint underneath stays as it was.",
      ideal: "Anyone who wants a new look without paint.",
      includes: ["Surface prep", "Film or vinyl", "Stripes and accents on request"],
      durationHours: 8,
      priceFrom: 2500,
      priceTo: 6500,
    },
    {
      slug: "ceramic-coating",
      name: "Ceramic Coating",
      short: "Deep gloss, easier washes. For paint, film and glass.",
      description:
        "A ceramic layer over paint, film or glass that adds gloss and helps water and dirt slide off.",
      ideal: "Fresh paint, fresh film, or right after a correction.",
      includes: ["Decontamination wash", "Surface prep", "Coating on body or body and glass"],
      durationHours: 8,
      priceFrom: 899,
      priceTo: 2400,
    },
    {
      slug: "paint-correction",
      name: "Paint Correction",
      short: "Machine polishing that takes out swirls, haze and light scratches.",
      description: "Machine polishing to bring back clarity and depth before film or ceramic.",
      ideal: "Dark paint with visible swirls.",
      includes: ["Paint inspection", "Machine polish", "Panel wipe and final check"],
      durationHours: 8,
      priceFrom: 499,
      priceTo: 1500,
    },
    {
      slug: "full-detail",
      name: "Full Detail",
      short: "Foam, hand wash and a proper interior clean, seats to door jambs.",
      description: "Inside and out: foam wash, wheels, glass, and a full interior clean.",
      ideal: "Daily drivers and cars headed to a show or a sale.",
      includes: ["Foam and hand wash", "Wheels and glass", "Interior clean"],
      durationHours: 4,
      priceFrom: 299,
      priceTo: 499,
    },
    {
      slug: "cosmetic-accents",
      name: "Cosmetic Extras",
      short: "Chrome delete, grilles, spoilers and darker headlights.",
      description: "The small changes that finish the look: trim, grilles, spoilers and lights.",
      ideal: "Builds that need the finishing touches.",
      includes: ["Chrome delete", "Grille and spoiler installs", "Headlight tint"],
      durationHours: 3,
      priceFrom: 149,
      priceTo: 899,
    },
  ],
  // Photos from the shop's own Instagram posts.
  serviceImages: [
    [/film|ppf/, `${ASSETS}/film`],
    [/wrap|color/, `${ASSETS}/wrap`],
    [/ceramic/, `${ASSETS}/ceramic`],
    [/correction/, `${ASSETS}/correction`],
    [/cosmetic/, `${ASSETS}/accents`],
  ],
  serviceImageFallback: `${ASSETS}/full`,
  addons: [
    {
      slug: "headlight-tint",
      name: "Headlight tint",
      description: "Smoked film over the headlights.",
      price: 149,
      durationHours: 1,
    },
    {
      slug: "chrome-delete",
      name: "Chrome delete",
      description: "Window trim and badges wrapped in black.",
      price: 299,
      durationHours: 2,
    },
    {
      slug: "glass-ceramic",
      name: "Ceramic on glass",
      description: "Coating on all exterior glass.",
      price: 99,
      durationHours: 1,
    },
    {
      slug: "interior-deep-clean",
      name: "Interior deep clean",
      description: "Seats, carpets, trim and vents.",
      price: 149,
      durationHours: 2,
    },
  ],
  faq: [
    {
      q: "Where is the shop?",
      a: "Aubrey, Texas. Message @refinedetailtexas and we'll send you the address.",
    },
    {
      q: "How do I get an exact price?",
      a: "Message photos with the year, make and model, and tell us what you want done. Size, coverage and paint condition decide the final price.",
    },
    {
      q: "Film or ceramic: which one do I need?",
      a: "Film is a physical layer that takes rock chips and scuffs. Ceramic is a thin coating for gloss and easier washing, and it won't stop chips. Plenty of cars get film first, then ceramic on top.",
    },
    {
      q: "Can you change the color of my car?",
      a: "Yes, with color change film or vinyl. We covered a whole CyberBeast in color change film, then added ceramic on the body and glass.",
    },
    {
      q: "Do I need paint correction first?",
      a: "Film and ceramic lock in whatever is underneath, so swirls and haze should come out first. If your paint is already clean, you can skip it.",
    },
    {
      q: "Do you work on trucks and bikes?",
      a: "Yes. Cars, trucks and bikes are all welcome. For a bike, message us directly and we'll price it.",
    },
  ],
};
