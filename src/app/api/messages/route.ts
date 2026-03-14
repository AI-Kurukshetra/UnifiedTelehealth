import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/auth";
import { messageCreateSchema, messageListSchema } from "@/lib/validations/messages";
import { getOrganizationId } from "@/lib/supabase/tenant";

export async function GET(request: Request) {
  try {
    const { userId } = await requireUser();
    const orgId = await getOrganizationId(userId);

    if (!orgId) {
      return NextResponse.json({ error: "profile_not_found" }, { status: 404 });
    }

    const url = new URL(request.url);
    const params = messageListSchema.safeParse({
      limit: url.searchParams.get("limit") ?? undefined,
    });

    if (!params.success) {
      return NextResponse.json({ error: "invalid_query" }, { status: 400 });
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("organization_id", orgId)
      .or(`sender_id.eq.${userId},recipient_id.eq.${userId}`)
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
    const parsed = messageCreateSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
    }

    const supabase = createClient();
    const { data: recipient, error: recipientError } = await supabase
      .from("profiles")
      .select("organization_id")
      .eq("id", parsed.data.recipientId)
      .single();

    if (recipientError || !recipient?.organization_id) {
      return NextResponse.json({ error: "recipient_not_found" }, { status: 404 });
    }

    if (recipient.organization_id !== orgId) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }

    const { data: message, error: messageError } = await supabase
      .from("messages")
      .insert({
        organization_id: orgId,
        sender_id: userId,
        recipient_id: parsed.data.recipientId,
        body: parsed.data.body,
      })
      .select("*")
      .single();

    if (messageError) {
      return NextResponse.json({ error: "insert_failed" }, { status: 500 });
    }

    if (parsed.data.documentId) {
      const { error: attachmentError } = await supabase
        .from("message_attachments")
        .insert({
          message_id: message.id,
          document_id: parsed.data.documentId,
        });

      if (attachmentError) {
        return NextResponse.json({ error: "attachment_failed" }, { status: 500 });
      }
    }

    return NextResponse.json({ data: message }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "unauthorized") {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    return NextResponse.json({ error: "unexpected_error" }, { status: 500 });
  }
}

