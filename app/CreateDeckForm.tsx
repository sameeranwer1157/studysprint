"use client";

import { useActionState } from "react";
import { createDeck, type DeckFormState } from "./actions";
import { buttonStyles, FieldError, fieldStyles } from "./ui";

const initialState: DeckFormState = {};

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    // React resets the form after each submit; defaultValue keeps the text when there's an error.
    <form action={formAction} className="flex flex-col gap-1.5">
      <label htmlFor="name" className="font-bold">
        New deck
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="name"
          name="name"
          defaultValue={state.name}
          placeholder="e.g. Spanish verbs"
          aria-invalid={Boolean(state.error)}
          aria-describedby="name-error"
          className={fieldStyles}
        />
        <button disabled={pending} className={`${buttonStyles.primary} shrink-0`}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      <FieldError id="name-error">{state.error}</FieldError>
    </form>
  );
}
