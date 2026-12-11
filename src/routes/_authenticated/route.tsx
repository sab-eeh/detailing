import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { isStaff } from "@/lib/auth";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth", search: { redirect: location.href } });
    // Signed-in customers without the staff role get their account page, not an empty dashboard.
    if (!(await isStaff(data.user.id))) throw redirect({ to: "/account" });
    return { user: data.user };
  },
  component: () => <Outlet />,
});
