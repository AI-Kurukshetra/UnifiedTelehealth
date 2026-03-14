import { NextResponse } from "next/server";
import { requireUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { getOrganizationId } from "@/lib/supabase/tenant";
import { paymentIntentSchema } from "@/lib/validations/payments";
import { stripe } from "@/lib/payments/stripe";

export async function POST(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const payload = await request.json();
    const parsed = paymentIntentSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { data: patient, error: patientError } = await supabase
      .from("patients")
      .select("organization_id")
      .eq("id", parsed.data.patientId)
      .single();

    if (patientError || !patient) {
      return NextResponse.json({ error: "patient_not_found" }, { status: 404 });
    }

    if (patient.organization_id !== orgId) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }

    const intent = await stripe.paymentIntents.create({
      amount: parsed.data.amountCents,
      currency: parsed.data.currency,
      automatic_payment_methods: { enabled: true },
      metadata: {
        appointmentId: parsed.data.appointmentId ?? "",
        patientId: parsed.data.patientId,
      },
    });

    const { data, error } = await supabase
      .from("payments")
      .insert({
        organization_id: orgId,
        appointment_id: parsed.data.appointmentId ?? null,
        patient_id: parsed.data.patientId,
        amount_cents: parsed.data.amountCents,
        currency: parsed.data.currency,
        status: "pending",
        processor: "stripe",
        processor_payment_id: intent.id,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "insert_failed" }, { status: 500 });
    }

    return NextResponse.json({
      data,
      clientSecret: intent.client_secret,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}

