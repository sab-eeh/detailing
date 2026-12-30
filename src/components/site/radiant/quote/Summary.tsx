import { cn } from "@/lib/utils";
import { serviceLabel, vehicleLabel, type QuoteRequest } from "./request";
import type { QuotePhoto } from "./useQuote";

export interface SummaryRow {
  label: string;
  value: string;
  step: number;
}

export function summaryRows(q: QuoteRequest, photoCount: number): SummaryRow[] {
  return [
    { label: "Vehicle", value: vehicleLabel(q), step: 0 },
    { label: "Services", value: q.services.length ? serviceLabel(q) : "", step: 1 },
    { label: "Location", value: [q.zip, q.location].filter(Boolean).join(", "), step: 2 },
    {
      label: "Photos",
      value: photoCount ? `${photoCount} added` : "",
      step: 3,
    },
    { label: "Preferred days", value: q.days.join(", "), step: 3 },
    { label: "Notes", value: q.notes.trim(), step: 3 },
  ];
}

/** The request so far, always in view beside the form on wide screens. */
export function Summary({ request, photos }: { request: QuoteRequest; photos: QuotePhoto[] }) {
  const rows = summaryRows(request, photos.length);
  return (
    <>
      <dl>
        {rows
          .filter((r) => r.value || r.step < 3)
          .map((r) => (
            <div key={r.label} className="border-t border-s-line py-3.5">
              <dt className="text-base text-s-muted">{r.label}</dt>
              <dd className={cn("mt-0.5 font-medium break-words", !r.value && "text-s-muted")}>
                {r.value || "Not added yet"}
              </dd>
            </div>
          ))}
      </dl>
      <p className="border-t border-s-line pt-4 text-base text-s-muted">
        We don't list prices because every quote depends on the vehicle and its condition. This is a
        request, not a booked appointment.
      </p>
    </>
  );
}
