import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, CalendarPlus, Instagram, KeyRound, LayoutGrid, LogOut } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { SiteShell } from "@/components/site/SiteShell";
import { ease } from "@/components/site/anim";
import { authMessage, isStaff } from "@/lib/auth";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/account")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth", search: { redirect: location.href } });
    return { user: data.user, staff: await isStaff(data.user.id) };
  },
  head: () => ({
    meta: [
      { title: `Your account — ${BRAND.productName}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Account,
});

function Account() {
  const { user, staff } = Route.useRouteContext();
  const nav = useNavigate();
  const [sending, setSending] = useState(false);
  const name = (user.user_metadata["full_name"] as string | undefined)?.trim();
  const first = name?.split(/\s+/)[0];

  async function signOut() {
    await supabase.auth.signOut();
    nav({ to: "/", replace: true });
  }

  async function resetPassword() {
    if (!user.email) return;
    setSending(true);
    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setSending(false);
    if (error) toast.error(authMessage(error));
    else toast.success(`Reset link sent to ${user.email}.`);
  }

  const actions = [
    ...(staff
      ? [
          {
            Icon: LayoutGrid,
            title: "Owner dashboard",
            text: "Bookings, customers and reports.",
            to: "/admin" as const,
          },
        ]
      : []),
    {
      Icon: CalendarPlus,
      title: "Book a detail",
      text: "Your name and email are filled in for you.",
      to: "/book" as const,
    },
  ];

  return (
    <SiteShell>
      <section className="px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
        <div className="mx-auto max-w-3xl">
          <motion.h1
            className="text-[clamp(2.4rem,6vw,4rem)] font-extrabold leading-[1]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            {first ? `Hi, ${first}.` : "Your account"}
          </motion.h1>
          <p className="mt-4 text-lg text-s-muted">
            Signed in as <span className="font-semibold text-s-ink">{user.email}</span>
          </p>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {actions.map(({ Icon, title, text, to }, i) => (
              <motion.li
                key={to}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.08 }}
              >
                <Link
                  to={to}
                  className="group flex h-full flex-col rounded-[28px] border border-s-line bg-s-card p-7 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-s-brand"
                >
                  <Icon className="size-6 text-s-brand" aria-hidden />
                  <span className="mt-8 text-xl font-extrabold">{title}</span>
                  <span className="mt-1.5 text-s-muted">{text}</span>
                  <ArrowRight
                    className="mt-6 size-5 transition-transform duration-500 group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </motion.li>
            ))}
            {!staff && (
              <motion.li
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.31 }}
              >
                <a
                  href={BRAND.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-[28px] border border-s-line bg-s-card p-7 transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-s-brand"
                >
                  <Instagram className="size-6 text-s-brand" aria-hidden />
                  <span className="mt-8 text-xl font-extrabold">Message us</span>
                  <span className="mt-1.5 text-s-muted">
                    Questions or changes to a booking: DM {BRAND.instagram.handle}.
                  </span>
                  <ArrowRight
                    className="mt-6 size-5 transition-transform duration-500 group-hover:translate-x-1"
                    aria-hidden
                  />
                </a>
              </motion.li>
            )}
          </ul>

          <div className="mt-12 flex flex-wrap gap-3 border-t border-s-line pt-8">
            <button
              type="button"
              onClick={resetPassword}
              disabled={sending}
              className="s-btn s-btn-ghost"
            >
              <KeyRound aria-hidden /> {sending ? "Sending…" : "Change password"}
            </button>
            <button type="button" onClick={signOut} className="s-btn s-btn-ghost">
              <LogOut aria-hidden /> Sign out
            </button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
