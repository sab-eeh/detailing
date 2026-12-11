import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Loader2, Lock, Mail, MailCheck, User } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import {
  AuthField,
  AuthShell,
  GoogleIcon,
  PasswordField,
  PasswordStrength,
} from "@/components/site/auth/AuthShell";
import { ease } from "@/components/site/anim";
import { authMessage, googleAuthEnabled, homeFor } from "@/lib/auth";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

type Mode = "signin" | "signup" | "forgot";
type Search = { mode?: Mode; redirect?: string };

export const Route = createFileRoute("/auth")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>): Search => ({
    ...(s["mode"] === "signup" || s["mode"] === "forgot" ? { mode: s["mode"] } : {}),
    ...(typeof s["redirect"] === "string" ? { redirect: s["redirect"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: `Sign in — ${BRAND.productName}` },
      { name: "description", content: `Sign in or create your ${BRAND.productName} account.` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

const COPY: Record<Mode, { heading: string; lead: string }> = {
  signin: {
    heading: "Welcome back",
    lead: "Sign in to manage bookings, customers and vehicles.",
  },
  signup: {
    heading: "Create your account",
    lead: "Save your details so booking your next detail takes seconds.",
  },
  forgot: {
    heading: "Reset your password",
    lead: "Enter the email you signed up with and we'll send you a reset link.",
  },
};

function AuthPage() {
  const nav = useNavigate();
  const { mode = "signin", redirect } = Route.useSearch();
  const setMode = (m: Mode) =>
    nav({
      to: "/auth",
      search: { ...(m === "signin" ? {} : { mode: m }), redirect },
      replace: true,
    });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    form?: string;
  }>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<null | "confirm" | "reset">(null);

  // Already signed in (or just back from Google): go straight to the right place.
  useEffect(() => {
    let live = true;
    const go = async (userId: string) => {
      const to = await homeFor(userId, redirect);
      if (live) nav({ to, replace: true });
    };
    supabase.auth.getSession().then(({ data }) => data.session && go(data.session.user.id));
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) go(session.user.id);
    });
    return () => {
      live = false;
      data.subscription.unsubscribe();
    };
  }, [nav, redirect]);

  useEffect(() => {
    setErrors({});
    setSent(null);
  }, [mode]);

  function validate() {
    const e: typeof errors = {};
    if (mode === "signup" && !name.trim()) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = "Enter a valid email address.";
    if (mode !== "forgot" && password.length < 8) e.password = "Use at least 8 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    const addr = email.trim();
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email: addr, password });
        if (error) throw error;
        return; // keep the button busy; onAuthStateChange routes the user
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: addr,
          password,
          options: {
            data: { full_name: name.trim() },
            emailRedirectTo: `${window.location.origin}/auth`,
          },
        });
        if (error) throw error;
        if (!data.session) setSent("confirm");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(addr, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setSent("reset");
      }
    } catch (err) {
      setErrors({ form: authMessage(err) });
    }
    setBusy(false);
  }

  async function resend() {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/auth` },
    });
    if (error) toast.error(authMessage(error));
    else toast.success("Confirmation email sent again.");
  }

  async function google() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ""}`,
      },
    });
    if (error) toast.error(authMessage(error));
  }

  const copy = COPY[mode];

  if (sent) {
    return (
      <AuthShell
        heading={sent === "confirm" ? "Check your inbox" : "Reset link sent"}
        lead={
          <>
            We sent a link to <strong className="text-s-ink">{email.trim()}</strong>.{" "}
            {sent === "confirm"
              ? "Open it to confirm your account, then sign in."
              : "Open it on this device to choose a new password."}
          </>
        }
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="grid size-16 place-items-center rounded-2xl bg-s-brand/15 text-s-brand"
        >
          <MailCheck className="size-8" aria-hidden />
        </motion.div>
        <p className="mt-6 text-sm text-s-muted">
          Nothing there after a minute? Check spam, or{" "}
          {sent === "confirm" ? (
            <button
              type="button"
              onClick={resend}
              className="font-semibold text-s-brand hover:underline"
            >
              send it again
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSent(null)}
              className="font-semibold text-s-brand hover:underline"
            >
              try another email
            </button>
          )}
          .
        </p>
        <button
          type="button"
          onClick={() => setMode("signin")}
          className="s-btn s-btn-ghost mt-8 w-full"
        >
          Back to sign in
        </button>
      </AuthShell>
    );
  }

  return (
    <AuthShell heading={copy.heading} lead={copy.lead}>
      {mode !== "forgot" && (
        <div
          role="tablist"
          aria-label="Account"
          className="relative mb-7 grid grid-cols-2 rounded-full border border-s-line bg-s-card p-1"
        >
          {(["signin", "signup"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
              className={cn(
                "relative z-10 h-10 rounded-full text-sm font-bold transition-colors duration-300",
                mode === m ? "text-s-on-solid" : "text-s-muted hover:text-s-ink",
              )}
            >
              {mode === m && (
                <motion.span
                  layoutId="auth-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-s-solid"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              {m === "signin" ? "Sign in" : "Create account"}
            </button>
          ))}
        </div>
      )}

      {googleAuthEnabled && mode !== "forgot" && (
        <>
          <button type="button" onClick={google} className="s-btn s-btn-ghost w-full">
            <GoogleIcon /> Continue with Google
          </button>
          <div className="my-6 flex items-center gap-3 text-xs text-s-muted">
            <span className="h-px flex-1 bg-s-line" /> or with email{" "}
            <span className="h-px flex-1 bg-s-line" />
          </div>
        </>
      )}

      <form onSubmit={submit} noValidate className="space-y-5">
        <AnimatePresence initial={false}>
          {mode === "signup" && (
            <motion.div
              key="name"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="overflow-hidden"
            >
              <AuthField
                label="Full name"
                icon={User}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
              />
            </motion.div>
          )}
        </AnimatePresence>
        <AuthField
          label="Email"
          icon={Mail}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        {mode !== "forgot" && (
          <div>
            <PasswordField
              label="Password"
              icon={Lock}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              hint={
                mode === "signin" ? (
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-sm font-semibold text-s-brand hover:underline"
                  >
                    Forgot password?
                  </button>
                ) : undefined
              }
            />
            {mode === "signup" && <PasswordStrength value={password} />}
          </div>
        )}

        {errors.form && (
          <p
            role="alert"
            className="rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300"
          >
            {errors.form}
          </p>
        )}

        <button type="submit" disabled={busy} className="s-btn s-btn-brand s-btn-shine w-full">
          {busy && <Loader2 className="animate-spin" aria-hidden />}
          {mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : "Send reset link"}
          {!busy && <ArrowRight aria-hidden />}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-s-muted">
        {mode === "forgot" ? (
          <button
            type="button"
            onClick={() => setMode("signin")}
            className="font-semibold text-s-ink hover:text-s-brand"
          >
            Back to sign in
          </button>
        ) : (
          <>
            Just want a detail?{" "}
            <Link to="/book" className="font-semibold text-s-ink hover:text-s-brand">
              Book without an account
            </Link>
          </>
        )}
      </p>
    </AuthShell>
  );
}
