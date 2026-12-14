import "server-only";
import { createClient } from "@supabase/supabase-js";

// Server-only client using the secret key. Never import this from a client component.
export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}

export type Deck = { id: string; name: string; created_at: string };
