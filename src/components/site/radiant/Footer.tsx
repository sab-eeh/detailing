import type { ReactNode } from "react";
import { BRAND, CLIENT } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { NAV, SERVICES, type ServiceId } from "./content";
import { external, Logo, TEL, WRAP } from "./ui";

const SOCIAL = [
  ["Instagram", CLIENT.instagram.url],
  ["TikTok", CLIENT.tiktokUrl],
  ["Facebook", CLIENT.facebookUrl],
  ["Google reviews", CLIENT.google.url],
];
const link = "inline-flex min-h-11 items-center hover:underline lg:min-h-9";

function Column({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="!text-lg !tracking-normal">{title}</h2>
      <div className="mt-2 text-base text-s-muted">{children}</div>
    </div>
  );
}

export function Footer({ onPick }: { onPick: (id: ServiceId) => void }) {
  return (
    <footer className="radiant-dark pt-16 pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-10 lg:pt-20">
      <div className={WRAP}>
        <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-8 gap-y-12 md:grid-cols-[repeat(4,minmax(0,1fr))] lg:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))_minmax(0,1.5fr)]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Logo className="h-28" />
            <p className="mt-5 max-w-[22rem] text-base text-s-muted">
              Mobile and drop-off auto detailing throughout Dallas-Fort Worth.
            </p>
            <a
              href={TEL}
              className="mt-3 inline-flex min-h-11 items-center text-xl font-semibold hover:underline"
            >
              {CLIENT.phone}
            </a>
          </div>
          <Column title="Explore">
            <ul>
              {[...NAV, { id: "quote", label: "Get a quote" }].map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className={link}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </Column>
          <Column title="Services">
            <ul>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#quote" onClick={() => onPick(s.id)} className={link}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </Column>
          <Column title="Follow us">
            <ul>
              {SOCIAL.map(([label, href]) => (
                <li key={label}>
                  <a href={href} {...external} className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Column>
          <div className="contents md:block md:space-y-8">
            <Column title="Hours">
              <dl className="space-y-2 pt-1.5">
                {CLIENT.hours.map((h) => (
                  <div key={h.days}>
                    <dt className="font-medium text-s-ink">{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </Column>
            <Column title="Areas" className="max-md:col-span-2">
              <p className="pt-1.5">{CLIENT.areas.join(", ")} and surrounding DFW.</p>
            </Column>
          </div>
        </div>
        <div
          className={cn(
            "mt-14 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-s-line pt-6 text-[0.95rem] text-s-muted",
          )}
        >
          <p>
            © {new Date().getFullYear()} {CLIENT.fullName}
          </p>
          <p>Website concept by {BRAND.agencyName}</p>
        </div>
      </div>
    </footer>
  );
}
