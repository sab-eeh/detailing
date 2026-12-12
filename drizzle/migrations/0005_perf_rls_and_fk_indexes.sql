-- Evaluate auth.uid() once per query instead of once per row (Supabase lint 0003).
DROP POLICY IF EXISTS "Users read own roles" ON public.user_roles;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

DO $$ DECLARE t text; BEGIN
  FOREACH t IN ARRAY ARRAY['appointments','automation_runs','automations','customers','follow_ups','lead_activities','leads','messages','notifications','quote_items','quotes','services','vehicles'] LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Staff full access" ON public.%I', t);
    EXECUTE format('CREATE POLICY "Staff full access" ON public.%I FOR ALL TO authenticated USING ((SELECT public.has_role((SELECT auth.uid()), ''admin''))) WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), ''admin'')))', t);
  END LOOP;
END $$;

-- Cover foreign keys used by joins and cascading deletes (Supabase lint 0001).
CREATE INDEX IF NOT EXISTS appointments_lead_idx ON public.appointments(lead_id);
CREATE INDEX IF NOT EXISTS appointments_service_idx ON public.appointments(service_id);
CREATE INDEX IF NOT EXISTS appointments_vehicle_idx ON public.appointments(vehicle_id);
CREATE INDEX IF NOT EXISTS automation_runs_automation_idx ON public.automation_runs(automation_id);
CREATE INDEX IF NOT EXISTS automation_runs_customer_idx ON public.automation_runs(customer_id);
CREATE INDEX IF NOT EXISTS automation_runs_lead_idx ON public.automation_runs(lead_id);
CREATE INDEX IF NOT EXISTS follow_ups_customer_idx ON public.follow_ups(customer_id);
CREATE INDEX IF NOT EXISTS follow_ups_lead_idx ON public.follow_ups(lead_id);
CREATE INDEX IF NOT EXISTS follow_ups_vehicle_idx ON public.follow_ups(vehicle_id);
CREATE INDEX IF NOT EXISTS lead_activities_customer_idx ON public.lead_activities(customer_id);
CREATE INDEX IF NOT EXISTS leads_service_idx ON public.leads(service_id);
CREATE INDEX IF NOT EXISTS leads_vehicle_idx ON public.leads(vehicle_id);
CREATE INDEX IF NOT EXISTS messages_lead_idx ON public.messages(lead_id);
CREATE INDEX IF NOT EXISTS quotes_service_idx ON public.quotes(service_id);
CREATE INDEX IF NOT EXISTS quotes_vehicle_idx ON public.quotes(vehicle_id);
