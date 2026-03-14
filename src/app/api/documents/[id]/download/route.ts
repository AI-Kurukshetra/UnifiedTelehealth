import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/auth";
import { getOrganizationId } from "@/lib/supabase/tenant";

const SIGNED_URL_TTL_SECONDS = 600;

type Params = {
  params: { id?: string };
};

export async function GET(_request: Request, { params }: Params) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const documentId = params.id;
    if (!documentId) {
      return NextResponse.json({ error: "missing_id" }, { status: 400 });
    }

    const supabase = createClient();
    const { data: document, error } = await supabase
      .from("documents")
      .select("id, file_path, organization_id")
      .eq("id", documentId)
      .single();

    if (error || !document) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }

    if (document.organization_id !== orgId) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }

    const { data: signed, error: signError } = await supabase.storage
      .from("documents")
      .createSignedUrl(document.file_path, SIGNED_URL_TTL_SECONDS);

    if (signError || !signed?.signedUrl) {
      return NextResponse.json({ error: "sign_failed" }, { status: 500 });
    }

    return NextResponse.json({ url: signed.signedUrl });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}
