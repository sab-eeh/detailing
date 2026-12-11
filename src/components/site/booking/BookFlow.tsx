import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Car,
  Check,
  CircleCheck,
  Clock,
  Loader2,
  Pencil,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { useServiceCatalog } from "@/lib/catalog";
import { money, TZ } from "@/lib/format";
import {
  ADDONS,
  bookingCart,
  sizedPrice,
  vehicleSize,
  VEHICLE_SIZES,
  type VehicleSizeId,
} from "@/lib/knowledge";
import { createBooking, getAvailability } from "@/lib/public.functions";
import { cn } from "@/lib/utils";
import { ease, Img } from "../anim";
import { VehicleArt } from "./VehicleArt";

const STEPS = ["Vehicle", "Service", "Date & Time", "Your Details", "Confirm"] as const;
const MAX_VISIT_HOURS = 10;
const SERVICE_IMAGES: Record<string, string> = {
  "full-detail": "gallery-c63",
  "ceramic-coating": "gallery-corvette",
  "paint-correction": "gallery-rs5",
  "paint-protection-film": "gallery-rangerover",
  "interior-detail": "gallery-supra",
  "maintenance-detail": "photo-foam-wash",
  "fleet-detailing": "gallery-modely",
};

type Form = {
  size: VehicleSizeId | null;
  services: string[];
  addons: string[];
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  year: string;
  make: string;
  model: string;
  color: string;
  notes: string;
};
type TextField =
  "firstName" | "lastName" | "email" | "phone" | "year" | "make" | "model" | "color" | "notes";

const detailsSchema = z.object({
  firstName: z.string().trim().min(1, "Required"),
  lastName: z.string().trim().min(1, "Required"),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().min(7, "Enter a valid phone number"),
  year: z.coerce
    .number({ message: "Enter a year" })
    .int()
    .min(1950, "Enter a valid year")
    .max(2030, "Enter a valid year"),
  make: z.string().trim().min(1, "Required"),
  model: z.string().trim().min(1, "Required"),
});

const toggle = (list: string[], v: string) =>
  list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
const hours = (h: number) => {
  const m = Math.round(h * 60);
  return m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}` : `${m}m`;
};

function nextDays(n: number) {
  const f = (d: Date, o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { timeZone: TZ, ...o }).format(d);
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.now() + (i + 1) * 86_400_000);
    const dow = f(d, { weekday: "short" });
    return {
      key: new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d),
      dow,
      day: f(d, { day: "numeric" }),
      mon: f(d, { month: "short" }),
      long: f(d, { weekday: "long", month: "long", day: "numeric" }),
      closed: dow === "Sun",
    };
  });
}

const inputCls =
  "mt-2 h-12 w-full rounded-2xl border border-s-line bg-s-card-2 px-4 text-base text-s-ink outline-none transition-colors placeholder:text-s-muted/70 focus:border-s-brand";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export function BookFlow({ initialService }: { initialService?: string }) {
  const catalog = useServiceCatalog();
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ when: string } | null>(null);
  const [f, setF] = useState<Form>({
    size: null,
    services:
      initialService && catalog.some((s) => s.slug === initialService) ? [initialService] : [],
    addons: [],
    date: "",
    time: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    year: "",
    make: "",
    model: "",
    color: "",
    notes: "",
  });
  const set = (k: TextField) => (e: { target: { value: string } }) =>
    setF((p) => ({ ...p, [k]: e.target.value }));
  const days = useMemo(() => nextDays(14), []);
  const size = f.size ?? "sedan";
  const cart = bookingCart(f.services, f.addons, catalog, size);
  const avail = useServerFn(getAvailability);
  const book = useServerFn(createBooking);
  const slots = useQuery({
    queryKey: ["availability", f.date, f.services, f.addons],
    queryFn: () =>
      avail({ data: { date: f.date, serviceSlugs: f.services, addonSlugs: f.addons } }),
    enabled: !!f.date && f.services.length > 0 && step === 2,
    retry: 2,
  });
  const day = days.find((d) => d.key === f.date);
  const when = day && f.time ? `${day.long} · ${f.time}` : null;

  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) headingRef.current?.focus({ preventScroll: true });
    mounted.current = true;
  }, [step, done]);

  const check = (s: number): Record<string, string | undefined> => {
    if (s === 0) return f.size ? {} : { size: "Choose your vehicle type" };
    if (s === 1) {
      if (!f.services.length) return { service: "Choose at least one service" };
      if (cart.durationHours > MAX_VISIT_HOURS)
        return {
          service: `That's about ${hours(cart.durationHours)} of work — more than one visit. Remove a service to continue.`,
        };
      return {};
    }
    if (s === 2)
      return f.date && f.time ? {} : { time: f.date ? "Choose a start time" : "Choose a date" };
    if (s === 3) {
      const r = detailsSchema.safeParse(f);
      return r.success
        ? {}
        : Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message]));
    }
    return {};
  };

  const go = (to: number) => {
    setErrors({});
    setStep(to);
    setReached((r) => Math.max(r, to));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const next = () => {
    const e = check(step);
    setErrors(e);
    if (Object.keys(e).length) return;
    go(step + 1);
  };

  const submit = async () => {
    for (let s = 0; s < 4; s++) {
      if (Object.keys(check(s)).length) return go(s);
    }
    setBusy(true);
    try {
      await book({
        data: {
          contact: { firstName: f.firstName, lastName: f.lastName, email: f.email, phone: f.phone },
          vehicle: { year: Number(f.year), make: f.make, model: f.model, color: f.color },
          serviceSlugs: f.services,
          addonSlugs: f.addons,
          vehicleSize: size,
          date: f.date,
          time: f.time,
          notes: f.notes || undefined,
        },
      });
      setDone({ when: when ?? "" });
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : "We couldn't save your booking. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setF((p) => ({ ...p, size: null, services: [], addons: [], date: "", time: "" }));
    setReached(0);
    go(0);
  };

  const summary = (
    <aside
      aria-label="Your booking"
      className="glass rounded-[32px] p-6 sm:p-8 lg:sticky lg:top-28"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold">Your booking</h2>
        {!done && (f.size || f.services.length > 0) && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-s-muted hover:text-s-ink"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Reset
          </button>
        )}
      </div>
      <dl className="mt-6 space-y-3.5 border-b border-s-line pb-6 text-[15px]">
        {[
          { Icon: Car, label: "Vehicle", value: f.size ? vehicleSize(f.size).name : null },
          {
            Icon: Sparkles,
            label: "Service",
            value: f.services.length ? `${f.services.length} selected` : null,
          },
          { Icon: CalendarDays, label: "When", value: when },
        ].map(({ Icon, label, value }) => (
          <div key={label} className="flex items-start justify-between gap-4">
            <dt className="flex items-center gap-3 text-s-muted">
              <Icon className="size-4" aria-hidden /> {label}
            </dt>
            <dd className="text-right font-semibold">
              {value ?? <span className="text-s-muted">—</span>}
            </dd>
          </div>
        ))}
      </dl>
      {cart.services.length + cart.addons.length > 0 ? (
        <ul className="space-y-2.5 py-6 text-[15px]">
          {cart.services.map((s) => (
            <li key={s.slug} className="flex justify-between gap-4">
              <span>{s.name}</span>
              <span className="font-semibold tabular-nums">
                {money(sizedPrice(s.priceFrom, size))}
              </span>
            </li>
          ))}
          {cart.addons.map((a) => (
            <li key={a.slug} className="flex justify-between gap-4 text-s-muted">
              <span>+ {a.name}</span>
              <span className="tabular-nums">{money(a.price)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-6 text-[15px] text-s-muted">No services selected yet.</p>
      )}
      <div className="rounded-3xl bg-s-card-2 p-5">
        <div className="flex items-center justify-between">
          <span className="font-bold">Total</span>
          <motion.span
            key={cart.price}
            initial={{ opacity: 0.4, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-extrabold tabular-nums"
          >
            {money(cart.price)}
          </motion.span>
        </div>
        <div className="mt-1 flex items-center justify-between text-s-muted">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden /> Est. time
          </span>
          <span>{cart.durationHours ? hours(cart.durationHours) : "—"}</span>
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-s-muted">
        Starting price for your vehicle size. Nothing is charged online — the final price is
        confirmed after an in-person inspection. Please give 24 hours' notice to reschedule.
      </p>
    </aside>
  );

  if (done) {
    return (
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="rounded-[32px] border border-s-line bg-s-card p-8 text-center sm:p-14"
        >
          <CircleCheck className="mx-auto size-14 text-s-brand" aria-hidden />
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-6 text-3xl font-extrabold outline-none sm:text-4xl"
          >
            Request received
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-s-muted">
            Thanks, {f.firstName}. Your request for{" "}
            <strong className="text-s-ink">{done.when}</strong> has been sent to Kadin Street
            Detail, who will confirm with you by email or phone.
          </p>
          <Link to="/" className="s-btn s-btn-solid mt-9">
            Back to home <ArrowRight aria-hidden />
          </Link>
        </motion.section>
        {summary}
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
      <section className="min-w-0 overflow-hidden rounded-[32px] border border-s-line bg-s-card">
        {/* Stepper */}
        <ol className="flex items-center gap-2 border-b border-s-line bg-s-card-2 px-5 py-5 sm:px-8">
          {STEPS.map((label, i) => {
            const state = i < step ? "done" : i === step ? "current" : "todo";
            const canGo = i <= reached && i !== step;
            return (
              <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
                <button
                  type="button"
                  disabled={!canGo}
                  onClick={() => go(i)}
                  aria-current={state === "current" ? "step" : undefined}
                  className="flex shrink-0 items-center gap-2.5 disabled:cursor-default"
                >
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-full border text-sm font-bold transition-colors duration-300",
                      state === "current" && "border-s-solid bg-s-solid text-s-on-solid",
                      state === "done" && "border-s-brand bg-s-brand text-s-on-brand",
                      state === "todo" && "border-s-line text-s-muted",
                    )}
                  >
                    {state === "done" ? <Check className="size-4" aria-hidden /> : i + 1}
                  </span>
                  <span
                    className={cn(
                      "hidden text-[15px] font-semibold xl:inline",
                      state === "todo" && "text-s-muted",
                    )}
                  >
                    {label}
                  </span>
                  <span className="sr-only">{state === "done" ? " (completed)" : ""}</span>
                </button>
                {i < STEPS.length - 1 && (
                  <span
                    className={cn(
                      "h-px flex-1 transition-colors",
                      i < step ? "bg-s-brand" : "bg-s-line",
                    )}
                    aria-hidden
                  />
                )}
              </li>
            );
          })}
        </ol>

        <div className="p-6 sm:p-9">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease }}
            >
              {step === 0 && (
                <StepHead
                  headingRef={headingRef}
                  title="Choose your vehicle"
                  text="Pricing is tailored to your vehicle size."
                >
                  <div
                    role="radiogroup"
                    aria-label="Vehicle type"
                    className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5"
                  >
                    {VEHICLE_SIZES.map((v) => (
                      <label
                        key={v.id}
                        className={cn(
                          "group flex cursor-pointer flex-col items-center rounded-3xl border bg-s-card px-3 pb-5 pt-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-s-brand",
                          f.size === v.id ? "border-s-ink ring-1 ring-s-ink" : "border-s-line",
                        )}
                      >
                        <input
                          type="radio"
                          name="vehicle"
                          className="sr-only"
                          checked={f.size === v.id}
                          onChange={() => setF((p) => ({ ...p, size: v.id }))}
                        />
                        <VehicleArt
                          type={v.id}
                          className="h-16 w-full text-s-ink transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="mt-3 font-extrabold">{v.name}</span>
                        <span className="mt-1 text-sm text-s-muted">{v.note}</span>
                      </label>
                    ))}
                  </div>
                  {errors["size"] && (
                    <p className="mt-4 text-sm font-semibold text-red-500">{errors["size"]}</p>
                  )}
                </StepHead>
              )}

              {step === 1 && (
                <StepHead
                  headingRef={headingRef}
                  title="Choose your services"
                  text={`Prices shown for a ${vehicleSize(size).name.toLowerCase()}. Combine as many as you like.`}
                >
                  <div className="grid gap-3">
                    {catalog.map((s) => {
                      const on = f.services.includes(s.slug);
                      return (
                        <label
                          key={s.slug}
                          className={cn(
                            "flex cursor-pointer items-center gap-4 rounded-3xl border p-3 pr-5 transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-s-brand",
                            on ? "border-s-ink bg-s-card-2" : "border-s-line hover:bg-s-card-2",
                          )}
                        >
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={on}
                            onChange={() =>
                              setF((p) => ({
                                ...p,
                                services: toggle(p.services, s.slug),
                                time: "",
                              }))
                            }
                          />
                          <Img
                            name={SERVICE_IMAGES[s.slug] ?? "photo-splash"}
                            alt=""
                            sizes="96px"
                            className="size-20 shrink-0 rounded-2xl object-cover sm:size-24"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block font-extrabold">{s.name}</span>
                            <span className="mt-1 line-clamp-2 block text-sm text-s-muted">
                              {s.short}
                            </span>
                            <span className="mt-1.5 block text-sm text-s-muted">
                              ~{hours(s.durationHours)}
                            </span>
                          </span>
                          <span className="text-right">
                            <span className="block font-extrabold tabular-nums">
                              {money(sizedPrice(s.priceFrom, size))}
                            </span>
                            <span
                              className={cn(
                                "ml-auto mt-2 grid size-6 place-items-center rounded-full border transition-colors",
                                on ? "border-s-solid bg-s-solid text-s-on-solid" : "border-s-line",
                              )}
                              aria-hidden
                            >
                              {on && <Check className="size-3.5" />}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  <h3 className="mt-10 text-lg font-extrabold">Add-ons</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {ADDONS.map((a) => {
                      const on = f.addons.includes(a.slug);
                      return (
                        <label
                          key={a.slug}
                          className={cn(
                            "flex cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-s-brand",
                            on ? "border-s-ink bg-s-card-2" : "border-s-line hover:bg-s-card-2",
                          )}
                        >
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={on}
                            onChange={() =>
                              setF((p) => ({ ...p, addons: toggle(p.addons, a.slug), time: "" }))
                            }
                          />
                          <span>
                            <span className="block font-bold">{a.name}</span>
                            <span className="mt-0.5 block text-sm text-s-muted">
                              {a.description}
                            </span>
                          </span>
                          <span className="shrink-0 font-bold tabular-nums">+{money(a.price)}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors["service"] && (
                    <p className="mt-4 text-sm font-semibold text-red-500">{errors["service"]}</p>
                  )}
                </StepHead>
              )}

              {step === 2 && (
                <StepHead
                  headingRef={headingRef}
                  title="Pick a date & time"
                  text={`Your visit takes about ${hours(cart.durationHours)}. Only open times are shown.`}
                >
                  <p id="day-label" className="text-sm font-bold">
                    Date
                  </p>
                  <div
                    role="radiogroup"
                    aria-labelledby="day-label"
                    className="relative -mx-6 mt-3 flex gap-2 overflow-x-auto px-6 pb-2 sm:-mx-9 sm:px-9"
                  >
                    {days.map((d) => (
                      <label
                        key={d.key}
                        className={cn(
                          "flex w-[4.75rem] shrink-0 cursor-pointer flex-col items-center rounded-2xl border py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-s-brand has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-40",
                          f.date === d.key
                            ? "border-s-solid bg-s-solid text-s-on-solid"
                            : "border-s-line hover:bg-s-card-2",
                        )}
                      >
                        <input
                          type="radio"
                          name="day"
                          className="sr-only"
                          disabled={d.closed}
                          checked={f.date === d.key}
                          onChange={() => setF((p) => ({ ...p, date: d.key, time: "" }))}
                        />
                        <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                          {d.dow}
                        </span>
                        <span className="text-2xl font-extrabold tabular-nums">{d.day}</span>
                        <span className="text-xs opacity-70">{d.closed ? "Closed" : d.mon}</span>
                      </label>
                    ))}
                  </div>

                  <p id="time-label" className="mt-8 text-sm font-bold">
                    Start time{" "}
                    {day && <span className="font-normal text-s-muted">· {day.long}</span>}
                  </p>
                  <div className="mt-3">
                    {!f.date ? (
                      <p className="rounded-2xl border border-dashed border-s-line p-5 text-s-muted">
                        Choose a date to see open times.
                      </p>
                    ) : slots.isLoading ? (
                      <p
                        className="flex items-center gap-2 rounded-2xl border border-s-line p-5 text-s-muted"
                        role="status"
                      >
                        <Loader2 className="size-4 animate-spin" aria-hidden /> Checking
                        availability…
                      </p>
                    ) : slots.isError ? (
                      <div className="rounded-2xl border border-s-line p-5" role="alert">
                        <p className="text-s-muted">We couldn't load availability.</p>
                        <button
                          type="button"
                          onClick={() => slots.refetch()}
                          className="mt-2 font-bold text-s-brand"
                        >
                          Try again
                        </button>
                      </div>
                    ) : slots.data?.slots.some((s) => s.available) ? (
                      <div
                        role="radiogroup"
                        aria-labelledby="time-label"
                        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                      >
                        {slots.data.slots.map((s) => (
                          <label
                            key={s.time}
                            className={cn(
                              "cursor-pointer rounded-2xl border py-4 text-center font-bold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-s-brand has-[:disabled]:cursor-not-allowed has-[:disabled]:text-s-muted has-[:disabled]:line-through has-[:disabled]:opacity-50",
                              f.time === s.time
                                ? "border-s-solid bg-s-solid text-s-on-solid"
                                : "border-s-line hover:bg-s-card-2",
                            )}
                          >
                            <input
                              type="radio"
                              name="time"
                              className="sr-only"
                              disabled={!s.available}
                              checked={f.time === s.time}
                              onChange={() => setF((p) => ({ ...p, time: s.time }))}
                            />
                            {s.time}
                          </label>
                        ))}
                      </div>
                    ) : (
                      <p className="rounded-2xl border border-s-line p-5 text-s-muted">
                        No open times that day for this visit length. Try another date.
                      </p>
                    )}
                  </div>
                  {errors["time"] && (
                    <p className="mt-4 text-sm font-semibold text-red-500">{errors["time"]}</p>
                  )}
                </StepHead>
              )}

              {step === 3 && (
                <StepHead
                  headingRef={headingRef}
                  title="Your details"
                  text="So we can confirm your appointment."
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    {(
                      [
                        ["firstName", "First name", "given-name", "text"],
                        ["lastName", "Last name", "family-name", "text"],
                        ["email", "Email", "email", "email"],
                        ["phone", "Phone", "tel", "tel"],
                      ] as const
                    ).map(([k, label, ac, type]) => (
                      <Field key={k} id={k} label={label} error={errors[k]}>
                        <input
                          id={k}
                          type={type}
                          autoComplete={ac}
                          value={f[k]}
                          onChange={set(k)}
                          aria-invalid={!!errors[k]}
                          aria-describedby={errors[k] ? `${k}-err` : undefined}
                          className={inputCls}
                        />
                      </Field>
                    ))}
                  </div>
                  <h3 className="mt-9 text-lg font-extrabold">Vehicle</h3>
                  <div className="mt-4 grid gap-5 sm:grid-cols-4">
                    {(
                      [
                        ["year", "Year", "numeric"],
                        ["make", "Make", "text"],
                        ["model", "Model", "text"],
                        ["color", "Colour (optional)", "text"],
                      ] as const
                    ).map(([k, label, mode]) => (
                      <Field key={k} id={k} label={label} error={errors[k]}>
                        <input
                          id={k}
                          inputMode={mode}
                          value={f[k]}
                          onChange={set(k)}
                          aria-invalid={!!errors[k]}
                          aria-describedby={errors[k] ? `${k}-err` : undefined}
                          className={inputCls}
                        />
                      </Field>
                    ))}
                  </div>
                  <div className="mt-5">
                    <Field id="notes" label="Notes (optional)">
                      <textarea
                        id="notes"
                        rows={3}
                        value={f.notes}
                        onChange={set("notes")}
                        maxLength={1000}
                        placeholder="Paint condition, pet hair, parking access…"
                        className={cn(inputCls, "h-auto py-3")}
                      />
                    </Field>
                  </div>
                </StepHead>
              )}

              {step === 4 && (
                <StepHead
                  headingRef={headingRef}
                  title="Confirm your booking"
                  text="Check everything below, then send your request."
                >
                  <dl className="divide-y divide-s-line rounded-3xl border border-s-line">
                    {[
                      {
                        label: "Vehicle",
                        value: `${vehicleSize(size).name} · ${f.year} ${f.make} ${f.model}`,
                        to: 0,
                      },
                      {
                        label: "Services",
                        value: [
                          ...cart.services.map((s) => s.name),
                          ...cart.addons.map((a) => a.name),
                        ].join(", "),
                        to: 1,
                      },
                      { label: "When", value: when ?? "", to: 2 },
                      {
                        label: "Contact",
                        value: `${f.firstName} ${f.lastName} · ${f.email} · ${f.phone}`,
                        to: 3,
                      },
                    ].map((r) => (
                      <div key={r.label} className="flex items-start gap-4 p-5">
                        <dt className="w-24 shrink-0 text-sm font-bold text-s-muted">{r.label}</dt>
                        <dd className="min-w-0 flex-1 break-words font-semibold">{r.value}</dd>
                        <button
                          type="button"
                          onClick={() => go(r.to)}
                          className="shrink-0 text-s-muted hover:text-s-ink"
                        >
                          <Pencil className="size-4" aria-hidden />
                          <span className="sr-only">Edit {r.label.toLowerCase()}</span>
                        </button>
                      </div>
                    ))}
                  </dl>
                </StepHead>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between gap-3 border-t border-s-line pt-6">
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className="s-btn s-btn-ghost">
                <ArrowLeft aria-hidden /> Back
              </button>
            ) : (
              <span />
            )}
            {step < 4 ? (
              <button type="button" onClick={next} className="s-btn s-btn-solid">
                Continue <ArrowRight aria-hidden />
              </button>
            ) : (
              <button type="button" onClick={submit} disabled={busy} className="s-btn s-btn-brand">
                {busy ? <Loader2 className="animate-spin" aria-hidden /> : null}
                {busy ? "Sending…" : "Confirm booking"}
                {!busy && <ArrowRight aria-hidden />}
              </button>
            )}
          </div>
        </div>
      </section>
      {summary}
    </div>
  );
}

function StepHead({
  title,
  text,
  headingRef,
  children,
}: {
  title: string;
  text: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  children: ReactNode;
}) {
  return (
    <div>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-3xl font-extrabold outline-none sm:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-2 text-lg text-s-muted">{text}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}
