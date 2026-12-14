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
export type Card = { id: string; deck_id: string; front: string; back: string; box: number };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Deck ids come from the URL, so reject anything that isn't a UUID before querying.
export function isUuid(value: string): boolean {
  return UUID.test(value);
}
