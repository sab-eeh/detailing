import type { Brand } from "./types";

const ASSETS = "/brands/nissi";

/**
 * Nissi Luxury Auto Detailing, Miami FL. Facts come from @nissiluxury, their Linktree and their
 * Google listing. Their Linktree shows two numbers one digit apart: 645-217-1436 is the one behind
 * the booking button and on Google, so that is the one used here.
 */
export const nissi: Brand = {
  id: "nissi",
  productName: "Nissi Luxury",
  agencyName: "Operant Scale",
  footerAttribution: "Concept site by Operant Scale. Not yet the official Nissi Luxury website.",
  tagline: "Luxury care for luxury cars.",
  positioning: ["Full detailing", "Paint correction", "Ceramic coating", "Mobile"],
  location: "Miami, FL and surrounding areas",
  phone: { display: "(645) 217-1436", tel: "+16452171436" },
  whatsapp: "16452171436",
  instagram: {
    handle: "nissiluxury",
    url: "https://www.instagram.com/nissiluxury/",
    dmUrl: "https://ig.me/m/nissiluxury",
    avatar: `${ASSETS}/avatar.webp`,
  },
  cities: ["Miami"],
  logo: {
    sprite: `${ASSETS}/logo.svg`,
    emblem: { id: "emblem", viewBox: "0 0 1000 480" },
    wordmark: null,
    full: { id: "logo", viewBox: "0 0 1070 230" },
  },
  favicon: `${ASSETS}/favicon.svg`,
  isConcept: true,
  hasBackend: false,
  comesToYou: true,
  fontCss: "https://fonts.googleapis.com/css2?family=Marcellus&display=swap",
  defaultTheme: "light",
  bookingMethod: "Book on WhatsApp",
  demoBusiness: {
    name: "Nissi Luxury",
    disclaimer: "Workspace sample data is fictional and used for product demonstration.",
  },
  seo: {
    title: "Nissi Luxury Auto Detailing | Mobile Detailing in Miami, FL",
    description:
      "Luxury care for luxury cars. Full detailing, paint correction and ceramic coating at your home in Miami and surrounding areas. Book on WhatsApp.",
    image: `${ASSETS}/share.webp`,
  },
  nav: [
    { hash: "about", label: "About" },
    { hash: "services", label: "Services" },
    { hash: "faq", label: "FAQ" },
    { hash: "contact", label: "Contact" },
  ],
  hero: {
    lead: "Full detailing at your home, in Miami and nearby. We bring the water, the power and the patience.",
    video: { wide: `${ASSETS}/reel-gts.mp4`, mobile: `${ASSETS}/reel-gts.mp4` },
    poster: { wide: `${ASSETS}/reel-gts.webp`, mobile: `${ASSETS}/reel-gts.webp` },
    mobileMedia: "(max-width: 767px)",
  },
  foam: {
    clean: `${ASSETS}/car-clean`,
    foamed: `${ASSETS}/car-foam`,
    hand: `${ASSETS}/hand.webp`,
    alt: "Turquoise Porsche 911 Carrera 4 GTS after a full detail by Nissi Luxury",
    word: { id: "word", viewBox: "0 0 420 116" },
  },
  footerLine: "Mobile detailing, paint correction and ceramic coating in Miami, Florida.",
  closing: {
    title: "Your driveway. Our work.",
    text: "Tell us the car and the day on WhatsApp. We come to you, 6 am to 7 pm, every day of the week.",
  },
  ticker: [
    "Full detailing",
    "Interior detailing",
    "Exterior detailing",
    "Paint correction",
    "Ceramic coating",
    "Deep wheel cleaning",
    "Seat shampoo",
    "Carpet extraction",
  ],
  facts: [
    { title: "5.0 on Google", text: "Eleven reviews, all five stars, as of December 2026." },
    { title: "We come to you", text: "At your home, in Miami and the surrounding areas." },
    { title: "Fully equipped", text: "Our own water and power, so your driveway is all we need." },
    { title: "Open every day", text: "6 am to 7 pm, Monday to Sunday." },
  ],
  reviews: {
    summary: "5.0 from 11 Google reviews",
    url: "https://www.google.com/maps/place/?q=place_id:ChIJMSW79kK_c6kRioliXHdX2L4",
    lead: {
      quote:
        "He didn’t miss anything ! From the AC vents to the cup holders to the seat belt to every inch of the tire.",
      name: "Luanna S.",
    },
    more: [
      {
        quote:
          "It’s so convenient that they come right to my home and bring all their own water and equipment, making the whole process completely stress-free.",
        name: "Roxie M.",
      },
      {
        quote:
          "The interior came out much cleaner than I expected, and the exterior looked great as well. You can tell they take their time and care about the result",
        name: "Jesus B.",
      },
      {
        quote:
          "Came to my house on the time that was agreed upon. The car was left unbelievably clean.",
        name: "flexpay usa",
      },
    ],
  },
  reels: [
    {
      id: "gts",
      post: "https://www.instagram.com/reel/DfkdEdCxqOv/",
      title: "Porsche 911 Carrera 4 GTS",
      note: "Full detail, inside and out, in the owner's driveway",
    },
    {
      id: "cle",
      post: "https://www.instagram.com/reel/Dfm-Gwlhf3D/",
      title: "Mercedes-AMG CLE 53",
      note: "Full detail on matte paint with yellow accents",
    },
    {
      id: "corvette",
      post: "https://www.instagram.com/reel/DgvWkdETOE-/",
      title: "Chevrolet Corvette",
      note: "White outside, red leather inside, both done at home",
    },
    {
      id: "bentley",
      post: "https://www.instagram.com/reel/DhbLHSQsrT2/",
      title: "Bentley",
      note: "Wheels, cream leather and a slow finish",
    },
    {
      id: "range",
      post: "https://www.instagram.com/reel/DdxEQrQJT3m/",
      title: "Range Rover",
      note: "Every button, seam and spoke",
    },
    {
      id: "cadillac",
      post: "https://www.instagram.com/reel/Dgac92UBqqX/",
      title: "Cadillac",
      note: "Black paint, foamed and dried by hand",
    },
    {
      id: "interior",
      post: "https://www.instagram.com/reel/DeMqNLjx_9J/",
      title: "Mercedes interior",
      note: "Our most watched reel: over 240,000 views",
    },
  ],
  reelFiles: { video: `${ASSETS}/reel-<id>.mp4`, poster: `${ASSETS}/reel-<id>.webp` },
  services: [
    {
      slug: "full-detail",
      name: "Full Detail",
      short: "Everything, inside and out.",
      description: "Foam, hand wash, wheels and glass, then the whole interior by brush and cloth.",
      ideal: "A complete reset for any car you care about.",
      includes: ["Foam and hand wash", "Wheels, tires and glass", "Full interior detail"],
      durationHours: 4,
      priceFrom: 249,
      priceTo: 449,
    },
    {
      slug: "interior-detail",
      name: "Interior Detail",
      short: "Vents, seams, screens, leather and carpets, one surface at a time.",
      description: "Brushwork on every panel, leather and seats cleaned, carpets extracted.",
      ideal: "Families, pets and daily drivers.",
      includes: ["Dash, vents and trim", "Seats and leather", "Carpets and mats"],
      durationHours: 3,
      priceFrom: 169,
      priceTo: 299,
    },
    {
      slug: "exterior-detail",
      name: "Exterior Detail",
      short: "Thick foam, a careful hand wash and wheels cleaned to the barrel.",
      description: "Foam pre-wash, hand wash, wheels, tires, glass and a hand dry.",
      ideal: "Keeping good paint good.",
      includes: ["Foam pre-wash", "Hand wash and dry", "Wheels and tires"],
      durationHours: 2,
      priceFrom: 119,
      priceTo: 219,
    },
    {
      slug: "paint-correction",
      name: "Paint Correction",
      short: "Machine polishing that takes out swirls and brings the depth back.",
      description: "Machine polishing to remove swirls and haze before protection goes on.",
      ideal: "Dark paint that has lost its depth.",
      includes: ["Paint inspection", "Machine polish", "Final wipe and check"],
      durationHours: 8,
      priceFrom: 499,
      priceTo: 1400,
    },
    {
      slug: "ceramic-coating",
      name: "Ceramic Coating",
      short: "Lasting gloss that sheds water and Miami road grime.",
      description: "A ceramic layer over clean, prepared paint. More gloss, easier washes.",
      ideal: "New cars, or right after a correction.",
      includes: ["Decontamination wash", "Surface prep", "Ceramic application"],
      durationHours: 8,
      priceFrom: 799,
      priceTo: 1900,
    },
  ],
  // Stills from the business's own reels.
  serviceImages: [
    [/interior/, `${ASSETS}/interior`],
    [/exterior/, `${ASSETS}/exterior`],
    [/correction/, `${ASSETS}/correction`],
    [/ceramic/, `${ASSETS}/ceramic`],
  ],
  serviceImageFallback: `${ASSETS}/full`,
  addons: [
    {
      slug: "deep-wheels",
      name: "Deep wheel cleaning",
      description: "Brake dust out of every spoke.",
      price: 59,
      durationHours: 1,
    },
    {
      slug: "seat-shampoo",
      name: "Deep seat shampoo",
      description: "Machine-scrubbed and extracted.",
      price: 79,
      durationHours: 1,
    },
    {
      slug: "carpet-extraction",
      name: "Deep carpet cleaning",
      description: "Embedded dirt, stains and odors.",
      price: 69,
      durationHours: 1,
    },
  ],
  faq: [
    {
      q: "Do you really come to my home?",
      a: "Yes. We work in your driveway or parking spot across Miami and the surrounding areas.",
    },
    {
      q: "Do I need to provide water or power?",
      a: "No. We bring our own water, power and equipment.",
    },
    {
      q: "How do I get an exact price?",
      a: "Send the car, your area and a few photos on WhatsApp. Size and condition decide the final price.",
    },
    {
      q: "What days are you open?",
      a: "Every day, 6 am to 7 pm.",
    },
    {
      q: "Do you only work on luxury cars?",
      a: "No. Porsche, Bentley and Corvette, but also family SUVs and daily sedans. The standard is the same.",
    },
  ],
};
