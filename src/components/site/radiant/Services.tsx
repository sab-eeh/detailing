import { cn } from "@/lib/utils";
import { SERVICES, type ServiceId } from "./content";
import { Photo, SECTION, SectionHeading, WRAP } from "./ui";

const service = (id: ServiceId) => SERVICES.find((s) => s.id === id)!;

interface Props {
  /** Adds the service to the quote before the page moves to the form. */
  onPick: (id: ServiceId) => void;
}

function Entry({ id, onPick, className }: Props & { id: ServiceId; className?: string }) {
  const s = service(id);
  return (
    <div className={className}>
      <h3 className="text-2xl lg:text-[1.75rem]">{s.name}</h3>
      <p className="mt-2 max-w-[30rem] text-s-muted">{s.text}</p>
      <a
        href="#quote"
        onClick={() => onPick(id)}
        className="r-link mt-2 inline-flex min-h-11 items-center rounded-sm font-semibold"
      >
        Get a quote<span className="sr-only"> for {s.name.toLowerCase()}</span>
      </a>
    </div>
  );
}

export function Services({ onPick }: Props) {
  return (
    <section id="services" className={cn("bg-s-bg", SECTION)}>
      <div className={WRAP}>
        <SectionHeading lead="Every quote depends on your vehicle and its condition. Send photos and we'll tell you what it needs.">
          Inside, outside and everything that shines
        </SectionHeading>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-14 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:mt-16">
          <article>
            <div className="h-[clamp(16rem,42vw,34rem)] overflow-hidden rounded-lg">
              <Photo
                name="interior"
                alt="Spotless leather driver's seat and dashboard in a Cadillac Escalade"
                width={960}
                height={1440}
                sizes="(min-width: 768px) 56vw, 100vw"
                className="object-[50%_72%]"
              />
            </div>
            <Entry id="interior" onPick={onPick} className="mt-6" />
          </article>
          <article>
            <div className="h-[clamp(20rem,42vw,34rem)] overflow-hidden rounded-lg">
              <Photo
                name="exterior"
                alt="Foam being sprayed over the hood of a black Cadillac"
                width={960}
                height={1440}
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
            <Entry id="exterior" onPick={onPick} className="mt-6" />
          </article>
        </div>

        {/* Correction and coating are two stages of one job, so they share a panel. */}
        <div className="radiant-dark mt-14 grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-lg md:grid-cols-[repeat(2,minmax(0,1fr))] lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="h-72 sm:h-80 md:h-auto">
            <Photo
              name="correction"
              alt="Wiping polish from the door of a black Escalade with a yellow towel"
              width={800}
              height={1200}
              sizes="(min-width: 1024px) 32vw, (min-width: 768px) 50vw, 100vw"
              className="object-[50%_62%]"
            />
          </div>
          <div className="flex flex-col justify-center gap-10 p-7 sm:p-10 lg:gap-14 lg:py-24">
            <Entry id="correction" onPick={onPick} />
            <Entry id="ceramic" onPick={onPick} className="border-t border-s-line pt-10 lg:pt-14" />
          </div>
          <div className="h-72 sm:h-80 md:col-span-2 lg:col-span-1 lg:h-auto">
            <Photo
              name="ceramic"
              alt="Ceramic coating applied by hand to a black car door"
              width={960}
              height={1440}
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="object-[50%_68%]"
            />
          </div>
        </div>

        <article className="mt-14 grid grid-cols-[minmax(0,1fr)] items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:mt-20 lg:gap-16">
          <Entry id="commercial" onPick={onPick} className="max-md:order-2" />
          <div className="h-[clamp(17rem,36vw,29rem)] overflow-hidden rounded-lg">
            <Photo
              name="van-foam"
              alt="White Mercedes work van covered in foam during a wash"
              width={960}
              height={1533}
              sizes="(min-width: 768px) 56vw, 100vw"
              className="object-[50%_66%]"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
