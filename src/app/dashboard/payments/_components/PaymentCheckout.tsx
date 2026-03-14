"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useMemo } from "react";
import { PaymentForm } from "./PaymentForm";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? ""
);

type PaymentCheckoutProps = {
  clientSecret: string;
};

export function PaymentCheckout({ clientSecret }: PaymentCheckoutProps) {
  const options = useMemo(
    () => ({
      clientSecret,
      appearance: {
        theme: "stripe" as const,
        variables: {
          colorPrimary: "#0b0b0b",
          colorBackground: "#ffffff",
          colorText: "#0b0b0b",
          colorDanger: "#b91c1c",
          borderRadius: "8px",
        },
      },
    }),
    [clientSecret]
  );

  return (
    <Elements stripe={stripePromise} options={options}>
      <PaymentForm />
    </Elements>
  );
}

