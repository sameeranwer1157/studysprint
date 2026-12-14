"use server";

import { refresh } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { isUuid } from "@/lib/supabase";
import { validateCard, validateDeck } from "@/lib/validation";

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

export type CardFormState = {
  errors?: { front?: string; back?: string; form?: string };
  front?: string;
  back?: string;
};

export async function addCard(
  deckId: string,
  _prev: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");
  const result = validateCard({ front, back });
  if (!result.ok) return { errors: result.errors, front, back };
  if (!isUuid(deckId)) return { errors: { form: "Deck not found." }, front, back };

  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, ...result.value });
  if (error) {
    console.error("addCard failed:", error.message);
    return { errors: { form: "Could not save the card. Please try again." }, front, back };
  }

  refresh();
  return {};
}
