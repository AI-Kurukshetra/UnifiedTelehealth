import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard Overview",
};

export default function DashboardPage() {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm lg:col-span-2">
        <h2 className="text-lg font-semibold text-neutral-900">Today&apos;s visits</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Upcoming telehealth sessions, room status, and patient check-ins will
          appear here.
        </p>
      </div>
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-neutral-900">Quick actions</h2>
        <ul className="mt-4 space-y-2 text-sm text-neutral-600">
          <li>Start a virtual visit</li>
          <li>Send a secure message</li>
          <li>Review intake forms</li>
        </ul>
      </div>
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-neutral-900">Care team</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Assign providers, triage nurses, and coordinators to each visit.
        </p>
      </div>
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-neutral-900">Patient outreach</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Automate reminders, follow-ups, and post-visit education.
        </p>
      </div>
    </section>
  );
}