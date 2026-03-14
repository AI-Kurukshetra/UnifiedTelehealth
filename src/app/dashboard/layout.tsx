import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const supabase = createClient();
  const { data } = await supabase.auth.getSession();

  if (!data.session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_var(--primary),_transparent_55%)]">
      <header className="border-b border-neutral-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
              Telehealth
            </p>
            <p className="text-lg font-semibold text-neutral-900">Provider Portal</p>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-sm text-neutral-600">
            <Link href="/dashboard">Overview</Link>
            <Link href="/dashboard/appointments">Appointments</Link>
            <Link href="/dashboard/messages">Messages</Link>
            <Link href="/dashboard/patient">Patient Portal</Link>
            <Link href="/dashboard/queue">Patient Queue</Link>
            <Link href="/dashboard/payments">Payments</Link>
            <Link href="/dashboard/clinical-notes">Clinical Notes</Link>
            <Link href="/dashboard/profile">Profile</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}

