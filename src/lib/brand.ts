/**
 * Central branding configuration.
 *
 * One codebase serves several businesses. VITE_BRAND picks one at build time ("radiant" when
 * unset), so each Vercel project only needs that variable. To add a business: copy a file in
 * src/lib/brands, put its media in public/brands/<id>, and register it here.
 */
import { radiant } from "./brands/radiant";
import { refine } from "./brands/refine";
import type { Brand } from "./brands/types";

export const BRAND: Brand = import.meta.env.VITE_BRAND === "refine" ? refine : radiant;

/** The main way to message the business: SMS when it publishes a number, otherwise Instagram DM. */
export const MESSAGE = BRAND.phone
  ? {
      link: { href: `sms:${BRAND.phone.tel}` },
      label: `Text ${BRAND.phone.display}`,
      short: BRAND.phone.display,
      ask: `Text us at ${BRAND.phone.display}.`,
    }
  : {
      link: { href: BRAND.instagram.dmUrl, target: "_blank", rel: "noreferrer" },
      label: "Message on Instagram",
      short: "Message us",
      ask: `Message @${BRAND.instagram.handle} on Instagram.`,
    };
export const TEL_HREF = BRAND.phone && `tel:${BRAND.phone.tel}`;
