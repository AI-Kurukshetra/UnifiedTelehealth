import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/auth";
import { appointmentUpdateSchema } from "@/lib/validations/appointments";
import { getOrganizationId } from "@/lib/supabase/tenant";

export async function PATCH(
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
    const parsed = appointmentUpdateSchema.safeParse(payload);

    if (!parsed.success || Object.keys(parsed.data).length === 0) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("appointments")
      .update({
        scheduled_at: parsed.data.scheduledAt ?? undefined,
        status: parsed.data.status ?? undefined,
      })
      .eq("id", appointmentId)
      .eq("organization_id", orgId)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: "update_failed" }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }

    return NextResponse.json({ data });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}
