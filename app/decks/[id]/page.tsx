import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabase, isUuid, type Card } from "@/lib/supabase";
import { AddCardForm } from "./AddCardForm";

async function DeckDetails({ id }: { id: string }) {
  if (!isUuid(id)) notFound();
  const supabase = getSupabase();
  const [deckRes, cardsRes] = await Promise.all([
    supabase.from("decks").select("id, name").eq("id", id).maybeSingle(),
    supabase
      .from("cards")
      .select("id, deck_id, front, back, box")
      .eq("deck_id", id)
      .order("created_at", { ascending: true }),
  ]);
  if (deckRes.error || cardsRes.error) {
    console.error("Loading deck failed:", deckRes.error?.message ?? cardsRes.error?.message);
    return <p className="text-red-600">Could not load this deck.</p>;
  }
  if (!deckRes.data) notFound();

  const cards = (cardsRes.data ?? []) as Card[];
  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">{deckRes.data.name}</h1>
        {cards.length > 0 ? (
          <Link href={`/decks/${id}/study`} className="rounded bg-neutral-900 px-4 py-2 text-white">
            Study
          </Link>
        ) : (
          <span aria-disabled className="rounded bg-neutral-300 px-4 py-2 text-neutral-600">
            Study
          </span>
        )}
      </div>

      <h2 className="mb-3 text-lg font-semibold">Add a card</h2>
      <AddCardForm deckId={id} />

      <h2 className="mb-3 mt-8 text-lg font-semibold">Cards ({cards.length})</h2>
      {cards.length === 0 ? (
        <p className="text-neutral-500">No cards yet — add one above.</p>
      ) : (
        <ul className="divide-y divide-neutral-200 rounded border border-neutral-200">
          {cards.map((card) => (
            <li key={card.id} className="flex items-start justify-between gap-4 px-4 py-3">
              <span>
                <span className="font-medium">{card.front}</span>
                <span className="text-neutral-400"> → </span>
                {card.back}
              </span>
              <span className="shrink-0 text-sm text-neutral-500">Box {card.box}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10">
      <Link href="/" className="mb-4 inline-block text-sm text-neutral-500 hover:underline">
        ← All decks
      </Link>
      <Suspense fallback={<p className="text-neutral-500">Loading deck…</p>}>
        {params.then(({ id }) => (
          <DeckDetails id={id} />
        ))}
      </Suspense>
    </main>
  );
}
