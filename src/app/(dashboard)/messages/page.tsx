import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Messages",
};

export default function MessagesPage() {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold text-neutral-900">Secure Messages</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Patient and provider communication threads will appear here.
      </p>
    </section>
  );
}