"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { recordAnswer } from "@/app/actions";

type StudyCard = { id: string; front: string; back: string; box: number };

export function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  // Snapshot taken once when the session starts; later re-renders don't reorder it.
  const [queue] = useState(cards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (index >= queue.length) {
    return (
      <div className="flex flex-col items-start gap-4">
        <h2 className="text-2xl font-bold">Session complete</h2>
        <p className="text-lg">
          {correctCount} / {queue.length} correct
        </p>
        <div className="flex gap-3">
          <a href={`/decks/${deckId}/study`} className="rounded bg-neutral-900 px-4 py-2 text-white">
            Study again
          </a>
          <Link href={`/decks/${deckId}`} className="rounded border border-neutral-300 px-4 py-2">
            Back to deck
          </Link>
        </div>
      </div>
    );
  }

  const card = queue[index];

  function answer(correct: boolean) {
    setError(null);
    startTransition(async () => {
      const result = await recordAnswer(card.id, correct);
      if ("error" in result) {
        setError(result.error);
        return;
      }
      if (correct) setCorrectCount((n) => n + 1);
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-neutral-500">
        Card {index + 1} / {queue.length} · Box {card.box}
      </p>
      <div className="rounded border border-neutral-200 p-6">
        <p className="text-xl font-medium">{card.front}</p>
        {revealed && <p className="mt-4 border-t border-neutral-200 pt-4 text-lg">{card.back}</p>}
      </div>
      {revealed ? (
        <div className="flex gap-3">
          <button
            onClick={() => answer(true)}
            disabled={pending}
            className="rounded bg-green-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Got it
          </button>
          <button
            onClick={() => answer(false)}
            disabled={pending}
            className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Missed it
          </button>
        </div>
      ) : (
        <button
          onClick={() => setRevealed(true)}
          className="self-start rounded bg-neutral-900 px-4 py-2 text-white"
        >
          Show answer
        </button>
      )}
      <p aria-live="polite" className="text-sm text-red-600">
        {error}
      </p>
    </div>
  );
}
