import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/home/Hero";
import { BookSection } from "@/components/site/home/Media";
import { Reviews } from "@/components/site/home/Reviews";
import { Faq, Services } from "@/components/site/home/Sections";
import { BeforeAfter, FinalCta, Gallery, Proof, ReelStack } from "@/components/site/home/Showcase";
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
      { property: "og:image", content: "/images/hero.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/images/hero.webp" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell className="home">
      <Hero />
      <Proof />
      <ReelStack />
      <BookSection />
      <Services />
      <BeforeAfter />
      <Reviews />
      <Gallery />
      <Faq />
      <FinalCta />
    </SiteShell>
  );
}
