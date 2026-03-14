"use client";

import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState } from "react";

export function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    setStatus(null);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/dashboard/payments?status=success`,
      },
    });

    if (error) {
      setStatus(error.message ?? "Payment failed.");
    } else {
      setStatus("Payment processing...");
    }

    setSubmitting(false);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <PaymentElement />
      <button
        className="w-full rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
        type="submit"
        disabled={!stripe || submitting}
      >
        {submitting ? "Processing..." : "Pay now"}
      </button>
      {status ? <p className="text-xs text-neutral-600">{status}</p> : null}
    </form>
  );
}

