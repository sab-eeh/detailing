/**
 * Central branding configuration.
 *
 * One codebase serves several businesses. VITE_BRAND picks one at build time ("radiant" when
 * unset), so each Vercel project only needs that variable. To add a business: copy a file in
 * src/lib/brands, put its media in public/brands/<id>, and register it here.
 */
import { nissi } from "./brands/nissi";
import { radiant } from "./brands/radiant";
import { refine } from "./brands/refine";
import type { Brand } from "./brands/types";

const BRANDS: Record<string, Brand> = { radiant, refine, nissi };
export const BRAND: Brand = BRANDS[import.meta.env.VITE_BRAND ?? ""] ?? radiant;

/** The main way to message the business: WhatsApp, then SMS, then Instagram DM. */
export const MESSAGE = BRAND.whatsapp
  ? {
      link: { href: `https://wa.me/${BRAND.whatsapp}`, target: "_blank", rel: "noreferrer" },
      label: "Message on WhatsApp",
      icon: "Message on WhatsApp",
      short: "WhatsApp",
      ask: "Message us on WhatsApp.",
    }
  : BRAND.phone
    ? {
        link: { href: `sms:${BRAND.phone.tel}` },
        label: `Text ${BRAND.phone.display}`,
        icon: "Text",
        short: BRAND.phone.display,
        ask: `Text us at ${BRAND.phone.display}.`,
      }
    : {
        link: { href: BRAND.instagram.dmUrl, target: "_blank", rel: "noreferrer" },
        label: "Message on Instagram",
        icon: "Message on Instagram",
        short: "Message us",
        ask: `Message @${BRAND.instagram.handle} on Instagram.`,
      };
export const TEL_HREF = BRAND.phone && `tel:${BRAND.phone.tel}`;
