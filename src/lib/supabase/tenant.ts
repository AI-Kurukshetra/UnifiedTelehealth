import { createClient } from "@/lib/supabase/server";

export type ProfileContext = {
  userId: string;
  organizationId: string | null;
  role: string | null;
};

export async function getProfileContext(userId: string): Promise<ProfileContext> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("organization_id, role")
    .eq("id", userId)
    .single();

  if (error || !data) {
    return { userId, organizationId: null, role: null };
  }

  return {
    userId,
    organizationId: (data.organization_id as string | null) ?? null,
    role: (data.role as string | null) ?? null,
  };
}

export async function getPatientIdForUser(userId: string): Promise<string | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("patients")
    .select("id")
    .eq("profile_id", userId)
    .single();

  if (error || !data?.id) {
    return null;
  }

  return data.id as string;
}

