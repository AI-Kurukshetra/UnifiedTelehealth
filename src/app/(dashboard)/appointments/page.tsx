import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Appointments",
};

export default function AppointmentsPage() {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold text-neutral-900">Appointments</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Schedule management and visit status will live here.
      </p>
    </section>
  );
}