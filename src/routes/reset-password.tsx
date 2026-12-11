import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Loader2, Lock } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell, PasswordField, PasswordStrength } from "@/components/site/auth/AuthShell";
import { authMessage, homeFor } from "@/lib/auth";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => ({
    meta: [
      { title: `Choose a new password — ${BRAND.productName}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const nav = useNavigate();
  // The recovery link signs the user in; until that session exists the form can't save.
  const [ready, setReady] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) setReady(true);
    });
    supabase.auth.getSession().then(({ data: d }) => setReady((r) => r || !!d.session));
    // Give the URL token a moment to be exchanged before declaring the link invalid.
    const t = setTimeout(() => setReady((r) => r ?? false), 2500);
    return () => {
      clearTimeout(t);
      data.subscription.unsubscribe();
    };
  }, []);

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    const e: typeof errors = {};
    if (password.length < 8) e.password = "Use at least 8 characters.";
    else if (confirm !== password) e.confirm = "Passwords don't match.";
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    const { data, error } = await supabase.auth.updateUser({ password });
    if (error) {
      setErrors({ form: authMessage(error) });
      setBusy(false);
      return;
    }
    toast.success("Password updated.");
    nav({ to: await homeFor(data.user.id), replace: true });
  }

  if (ready === false) {
    return (
      <AuthShell
        heading="This link has expired"
        lead="Reset links work once and expire after an hour. Request a new one to continue."
      >
        <Link to="/auth" search={{ mode: "forgot" }} className="s-btn s-btn-brand w-full">
          Send a new link <ArrowRight aria-hidden />
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell heading="Choose a new password" lead="Pick something you don't use on other sites.">
      <form onSubmit={submit} noValidate className="space-y-5">
        <div>
          <PasswordField
            label="New password"
            icon={Lock}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
          <PasswordStrength value={password} />
        </div>
        <PasswordField
          label="Confirm password"
          icon={Lock}
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={errors.confirm}
        />
        {errors.form && (
          <p
            role="alert"
            className="rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300"
          >
            {errors.form}
          </p>
        )}
        <button type="submit" disabled={busy || !ready} className="s-btn s-btn-brand w-full">
          {(busy || ready === null) && <Loader2 className="animate-spin" aria-hidden />}
          Save new password
        </button>
      </form>
    </AuthShell>
  );
}
