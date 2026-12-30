import { CLIENT } from "@/lib/brand";
import { FAQ, SERVICES } from "./content";

export const TITLE = `${CLIENT.fullName} | Mobile Car Detailing in Dallas-Fort Worth`;
export const DESCRIPTION = `Mobile and drop-off auto detailing across DFW: interior, exterior, paint correction and ceramic coating. Call or text ${CLIENT.phone} for a quote.`;
export const SHARE_IMAGE = `${CLIENT.siteUrl}/images/radiant/og.jpg`;

/** Only facts the business publishes itself. No street address, prices or rating markup. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutomotiveBusiness",
      "@id": `${CLIENT.siteUrl}/#business`,
      name: CLIENT.fullName,
      url: `${CLIENT.siteUrl}/`,
      telephone: CLIENT.phoneE164,
      image: SHARE_IMAGE,
      logo: `${CLIENT.siteUrl}/images/radiant/icon.png`,
      description: DESCRIPTION,
      foundingDate: "2025",
      areaServed: CLIENT.areas.map((name) => ({
        "@type": "Place",
        name: `${name}, Texas`,
      })),
      openingHoursSpecification: CLIENT.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.dayOfWeek,
        opens: h.opens,
        closes: h.closes,
      })),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: CLIENT.phoneE164,
        contactType: "customer service",
        availableLanguage: ["English", "Spanish"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Detailing services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.text },
        })),
      },
      sameAs: [CLIENT.instagram.url, CLIENT.tiktokUrl, CLIENT.facebookUrl, CLIENT.google.url],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};
