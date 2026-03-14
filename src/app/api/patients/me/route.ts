import { NextResponse } from "next/server";
import { requireUser } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const { userId } = await requireUser();
    const supabase = createClient();

    const { data, error } = await supabase
      .from("patients")
      .select("id, profile_id, organization_id, date_of_birth, gender")
      .eq("profile_id", userId)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "patient_not_found" }, { status: 404 });
    }

    return NextResponse.json({ data });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}

