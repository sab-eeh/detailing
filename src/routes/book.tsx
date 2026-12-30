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
      { title: `Book Online | ${BRAND.productName}` },
      {
        name: "description",
        content:
          "Choose your vehicle, services and an open time. Book your detail in under two minutes.",
      },
      { property: "og:title", content: `Book Online | ${BRAND.productName}` },
      { property: "og:type", content: "website" },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  const { service } = Route.useSearch();
  return (
    // Bottom padding clears the fixed booking bar on phones and tablets.
    <SiteShell className="pb-28 lg:pb-0">
      <div id="booking" className="scroll-mt-24 px-3 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-40">
        <header className="mx-auto max-w-3xl px-2 text-center">
          <p className="s-eyebrow">Online booking</p>
          <h1 className="display mt-4 text-[clamp(1.6rem,3vw,2.6rem)]">
            Book your detail in under 2 minutes.
          </h1>
          <p className="mt-4 text-lg text-s-muted">
            {BRAND.hasBackend
              ? "Pick your vehicle, services and a time. No payment needed to book."
              : `Pick your vehicle, services and a day, then send it to us on ${BRAND.whatsapp ? "WhatsApp" : "Instagram"}.`}
          </p>
        </header>
        <div className="mx-auto mt-10 max-w-7xl sm:mt-12">
          <BookFlow initialService={service} />
        </div>
      </div>
    </SiteShell>
  );
}
