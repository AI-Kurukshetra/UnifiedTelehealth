import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/auth";
import {
  appointmentCreateSchema,
  appointmentListSchema,
} from "@/lib/validations/appointments";
import { getOrganizationId } from "@/lib/supabase/tenant";

export async function GET(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const url = new URL(request.url);
    const params = appointmentListSchema.safeParse({
      status: url.searchParams.get("status") ?? undefined,
    });

    if (!params.success) {
      return NextResponse.json({ error: "invalid_query" }, { status: 400 });
    }

    const supabase = createClient();
    let query = supabase
      .from("appointments")
      .select("*")
      .eq("organization_id", orgId)
      .order("scheduled_at", { ascending: true });

    if (params.data.status) {
      query = query.eq("status", params.data.status);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: "query_failed" }, { status: 500 });
    }

    return NextResponse.json({ data });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const payload = await request.json();
    const parsed = appointmentCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("appointments")
      .insert({
        organization_id: orgId,
        patient_id: parsed.data.patientId,
        provider_id: parsed.data.providerId,
        scheduled_at: parsed.data.scheduledAt,
        duration_minutes: parsed.data.durationMinutes,
        location: parsed.data.location ?? null,
      })
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "insert_failed" }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}
