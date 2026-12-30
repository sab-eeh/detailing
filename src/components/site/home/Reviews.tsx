import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/lib/brand";

/** Real Google reviews on the car's own color. */
export function Reviews() {
  const r = BRAND.reviews;
  if (!r) return null;
  return (
    <section
      aria-label="Customer reviews"
      className="mb-20 bg-[#16b3cf] px-5 py-16 text-[#04161a] sm:mb-28 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[76rem]">
        <figure>
          <blockquote className="display max-w-[22em] text-[clamp(1.75rem,4.2vw,3.7rem)] !leading-[1.12]">
            “{r.lead.quote}”
          </blockquote>
          <figcaption className="mt-5 text-lg">{r.lead.name}</figcaption>
        </figure>
        <ul className="mt-12 grid gap-8 border-t border-[#04161a]/30 pt-8 md:grid-cols-3 md:gap-10">
          {r.more.map((q) => (
            <li key={q.quote}>
              <figure>
                <blockquote className="text-[17px] leading-relaxed">“{q.quote}”</blockquote>
                <figcaption className="mt-3 font-semibold">{q.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a
          href={r.url}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-[#04161a]/40 underline-offset-4 hover:decoration-current"
        >
          {r.summary} <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}
