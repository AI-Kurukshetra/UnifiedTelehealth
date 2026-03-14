import { NextResponse } from "next/server";
import { requireUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { getOrganizationId } from "@/lib/supabase/tenant";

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

    const providerId = context.params.id;
    if (!providerId) {
      return NextResponse.json({ error: "missing_id" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("provider_availability")
      .select("*")
      .eq("provider_id", providerId)
      .order("day_of_week", { ascending: true });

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

    const providerId = context.params.id;
    if (!providerId) {
      return NextResponse.json({ error: "missing_id" }, { status: 400 });
    }

    const payload = await request.json();
    const { dayOfWeek, startTime, endTime, timezone } = payload as {
      dayOfWeek: number;
      startTime: string;
      endTime: string;
      timezone?: string;
    };

    if (
      typeof dayOfWeek !== "number" ||
      dayOfWeek < 0 ||
      dayOfWeek > 6 ||
      !startTime ||
      !endTime
    ) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("provider_availability")
      .insert({
        provider_id: providerId,
        organization_id: orgId,
        day_of_week: dayOfWeek,
        start_time: startTime,
        end_time: endTime,
        timezone: timezone ?? "UTC",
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
