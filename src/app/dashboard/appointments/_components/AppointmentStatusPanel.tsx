"use client";

import { useMemo, useState } from "react";

type Appointment = {
  id: string;
  scheduled_at: string;
  status: string;
  location: string | null;
};

type TabKey = "upcoming" | "completed" | "cancelled" | "rescheduled";

const tabConfig: Record<
  TabKey,
  { label: string; gradient: string; accent: string; summary: string }
> = {
  upcoming: {
    label: "Upcoming",
    gradient: "from-emerald-400 to-emerald-600",
    accent: "text-emerald-600",
    summary: "Next clinics, check-ins, and follow-ups that still need your attention.",
  },
  completed: {
    label: "Completed",
    gradient: "from-sky-400 to-sky-600",
    accent: "text-sky-600",
    summary: "Visits that finished successfully — upload notes or close the loop.",
  },
  cancelled: {
    label: "Cancelled",
    gradient: "from-rose-400 to-rose-600",
    accent: "text-rose-600",
    summary: "No-shows or patient cancellations? Consider rescheduling them.",
  },
  rescheduled: {
    label: "Rescheduled",
    gradient: "from-amber-400 to-orange-500",
    accent: "text-amber-600",
    summary: "Shifts or reschedules that need your confirmation.",
  },
};

const statusBuckets: Record<TabKey, string[]> = {
  upcoming: ["scheduled", "confirmed", "pending", "active"],
  completed: ["completed", "done"],
  cancelled: ["cancelled", "no_show", "declined"],
  rescheduled: ["rescheduled", "moved"],
};

const fallbackEntries: Record<
  TabKey,
  { title: string; detail: string; timestamp: string }[]
> = {
  upcoming: [
    {
      title: "Intake follow-up",
      detail: "Zoom check-in · confirm vitals intake.",
      timestamp: "Tomorrow · 09:00",
    },
  ],
  completed: [
    {
      title: "Care plan review",
      detail: "Documentation submitted · ready for sign-off.",
      timestamp: "Today · 15:30",
    },
  ],
  cancelled: [
    {
      title: "Cancelled: hypertension check",
      detail: "Patient requested new slot · ping their care navigator.",
      timestamp: "Yesterday · 08:45",
    },
  ],
  rescheduled: [
    {
      title: "Rescheduled: therapy visit",
      detail: "Moved from 10:00 to 14:00 · confirm updated note.",
      timestamp: "Today · 10:00",
    },
  ],
};

type AppointmentStatusPanelProps = {
  appointments: Appointment[];
};

export function AppointmentStatusPanel({ appointments }: AppointmentStatusPanelProps) {
  const [activeKey, setActiveKey] = useState<TabKey>("upcoming");

  const appointmentsByKey = useMemo(() => {
    const buckets: Record<TabKey, Appointment[]> = {
      upcoming: [],
      completed: [],
      cancelled: [],
      rescheduled: [],
    };
    appointments.forEach((appointment) => {
      const normalized = appointment.status?.toLowerCase() ?? "";
      Object.entries(statusBuckets).forEach(([key, lookups]) => {
        if (lookups.includes(normalized)) {
          buckets[key as TabKey].push(appointment);
        }
      });
    });
    return buckets;
  }, [appointments]);

  const activeAppointments = appointmentsByKey[activeKey];

  const displayAppointments =
    activeAppointments.length > 0
      ? activeAppointments
      : fallbackEntries[activeKey].map((entry, index) => ({
          id: `fallback-${activeKey}-${index}`,
          scheduled_at: entry.timestamp,
          status: activeKey,
          location: entry.detail,
        }));

  const formatDate = (value: string) => {
    const parsed = Date.parse(value);
    if (Number.isNaN(parsed)) {
      return value;
    }
    return new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(parsed);
  };

  return (
    <div className="grid gap-6">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
        <div className="flex flex-wrap items-center gap-3">
          {Object.entries(tabConfig).map(([key, config]) => {
            const tabKey = key as TabKey;
            const isActive = activeKey === tabKey;
            const count = appointmentsByKey[tabKey].length;
            const baseClasses = isActive
              ? `bg-gradient-to-r ${config.gradient} text-white`
              : "bg-white text-neutral-600 hover:text-slate-900";
            return (
              <button
                key={tabKey}
                type="button"
                className={`rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold tracking-[0.3em] uppercase transition ${baseClasses}`}
                onClick={() => setActiveKey(tabKey)}
              >
                <span className="block text-[10px]">{config.label}</span>
                <span className="text-sm">
                  {count} {count === 1 ? "visit" : "visits"}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-neutral-500">
          {tabConfig[activeKey].summary}
        </p>
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-neutral-900">
            {tabConfig[activeKey].label} appointments
          </h2>
          <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${tabConfig[activeKey].accent}`}>
            {displayAppointments.length} {displayAppointments.length === 1 ? "entry" : "entries"}
          </p>
        </div>
        <div className="mt-6 space-y-4">
          {displayAppointments.map((appointment) => (
            <article
              key={appointment.id}
              className="flex flex-col gap-2 rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4 shadow-sm transition hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-neutral-900">
                  {formatDate(appointment.scheduled_at)}
                </p>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.3em] ${tabConfig[activeKey].accent}`}
                >
                  {tabConfig[activeKey].label}
                </span>
              </div>
              <p className="text-sm text-neutral-600">
                {appointment.location ?? "Virtual office"}
              </p>
              <p className="text-xs uppercase tracking-[0.4em] text-neutral-400">
                Appointment ID {appointment.id.slice(0, 8)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
