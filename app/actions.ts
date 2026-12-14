"use server";

import { refresh } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { isUuid } from "@/lib/supabase";
import { nextBox } from "@/lib/leitner";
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

export type AnswerResult = { box: number } | { error: string };

// Moves a card between Leitner boxes. No refresh(): the study session keeps its own snapshot.
export async function recordAnswer(cardId: string, correct: boolean): Promise<AnswerResult> {
  if (!isUuid(cardId)) return { error: "Card not found." };
  const supabase = getSupabase();

  const { data, error } = await supabase.from("cards").select("box").eq("id", cardId).maybeSingle();
  if (error || !data) {
    console.error("recordAnswer read failed:", error?.message ?? "card not found");
    return { error: "Could not save your answer." };
  }

  const box = nextBox(data.box, correct);
  const { error: updateError } = await supabase.from("cards").update({ box }).eq("id", cardId);
  if (updateError) {
    console.error("recordAnswer update failed:", updateError.message);
    return { error: "Could not save your answer." };
  }
  return { box };
}
