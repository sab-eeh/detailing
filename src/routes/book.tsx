import { createFileRoute } from "@tanstack/react-router";
import { BookFlow } from "@/components/site/booking/BookFlow";
import { SiteShell } from "@/components/site/SiteShell";
import { BRAND } from "@/lib/brand";
import { serviceCatalogOptions } from "@/lib/catalog";

export const Route = createFileRoute("/book")({
  loader: ({ context }) => context.queryClient.ensureQueryData(serviceCatalogOptions),
  validateSearch: (s: Record<string, unknown>): { service?: string } =>
    typeof s["service"] === "string" ? { service: s["service"] } : {},
  head: () => ({
    meta: [
      { title: `Book Online — ${BRAND.productName}` },
      {
        name: "description",
        content:
          "Choose your vehicle, services and an open time. Book your detail in under two minutes.",
      },
      { property: "og:title", content: `Book Online — ${BRAND.productName}` },
      { property: "og:type", content: "website" },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  const { service } = Route.useSearch();
  return (
    <SiteShell>
      <div id="booking" className="scroll-mt-24 px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
        <header className="mx-auto max-w-3xl text-center">
          <p className="s-eyebrow">Online booking</p>
          <h1 className="mt-4 text-[clamp(2.3rem,5vw,4rem)] font-extrabold leading-[1.02]">
            Book your detail in under 2 minutes.
          </h1>
          <p className="mt-4 text-lg text-s-muted">
            Pick your vehicle, choose a service and a time — no payment required now.
          </p>
        </header>
        <div className="mx-auto mt-12 max-w-7xl">
          <BookFlow initialService={service} />
        </div>
      </div>
    </SiteShell>
  );
}
