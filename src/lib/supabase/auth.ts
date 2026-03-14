import { createClient } from "@/lib/supabase/server";

export type AuthContext = {
  userId: string;
};

export async function requireUser(): Promise<AuthContext> {
  const supabase = createClient();
  const { data, error } = await supabase.auth.getSession();

  if (error || !data.session?.user?.id) {
    throw new Error("unauthorized");
  }

  return { userId: data.session.user.id };
}
