import { getSupabaseAdminClient } from "@/lib/supabase-server";
import type { ContactInput } from "@/types/contact";

export async function createContactMessage(input: ContactInput) {
  const supabase = getSupabaseAdminClient();
  const { error } = await supabase.from("contacts").insert({
    name: input.name,
    email: input.email,
    message: input.message,
  });

  if (error) {
    throw new Error("Failed to save contact message.");
  }
}
