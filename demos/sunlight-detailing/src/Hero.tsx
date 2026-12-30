import { Phone } from "lucide-react";
import { BUSINESS, TEL } from "./data";
import { LoopVideo, Mark, Rays } from "./ui";

const LINKS = [
  ["Services", "#services"],
  ["Our work", "#work"],
  ["Memberships", "#memberships"],
  ["Service area", "#area"],
] as const;

export function Nav() {
  return (
    <header className="on-sky sticky top-0 z-30 bg-sky text-ink">
      <div className="wrap flex h-[72px] items-center gap-8">
        <a
          href="#main"
          className="flex items-center gap-3"
          aria-label="Sunlight Detailing, back to top"
        >
          <Mark className="h-11 w-auto" />
          <span className="font-display text-[1.15rem] font-extrabold leading-none [font-stretch:112%] sm:text-[1.3rem]">
            Sunlight
            <span className="block text-[0.68em] font-semibold">Detailing</span>
          </span>
        </a>
        <nav aria-label="Main" className="ml-auto hidden gap-7 font-semibold xl:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="underline-offset-8 hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={TEL}
          className="ml-auto inline-flex min-h-11 items-center gap-2 font-bold whitespace-nowrap tabular-nums xl:ml-0"
        >
          <Phone className="size-4" aria-hidden />
          <span className="max-[430px]:sr-only">{BUSINESS.phone}</span>
        </a>
        <a href="#booking" className="s-btn s-btn-solid hidden min-h-11 lg:inline-flex">
          Book a detail
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="hero" className="on-sky relative overflow-hidden bg-sky text-ink">
      <div className="wrap grid gap-x-12 lg:min-h-[min(760px,calc(100svh-108px))] lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_440px] xl:pr-24">
        <div className="relative z-10 pb-10 pt-10 lg:self-center lg:py-16">
          <h1 className="display text-[clamp(2.7rem,6.1vw,5.6rem)]">
            Showroom clean, in your own driveway.
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg sm:text-xl">
            We bring the water, the power and the products to your car, truck or boat, anywhere from
            Fort Myers to Marco Island.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#booking" className="s-btn s-btn-solid">
              Book a detail
            </a>
            <a href={TEL} className="s-btn s-btn-ghost">
              Call {BUSINESS.phone}
            </a>
          </div>
          <p className="mt-6 font-semibold">
            Interior from $120. Exterior from $85. Boats from $200.
          </p>
        </div>

        {/* The logo's sun, as a window onto the job: rays fan from the centre of the arch. */}
        <div className="relative mx-auto mt-20 w-[min(76vw,340px)] self-end sm:mt-24 lg:mt-20 lg:w-full">
          <Rays
            inner={232}
            outer={720}
            animate
            className="left-1/2 top-[220px] hidden -translate-x-1/2 -translate-y-1/2 scale-105 min-[1400px]:block"
          />
          <Rays
            inner={232}
            outer={340}
            animate
            className="left-1/2 top-[min(38vw,170px)] -translate-x-1/2 -translate-y-1/2 scale-[0.72] min-[440px]:scale-[0.8] lg:top-[200px] lg:scale-100 xl:top-[220px] xl:scale-105 min-[1400px]:hidden"
          />
          <div className="sun-up relative overflow-hidden rounded-t-full border-[10px] border-b-0 border-sun bg-ink">
            <LoopVideo
              eager
              name="reel-gwagon"
              label="A Sunlight detailer covering a black Mercedes G-Wagon in foam"
              className="aspect-[4/5] w-full object-cover object-[50%_70%] lg:aspect-auto lg:h-[min(600px,calc(100svh-230px))]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
