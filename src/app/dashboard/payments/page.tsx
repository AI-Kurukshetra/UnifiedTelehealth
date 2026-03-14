import type { Metadata } from "next";
import { PaymentCheckout } from "./_components/PaymentCheckout";
import { InsuranceVerificationForm } from "./_components/InsuranceVerificationForm";

export const metadata: Metadata = {
  title: "Payments",
};

async function createIntent() {
  const res = await fetch("/api/payments/intent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      amountCents: 2500,
      currency: "usd",
      patientId: "00000000-0000-0000-0000-000000000000",
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  const json = (await res.json()) as { clientSecret?: string };
  return json.clientSecret ?? null;
}

export default async function PaymentsPage() {
  const clientSecret = await createIntent();

  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg lg:col-span-2">
        <h1 className="text-2xl font-semibold text-neutral-900">Payments</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Collect copays and manage payment plans through Stripe.
        </p>
        <div className="mt-6">
          {clientSecret ? (
            <PaymentCheckout clientSecret={clientSecret} />
          ) : (
            <p className="text-sm text-neutral-500">
              Payment setup requires a valid patient ID and Stripe configuration.
            </p>
          )}
        </div>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-neutral-900">Insurance verification</h2>
        <p className="mt-2 text-sm text-neutral-500">
          Submit a verification request for eligibility.
        </p>
        <div className="mt-4">
          <InsuranceVerificationForm />
        </div>
      </div>
    </section>
  );
}

