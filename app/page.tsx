import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getSupabase, type Deck } from "@/lib/supabase";
import { panelStyles } from "./ui";
import { CreateDeckForm } from "./CreateDeckForm";

async function DeckList() {
  await connection(); // always read fresh data at request time
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Loading decks failed:", error.message);
    return <p className="text-bad">Decks couldn’t be loaded. Refresh the page to try again.</p>;
  }

  const decks = (data ?? []) as Deck[];
  if (decks.length === 0) {
    return <p className="text-muted">No decks yet. Create your first one above.</p>;
  }

  return (
    <ul className={`${panelStyles} divide-y divide-line overflow-hidden`}>
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="block px-5 py-4 text-lg hover:bg-paper focus-visible:bg-paper focus-visible:outline-none"
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <h1 className="mb-2 text-3xl font-bold tracking-tight sm:text-4xl">Your decks</h1>
      <p className="mb-8 text-muted">
        Cards you miss come back first. Cards you know move up a box and wait their turn.
      </p>
      <CreateDeckForm />
      <div className="mt-4">
        <Suspense fallback={<p className="text-muted">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </div>
    </>
  );
}
