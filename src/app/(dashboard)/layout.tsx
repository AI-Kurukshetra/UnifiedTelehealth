import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
              Telehealth
            </p>
            <p className="text-lg font-semibold text-neutral-900">Provider Portal</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-neutral-600">
            <Link href="/dashboard">Overview</Link>
            <Link href="/dashboard/appointments">Appointments</Link>
            <Link href="/dashboard/messages">Messages</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
    </div>
  );
}