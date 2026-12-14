"use server";

import { refresh } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { validateDeck } from "@/lib/validation";

export type DeckFormState = { error?: string; name?: string };

export async function createDeck(_prev: DeckFormState, formData: FormData): Promise<DeckFormState> {
  const name = String(formData.get("name") ?? "");
  const result = validateDeck({ name });
  if (!result.ok) return { error: result.errors.name, name };

  const { error } = await getSupabase().from("decks").insert(result.value);
  if (error) {
    console.error("createDeck failed:", error.message);
    return { error: "Could not save the deck. Please try again.", name };
  }

  refresh();
  return {};
}
