import { createFileRoute } from "@tanstack/react-router";
import { Included, Protection } from "@/components/site/home/Extras";
import { Hero } from "@/components/site/home/Hero";
import { BookSection, Reels } from "@/components/site/home/Media";
import {
  Benefits,
  Faq,
  FinalCta,
  Process,
  Results,
  Services,
  Statement,
} from "@/components/site/home/Sections";
import { SiteShell } from "@/components/site/SiteShell";
import { BRAND } from "@/lib/brand";
import { serviceCatalogOptions } from "@/lib/catalog";

const title = `${BRAND.productName} — Auto Detailing`;
const description = `${BRAND.tagline} ${BRAND.positioning.join(" • ")} auto detailing. Book online in minutes.`;

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(serviceCatalogOptions),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-bg.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/images/hero-bg.webp" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell>
      <Hero />
      <BookSection />
      <Statement />
      <Services />
      <Included />
      <Process />
      <Reels />
      <Results />
      <Protection />
      <Benefits />
      <Faq />
      <FinalCta />
    </SiteShell>
  );
}
