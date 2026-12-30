import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { BRAND } from "./brand";
import {
  bookingDayBounds,
  businessLocalToIso,
  isSlotWithinBusinessHours,
  validateBookingDate,
  validateBookingSlot,
} from "./booking-validation";
import {
  findOrCreateCustomer,
  findOrCreateVehicle,
  runInstantResponse,
  serviceBySlug,
} from "./intake.server";
import {
  SERVICES,
  TIME_SLOTS,
  ADDONS,
  addonBySlug,
  sizedPrice,
  vehicleSize,
  VEHICLE_SIZE_IDS,
  type ServiceInfo,
  type VehicleSizeId,
} from "./knowledge";

// Saved service copy may contain em dashes; the public site shows commas instead.
const withoutEmDashes = (text: string) => text.replace(/\s*—\s*/g, ", ");

// shortcut: per-instance 30s memo so each page render skips a Supabase round trip (~300ms);
// admin menu edits show publicly within 30s. Move to explicit invalidation if edits must be instant.
let catalogMemo: { at: number; data: ServiceInfo[] } | undefined;

export const getServiceCatalog = createServerFn({ method: "GET" }).handler(
  async (): Promise<ServiceInfo[]> => {
    if (!BRAND.hasBackend) return SERVICES;
    if (catalogMemo && Date.now() - catalogMemo.at < 30_000) return catalogMemo.data;
    const serviceRoleKey =
      process.env["SUPABASE_SERVICE_ROLE_KEY"] || process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!process.env["SUPABASE_URL"] || !serviceRoleKey) {
      console.warn("[public] Supabase is not configured; serving the sample service catalog.");
      return SERVICES;
    }

    const { supabaseAdmin: db } = await import("@/integrations/supabase/client.server");
    const { data, error } = await db
      .from("services")
      .select(
        "slug,name,short_description,description,ideal_customer,includes,duration_hours,price_from,price_to",
      )
      .eq("active", true)
      .order("sort");
    if (error) throw new Error("Could not load the service menu.");
    const services = (data ?? []).map((s) => ({
      slug: s.slug,
      name: s.name,
      short: withoutEmDashes(s.short_description),
      description: withoutEmDashes(s.description),
      ideal: s.ideal_customer,
      includes: s.includes,
      durationHours: Number(s.duration_hours),
      priceFrom: s.price_from,
      priceTo: s.price_to ?? s.price_from,
    }));
    catalogMemo = { at: Date.now(), data: services };
    return services;
  },
);

const contact = z.object({
  firstName: z.string().trim().min(1).max(60),
  lastName: z.string().trim().min(1).max(60),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(7).max(30),
});
const vehicle = z.object({
  year: z.coerce.number().int().min(1950).max(2030),
  make: z.string().trim().min(1).max(40),
  model: z.string().trim().min(1).max(60),
  color: z.string().trim().max(40).default(""),
});

const quoteSchema = z.object({
  contact,
  vehicle,
  serviceSlug: z.string().max(60),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .or(z.literal("")),
  preferredTime: z.string().max(30).optional(),
  condition: z.string().max(40).optional(),
  notes: z.string().max(1000).optional(),
});

export const submitQuoteRequest = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => quoteSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin: db } = await import("@/integrations/supabase/client.server");
    const svc = await serviceBySlug(db, data.serviceSlug);
    const customerId = await findOrCreateCustomer(db, data.contact);
    const vehicleId = await findOrCreateVehicle(db, customerId, data.vehicle);
    const premium = [
      "BMW",
      "Porsche",
      "Mercedes",
      "Mercedes-AMG",
      "Audi",
      "Land Rover",
      "Range Rover",
      "Chevrolet",
    ].some((m) => data.vehicle.make.toLowerCase().includes(m.toLowerCase()));
    const estimate = svc.price_from + (premium ? 300 : 100);
    const { data: lead, error } = await db
      .from("leads")
      .insert({
        customer_id: customerId,
        vehicle_id: vehicleId,
        service_id: svc.id,
        source: "website",
        status: "new",
        estimated_value: estimate,
        preferred_date: data.preferredDate || null,
        preferred_time: data.preferredTime || null,
        vehicle_condition: data.condition || null,
        notes: data.notes ?? "",
      })
      .select("id")
      .single();
    if (error || !lead) throw new Error("We couldn't submit your request. Please try again.");
    const { error: activityError } = await db.from("lead_activities").insert({
      lead_id: lead.id,
      customer_id: customerId,
      type: "inquiry",
      title: "Website inquiry submitted",
      detail: `Quote request for ${svc.name} on ${data.vehicle.year} ${data.vehicle.make} ${data.vehicle.model}`,
    });
    if (activityError) throw new Error("We couldn't record your request activity.");
    const { error: notificationError } = await db.from("notifications").insert({
      title: "New website inquiry",
      body: `${data.contact.firstName} ${data.contact.lastName} requested ${svc.name}.`,
    });
    if (notificationError) throw new Error("We couldn't notify the business about your request.");
    await runInstantResponse(db, {
      leadId: lead.id,
      customerId,
      firstName: data.contact.firstName.trim(),
      serviceName: svc.name,
    });
    return { leadId: lead.id, service: svc.name, estimate };
  });

// A booking is one or more services plus optional add-ons, done in one visit.
const cartSchema = {
  serviceSlugs: z.array(z.string().max(60)).min(1, "Choose at least one service").max(4).optional(),
  serviceSlug: z.string().max(60).optional(),
  addonSlugs: z.array(z.string().max(60)).max(ADDONS.length).default([]),
  vehicleSize: z.enum(VEHICLE_SIZE_IDS).default("sedan"),
};

type DBClient = Awaited<typeof import("@/integrations/supabase/client.server")>["supabaseAdmin"];

async function resolveCart(
  db: DBClient,
  input: {
    serviceSlugs?: string[];
    serviceSlug?: string;
    addonSlugs: string[];
    vehicleSize?: VehicleSizeId;
  },
) {
  const slugs = [
    ...new Set(
      input.serviceSlugs?.length
        ? input.serviceSlugs
        : input.serviceSlug
          ? [input.serviceSlug]
          : [],
    ),
  ];
  if (!slugs.length) throw new Error("Choose at least one service.");
  const services = await Promise.all(slugs.map((slug) => serviceBySlug(db, slug)));
  const addons = [...new Set(input.addonSlugs)].map((slug) => {
    const a = addonBySlug(slug);
    if (!a) throw new Error("Unknown add-on.");
    return a;
  });
  const durationHours =
    services.reduce((t, s) => t + Number(s.duration_hours), 0) +
    addons.reduce((t, a) => t + a.durationHours, 0);
  const size = input.vehicleSize ?? "sedan";
  const price =
    services.reduce((t, s) => t + sizedPrice(s.price_from, size), 0) +
    addons.reduce((t, a) => t + a.price, 0);
  const label = [
    vehicleSize(size).name,
    services.map((s) => s.name).join(" + "),
    addons.length ? `add-ons: ${addons.map((a) => a.name).join(", ")}` : "",
  ]
    .filter(Boolean)
    .join("; ");
  return { primary: services[0], services, addons, durationHours, price, label };
}

async function bookedRanges(db: DBClient, date: string) {
  const bounds = bookingDayBounds(date);
  const { data: rows, error } = await db
    .from("appointments")
    .select("starts_at,duration_hours")
    .gte("starts_at", bounds.start)
    .lt("starts_at", bounds.end)
    .not("status", "in", "(cancelled,no_show)");
  if (error) throw new Error("Could not load appointment availability.");
  return (rows ?? []).map((r) => {
    const start = new Date(r.starts_at).getTime();
    return [start, start + Number(r.duration_hours) * 3_600_000] as const;
  });
}

const overlaps = (ranges: (readonly [number, number])[], start: number, end: number) =>
  ranges.some(([s, e]) => start < e && s < end);

export const getAvailability = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ date: z.string().max(10), ...cartSchema }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin: db } = await import("@/integrations/supabase/client.server");
    const weekday = validateBookingDate(data.date);
    if (weekday === 0)
      return {
        slots: [] as { time: string; available: boolean }[],
        closed: true,
        durationHours: 0,
      };
    const cart = await resolveCart(db, data);
    const ranges = await bookedRanges(db, data.date);
    const now = Date.now();
    const slots = (weekday === 6 ? TIME_SLOTS.slice(1, 3) : TIME_SLOTS).map((time) => {
      if (!isSlotWithinBusinessHours(data.date, time, cart.durationHours))
        return { time, available: false };
      const start = new Date(businessLocalToIso(data.date, time)).getTime();
      return {
        time,
        available: start > now && !overlaps(ranges, start, start + cart.durationHours * 3_600_000),
      };
    });
    return { slots, closed: false, durationHours: cart.durationHours };
  });

const bookingSchema = z.object({
  contact,
  vehicle,
  ...cartSchema,
  date: z.string().max(10),
  time: z.string().max(20),
  notes: z.string().max(1000).optional(),
});

export const createBooking = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin: db } = await import("@/integrations/supabase/client.server");
    const cart = await resolveCart(db, data);
    const startsAt = validateBookingSlot(data.date, data.time, cart.durationHours);
    const proposedStart = new Date(startsAt).getTime();
    const ranges = await bookedRanges(db, data.date);
    if (overlaps(ranges, proposedStart, proposedStart + cart.durationHours * 3_600_000))
      throw new Error("That time was just booked. Please choose another slot.");
    const customerId = await findOrCreateCustomer(db, data.contact);
    const vehicleId = await findOrCreateVehicle(db, customerId, data.vehicle);
    const notes = [`Requested: ${cart.label}`, `Booking total: $${cart.price}`, data.notes?.trim()]
      .filter(Boolean)
      .join("\n");
    const { data: lead, error: leadError } = await db
      .from("leads")
      .insert({
        customer_id: customerId,
        vehicle_id: vehicleId,
        service_id: cart.primary.id,
        source: "website",
        status: "new",
        estimated_value: cart.price,
        preferred_date: data.date,
        preferred_time: data.time,
        notes,
      })
      .select("id")
      .single();
    if (leadError || !lead)
      throw new Error("We couldn't save your booking request. Please try again.");
    const { data: appt, error } = await db
      .from("appointments")
      .insert({
        customer_id: customerId,
        vehicle_id: vehicleId,
        service_id: cart.primary.id,
        lead_id: lead.id,
        starts_at: startsAt,
        duration_hours: cart.durationHours,
        status: "requested",
        notes,
      })
      .select("id, location")
      .single();
    if (error || !appt) {
      await db.from("leads").delete().eq("id", lead.id);
      throw new Error("We couldn't save your appointment. Please try again.");
    }
    const { error: activitiesError } = await db.from("lead_activities").insert({
      lead_id: lead.id,
      customer_id: customerId,
      type: "inquiry",
      title: "Online appointment request submitted",
      detail: `${cart.label} requested for ${data.date} at ${data.time}`,
    });
    if (activitiesError) throw new Error("We couldn't record booking activity.");
    const { error: notificationError } = await db.from("notifications").insert({
      title: "New appointment request",
      body: `${data.contact.firstName} ${data.contact.lastName} requested ${cart.label} for ${data.date} at ${data.time}.`,
    });
    if (notificationError) throw new Error("Could not notify the business about the booking.");
    return {
      appointmentId: appt.id,
      location: appt.location,
      service: cart.label,
      price: cart.price,
      durationHours: cart.durationHours,
    };
  });
