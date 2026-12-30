import { createFileRoute } from "@tanstack/react-router";
import { HERO_IMAGE } from "@/components/site/radiant/Hero";
import { RadiantLanding } from "@/components/site/radiant/RadiantLanding";
import { DESCRIPTION, SHARE_IMAGE, structuredData, TITLE } from "@/components/site/radiant/seo";
import { CLIENT } from "@/lib/brand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      ...(CLIENT.searchable ? [] : [{ name: "robots", content: "noindex" }]),
      { name: "theme-color", content: "#07090c" },
      { property: "og:site_name", content: CLIENT.fullName },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${CLIENT.siteUrl}/` },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${CLIENT.fullName} logo beside a detailed truck` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    links: [
      { rel: "canonical", href: `${CLIENT.siteUrl}/` },
      {
        rel: "preload",
        as: "image",
        href: HERO_IMAGE.src,
        imageSrcSet: HERO_IMAGE.srcSet,
        imageSizes: HERO_IMAGE.sizes,
        fetchPriority: "high",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  component: RadiantLanding,
});
