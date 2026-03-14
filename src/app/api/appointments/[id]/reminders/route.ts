import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/auth";
import { getOrganizationId } from "@/lib/supabase/tenant";
import { reminderCreateSchema } from "@/lib/validations/reminders";

export async function GET(
  _request: Request,
  context: { params: { id?: string } }
) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const appointmentId = context.params.id;
    if (!appointmentId) {
      return NextResponse.json({ error: "missing_id" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("appointment_reminders")
      .select("*")
      .eq("appointment_id", appointmentId)
      .order("scheduled_at", { ascending: true });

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

export async function POST(
  request: Request,
  context: { params: { id?: string } }
) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const appointmentId = context.params.id;
    if (!appointmentId) {
      return NextResponse.json({ error: "missing_id" }, { status: 400 });
    }

    const payload = await request.json();
    const parsed = reminderCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("appointment_reminders")
      .insert({
        appointment_id: appointmentId,
        organization_id: orgId,
        channel: parsed.data.channel,
        scheduled_at: parsed.data.scheduledAt,
        message: parsed.data.message ?? null,
        status: "scheduled",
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
