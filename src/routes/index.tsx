import { createFileRoute } from "@tanstack/react-router";
import { RadiantLanding } from "@/components/site/radiant/RadiantLanding";
import { CLIENT } from "@/lib/brand";

const title = `${CLIENT.fullName} | Mobile detailing in Dallas-Fort Worth`;
const description = `Mobile and drop-off auto detailing across DFW. Interior, exterior, paint correction and ceramic coating. Call or text ${CLIENT.phone} for a quote.`;
const image = `${CLIENT.siteUrl}/images/radiant/og.jpg`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      // Concept page: keep it out of search until the business signs it off.
      { name: "robots", content: "noindex" },
      { name: "theme-color", content: "#ffffff" },
      { property: "og:site_name", content: CLIENT.fullName },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
  }),
  component: RadiantLanding,
});
