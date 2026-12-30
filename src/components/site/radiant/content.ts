export const SERVICES = [
  {
    name: "Interior detail",
    text: "A deep clean of seats, carpets, panels and glass, including heavy stains.",
  },
  {
    name: "Exterior detail",
    text: "A careful wash and finish for paint, wheels, tires and trim.",
  },
  {
    name: "Paint correction",
    text: "Swirl marks polished down to bring back depth and gloss.",
  },
  {
    name: "Ceramic coating",
    text: "3-year protection that adds gloss and makes washing easier.",
  },
  {
    name: "Work vans and trucks",
    text: "Business vehicles cleaned on site, so your day keeps moving.",
  },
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
