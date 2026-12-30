import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/home/Hero";
import { BookSection } from "@/components/site/home/Media";
import { MobileBar } from "@/components/site/home/MobileBar";
import { Reels } from "@/components/site/home/Reels";
import { Faq, Services } from "@/components/site/home/Sections";
import { FinalCta, Proof } from "@/components/site/home/Showcase";
import { SiteShell } from "@/components/site/SiteShell";
import { BRAND } from "@/lib/brand";
import { serviceCatalogOptions } from "@/lib/catalog";

const title = `${BRAND.productName} Auto Detailing | ${BRAND.location}`;
const description = `${BRAND.tagline} Mobile and drop-off interior, exterior and ceramic detailing in ${BRAND.location}.`;

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(serviceCatalogOptions),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-foam.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/images/hero-foam.webp" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell className="home">
      <Hero />
      <Proof />
      <Reels />
      <Services />
      <BookSection />
      <Faq />
      <FinalCta />
      <MobileBar />
    </SiteShell>
  );
}
