import type { ReactNode } from "react";

// Shared styles so every page uses the same buttons, fields and text sizes.
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const buttonBase = `inline-flex min-h-11 items-center justify-center rounded-lg px-5 font-bold transition-colors disabled:opacity-50 ${focus}`;

export const buttonStyles = {
  primary: `${buttonBase} bg-accent text-card hover:bg-accent-strong`,
  secondary: `${buttonBase} border border-line bg-card text-ink hover:border-muted`,
  good: `${buttonBase} bg-good text-card hover:brightness-95`,
  bad: `${buttonBase} bg-bad text-card hover:brightness-95`,
  disabled: `${buttonBase} cursor-not-allowed border border-line text-muted`,
};

export const fieldStyles = `w-full rounded-lg border border-line bg-card px-3 py-2.5 text-ink placeholder:text-muted/70 aria-invalid:border-bad ${focus}`;
export const linkStyles = `rounded text-muted underline-offset-4 hover:text-ink hover:underline ${focus}`;
export const panelStyles = "rounded-xl border border-line bg-card";

export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  return (
    <p id={id} aria-live="polite" className="min-h-5 text-sm text-bad">
      {children}
    </p>
  );
}

// Five pips, filled up to the card's Leitner box.
export function BoxPips({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-1" role="img" aria-label={`Box ${box} of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`size-2 rounded-full ${n <= box ? "bg-accent" : "border border-line bg-paper"}`}
        />
      ))}
    </span>
  );
}
