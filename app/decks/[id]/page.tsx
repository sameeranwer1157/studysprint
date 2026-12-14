import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupabase, isUuid, type Card } from "@/lib/supabase";
import { BoxPips, buttonStyles, linkStyles, panelStyles } from "@/app/ui";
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
    return <p className="text-bad">This deck couldn’t be loaded. Refresh the page to try again.</p>;
  }
  if (!deckRes.data) notFound();

  const cards = (cardsRes.data ?? []) as Card[];
  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight break-words sm:text-4xl">{deckRes.data.name}</h1>
          <p className="mt-1 text-muted">
            {cards.length === 1 ? "1 card" : `${cards.length} cards`}
          </p>
        </div>
        {cards.length > 0 ? (
          <Link href={`/decks/${id}/study`} className={buttonStyles.primary}>
            Study this deck
          </Link>
        ) : (
          <span aria-disabled className={buttonStyles.disabled}>
            Study this deck
          </span>
        )}
      </div>

      <section className={`${panelStyles} mb-8 p-5`}>
        <h2 className="mb-3 text-lg font-bold">Add a card</h2>
        <AddCardForm deckId={id} />
      </section>

      {cards.length === 0 ? (
        <p className="text-muted">No cards yet. Add one above to start studying.</p>
      ) : (
        <ul className={`${panelStyles} divide-y divide-line`}>
          {cards.map((card) => (
            <li key={card.id} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="min-w-0 flex-1">
                <p className="font-bold break-words">{card.front}</p>
                <p className="text-muted break-words">{card.back}</p>
              </div>
              <BoxPips box={card.box} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <>
      <Link href="/" className={`${linkStyles} mb-6 inline-block text-sm`}>
        All decks
      </Link>
      <Suspense fallback={<p className="text-muted">Loading deck…</p>}>
        {params.then(({ id }) => (
          <DeckDetails id={id} />
        ))}
      </Suspense>
    </>
  );
}
