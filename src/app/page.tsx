import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-6 py-16">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">
          Unified Telehealth
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-neutral-900">
          Care delivery, messaging, and patient engagement in one platform.
        </h1>
        <p className="max-w-2xl text-base text-neutral-600">
          This workspace contains the Next.js foundation for the telehealth
          experience. Authentication and database integrations are wired with
          Supabase.
        </p>
      </header>
      <div className="flex flex-wrap gap-4">
        <Link
          className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white"
          href="/login"
        >
          Go to Login
        </Link>
        <Link
          className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-semibold text-neutral-900"
          href="/dashboard"
        >
          Visit Dashboard
        </Link>
      </div>
    </main>
  );
}