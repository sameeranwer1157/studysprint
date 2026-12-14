import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { orderForStudy } from "@/lib/leitner";
import { getSupabase, isUuid, type Card } from "@/lib/supabase";
import { StudySession } from "./StudySession";

async function Study({ id }: { id: string }) {
  await connection(); // fresh order on every visit
  if (!isUuid(id)) notFound();
  const supabase = getSupabase();
  const [deckRes, cardsRes] = await Promise.all([
    supabase.from("decks").select("id, name").eq("id", id).maybeSingle(),
    supabase.from("cards").select("id, deck_id, front, back, box").eq("deck_id", id),
  ]);
  if (deckRes.error || cardsRes.error) {
    console.error("Loading study session failed:", deckRes.error?.message ?? cardsRes.error?.message);
    return <p className="text-red-600">Could not load this deck.</p>;
  }
  if (!deckRes.data) notFound();

  const cards = orderForStudy((cardsRes.data ?? []) as Card[]);
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Study: {deckRes.data.name}</h1>
      {cards.length === 0 ? (
        <p className="text-neutral-500">This deck has no cards yet.</p>
      ) : (
        <StudySession deckId={id} cards={cards} />
      )}
    </>
  );
}

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10">
      <Suspense fallback={<p className="text-neutral-500">Loading cards…</p>}>
        {params.then(({ id }) => (
          <>
            <Link href={`/decks/${id}`} className="mb-4 inline-block text-sm text-neutral-500 hover:underline">
              ← Back to deck
            </Link>
            <Study id={id} />
          </>
        ))}
      </Suspense>
    </main>
  );
}
