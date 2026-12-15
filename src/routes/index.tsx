import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/home/Hero";
import {
  Benefits,
  Faq,
  FinalCta,
  InstagramPosts,
  Marquee,
  Process,
  Results,
  Services,
  Statement,
} from "@/components/site/home/Sections";
import { SiteShell } from "@/components/site/SiteShell";
import { BRAND } from "@/lib/brand";
import { serviceCatalogOptions } from "@/lib/catalog";

const title = `${BRAND.productName} — Mobile Auto Detailing in ${BRAND.location}`;
const description = `${BRAND.tagline} Mobile auto detailing across ${BRAND.location} — Express and Executive details, ceramic coating and paint correction. ${BRAND.bookingMethod} on Instagram ${BRAND.instagram.handle} or book online.`;

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(serviceCatalogOptions),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${BRAND.siteUrl}${BRAND.logo.og}` },
      { property: "og:url", content: BRAND.siteUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${BRAND.siteUrl}${BRAND.logo.og}` },
    ],
    links: [{ rel: "preload", as: "image", href: "/images/hero.webp" }],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell>
      <Hero />
      <Marquee />
      <Statement />
      <Services />
      <Process />
      <Results />
      <InstagramPosts />
      <Benefits />
      <Faq />
      <FinalCta />
    </SiteShell>
  );
}
