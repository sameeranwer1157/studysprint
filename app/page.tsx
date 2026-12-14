import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { getSupabase, type Deck } from "@/lib/supabase";
import { CreateDeckForm } from "./CreateDeckForm";

async function DeckList() {
  await connection(); // always read fresh data at request time
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Loading decks failed:", error.message);
    return <p className="text-red-600">Could not load decks.</p>;
  }

  const decks = (data ?? []) as Deck[];
  if (decks.length === 0) {
    return <p className="text-neutral-500">No decks yet — create one above.</p>;
  }

  return (
    <ul className="divide-y divide-neutral-200 rounded border border-neutral-200">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link href={`/decks/${deck.id}`} className="block px-4 py-3 hover:bg-neutral-50">
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">StudySprint</h1>
      <CreateDeckForm />
      <h2 className="mb-3 mt-8 text-lg font-semibold">Your decks</h2>
      <Suspense fallback={<p className="text-neutral-500">Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
