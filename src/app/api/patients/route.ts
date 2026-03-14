import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/auth";
import { patientCreateSchema, patientListSchema } from "@/lib/validations/patients";
import { getOrganizationId } from "@/lib/supabase/tenant";

export async function GET(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const url = new URL(request.url);
    const params = patientListSchema.safeParse({
      limit: url.searchParams.get("limit") ?? undefined,
    });

    if (!params.success) {
      return NextResponse.json({ error: "invalid_query" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("patients")
      .select("*")
      .eq("organization_id", orgId)
      .order("created_at", { ascending: false })
      .limit(params.data.limit ?? 50);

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
    const parsed = patientCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("organization_id")
      .eq("id", parsed.data.profileId)
      .single();

    if (profileError) {
      return NextResponse.json({ error: "profile_lookup_failed" }, { status: 500 });
    }

    if (!profile) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    if (profile.organization_id && profile.organization_id !== orgId) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }

    if (!profile.organization_id) {
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ organization_id: orgId })
        .eq("id", parsed.data.profileId);

      if (updateError) {
        return NextResponse.json({ error: "profile_update_failed" }, { status: 500 });
      }
    }

    const { data, error } = await supabase
      .from("patients")
      .insert({
        organization_id: orgId,
        profile_id: parsed.data.profileId,
        date_of_birth: parsed.data.dateOfBirth ?? null,
        gender: parsed.data.gender ?? null,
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
