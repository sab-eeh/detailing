import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  CalendarCheck,
  CalendarClock,
  DollarSign,
  Users,
  UserPlus,
  CheckCheck,
  MessageSquare,
  BellRing,
  type LucideIcon,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import {
  Kpi,
  Panel,
  PageTitle,
  RowsSkeleton,
  StatusBadge,
  EmptyState,
  ErrorState,
  selectCls,
} from "@/components/admin/ui";
import { BookingWizard } from "@/components/admin/BookingWizard";
import { CustomerDialog } from "@/components/admin/RecordDialogs";
import { AppointmentSheet } from "@/components/admin/AppointmentSheet";
import { useAppointments, useCustomers, useFollowUps, useLeads } from "@/lib/admin-data";
import { dayKey, fmtDate, fmtTime, fullName, money, timeAgo, vehicleName } from "@/lib/format";
import { adminHead, bookingAmount } from "@/lib/workspace";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => adminHead("Overview"),
  component: Overview,
});
function greeting() {
  const h = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Los_Angeles",
      hour: "numeric",
      hour12: false,
    }).format(new Date()),
  );
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}
function Overview() {
  const leads = useLeads();
  const appts = useAppointments();
  const customers = useCustomers();
  const fus = useFollowUps();
  const [period, setPeriod] = useState("30");
  const [dialog, setDialog] = useState<"booking" | "customer" | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const today = dayKey(new Date());
  const L = leads.data ?? [];
  const A = appts.data ?? [];
  const days = Number(period);
  const cutoff = Date.now() - days * 86400000;
  const inPeriod = (d: string) => Date.parse(d) >= cutoff && Date.parse(d) <= Date.now();
  const jobs = period === "all" ? A : A.filter((a) => inPeriod(a.starts_at));
  const newLeads = period === "all" ? L : L.filter((l) => inPeriod(l.created_at));
  const schedule = A.filter(
    (a) => dayKey(a.starts_at) === today && !["cancelled", "no_show"].includes(a.status),
  );
  const requested = A.filter((a) => a.status === "requested").length;
  const pending = (fus.data ?? []).filter((f) => ["pending", "scheduled"].includes(f.status));
  const chartDays = Array.from(
    { length: 14 },
    (_, i) => new Date(Date.now() - (13 - i) * 86400000),
  );
  const chart = chartDays.map((d) => ({
    date: fmtDate(d),
    value: A.filter((a) => a.status !== "cancelled" && dayKey(a.starts_at) === dayKey(d)).reduce(
      (s, a) => s + bookingAmount(a, L),
      0,
    ),
  }));
  if (leads.isError || appts.isError || customers.isError)
    return (
      <ErrorState
        error={leads.error ?? appts.error ?? customers.error}
        retry={() => {
          leads.refetch();
          appts.refetch();
          customers.refetch();
        }}
      />
    );
  return (
    <div className="space-y-7">
      <PageTitle
        title={`${greeting()}.`}
        subtitle={fmtDate(new Date(), {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}
        actions={
          <>
            <Button variant="outline" onClick={() => setDialog("customer")}>
              <UserPlus /> Add customer
            </Button>
            <Button onClick={() => setDialog("booking")}>
              <Plus /> New booking
            </Button>
          </>
        }
      />
      <div className="grid gap-3 md:grid-cols-3">
        <TodoCard
          to="/admin/appointments"
          search={{ status: "requested" }}
          icon={CalendarClock}
          count={requested}
          title="Booking requests"
          text={requested ? "Confirm or reschedule them" : "All requests handled"}
        />
        <TodoCard
          to="/admin/leads"
          search={{ status: "new" }}
          icon={MessageSquare}
          count={L.filter((l) => l.status === "new").length}
          title="New inquiries"
          text="Customers waiting for a reply"
        />
        <TodoCard
          to="/admin/follow-ups"
          icon={BellRing}
          count={pending.length}
          title="Follow-ups"
          text="Calls and messages to send"
        />
      </div>
      <Panel
        title="Today’s schedule"
        action={
          <Link to="/admin/calendar" className="text-xs font-semibold text-primary">
            Open calendar →
          </Link>
        }
      >
        {appts.isLoading ? (
          <RowsSkeleton />
        ) : schedule.length ? (
          <div className="divide-y">
            {schedule.map((a) => (
              <Button
                key={a.id}
                variant="ghost"
                className="h-auto w-full justify-start gap-4 whitespace-normal rounded-none px-0 py-4 text-left"
                onClick={() => setSelected(a.id)}
              >
                <span className="tabular w-20 shrink-0 font-semibold">{fmtTime(a.starts_at)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{fullName(a.customer)}</span>
                  <span className="block text-xs text-slate">
                    {vehicleName(a.vehicle)} · {a.service?.name}
                  </span>
                </span>
                <span className="hidden font-semibold sm:block">{money(bookingAmount(a, L))}</span>
                <StatusBadge status={a.status} />
              </Button>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nothing booked today"
            action={
              <Button variant="outline" onClick={() => setDialog("booking")}>
                <Plus /> New booking
              </Button>
            }
          />
        )}
      </Panel>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-navy">How the business is doing</h2>
        <select
          aria-label="Period"
          className={selectCls}
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="365">Last year</option>
          <option value="all">All time</option>
        </select>
      </div>
      {leads.isLoading || appts.isLoading || customers.isLoading ? (
        <RowsSkeleton />
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Kpi
            icon={CalendarCheck}
            label="Upcoming bookings"
            value={
              A.filter(
                (a) =>
                  Date.parse(a.starts_at) > Date.now() &&
                  !["completed", "cancelled", "no_show"].includes(a.status),
              ).length
            }
            hint={`${jobs.length} booked in this period`}
          />
          <Kpi
            icon={CheckCheck}
            label="Jobs completed"
            value={jobs.filter((a) => a.status === "completed").length}
            hint="In this period"
          />
          <Kpi
            icon={Users}
            label="New customers"
            value={customers.data?.filter((c) => inPeriod(c.created_at)).length ?? 0}
            hint={`${customers.data?.length ?? 0} customers in total`}
          />
          <Kpi
            icon={DollarSign}
            label="Payments received"
            value="—"
            hint="Payment recording is not connected"
          />
        </div>
      )}
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Panel
          title="Booked work · last 14 days"
          action={
            <Link to="/admin/revenue" className="text-xs font-semibold text-primary">
              Earnings <ArrowUpRight className="inline h-3 w-3" />
            </Link>
          }
        >
          <div className="mb-4">
            <p className="tabular text-3xl font-bold">
              {money(chart.reduce((s, d) => s + d.value, 0))}
            </p>
            <p className="mt-1 text-xs text-slate">Value of booked jobs, not payments received</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chart} margin={{ left: -15, right: 10 }}>
              <CartesianGrid vertical={false} stroke="var(--border)" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: "var(--slate)" }}
                axisLine={false}
                tickLine={false}
                minTickGap={25}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "var(--slate)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(v: number) => money(v)}
                contentStyle={{ border: "1px solid var(--border)", borderRadius: 10 }}
              />
              <Area
                dataKey="value"
                name="Booked value"
                stroke="var(--primary)"
                fill="var(--info-soft)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Panel>
        <Panel
          title="Latest inquiries"
          action={
            <Link to="/admin/leads" className="text-xs font-semibold text-primary">
              View all →
            </Link>
          }
          bodyClass="p-0"
        >
          <ul className="divide-y">
            {L.slice(0, 5).map((l) => (
              <li key={l.id}>
                <Link
                  to="/admin/leads/$id"
                  params={{ id: l.id }}
                  className="flex items-center gap-3 px-5 py-4 hover:bg-muted/50"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{fullName(l.customer)}</p>
                    <p className="truncate text-xs text-slate">
                      {vehicleName(l.vehicle)} · {l.service?.name}
                    </p>
                  </div>
                  <StatusBadge status={l.status} />
                  <span className="hidden text-xs text-slate sm:block">
                    {timeAgo(l.created_at)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {!L.length && <EmptyState title="No inquiries yet" />}
        </Panel>
      </div>
      {dialog === "booking" && <BookingWizard onClose={() => setDialog(null)} />}
      {dialog === "customer" && <CustomerDialog onClose={() => setDialog(null)} />}
      <AppointmentSheet
        appt={A.find((a) => a.id === selected) ?? null}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}

function TodoCard({
  to,
  search,
  icon: Icon,
  count,
  title,
  text,
}: {
  to: "/admin/appointments" | "/admin/leads" | "/admin/follow-ups";
  search?: { status: string };
  icon: LucideIcon;
  count: number;
  title: string;
  text: string;
}) {
  return (
    <Link
      to={to}
      search={search as never}
      className={cn(
        "group flex items-center gap-4 rounded-lg border bg-surface p-5 transition-colors hover:border-primary/50",
        count > 0 && "border-primary/40 bg-accent/40",
      )}
    >
      <span
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-full",
          count > 0 ? "bg-primary text-primary-foreground" : "bg-muted text-slate",
        )}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-navy">{title}</span>
        <span className="block text-xs text-slate">{text}</span>
      </span>
      <span className="tabular text-2xl font-bold text-navy">{count}</span>
      <ArrowUpRight
        className="h-4 w-4 text-slate transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </Link>
  );
}
