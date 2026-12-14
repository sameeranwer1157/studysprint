"use client";

import { useActionState } from "react";
import { addCard, type CardFormState } from "@/app/actions";

const initialState: CardFormState = {};

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCard.bind(null, deckId), initialState);
  const errors = state.errors ?? {};

  return (
    // React resets the form after each submit; defaultValue keeps the text when there's an error.
    <form action={formAction} className="flex flex-col gap-3">
      <Field name="front" label="Front (question)" value={state.front} error={errors.front} />
      <Field name="back" label="Back (answer)" value={state.back} error={errors.back} />
      <p aria-live="polite" className="text-sm text-red-600">
        {errors.form}
      </p>
      <button
        disabled={pending}
        className="self-start rounded bg-neutral-900 px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Adding…" : "Add card"}
      </button>
    </form>
  );
}

function Field(props: { name: string; label: string; value?: string; error?: string }) {
  const errorId = `${props.name}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={props.name} className="text-sm font-medium">
        {props.label}
      </label>
      <textarea
        id={props.name}
        name={props.name}
        rows={2}
        defaultValue={props.value}
        aria-invalid={Boolean(props.error)}
        aria-describedby={errorId}
        className="rounded border border-neutral-300 px-3 py-2"
      />
      <p id={errorId} aria-live="polite" className="text-sm text-red-600">
        {props.error}
      </p>
    </div>
  );
}
