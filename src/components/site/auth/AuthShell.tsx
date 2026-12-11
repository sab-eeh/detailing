import { Link } from "@tanstack/react-router";
import { motion, MotionConfig } from "motion/react";
import { ArrowLeft, Eye, EyeOff, type LucideIcon } from "lucide-react";
import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { ease, Img } from "../anim";

/**
 * Split auth layout: cinematic photo panel + form panel, always in the dark brand theme.
 * On phones the photo becomes a short banner and the form slides up over it.
 */
export function AuthShell({
  heading,
  lead,
  children,
}: {
  heading: ReactNode;
  lead: ReactNode;
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="site theme-dark min-h-dvh lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        {/* Photo panel */}
        <div className="relative h-[34vh] min-h-56 overflow-hidden lg:sticky lg:top-0 lg:h-dvh">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease }}
          >
            <Img
              name="gallery-c63"
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              alt=""
              className="h-full w-full object-cover object-[50%_60%]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-[#070708] lg:bg-gradient-to-r lg:from-black/75 lg:via-black/40 lg:to-black/10" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-8">
            <Link
              to="/"
              aria-label={`${BRAND.productName} home`}
              className="flex h-10 items-center rounded-xl bg-black/80 px-2 ring-1 ring-[#d4a72c]/40 backdrop-blur"
            >
              <img
                src={BRAND.logo.wordmark}
                alt=""
                width={503}
                height={160}
                className="h-[86%] w-auto"
              />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 text-sm font-semibold text-white/85 ring-1 ring-white/15 backdrop-blur transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden /> Website
            </Link>
          </div>
          <div className="absolute inset-x-0 bottom-0 hidden p-12 lg:block xl:p-16">
            <motion.p
              className="max-w-xl text-[clamp(2.6rem,4.4vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-white"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.2 }}
            >
              Clean cars. Clear schedule.
            </motion.p>
            <motion.p
              className="mt-5 max-w-md text-lg text-white/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {BRAND.productName} in {BRAND.location}. Bookings, customers and every vehicle you
              detail, in one place.
            </motion.p>
          </div>
        </div>

        {/* Form panel */}
        <main className="relative -mt-8 rounded-t-[28px] bg-s-bg px-5 pb-12 pt-9 sm:px-10 lg:mt-0 lg:flex lg:min-h-dvh lg:items-center lg:rounded-none lg:px-16 lg:py-16">
          <motion.div
            className="mx-auto w-full max-w-[26rem]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
          >
            <h1 className="text-[2rem] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[2.5rem]">
              {heading}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-s-muted">{lead}</p>
            <div className="mt-8">{children}</div>
          </motion.div>
        </main>
      </div>
    </MotionConfig>
  );
}

const fieldCls =
  "h-[52px] w-full min-w-0 rounded-2xl border border-s-line bg-s-card pl-11 pr-4 text-base text-s-ink outline-none transition-[border-color,box-shadow] placeholder:text-s-muted/60 focus:border-s-brand focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--s-brand)_18%,transparent)] aria-[invalid=true]:border-red-400";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon: LucideIcon;
  error?: string;
  hint?: ReactNode;
  trailing?: ReactNode;
};

export function AuthField({
  label,
  icon: Icon,
  error,
  hint,
  trailing,
  className,
  ...input
}: FieldProps) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        {hint}
      </div>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-s-muted"
          aria-hidden
        />
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          className={cn(fieldCls, trailing ? "pr-12" : "")}
          {...input}
        />
        {trailing}
      </div>
      {error && (
        <p id={errId} role="alert" className="mt-2 text-sm font-medium text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

/** Password field with a show/hide toggle. */
export function PasswordField(props: Omit<FieldProps, "type" | "trailing">) {
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <AuthField
      {...props}
      type={shown ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-label={shown ? "Hide password" : "Show password"}
          aria-pressed={shown}
          className="absolute right-1.5 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-xl text-s-muted transition-colors hover:text-s-ink"
        >
          <Icon className="size-[18px]" aria-hidden />
        </button>
      }
    />
  );
}

/** 0–4: length, mixed case, digit, symbol. */
export function passwordScore(pw: string) {
  if (!pw) return 0;
  let s = pw.length >= 8 ? 1 : 0;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 4);
}

const STRENGTH = ["Too short", "Weak", "Fair", "Good", "Strong"];

export function PasswordStrength({ value }: { value: string }) {
  const score = passwordScore(value);
  if (!value) return null;
  return (
    <div className="mt-2.5" aria-live="polite">
      <div className="flex gap-1.5" aria-hidden>
        {[1, 2, 3, 4].map((n) => (
          <span
            key={n}
            className={cn(
              "h-1 flex-1 rounded-full transition-colors duration-300",
              n <= score
                ? score <= 1
                  ? "bg-red-400"
                  : score === 2
                    ? "bg-amber-400"
                    : "bg-s-brand"
                : "bg-s-line",
            )}
          />
        ))}
      </div>
      <p className="mt-1.5 text-xs text-s-muted">Password strength: {STRENGTH[score]}</p>
    </div>
  );
}

export function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}
