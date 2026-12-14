"use client";

import { useActionState } from "react";
import { addCard, type CardFormState } from "@/app/actions";
import { buttonStyles, FieldError, fieldStyles } from "@/app/ui";

const initialState: CardFormState = {};

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCard.bind(null, deckId), initialState);
  const errors = state.errors ?? {};

  return (
    // React resets the form after each submit; defaultValue keeps the text when there's an error.
    <form action={formAction} className="flex flex-col gap-2">
      <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
        <Field name="front" label="Front (question)" value={state.front} error={errors.front} />
        <Field name="back" label="Back (answer)" value={state.back} error={errors.back} />
      </div>
      {errors.form && <FieldError id="card-form-error">{errors.form}</FieldError>}
      <button disabled={pending} className={`${buttonStyles.primary} sm:self-start`}>
        {pending ? "Adding…" : "Add card"}
      </button>
    </form>
  );
}

function Field(props: { name: string; label: string; value?: string; error?: string }) {
  const errorId = `${props.name}-error`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={props.name} className="text-sm font-bold">
        {props.label}
      </label>
      <textarea
        id={props.name}
        name={props.name}
        rows={3}
        defaultValue={props.value}
        aria-invalid={Boolean(props.error)}
        aria-describedby={errorId}
        className={`${fieldStyles} resize-y`}
      />
      <FieldError id={errorId}>{props.error}</FieldError>
    </div>
  );
}
