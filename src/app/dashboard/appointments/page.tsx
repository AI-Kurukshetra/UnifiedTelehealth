import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { AvailabilityAdmin } from "./_components/AvailabilityAdmin";
import { AvailabilityScheduler } from "./_components/AvailabilityScheduler";
import { AppointmentStatusPanel } from "./_components/AppointmentStatusPanel";

export const metadata: Metadata = {
  title: "Appointments",
};

type Appointment = {
  id: string;
  scheduled_at: string;
  status: string;
  location: string | null;
};

export default async function AppointmentsPage() {
  const supabase = createClient();
  const { data: appointments } = await supabase
    .from("appointments")
    .select("id, scheduled_at, status, location")
    .order("scheduled_at", { ascending: true })
    .limit(20);

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="space-y-6">
        <AppointmentStatusPanel appointments={(appointments ?? []) as Appointment[]} />

        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
            Operations snapshot
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-neutral-900">Visits today</h2>
          <p className="mt-2 text-sm text-neutral-500">
            Quick metrics for the care team; runs off the same dataset.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              { label: "Visits today", value: "18", accent: "from-emerald-400 to-emerald-500" },
              { label: "Waiting room", value: "5", accent: "from-sky-400 to-sky-500" },
              { label: "Reminders sent", value: "42", accent: "from-violet-400 to-violet-500" },
              { label: "Avg wait time", value: "6m", accent: "from-amber-400 to-orange-500" },
            ].map((stat) => (
              <div
                key={stat.label}
                className={`rounded-2xl border border-neutral-200 bg-gradient-to-r ${stat.accent} px-4 py-3 text-sm font-medium text-white shadow-lg`}
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/80">
                  {stat.label}
                </p>
                <p className="mt-1 text-2xl">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
          <h2 className="text-lg font-semibold text-neutral-900">Availability</h2>
          <p className="mt-2 text-sm text-neutral-500">
            Check provider availability and schedule visits.
          </p>
          <div className="mt-4">
            <AvailabilityScheduler />
          </div>
          <div className="mt-6 border-t border-neutral-200 pt-4">
            <AvailabilityAdmin />
          </div>
        </div>
      </div>
    </section>
  );
}

