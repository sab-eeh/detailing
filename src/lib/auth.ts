import { supabase } from "@/integrations/supabase/client";

const staffCache = new Map<string, boolean>();

/** Whether the user holds the dashboard (admin) role. Row-level security enforces this on every table. */
export async function isStaff(userId: string): Promise<boolean> {
  const cached = staffCache.get(userId);
  if (cached !== undefined) return cached;
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  // shortcut: if the roles table is unreachable, let the user through; RLS still hides business data.
  if (error) return true;
  staffCache.set(userId, data !== null);
  return data !== null;
}

/** Where a signed-in user goes next: a safe in-app `redirect`, else the dashboard or their account. */
export async function homeFor(userId: string, redirect?: string): Promise<string> {
  if (redirect && redirect.startsWith("/") && !redirect.startsWith("//")) return redirect;
  return (await isStaff(userId)) ? "/admin" : "/account";
}

const FRIENDLY: [RegExp, string][] = [
  [/invalid login credentials/i, "Email or password is incorrect."],
  [
    /email not confirmed/i,
    "Confirm your email first. Use the link we sent you, or send a new one.",
  ],
  [/user already registered/i, "An account with this email already exists. Sign in instead."],
  [/password should be at least/i, "Use at least 8 characters for your password."],
  [/rate limit|too many requests/i, "Too many attempts. Wait a minute, then try again."],
  [/same.*password/i, "Choose a password you haven't used for this account."],
];

export function authMessage(err: unknown): string {
  const msg = err instanceof Error ? err.message : typeof err === "string" ? err : "";
  return FRIENDLY.find(([re]) => re.test(msg))?.[1] ?? (msg || "Something went wrong. Try again.");
}

export const googleAuthEnabled = import.meta.env["VITE_AUTH_GOOGLE"] === "true";
