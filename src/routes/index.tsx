import { createFileRoute } from "@tanstack/react-router";
import { FoamHero } from "@/components/site/home/FoamHero";
import { Garage } from "@/components/site/home/Garage";
import { Hero } from "@/components/site/home/Hero";
import { BookSection } from "@/components/site/home/Media";
import { MobileBar } from "@/components/site/home/MobileBar";
import { Reels } from "@/components/site/home/Reels";
import { Reviews } from "@/components/site/home/Reviews";
import { Faq, Services } from "@/components/site/home/Sections";
import { FinalCta, Proof } from "@/components/site/home/Showcase";
import { SiteShell } from "@/components/site/SiteShell";
import { BRAND } from "@/lib/brand";
import { serviceCatalogOptions } from "@/lib/catalog";

const { title, description, image } = BRAND.seo;

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(serviceCatalogOptions),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell className="home">
      {BRAND.foam ? <FoamHero /> : <Hero />}
      <Proof />
      {BRAND.foam ? <Garage /> : <Reels />}
      <Reviews />
      <Services />
      <BookSection />
      <Faq />
      <FinalCta />
      <MobileBar />
    </SiteShell>
  );
}
