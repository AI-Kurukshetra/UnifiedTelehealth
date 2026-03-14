import { NextResponse } from "next/server";
import { requireUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import { getOrganizationId } from "@/lib/supabase/tenant";

export async function GET(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const url = new URL(request.url);
    const providerId = url.searchParams.get("providerId") ?? undefined;

    if (!providerId) {
      return NextResponse.json({ error: "provider_required" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("calendar_events")
      .select("*")
      .eq("provider_id", providerId)
      .order("start_at", { ascending: true });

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
    const { providerId, title, startAt, endAt, source } = payload as {
      providerId: string;
      title?: string;
      startAt: string;
      endAt: string;
      source?: string;
    };

    if (!providerId || !startAt || !endAt) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("calendar_events")
      .insert({
        provider_id: providerId,
        organization_id: orgId,
        title: title ?? null,
        start_at: startAt,
        end_at: endAt,
        source: source ?? "manual",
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

