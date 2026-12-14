"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { recordAnswer } from "@/app/actions";
import { BoxPips, buttonStyles, panelStyles } from "@/app/ui";
import { FlipCard } from "./FlipCard";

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
    const missed = queue.length - correctCount;
    return (
      <div className={`${panelStyles} flex flex-col items-center gap-3 px-6 py-10 text-center`}>
        <h2 className="text-2xl font-bold">Session complete</h2>
        <p className="text-4xl font-bold text-accent">
          {correctCount} / {queue.length}
        </p>
        <p className="max-w-sm text-muted">
          {missed === 0
            ? "You got every card right. Each one moved up a box."
            : `You missed ${missed === 1 ? "1 card" : `${missed} cards`}. ${
                missed === 1 ? "It's" : "They're"
              } back in box 1 and will come first next time.`}
        </p>
        <div className="mt-4 grid w-full max-w-sm grid-cols-2 gap-3">
          <a href={`/decks/${deckId}/study`} className={buttonStyles.primary}>
            Study again
          </a>
          <Link href={`/decks/${deckId}`} className={buttonStyles.secondary}>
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
        setError(`${result.error} Check your connection and try again.`);
        return;
      }
      if (correct) setCorrectCount((n) => n + 1);
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>
            Card {index + 1} of {queue.length}
          </span>
          <BoxPips box={card.box} />
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full bg-accent transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${(index / queue.length) * 100}%` }}
          />
        </div>
      </div>

      {/* key remounts the card per question, so the next card never flips back into view */}
      <FlipCard key={card.id} front={card.front} back={card.back} revealed={revealed} />

      {revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => answer(false)} disabled={pending} className={buttonStyles.bad}>
            Missed it
          </button>
          <button onClick={() => answer(true)} disabled={pending} className={buttonStyles.good}>
            Got it
          </button>
        </div>
      ) : (
        <button onClick={() => setRevealed(true)} className={buttonStyles.primary}>
          Show answer
        </button>
      )}
      <p aria-live="polite" className="min-h-5 text-center text-sm text-bad">
        {error}
      </p>
    </div>
  );
}
