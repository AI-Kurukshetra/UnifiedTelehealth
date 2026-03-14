import type { Metadata } from "next";

type Patient = {
  id: string;
  profile_id: string;
  created_at: string;
};

export const metadata: Metadata = {
  title: "Patient Queue",
};

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${path}`);
  }
  return response.json() as Promise<T>;
}

export default async function QueuePage() {
  let patients: Patient[] = [];

  try {
    const res = await fetchJson<{ data: Patient[] }>("/api/patients?limit=10");
    patients = res.data ?? [];
  } catch {
    // ignore errors for now
  }

  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg lg:col-span-2 animate-float">
        <h1 className="flex items-center gap-2 text-2xl font-semibold text-neutral-900">
          <svg
            aria-hidden="true"
            className="h-5 w-5 text-neutral-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M4 7h16M4 12h16M4 17h10" />
          </svg>
          Patient Queue
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          Review incoming patients and add clinical notes.
        </p>
        {patients.length === 0 ? (
          <p className="mt-4 text-sm text-neutral-500">No patients in queue.</p>
        ) : (
          <ul className="mt-4 space-y-3 text-sm text-neutral-700">
            {patients.map((patient) => (
              <li key={patient.id} className="rounded-2xl border border-neutral-200 p-3">
                <p className="font-medium">Patient ID: {patient.id}</p>
                <p className="text-xs text-neutral-500">Profile: {patient.profile_id}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
        <h2 className="text-lg font-semibold text-neutral-900">Clinical Notes</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Capture visit notes (stub for structured documentation).
        </p>
        <textarea
          className="mt-4 min-h-[220px] w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
          placeholder="Start typing your notes..."
        />
        <button
          className="mt-4 w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
          type="button"
        >
          Save notes
        </button>
      </div>
    </section>
  );
}

