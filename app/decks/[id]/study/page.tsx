import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { orderForStudy } from "@/lib/leitner";
import { getSupabase, isUuid, type Card } from "@/lib/supabase";
import { linkStyles } from "@/app/ui";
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
    return <p className="text-bad">This deck couldn’t be loaded. Refresh the page to try again.</p>;
  }
  if (!deckRes.data) notFound();

  const cards = orderForStudy((cardsRes.data ?? []) as Card[]);
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold tracking-tight break-words sm:text-3xl">{deckRes.data.name}</h1>
      {cards.length === 0 ? (
        <p className="text-muted">This deck has no cards yet. Add some on the deck page, then come back to study.</p>
      ) : (
        <StudySession deckId={id} cards={cards} />
      )}
    </>
  );
}

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <div className="mx-auto w-full max-w-lg">
      <Suspense fallback={<p className="text-muted">Shuffling cards…</p>}>
        {params.then(({ id }) => (
          <>
            <Link href={`/decks/${id}`} className={`${linkStyles} mb-4 inline-block text-sm`}>
              Back to deck
            </Link>
            <Study id={id} />
          </>
        ))}
      </Suspense>
    </div>
  );
}
