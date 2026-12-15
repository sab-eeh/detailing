-- Rebrand the sample business to Vincent On Point Detailing (mobile, Orange County, CA).
-- 1. seed_demo() now creates the Vincent service menu, Orange County customers and
--    Pacific-time appointments (used by reset_demo()).
-- 2. The live service catalog is updated in place to match the published menu.

create or replace function public.seed_demo()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  fn text[] := array['Michael','Sarah','David','Emily','Chris','Jessica','Ryan','Ashley','Marcus','Lauren','Kevin','Olivia','Brandon','Megan','Tyler','Rachel','Jason','Natalie','Andrew','Hannah','Derek','Sophia','Justin','Taylor','Carlos','Priya'];
  ln text[] := array['Johnson','Martinez','Williams','Chen','Brown','Davis','Patel','Thompson','Garcia','Nguyen','Wilson','Anderson','Reed','Moore','Jackson','White','Harris','Clark','Lewis','Robinson','Walker','Young','Allen','King','Hernandez','Shah'];
  cities text[] := array['Irvine, CA','Newport Beach, CA','Huntington Beach, CA','Anaheim, CA','Costa Mesa, CA','Mission Viejo, CA'];
  vmake text[] := array['BMW','BMW','Porsche','Tesla','Mercedes-AMG','Audi','Land Rover','Ford','Chevrolet','Toyota','Lexus'];
  vmodel text[] := array['M4','M3','911 Carrera S','Model Y','C63 S','RS5','Range Rover Sport','F-150 Lariat','Corvette Stingray','GR Supra','GX 550'];
  vyear int[] := array[2024,2023,2022,2024,2021,2023,2024,2022,2023,2022,2024];
  vcolor text[] := array['Black Sapphire','Brooklyn Grey','GT Silver','Pearl White','Obsidian Black','Nardo Grey','Santorini Black','Agate Black','Torch Red','Renaissance Red','Eminent White'];
  lstatus text[] := array['new','new','new','new','new','new','contacted','contacted','contacted','contacted','contacted','qualified','qualified','qualified','qualified','qualified','quoted','quoted','quoted','quoted','quoted','booked','booked','booked','booked','booked','completed','completed','completed','completed','lost','lost'];
  sources text[] := array['website','google','instagram','website','referral','facebook','phone'];
  svc uuid[];
  svc_price int[];
  svc_name text[];
  svc_dur numeric[];
  cust uuid[] := '{}';
  veh uuid[] := '{}';
  autos uuid[];
  c uuid; v uuid; l uuid; q uuid;
  i int; j int; si int; ci int; st text; created timestamptz; val int; qs text;
  day_off int; hrs int[] := array[8,10,13,15];
  ap_status text;
  fu_types text[] := array['quote','no_response','missed_inquiry','appointment_reminder','post_service','reactivation'];
  fu_reasons text[] := array['Quote sent — no response after 48 hours','Inquiry not answered within business hours','Missed call from website number','Appointment reminder — 24 hours before','Post-service check-in and review request','No visit in 6+ months — maintenance due'];
  qn int := 1040;
begin
  -- services
  insert into services (slug,name,short_description,description,ideal_customer,includes,duration_hours,price_from,price_to,sort) values
  ('express-detail','Express Detail','The essential clean — inside and out, right in your driveway.','A quick, thorough refresh: hand wash, tire shine, a light interior vacuum and a wipe-down of the dash, doors and console, finished with clean windows inside and out.','Daily drivers that need a regular clean without a full-day appointment.',array['Exterior hand wash and dry','Wheels cleaned and tire shine','Light interior vacuum','Wipe-down of dash, doors and console','Interior and exterior windows','Door jambs wiped'],1.5,75,105,1),
  ('executive-detail','Executive Detail','The complete experience — a full interior and exterior detail.','Our most complete package: a deep interior vacuum and shampoo, full interior and exterior detail, leather conditioning and every tight spot and mat cleaned before tire dressing.','Owners who want the car back to like-new before a trip, a sale or just because.',array['Everything in the Express Detail','Deep interior vacuum and shampoo','Full interior and exterior detail','Leather cleaned and conditioned','Tight spots, vents and mats detailed','Interior and exterior windows','Tire shine and dressing'],3.5,135,175,2),
  ('ceramic-coating','Ceramic Coating','Long-lasting gloss and protection bonded to your paint.','Paint is washed, decontaminated and prepped, then sealed with a ceramic coating for deep gloss, water beading and easier washes for the long haul.','New or well-kept vehicles that should stay glossy with less upkeep.',array['Hand wash and decontamination','Paint prep and panel wipe','Ceramic coating application','Wheel faces and glass protection','Final inspection under light'],6,350,800,3),
  ('paint-correction','Paint Correction','Machine polishing to remove swirls, haze and light scratches.','One- or multi-stage machine polishing that brings back clarity and depth. A test spot sets the process before the whole vehicle is corrected.','Dark or daily-driven paint with visible swirl marks, or cars getting a ceramic coating.',array['Wash and decontamination','Test spot to set the process','One- to multi-stage machine polish','Panel wipe and inspection','Sealant top coat'],5,250,600,4),
  ('odor-removal','Odor Removal','Eliminate smoke, pet and food odors at the source.','Deep cleaning of the cabin surfaces that hold odor, followed by an odor treatment so the car smells clean — not just covered up.','Smokers, pet owners, rideshare drivers and used-car purchases.',array['Odor source inspection','Carpet and seat extraction where needed','Vents and headliner treatment','Odor elimination treatment'],1.5,75,150,5);

  select array_agg(id order by sort), array_agg(price_from order by sort), array_agg(name order by sort), array_agg(duration_hours order by sort)
    into svc, svc_price, svc_name, svc_dur from services;

  -- automations
  insert into automations (key,name,description,trigger,conditions,actions,delay,status,sort) values
  ('instant_lead_response','Instant Lead Response','Reply to every new website inquiry within seconds, day or night.','New website inquiry',array['Lead source is Website','Lead has not been contacted'],array['Create lead','Send SMS response','Notify team','Create follow-up'],null,'active',1),
  ('missed_inquiry_recovery','Missed Inquiry Recovery','Turn missed calls and unanswered inquiries into conversations.','Missed call or inquiry',array['No reply within 15 minutes'],array['Create lead','Send SMS message','Create follow-up'],'15 minutes','active',2),
  ('quote_follow_up','Quote Follow-Up','Nudge customers who have not accepted a quote.','Quote not accepted',array['Quote status is Sent or Viewed'],array['Send follow-up message','Create follow-up task'],'48 hours','active',3),
  ('appointment_reminder','Appointment Reminder','Reduce no-shows with a reminder before every appointment.','Upcoming appointment',array['Appointment is Confirmed'],array['Send SMS reminder','Send email reminder'],'24 hours before','active',4),
  ('post_service_follow_up','Post-Service Follow-Up','Check in after service and invite a review.','Appointment completed',array['Appointment status is Completed'],array['Send thank-you message','Recommend next service'],'1 day','active',5),
  ('customer_reactivation','Customer Reactivation','Bring back customers who are due for maintenance.','Customer inactive',array['No appointment in 180 days'],array['Create reactivation follow-up','Send maintenance offer'],'180 days','paused',6);
  select array_agg(id order by sort) into autos from automations;

  -- customers + vehicles
  for i in 1..26 loop
    insert into customers (first_name,last_name,email,phone,city,created_at)
    values (fn[i], ln[i], lower(fn[i]||'.'||ln[i])||'@example.com', '(714) 555-'||lpad((1000+i*37)::text,4,'0'), cities[1+(i%6)], now() - make_interval(days => 120 - i*4))
    returning id into c;
    cust := cust || c;
    j := 1 + ((i-1) % 11);
    insert into vehicles (customer_id,year,make,model,color,created_at)
    values (c, vyear[j], vmake[j], vmodel[j], vcolor[j], now() - make_interval(days => 120 - i*4)) returning id into v;
    veh := veh || v;
    if i in (1,4,9) then
      j := 1 + ((i+5) % 11);
      insert into vehicles (customer_id,year,make,model,color) values (c, vyear[j], vmake[j], vmodel[j], vcolor[j]);
    end if;
  end loop;

  -- leads + activities + quotes
  for i in 1..32 loop
    ci := 1 + ((i-1) % 26);
    si := 1 + ((i-1) % 5);
    st := lstatus[i];
    created := now() - make_interval(hours => (i-1)*19 + 2);
    val := svc_price[si] + ((i % 4) * 25);
    insert into leads (customer_id,vehicle_id,service_id,source,status,estimated_value,preferred_date,preferred_time,vehicle_condition,notes,created_at,updated_at)
    values (cust[ci], veh[ci], svc[si], sources[1+(i%7)], st, val, (current_date + ((i%10)-2)), (array['Morning','Midday','Afternoon'])[1+(i%3)], (array['Excellent','Good','Fair','Needs attention'])[1+(i%4)], '', created, created + interval '2 hours')
    returning id into l;

    insert into lead_activities (lead_id,customer_id,type,title,detail,created_at) values
      (l, cust[ci], 'inquiry', 'Inquiry received', 'Requested '||svc_name[si]||' via '||sources[1+(i%7)], created),
      (l, cust[ci], 'auto_response', 'Automatic response sent', 'Instant Lead Response sent an SMS confirmation', created + interval '20 seconds');
    if st <> 'new' then
      insert into lead_activities (lead_id,customer_id,type,title,detail,created_at) values (l, cust[ci], 'contacted', 'Customer replied', 'Conversation started by SMS', created + interval '3 minutes');
    end if;
    if st in ('qualified','quoted','booked','completed') then
      insert into lead_activities (lead_id,customer_id,type,title,detail,created_at) values (l, cust[ci], 'qualified', 'Lead qualified', 'Vehicle, service and timing confirmed', created + interval '8 minutes');
    end if;
    if st in ('quoted','booked','completed','lost') then
      qn := qn + 1;
      qs := case st when 'quoted' then (case when i%2=0 then 'sent' else 'viewed' end) when 'lost' then 'declined' else 'accepted' end;
      insert into quotes (number,lead_id,customer_id,vehicle_id,service_id,status,discount,notes,expires_at,created_at)
      values ('Q-'||qn, l, cust[ci], veh[ci], svc[si], qs, case when i%3=0 then 10 else 0 end, 'Mobile service at the customer''s address. Pricing confirmed on arrival.', (created + interval '14 days')::date, created + interval '15 minutes')
      returning id into q;
      insert into quote_items (quote_id,description,quantity,unit_price,sort) values
        (q, svc_name[si], 1, svc_price[si], 1),
        (q, 'Vehicle size adjustment', 1, 20 + (i%4)*10, 2);
      if i % 2 = 0 then insert into quote_items (quote_id,description,quantity,unit_price,sort) values (q, 'Add-on: pet hair removal', 1, 30, 3); end if;
      insert into lead_activities (lead_id,customer_id,type,title,detail,created_at) values (l, cust[ci], 'quote', 'Quote created', 'Q-'||qn||' sent to customer', created + interval '15 minutes');
    end if;
    if st in ('booked','completed') then
      insert into lead_activities (lead_id,customer_id,type,title,detail,created_at) values (l, cust[ci], 'booked', 'Appointment booked', svc_name[si]||' scheduled', created + interval '25 minutes');
    end if;
    if st = 'completed' then
      insert into lead_activities (lead_id,customer_id,type,title,detail,created_at) values (l, cust[ci], 'completed', 'Service completed', 'Vehicle history updated', created + interval '2 days');
    end if;
    if st = 'lost' then
      insert into lead_activities (lead_id,customer_id,type,title,detail,created_at) values (l, cust[ci], 'lost', 'Marked lost', 'Customer chose to postpone', created + interval '3 days');
    end if;

    if i <= 10 then
      insert into messages (customer_id,lead_id,channel,direction,body,automated,created_at) values
        (cust[ci], l, 'sms', 'outbound', 'Hi '||fn[ci]||', thanks for reaching out to Vincent On Point Detailing! We received your '||svc_name[si]||' request and a specialist will confirm details shortly.', true, created + interval '20 seconds'),
        (cust[ci], l, case when i%3=0 then 'email' else 'sms' end, 'inbound', (array['Thanks! Is Friday morning available?','How long does it usually take?','Do you need water or power from me?','Great — the paint has a few swirl marks on the hood.','What is the warranty on that?'])[1+(i%5)], false, created + interval '3 minutes');
      if st <> 'new' and st <> 'contacted' then
        insert into messages (customer_id,lead_id,channel,direction,body,created_at) values (cust[ci], l, 'sms', 'outbound', 'Absolutely. I''ll put together a quote now and send over the available times.', created + interval '6 minutes');
      end if;
    end if;
  end loop;

  -- ai assistant conversations
  insert into messages (customer_id,channel,direction,body,automated,created_at) values
    (cust[12], 'ai', 'inbound', 'Do you come to Irvine? Wondering about ceramic coating on a Model Y.', false, now() - interval '5 hours'),
    (cust[12], 'ai', 'outbound', 'Yes — we''re fully mobile across Orange County, Irvine included. Ceramic coating starts at $350 and takes about 6 hours, and we come to you. Would you like to request a quote?', true, now() - interval '5 hours' + interval '4 seconds'),
    (cust[15], 'ai', 'inbound', 'What are your hours on Saturday?', false, now() - interval '28 hours'),
    (cust[15], 'ai', 'outbound', 'We take mobile appointments Saturday 8:00 AM – 6:00 PM. Would you like me to check availability?', true, now() - interval '28 hours' + interval '3 seconds');

  -- appointments
  for i in 1..22 loop
    ci := 1 + ((i*3) % 26);
    si := 1 + (i % 5);
    day_off := i - 11;
    ap_status := case
      when day_off < 0 then (case when i = 3 then 'no_show' when i = 6 then 'cancelled' else 'completed' end)
      when day_off = 0 then (case when i % 2 = 0 then 'in_progress' else 'confirmed' end)
      when day_off > 6 then 'requested'
      else 'confirmed' end;
    insert into appointments (customer_id,vehicle_id,service_id,starts_at,duration_hours,status,notes,created_at)
    values (cust[ci], veh[ci], svc[si], ((current_date + day_off)::timestamp + make_interval(hours => hrs[1+(i%4)])) at time zone 'America/Los_Angeles', svc_dur[si], ap_status, '', now() - make_interval(days => 20 - i));
    if day_off = 0 and i % 2 = 1 then
      insert into appointments (customer_id,vehicle_id,service_id,starts_at,duration_hours,status)
      values (cust[(ci % 26)+1], veh[(ci % 26)+1], svc[1], ((current_date)::timestamp + interval '15 hours') at time zone 'America/Los_Angeles', 1.5, 'confirmed');
    end if;
  end loop;

  -- follow-ups
  for i in 1..20 loop
    ci := 1 + ((i*5) % 26);
    insert into follow_ups (customer_id,vehicle_id,type,reason,last_contact_at,next_contact_at,status,created_at)
    values (cust[ci], veh[ci], fu_types[1+((i-1)%6)], fu_reasons[1+((i-1)%6)], now() - make_interval(days => (i%9)+1), now() + make_interval(days => (i%7)-2, hours => i), case when i%5=0 then 'completed' when i%4=0 then 'scheduled' when i=7 then 'cancelled' else 'pending' end, now() - make_interval(days => i));
  end loop;

  -- automation runs
  for i in 1..16 loop
    ci := 1 + ((i*7) % 26);
    insert into automation_runs (automation_id,customer_id,status,summary,created_at)
    values (autos[1+((i-1)%5)], cust[ci], case when i=9 then 'skipped' else 'success' end,
      (array['SMS response sent to '||fn[ci],'Recovery message sent to '||fn[ci],'Quote follow-up sent to '||fn[ci],'Reminder sent to '||fn[ci],'Thank-you message sent to '||fn[ci]])[1+((i-1)%5)],
      now() - make_interval(hours => i*6));
  end loop;

  insert into notifications (title,body,created_at) values
    ('New website inquiry','A new quote request arrived from the website.', now() - interval '2 hours'),
    ('Quote viewed','Q-1042 was opened by the customer.', now() - interval '6 hours'),
    ('Appointment tomorrow','3 confirmed appointments are scheduled for tomorrow.', now() - interval '20 hours');
end $$;

revoke all on function public.seed_demo() from public, anon, authenticated;

-- Bring an existing database's live catalog in line with the Vincent On Point menu
-- without touching customers, bookings or other business records.
insert into public.services (slug,name,short_description,description,ideal_customer,includes,duration_hours,price_from,price_to,sort) values
  ('express-detail','Express Detail','The essential clean — inside and out, right in your driveway.','A quick, thorough refresh: hand wash, tire shine, a light interior vacuum and a wipe-down of the dash, doors and console, finished with clean windows inside and out.','Daily drivers that need a regular clean without a full-day appointment.',array['Exterior hand wash and dry','Wheels cleaned and tire shine','Light interior vacuum','Wipe-down of dash, doors and console','Interior and exterior windows','Door jambs wiped'],1.5,75,105,1),
  ('executive-detail','Executive Detail','The complete experience — a full interior and exterior detail.','Our most complete package: a deep interior vacuum and shampoo, full interior and exterior detail, leather conditioning and every tight spot and mat cleaned before tire dressing.','Owners who want the car back to like-new before a trip, a sale or just because.',array['Everything in the Express Detail','Deep interior vacuum and shampoo','Full interior and exterior detail','Leather cleaned and conditioned','Tight spots, vents and mats detailed','Interior and exterior windows','Tire shine and dressing'],3.5,135,175,2),
  ('ceramic-coating','Ceramic Coating','Long-lasting gloss and protection bonded to your paint.','Paint is washed, decontaminated and prepped, then sealed with a ceramic coating for deep gloss, water beading and easier washes for the long haul.','New or well-kept vehicles that should stay glossy with less upkeep.',array['Hand wash and decontamination','Paint prep and panel wipe','Ceramic coating application','Wheel faces and glass protection','Final inspection under light'],6,350,800,3),
  ('paint-correction','Paint Correction','Machine polishing to remove swirls, haze and light scratches.','One- or multi-stage machine polishing that brings back clarity and depth. A test spot sets the process before the whole vehicle is corrected.','Dark or daily-driven paint with visible swirl marks, or cars getting a ceramic coating.',array['Wash and decontamination','Test spot to set the process','One- to multi-stage machine polish','Panel wipe and inspection','Sealant top coat'],5,250,600,4),
  ('odor-removal','Odor Removal','Eliminate smoke, pet and food odors at the source.','Deep cleaning of the cabin surfaces that hold odor, followed by an odor treatment so the car smells clean — not just covered up.','Smokers, pet owners, rideshare drivers and used-car purchases.',array['Odor source inspection','Carpet and seat extraction where needed','Vents and headliner treatment','Odor elimination treatment'],1.5,75,150,5)
on conflict (slug) do update set
  name = excluded.name,
  short_description = excluded.short_description,
  description = excluded.description,
  ideal_customer = excluded.ideal_customer,
  includes = excluded.includes,
  duration_hours = excluded.duration_hours,
  price_from = excluded.price_from,
  price_to = excluded.price_to,
  sort = excluded.sort,
  active = true;

-- Services that are not on the menu stay attached to past records but leave the public catalog.
update public.services set active = false
where slug not in ('express-detail','executive-detail','ceramic-coating','paint-correction','odor-removal');
