-- reset_demo() is SECURITY DEFINER and previously only required a signed-in user.
-- Sign-up is open, so any new account could truncate every business table.
-- Restrict it to the admin role (see 0002_staff_role_access).
create or replace function public.reset_demo()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null or not public.has_role(auth.uid(), 'admin') then
    raise exception 'Not authorized';
  end if;
  truncate public.notifications, public.automation_runs, public.automations, public.follow_ups, public.messages,
    public.appointments, public.quote_items, public.quotes, public.lead_activities, public.leads,
    public.vehicles, public.customers, public.services restart identity cascade;
  perform public.seed_demo();
end $$;

revoke all on function public.reset_demo() from public, anon;
grant execute on function public.reset_demo() to authenticated;
