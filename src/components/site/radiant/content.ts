export const NAV = [
  { id: "services", label: "Services" },
  { id: "work", label: "Our work" },
  { id: "reviews", label: "Reviews" },
  { id: "about", label: "About" },
  { id: "faq", label: "FAQ" },
] as const;

export const SERVICES = [
  {
    id: "interior",
    name: "Interior detail",
    text: "A deep clean of seats, carpets, panels and glass, including heavy stains.",
  },
  {
    id: "exterior",
    name: "Exterior detail",
    text: "A careful wash and finish for paint, wheels, tires and trim.",
  },
  {
    id: "correction",
    name: "Paint correction",
    text: "Swirl marks polished down to bring back depth and gloss.",
  },
  {
    id: "ceramic",
    name: "Ceramic coating",
    text: "3-year protection that adds gloss and makes washing easier.",
  },
  {
    id: "commercial",
    name: "Work vans and trucks",
    text: "Business vehicles cleaned on site, so your day keeps moving.",
  },
] as const;
export type Service = (typeof SERVICES)[number];
export type ServiceId = Service["id"];

/** Frames from the business's own reels: /images/radiant/{before,after}-<id>.webp */
export const PAIRS = [
  { id: "wheel", label: "Wheel", car: "Honda Accord, Balch Springs" },
  { id: "seat", label: "Van seat", car: "Work van, Irving" },
  { id: "mat", label: "Floor mat", car: "Toyota Camry, Irving" },
] as const;

/** Frames from the business's own reels: /images/radiant/gallery-<id>.webp */
export const GALLERY = [
  {
    id: "escalade",
    title: "Cadillac Escalade",
    text: "Paint polished, then a 3-year ceramic coating. Plano.",
    alt: "Black Cadillac Escalade with a mirror finish parked outside a brick home",
    reel: "DhiQgi9TWl9",
    size: [900, 1200],
  },
  {
    id: "silverado",
    title: "Chevy Silverado",
    text: "Washed, polished and dressed after a road trip.",
    alt: "Black Chevrolet Silverado reflecting an orange sunset",
    reel: "DhfmY05zgXb",
    size: [900, 1200],
  },
  {
    id: "camry",
    title: "Toyota Camry",
    text: "Heavy stain removal before the car was sold. Irving.",
    alt: "Clean grey back seats and carpet in a Toyota Camry",
    reel: "DhSymUzz9_6",
    size: [900, 1200],
  },
  {
    id: "van",
    title: "Mercedes work van",
    text: "Inside and out for Vito's Pizzeria. Irving.",
    alt: "Clean white Mercedes Sprinter van in front of a brick building",
    reel: "DhatX60znPA",
    size: [900, 1200],
  },
  {
    id: "accord",
    title: "Honda Accord",
    text: "Full makeover, inside and out. Balch Springs.",
    alt: "Grey Honda Accord freshly washed on a driveway",
    reel: "Dhk20jCz0bZ",
    size: [900, 900],
  },
  {
    id: "crown",
    title: "Toyota Crown",
    text: "Detailed in the parking lot while the owner was at work.",
    alt: "White Toyota Crown after a wash in a parking lot",
    reel: "DhLNoUYzHY7",
    size: [900, 675],
  },
  {
    id: "sierra",
    title: "GMC Sierra",
    text: "A quote that turned into a same-visit detail. Carrollton.",
    alt: "Black GMC Sierra with trees reflected along its side",
    reel: "DhF1HYIT8fF",
    size: [900, 1125],
  },
  {
    id: "gloss",
    title: "Escalade paint",
    text: "Clouds reflected in the hood after polishing.",
    alt: "Clouds reflected in polished black paint",
    reel: "DhiQgi9TWl9",
    size: [900, 1200],
  },
] as const;

export const STEPS = [
  { title: "Tell us about your vehicle", text: "Year, make and model." },
  { title: "Choose your services", text: "Pick one or several." },
  { title: "Share photos and location", text: "Your ZIP code and a few pictures." },
  { title: "Get your quote", text: "A price based on your vehicle and its condition." },
  { title: "Agree the details", text: "You settle the day and place with us directly." },
] as const;

/** Thumbnails: /images/radiant/reel-<code>.webp plus a -400 variant. */
export const REELS = [
  { code: "DhiQgi9TWl9", title: "Escalade, 3-year ceramic coating", place: "Plano" },
  { code: "DhSymUzz9_6", title: "Camry, heavy stain removal", place: "Irving" },
  { code: "DhLNoUYzHY7", title: "Detail at a customer's apartment", place: "Las Colinas" },
  { code: "DhatX60znPA", title: "Work van for Vito's Pizzeria", place: "Irving" },
  { code: "Dhk20jCz0bZ", title: "Honda Accord", place: "Balch Springs" },
  { code: "DhfmY05zgXb", title: "Silverado after a road trip", place: "DFW" },
  { code: "DhWlyg-zAdx", title: "Meet your detailers", place: "The team" },
  { code: "DhQWlRgTQth", title: "Detallado de camioneta", place: "Little Elm" },
] as const;
export type Reel = (typeof REELS)[number];

/** Published by the business on its own page; wording is the customers'. */
export const REVIEWS = [
  {
    name: "Sandra Acosta",
    text: "had my car detailed by Radiant Rides, and I'm honestly amazed. She did an absolutely phenomenal job!! my car is spotless, from the tiniest detail to the big surfaces. She took the time to make sure every stain was gone, every spot was clean, and she really checked in with me to make sure I was happy. I can't thank her enough this kind of care and dedication is rare, and I'm so grateful for her work!",
  },
  {
    name: "Abdullah",
    text: "Radiant Rides has been an excellent addition to my car maintenance routine. I typically clean and detail all of my own vehicles. I am obsessive about keeping things clean and neat. Life has gotten busy lately, so I took a chance on Radiant Rides. Very happy with the responsiveness, level of service, and attention to detail.",
  },
  {
    name: "Linda D",
    text: "Wow, I wouldn't believe it if I didnt see with my own eyes. My car sparkles like new. Professional, convenient service at a reasonable price. THANK YOU! THANK YOU! THANK YOU!",
  },
  {
    name: "Yas",
    text: "Radiant Rides did a great job on 2 of my cars. Showed up on time and my cars looked great after they were done. I would recommend them if you are looking to get your car detailed.",
  },
] as const;

export const FAQ = [
  {
    q: "Do you come to me?",
    a: "Yes. We detail at your home, workplace or apartment anywhere in the DFW area. You can also drop your vehicle off.",
  },
  {
    q: "How do I get a price?",
    a: "Text us photos of your vehicle with the year, make, model and your ZIP code. We will reply with a quote.",
  },
  {
    q: "Do you detail business vehicles?",
    a: "Yes. We look after work vans, trucks and company vehicles for local businesses.",
  },
  { q: "¿Hablan español?", a: "Sí. Mándanos un mensaje con fotos para recibir tu cotización." },
] as const;
