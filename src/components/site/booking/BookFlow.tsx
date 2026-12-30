import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleCheck,
  Clock,
  Copy,
  Instagram,
  MessageCircle,
  Loader2,
  Pencil,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { businessLocalToIso } from "@/lib/booking-validation";
import { useServiceCatalog } from "@/lib/catalog";
import { money, TZ } from "@/lib/format";
import {
  ADDONS,
  bookingCart,
  sizedPrice,
  TIME_SLOTS,
  vehicleSize,
  VEHICLE_SIZES,
  type VehicleSizeId,
} from "@/lib/knowledge";
import { BRAND, MESSAGE } from "@/lib/brand";
import { createBooking, getAvailability } from "@/lib/public.functions";
import { cn } from "@/lib/utils";
import { ease, Img } from "../anim";

const VEHICLE_IMAGES: Record<VehicleSizeId, string> = {
  coupe: "car-coupe",
  sedan: "car-sedan",
  suv: "car-suv",
  "suv-xl": "car-suv-xl",
  truck: "car-truck",
};

const STEPS = ["Vehicle", "Services", "Date & time", "Your details", "Review"] as const;
const LAST = STEPS.length - 1;
const MAX_VISIT_HOURS = 10;
const DRAFT_KEY = "booking-draft";
/** No database: the flow writes a message the customer sends to the business. */
const BY_DM = !BRAND.hasBackend;
/** Words for a visit at the customer's address or a drop-off at the shop. */
const SITE = BRAND.comesToYou
  ? {
      stay: "At your door",
      ready: "Time on site",
      readyBy: "Confirmed by message",
      final: "after we see the car.",
      when: "Choose the time you'd prefer. We confirm it by message.",
      details: "So we know who to visit and what we're working on.",
      price: "Final price confirmed by message",
      line: "Preferred visit",
      notes: "Your area or ZIP, stains, pet hair, where to park…",
    }
  : {
      stay: "Drop-off",
      ready: "Ready date",
      readyBy: "Set by the shop",
      final: "by the shop.",
      when: "Choose the drop-off you'd prefer. The shop confirms it by message.",
      details: "So the shop knows what's coming in.",
      price: "Final price set by the shop",
      line: "Preferred drop-off",
      notes: "Paint condition, pet hair, gate code, where to park…",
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

const EMPTY: Form = {
  size: null,
  services: [],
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
};

const MAX_YEAR = new Date().getFullYear() + 1;
const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name"),
  lastName: z.string().trim().min(1, "Enter your last name"),
  email: z.string().trim().email("Enter a valid email"),
  phone: z
    .string()
    .trim()
    .refine((p) => p.replace(/\D/g, "").length >= 10, "Enter a 10-digit phone number"),
  year: z.coerce
    .number({ message: "Enter the model year" })
    .int("Enter the model year")
    .min(1950, "Enter a year after 1950")
    .max(MAX_YEAR, `Enter a year up to ${MAX_YEAR}`),
  make: z.string().trim().min(1, "Enter the make"),
  model: z.string().trim().min(1, "Enter the model"),
});
// The business replies in the DM thread, so it needs no email or phone.
const detailsSchema = BY_DM ? contactSchema.omit({ email: true, phone: true }) : contactSchema;

const toggle = (list: string[], v: string) =>
  list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
const hours = (h: number) => {
  const m = Math.round(h * 60);
  return m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}` : `${m}m`;
};
/** Without a live calendar the business sets the length of the job, so none is promised. */
const stay = (h: number) => (BY_DM ? SITE.stay : hours(h));
/** US phone as the user types: (210) 555-0134. */
function formatPhone(v: string) {
  const d = v
    .replace(/\D/g, "")
    .replace(/^1(?=\d{10})/, "")
    .slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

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
      closed: !BY_DM && dow === "Sun",
    };
  });
}

/** Calendar file so the customer can drop the visit into any calendar app. */
function downloadIcs(opts: {
  date: string;
  time: string;
  hours: number;
  title: string;
  details: string;
}) {
  let start: Date;
  try {
    start = new Date(businessLocalToIso(opts.date, opts.time));
  } catch {
    return;
  }
  const end = new Date(start.getTime() + opts.hours * 3_600_000);
  const stamp = (d: Date) =>
    d
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
  const esc = (s: string) => s.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${BRAND.productName}//Booking//EN`,
    "BEGIN:VEVENT",
    `UID:${stamp(start)}-${Math.random().toString(36).slice(2)}@demo-detailing`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(opts.title)}`,
    `DESCRIPTION:${esc(opts.details)}`,
    `LOCATION:${esc(BRAND.location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), {
    href: url,
    download: "detail-appointment.ics",
  });
  a.click();
  URL.revokeObjectURL(url);
}

const inputCls =
  "mt-2 h-12 w-full min-w-0 rounded-2xl border border-s-line bg-s-card-2 px-4 text-base text-s-ink outline-none transition-[border-color,box-shadow] placeholder:text-s-muted/70 focus:border-s-brand focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--s-brand)_16%,transparent)] aria-[invalid=true]:border-red-400";

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("min-w-0", className)}>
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

function ErrorNote({ children }: { children?: string }) {
  return (
    <AnimatePresence>
      {children && (
        <motion.p
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-4 text-sm font-semibold text-red-500"
        >
          {children}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function BookFlow({
  initialService,
  embedded = false,
}: {
  initialService?: string;
  /** Inside another page: the phone action bar sticks to this section, not the whole viewport. */
  embedded?: boolean;
}) {
  const catalog = useServiceCatalog();
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ when: string; ref: string; snapshot: Form } | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [f, setF] = useState<Form>(() => ({
    ...EMPTY,
    services:
      initialService && catalog.some((s) => s.slug === initialService) ? [initialService] : [],
  }));
  const set = (k: TextField) => (e: { target: { value: string } }) =>
    setF((p) => ({ ...p, [k]: k === "phone" ? formatPhone(e.target.value) : e.target.value }));
  const days = useMemo(() => nextDays(14), []);
  const size = f.size ?? "sedan";
  const cart = bookingCart(f.services, f.addons, catalog, size);
  const avail = useServerFn(getAvailability);
  const book = useServerFn(createBooking);
  const slots = useQuery({
    queryKey: ["availability", f.date, f.services, f.addons],
    queryFn: () =>
      BY_DM
        ? { slots: TIME_SLOTS.map((time) => ({ time, available: true })) }
        : avail({ data: { date: f.date, serviceSlugs: f.services, addonSlugs: f.addons } }),
    enabled: !!f.date && f.services.length > 0 && step === 2,
    staleTime: 15_000,
    retry: 2,
  });
  const day = days.find((d) => d.key === f.date);
  const when = day && f.time ? `${day.long} at ${f.time}` : null;

  // Restore an unfinished booking after a refresh; prefill contact details for signed-in users.
  const restored = useRef(false);
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw) as { f: Form; step: number; reached: number };
        const valid = days.some((x) => x.key === d.f.date);
        setF((p) => ({
          ...d.f,
          services:
            initialService && !d.f.services.includes(initialService) ? p.services : d.f.services,
          date: valid ? d.f.date : "",
          time: valid ? d.f.time : "",
        }));
        const s = Math.min(d.step, valid ? LAST : 2);
        setStep(s);
        setReached(Math.max(s, Math.min(d.reached, valid ? LAST : 2)));
      }
    } catch {
      /* storage blocked or bad draft: start fresh */
    }
    restored.current = true;
    if (BY_DM) return;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        const u = data.session?.user;
        if (!u) return;
        const [first = "", ...rest] = String(u.user_metadata["full_name"] ?? "")
          .trim()
          .split(/\s+/);
        setF((p) => ({
          ...p,
          email: p.email || u.email || "",
          firstName: p.firstName || first,
          lastName: p.lastName || rest.join(" "),
        }));
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!restored.current || done) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ f, step, reached }));
    } catch {
      /* storage full or blocked */
    }
  }, [f, step, reached, done]);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) headingRef.current?.focus({ preventScroll: true });
    mounted.current = true;
  }, [step, done]);

  const check = (s: number, form: Form = f): Record<string, string | undefined> => {
    if (s === 0) return form.size ? {} : { size: "Choose your vehicle type to see prices." };
    if (s === 1) {
      if (!form.services.length) return { service: "Choose at least one service." };
      if (!BY_DM && cart.durationHours > MAX_VISIT_HOURS)
        return {
          service: `That's about ${hours(cart.durationHours)} of work, more than one visit allows. Remove a service to continue.`,
        };
      return {};
    }
    if (s === 2)
      return form.date && form.time
        ? {}
        : { time: form.date ? "Choose a start time." : "Choose a date." };
    if (s === 3) {
      const r = detailsSchema.safeParse(form);
      return r.success
        ? {}
        : Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message]));
    }
    return {};
  };

  // Once a step has shown errors, re-check as the user fixes them.
  useEffect(() => {
    if (Object.keys(errors).length) setErrors(check(step));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f]);

  const go = (to: number) => {
    setErrors({});
    setCartOpen(false);
    setStep(to);
    setReached((r) => Math.max(r, to));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const next = () => {
    const e = check(step);
    setErrors(e);
    if (Object.keys(e).length) {
      // Bring the first problem into view (matters on phones where the form is long).
      requestAnimationFrame(() =>
        document
          .querySelector<HTMLElement>("#booking [aria-invalid='true'], #booking [role='alert']")
          ?.scrollIntoView({ behavior: "smooth", block: "center" }),
      );
      return;
    }
    go(step + 1);
  };

  const pickSize = (id: VehicleSizeId) => {
    const first = !f.size;
    setF((p) => ({ ...p, size: id }));
    setErrors({});
    // First pick moves straight on; later changes stay put so the user can compare.
    if (first) setTimeout(() => go(1), 280);
  };

  const submit = async () => {
    for (let s = 0; s < LAST; s++) {
      if (Object.keys(check(s)).length) return go(s);
    }
    if (BY_DM) {
      setDone({ when: when ?? "", ref: "", snapshot: f });
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setBusy(true);
    try {
      const res = await book({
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
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
      setDone({
        when: when ?? "",
        ref: String(res.appointmentId).slice(0, 8).toUpperCase(),
        snapshot: f,
      });
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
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

  const lines = (
    <>
      {cart.services.length + cart.addons.length > 0 ? (
        <ul className="space-y-2.5 text-[15px]">
          {cart.services.map((s) => (
            <li key={s.slug} className="flex justify-between gap-4">
              <span className="min-w-0">{s.name}</span>
              <span className="font-semibold tabular-nums">
                {money(sizedPrice(s.priceFrom, size))}
              </span>
            </li>
          ))}
          {cart.addons.map((a) => (
            <li key={a.slug} className="flex justify-between gap-4 text-s-muted">
              <span className="min-w-0">+ {a.name}</span>
              <span className="tabular-nums">{money(a.price)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[15px] text-s-muted">No services selected yet.</p>
      )}
    </>
  );

  const summary = (
    <aside
      aria-label="Your booking"
      className="glass hidden rounded-[32px] p-6 sm:p-8 lg:sticky lg:top-28 lg:block"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold">Your booking</h2>
        {!done && (f.size || f.services.length > 0) && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-s-muted hover:text-s-ink"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Start over
          </button>
        )}
      </div>
      <AnimatePresence initial={false}>
        {f.size && (
          <motion.div
            key={f.size}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease }}
            className="relative mt-5 aspect-[16/9] overflow-hidden rounded-3xl bg-[#eef0f4]"
          >
            <Img
              name={VEHICLE_IMAGES[f.size]}
              alt=""
              sizes="400px"
              className="size-full object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-3 pt-10 text-sm font-bold text-white">
              {f.make || f.model
                ? `${f.year} ${f.make} ${f.model}`.trim()
                : vehicleSize(f.size).name}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      <dl className="mt-6 space-y-3.5 border-b border-s-line pb-6 text-[15px]">
        {[
          { Icon: Car, label: "Vehicle", value: f.size ? vehicleSize(f.size).name : null, to: 0 },
          {
            Icon: Sparkles,
            label: "Services",
            value: f.services.length ? `${f.services.length + f.addons.length} selected` : null,
            to: 1,
          },
          { Icon: CalendarDays, label: "When", value: when, to: 2 },
        ].map(({ Icon, label, value, to }) => (
          <div key={label} className="flex items-start justify-between gap-4">
            <dt className="flex items-center gap-3 text-s-muted">
              <Icon className="size-4" aria-hidden /> {label}
            </dt>
            <dd className="text-right font-semibold">
              {value && !done && to <= reached && to !== step ? (
                <button
                  type="button"
                  onClick={() => go(to)}
                  className="text-right hover:text-s-brand"
                >
                  {value}
                </button>
              ) : (
                (value ?? <span className="text-s-muted">Not set</span>)
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="py-6">{lines}</div>
      <div className="rounded-3xl bg-s-card-2 p-5">
        <div className="flex items-center justify-between">
          <span className="font-bold">Estimated total</span>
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
            <Clock className="size-4" aria-hidden /> {BY_DM ? SITE.ready : "Time on site"}
          </span>
          <span>
            {BY_DM ? SITE.readyBy : cart.durationHours ? hours(cart.durationHours) : "Not set"}
          </span>
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-s-muted">
        Starting price for your vehicle size. Nothing is charged online; the final price is
        confirmed{" "}
        {BY_DM ? SITE.final : "after an in-person inspection. Give 24 hours' notice to reschedule."}
      </p>
    </aside>
  );

  if (done) {
    const s = done.snapshot;
    const scart = bookingCart(s.services, s.addons, catalog, s.size ?? "sedan");
    if (BY_DM)
      return (
        <SendByDm
          form={s}
          cart={scart}
          when={done.when}
          headingRef={headingRef}
          onEdit={() => setDone(null)}
        />
      );
    return (
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="mx-auto max-w-2xl overflow-hidden rounded-[32px] border border-s-line bg-s-card"
      >
        <div className="relative bg-[radial-gradient(ellipse_70%_90%_at_50%_0%,color-mix(in_oklab,var(--s-brand)_16%,transparent),transparent_70%)] p-8 text-center sm:p-12">
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 16, delay: 0.15 }}
            className="mx-auto grid size-20 place-items-center rounded-full bg-s-brand text-s-on-brand"
          >
            <CircleCheck className="size-10" aria-hidden />
          </motion.div>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-7 text-3xl font-extrabold outline-none sm:text-4xl"
          >
            Request sent, {s.firstName}.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-s-muted">
            {BRAND.productName} will confirm <strong className="text-s-ink">{done.when}</strong> by
            phone or email, usually within a few hours.
          </p>
        </div>
        <dl className="divide-y divide-s-line border-y border-s-line bg-s-card-2 text-[15px]">
          {[
            ["Reference", done.ref],
            ["Vehicle", `${s.year} ${s.make} ${s.model}`],
            [
              "Services",
              [...scart.services.map((x) => x.name), ...scart.addons.map((x) => x.name)].join(", "),
            ],
            ["Estimated total", money(scart.price)],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-4 px-6 py-4 sm:px-10">
              <dt className="w-32 shrink-0 text-s-muted">{k}</dt>
              <dd className="min-w-0 flex-1 break-words text-right font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-3 p-6 sm:flex-row sm:justify-center sm:p-10">
          <button
            type="button"
            onClick={() =>
              downloadIcs({
                date: s.date,
                time: s.time,
                hours: scart.durationHours,
                title: `${BRAND.productName}: ${scart.services.map((x) => x.name).join(", ")}`,
                details: `Requested detail for ${s.year} ${s.make} ${s.model}. Reference ${done.ref}. Awaiting confirmation.`,
              })
            }
            className="s-btn s-btn-ghost"
          >
            <CalendarPlus aria-hidden /> Add to calendar
          </button>
          <Link to="/" className="s-btn s-btn-solid">
            Back to home <ArrowRight aria-hidden />
          </Link>
        </div>
      </motion.section>
    );
  }

  const nav = (
    <>
      {step > 0 ? (
        <button
          type="button"
          onClick={() => go(step - 1)}
          className="s-btn s-btn-ghost max-sm:px-4"
        >
          <ArrowLeft aria-hidden /> <span className="max-sm:sr-only">Back</span>
        </button>
      ) : (
        <span />
      )}
      {step < LAST ? (
        <button type="button" onClick={next} className="s-btn s-btn-solid">
          Continue <ArrowRight aria-hidden />
        </button>
      ) : (
        <button
          type="button"
          onClick={submit}
          disabled={busy}
          className="s-btn s-btn-brand s-btn-shine"
        >
          {busy ? <Loader2 className="animate-spin" aria-hidden /> : null}
          {busy ? (
            "Sending…"
          ) : (
            <>
              {BY_DM ? "Finish" : "Send"}
              <span className="max-[399px]:hidden"> request</span>
            </>
          )}
          {!busy && <ArrowRight aria-hidden />}
        </button>
      )}
    </>
  );

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
      <section className="min-w-0 overflow-hidden rounded-[28px] border border-s-line bg-s-card sm:rounded-[32px]">
        {/* Progress: compact bar on phones, labelled steps from tablet up */}
        <div className="border-b border-s-line bg-s-card-2 px-5 py-4 sm:hidden">
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold">{STEPS[step]}</span>
            <span className="text-s-muted">
              Step {step + 1} of {STEPS.length}
            </span>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-s-line" aria-hidden>
            <motion.div
              className="h-full rounded-full bg-s-brand"
              animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              transition={{ duration: 0.5, ease }}
            />
          </div>
        </div>
        <ol
          aria-label="Booking progress"
          className="hidden items-center gap-2 border-b border-s-line bg-s-card-2 px-8 py-5 sm:flex"
        >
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
                {i < LAST && (
                  <span className="relative h-px flex-1 bg-s-line" aria-hidden>
                    <motion.span
                      className="absolute inset-y-0 left-0 bg-s-brand"
                      initial={false}
                      animate={{ width: i < step ? "100%" : "0%" }}
                      transition={{ duration: 0.5, ease }}
                    />
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div className="p-5 sm:p-9">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease }}
            >
              {step === 0 && (
                <StepHead
                  headingRef={headingRef}
                  title="What are we detailing?"
                  text="Prices are set by vehicle size."
                >
                  <div
                    role="radiogroup"
                    aria-label="Vehicle type"
                    className="grid grid-cols-2 gap-3 sm:grid-cols-6 xl:grid-cols-5"
                  >
                    {VEHICLE_SIZES.map((v, i) => (
                      <label
                        key={v.id}
                        className={cn(
                          "group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border bg-s-card text-left transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-lg has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-s-brand",
                          f.size === v.id ? "border-s-brand ring-2 ring-s-brand" : "border-s-line",
                          "sm:col-span-2 xl:col-span-1",
                          // Tablet: 3 + 2 rows, second row centred.
                          i === 3 && "sm:col-start-2 xl:col-start-auto",
                          // Odd card out fills the last row of the 2-column phone grid.
                          i === VEHICLE_SIZES.length - 1 && "col-span-2 xl:col-span-1",
                        )}
                      >
                        <input
                          type="radio"
                          name="vehicle"
                          className="sr-only"
                          checked={f.size === v.id}
                          onChange={() => pickSize(v.id)}
                        />
                        <AnimatePresence>
                          {f.size === v.id && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              className="absolute right-3 top-3 z-10 grid size-7 place-items-center rounded-full bg-s-brand text-s-on-brand shadow-lg"
                              aria-hidden
                            >
                              <Check className="size-4" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                        <span
                          className={cn(
                            "relative block aspect-[4/5] overflow-hidden bg-[#eef0f4]",
                            i === VEHICLE_SIZES.length - 1 && "aspect-[16/9] sm:aspect-[4/5]",
                          )}
                        >
                          <Img
                            name={VEHICLE_IMAGES[v.id]}
                            alt=""
                            sizes="(min-width: 1280px) 240px, (min-width: 640px) 33vw, 50vw"
                            className={cn(
                              "size-full object-cover transition-[transform,opacity] duration-700 group-hover:scale-105",
                              f.size && f.size !== v.id && "opacity-50",
                            )}
                          />
                        </span>
                        <span className="block px-4 pb-4 pt-3.5">
                          <span className="block font-extrabold leading-tight">{v.name}</span>
                          <span className="mt-1 block text-sm text-s-muted">{v.note}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  <ErrorNote>{errors["size"]}</ErrorNote>
                </StepHead>
              )}

              {step === 1 && (
                <StepHead
                  headingRef={headingRef}
                  title="Choose your services"
                  text={`Prices for a ${vehicleSize(size).name.toLowerCase()}. Combine as many as you like.`}
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    {catalog.map((s) => {
                      const on = f.services.includes(s.slug);
                      return (
                        <label
                          key={s.slug}
                          className={cn(
                            "flex cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-s-brand",
                            on ? "border-s-brand bg-s-card-2" : "border-s-line hover:bg-s-card-2",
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
                          <span className="min-w-0">
                            <span className="block font-bold">{s.name}</span>
                            <span className="mt-0.5 block text-sm text-s-muted">{s.short}</span>
                            <span className="mt-1.5 inline-flex items-center gap-1 text-sm text-s-muted">
                              <Clock className="size-3.5" aria-hidden /> {stay(s.durationHours)}
                            </span>
                          </span>
                          <span className="shrink-0 font-bold tabular-nums">
                            {money(sizedPrice(s.priceFrom, size))}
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
                            on ? "border-s-brand bg-s-card-2" : "border-s-line hover:bg-s-card-2",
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
                          <span className="min-w-0">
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
                  <ErrorNote>{errors["service"]}</ErrorNote>
                </StepHead>
              )}

              {step === 2 && (
                <StepHead
                  headingRef={headingRef}
                  title={BY_DM ? "When suits you?" : "Pick a date and time"}
                  text={
                    BY_DM
                      ? SITE.when
                      : `Your visit takes about ${hours(cart.durationHours)}. Only open times are shown.`
                  }
                >
                  <DayPicker
                    days={days}
                    value={f.date}
                    onChange={(key) => setF((p) => ({ ...p, date: key, time: "" }))}
                  />

                  <p id="time-label" className="mt-8 text-sm font-bold">
                    Start time{" "}
                    {day && <span className="font-normal text-s-muted">on {day.long}</span>}
                  </p>
                  <div className="mt-3">
                    {!f.date ? (
                      <p className="rounded-2xl border border-dashed border-s-line p-5 text-s-muted">
                        Choose a date to see open times.
                      </p>
                    ) : slots.isLoading ? (
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="status">
                        <span className="sr-only">Checking availability…</span>
                        {[0, 1, 2, 3].map((i) => (
                          <span key={i} className="h-14 animate-pulse rounded-2xl bg-s-card-2" />
                        ))}
                      </div>
                    ) : slots.isError ? (
                      <div className="rounded-2xl border border-s-line p-5" role="alert">
                        <p className="text-s-muted">Open times didn't load.</p>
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
                        {slots.data.slots.map((s, i) => (
                          <motion.label
                            key={s.time}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.04 }}
                            className={cn(
                              "flex h-14 cursor-pointer items-center justify-center rounded-2xl border font-bold tabular-nums transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-s-brand has-[:disabled]:cursor-not-allowed has-[:disabled]:text-s-muted has-[:disabled]:line-through has-[:disabled]:opacity-50",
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
                          </motion.label>
                        ))}
                      </div>
                    ) : (
                      <p className="rounded-2xl border border-s-line p-5 text-s-muted">
                        No open times that day for a visit this long. Try another date.
                      </p>
                    )}
                  </div>
                  <ErrorNote>{errors["time"]}</ErrorNote>
                </StepHead>
              )}

              {step === 3 && (
                <StepHead
                  headingRef={headingRef}
                  title="Your details"
                  text={BY_DM ? SITE.details : "So we can confirm your appointment."}
                >
                  {/* A real form: Enter moves on, and browsers can autofill. */}
                  <form
                    noValidate
                    onSubmit={(e: FormEvent) => {
                      e.preventDefault();
                      next();
                    }}
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      {(
                        [
                          ["firstName", "First name", "given-name", "text", "text"],
                          ["lastName", "Last name", "family-name", "text", "text"],
                          ["email", "Email", "email", "email", "email"],
                          ["phone", "Phone", "tel", "tel", "tel"],
                        ] as const
                      )
                        .filter(([k]) => !BY_DM || (k !== "email" && k !== "phone"))
                        .map(([k, label, ac, type, mode]) => (
                          <Field key={k} id={k} label={label} error={errors[k]}>
                            <input
                              id={k}
                              type={type}
                              inputMode={mode}
                              autoComplete={ac}
                              value={f[k]}
                              onChange={set(k)}
                              placeholder={k === "phone" ? "(210) 555-0134" : undefined}
                              aria-invalid={!!errors[k]}
                              aria-describedby={errors[k] ? `${k}-err` : undefined}
                              className={inputCls}
                            />
                          </Field>
                        ))}
                    </div>
                    <h3 className="mt-9 text-lg font-extrabold">Vehicle</h3>
                    <div className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-4">
                      {(
                        [
                          ["year", "Year", "numeric", "2022"],
                          ["make", "Make", "text", "Toyota"],
                          ["model", "Model", "text", "Tacoma"],
                          ["color", "Color (optional)", "text", "Black"],
                        ] as const
                      ).map(([k, label, mode, ph]) => (
                        <Field key={k} id={k} label={label} error={errors[k]}>
                          <input
                            id={k}
                            inputMode={mode}
                            maxLength={k === "year" ? 4 : 40}
                            value={f[k]}
                            onChange={set(k)}
                            placeholder={ph}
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
                          placeholder={SITE.notes}
                          className={cn(inputCls, "h-auto py-3")}
                        />
                      </Field>
                    </div>
                    <button type="submit" className="sr-only" tabIndex={-1}>
                      Continue
                    </button>
                  </form>
                </StepHead>
              )}

              {step === LAST && (
                <StepHead
                  headingRef={headingRef}
                  title={BY_DM ? "Review your request" : "Review and send"}
                  text="Check the details below. Nothing is charged online."
                >
                  <dl className="divide-y divide-s-line rounded-3xl border border-s-line">
                    {[
                      {
                        label: "Vehicle",
                        value: `${f.year} ${f.make} ${f.model}${f.color ? `, ${f.color}` : ""} (${vehicleSize(size).name})`,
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
                        value: [
                          f.firstName + " " + f.lastName,
                          ...(BY_DM ? [] : [f.email, f.phone]),
                        ].join("\n"),
                        to: 3,
                      },
                    ].map((r) => (
                      <div key={r.label} className="flex items-start gap-3 p-4 sm:p-5">
                        <div className="min-w-0 flex-1 sm:flex sm:gap-4">
                          <dt className="text-sm font-bold text-s-muted sm:w-24 sm:shrink-0">
                            {r.label}
                          </dt>
                          <dd className="mt-1 min-w-0 whitespace-pre-line font-semibold [overflow-wrap:anywhere] sm:mt-0 sm:flex-1">
                            {r.value}
                          </dd>
                        </div>
                        <button
                          type="button"
                          onClick={() => go(r.to)}
                          className="grid size-9 shrink-0 place-items-center rounded-full text-s-muted transition-colors hover:bg-s-card-2 hover:text-s-ink"
                        >
                          <Pencil className="size-4" aria-hidden />
                          <span className="sr-only">Edit {r.label.toLowerCase()}</span>
                        </button>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 flex items-center justify-between rounded-3xl bg-s-card-2 p-5">
                    <span>
                      <span className="block font-bold">Estimated total</span>
                      <span className="text-sm text-s-muted">
                        {BY_DM ? SITE.price : `About ${hours(cart.durationHours)} on site`}
                      </span>
                    </span>
                    <span className="text-3xl font-extrabold tabular-nums">
                      {money(cart.price)}
                    </span>
                  </div>
                </StepHead>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 hidden items-center justify-between gap-3 border-t border-s-line pt-6 lg:flex">
            {nav}
          </div>
        </div>
      </section>
      {summary}

      {/* Phone/tablet action bar: total always visible, tap to see what's in the booking. */}
      <div
        className={cn(
          embedded ? "sticky" : "fixed inset-x-0",
          "bottom-0 z-40 min-w-0 bg-gradient-to-t from-s-bg via-s-bg/85 to-transparent px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-8 lg:hidden",
        )}
      >
        <div className="glass mx-auto max-w-2xl overflow-hidden rounded-[26px]">
          <AnimatePresence initial={false}>
            {cartOpen && (
              <motion.div
                id="booking-cart"
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: 0.35, ease }}
                className="overflow-hidden"
              >
                <div className="max-h-[45vh] overflow-y-auto border-b border-s-line px-5 pb-4 pt-5">
                  {f.size && (
                    <p className="mb-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-s-muted">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <Car className="size-4" aria-hidden /> {vehicleSize(f.size).name}
                      </span>
                      {when && (
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="size-4 shrink-0" aria-hidden /> {when}
                        </span>
                      )}
                    </p>
                  )}
                  {lines}
                  <p className="mt-4 text-xs text-s-muted">
                    Starting prices. Final price confirmed at inspection; nothing charged online.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="flex items-center gap-2 p-2.5 pl-4 sm:gap-3">
            <button
              type="button"
              onClick={() => setCartOpen((o) => !o)}
              aria-expanded={cartOpen}
              aria-controls="booking-cart"
              className="flex min-w-0 flex-1 items-center gap-2 text-left"
            >
              <span className="min-w-0">
                <motion.span
                  key={cart.price}
                  initial={{ opacity: 0.4, y: -3 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="block text-lg font-extrabold leading-tight tabular-nums"
                >
                  {money(cart.price)}
                </motion.span>
                <span className="block truncate text-xs text-s-muted">
                  {f.services.length
                    ? `${f.services.length + f.addons.length} item${f.services.length + f.addons.length > 1 ? "s" : ""}`
                    : "Est. total"}
                  {f.services.length > 0 && (
                    <span className="max-[399px]:hidden"> · {stay(cart.durationHours)}</span>
                  )}
                </span>
              </span>
              <ChevronUp
                className={cn(
                  "size-4 shrink-0 text-s-muted transition-transform",
                  !cartOpen && "rotate-180",
                )}
                aria-hidden
              />
            </button>
            <div className="flex items-center gap-2">{nav}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Last step without a database: the finished request as text, ready to send on WhatsApp or Instagram. */
function SendByDm({
  form,
  cart,
  when,
  headingRef,
  onEdit,
}: {
  form: Form;
  cart: ReturnType<typeof bookingCart>;
  when: string;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onEdit: () => void;
}) {
  const text = [
    `Hi ${BRAND.productName}, I'd like to book in.`,
    "",
    `Name: ${form.firstName} ${form.lastName}`,
    `Vehicle: ${form.year} ${form.make} ${form.model}${form.color ? `, ${form.color}` : ""}`,
    `Services: ${[...cart.services, ...cart.addons].map((x) => x.name).join(", ")}`,
    `${SITE.line}: ${when}`,
    `Website estimate: ${money(cart.price)}`,
    ...(form.notes.trim() ? [`Notes: ${form.notes.trim()}`] : []),
  ].join("\n");
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      toast.error("Copying was blocked. Select the text above and copy it by hand.");
    }
  };
  return (
    <section className="mx-auto max-w-2xl rounded-[32px] border border-s-line bg-s-card p-6 sm:p-10">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-2xl font-extrabold outline-none sm:text-3xl"
      >
        One step left, {form.firstName}.
      </h2>
      <p className="mt-3 text-lg text-s-muted">
        {BRAND.whatsapp
          ? "Nothing has been sent yet. WhatsApp opens with this message already typed, so you only press send."
          : `Nothing has been sent yet. Copy your request, then paste it into a message to @${BRAND.instagram.handle}.`}
      </p>
      <p className="mt-6 select-text whitespace-pre-line rounded-2xl bg-s-card-2 p-5 text-base leading-relaxed [overflow-wrap:anywhere]">
        {text}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {BRAND.whatsapp ? (
          <a
            {...MESSAGE.link}
            href={`${MESSAGE.link.href}?text=${encodeURIComponent(text)}`}
            className="s-btn s-btn-brand"
          >
            <MessageCircle aria-hidden /> Send on WhatsApp
          </a>
        ) : (
          <a {...MESSAGE.link} onClick={copy} className="s-btn s-btn-brand">
            <Instagram aria-hidden /> Copy and open Instagram
          </a>
        )}
        <button type="button" onClick={copy} className="s-btn s-btn-ghost">
          {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
          <span aria-live="polite">{copied ? "Copied" : "Copy only"}</span>
        </button>
        <button type="button" onClick={onEdit} className="s-btn s-btn-ghost">
          <Pencil aria-hidden /> Edit
        </button>
      </div>
    </section>
  );
}

function DayPicker({
  days,
  value,
  onChange,
}: {
  days: ReturnType<typeof nextDays>;
  value: string;
  onChange: (key: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) =>
    scroller.current?.scrollBy({
      left: dir * scroller.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  const months = [...new Set(days.map((d) => d.mon))].join(" – ");
  return (
    <div>
      <div className="flex items-center justify-between">
        <p id="day-label" className="text-sm font-bold">
          Date <span className="font-normal text-s-muted">{months}</span>
        </p>
        <div className="hidden gap-1 sm:flex">
          {([-1, 1] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => scroll(d)}
              className="grid size-9 place-items-center rounded-full border border-s-line text-s-muted transition-colors hover:text-s-ink"
            >
              {d < 0 ? (
                <ChevronLeft className="size-4" aria-hidden />
              ) : (
                <ChevronRight className="size-4" aria-hidden />
              )}
              <span className="sr-only">{d < 0 ? "Earlier dates" : "Later dates"}</span>
            </button>
          ))}
        </div>
      </div>
      <div
        ref={scroller}
        role="radiogroup"
        aria-labelledby="day-label"
        className="relative -mx-5 mt-3 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-9 sm:scroll-px-9 sm:px-9 [&::-webkit-scrollbar]:hidden"
      >
        {days.map((d) => (
          <label
            key={d.key}
            className={cn(
              "flex w-[4.5rem] shrink-0 snap-start cursor-pointer flex-col items-center rounded-2xl border py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-s-brand has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-40",
              value === d.key
                ? "border-s-solid bg-s-solid text-s-on-solid"
                : "border-s-line hover:bg-s-card-2",
            )}
          >
            <input
              type="radio"
              name="day"
              className="sr-only"
              disabled={d.closed}
              checked={value === d.key}
              onChange={() => onChange(d.key)}
            />
            <span className="text-xs font-bold uppercase tracking-wider opacity-70">{d.dow}</span>
            <span className="text-2xl font-extrabold tabular-nums">{d.day}</span>
            <span className="text-xs opacity-70">{d.closed ? "Closed" : d.mon}</span>
          </label>
        ))}
      </div>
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
        className="text-[1.75rem] font-extrabold leading-tight outline-none sm:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-2 text-base text-s-muted sm:text-lg">{text}</p>
      <div className="mt-7 sm:mt-8">{children}</div>
    </div>
  );
}
