"use client";

import { useActionState } from "react";
import { createDeck, type DeckFormState } from "./actions";

const initialState: DeckFormState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    // React resets the form after each submit; defaultValue keeps the text when there's an error.
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="name" className="text-sm font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="name"
          name="name"
          maxLength={80}
          defaultValue={state.name}
          placeholder="e.g. Spanish verbs"
          aria-invalid={Boolean(state.error)}
          aria-describedby="name-error"
          className="flex-1 rounded border border-neutral-300 px-3 py-2"
        />
        <button
          disabled={pending}
          className="rounded bg-neutral-900 px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      <p id="name-error" aria-live="polite" className="text-sm text-red-600">
        {state.error}
      </p>
    </form>
  );
}
