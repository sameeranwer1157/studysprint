export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

export const DECK_NAME_MAX = 80;

// Trims the value, then returns an error message or null.
function checkText(value: string, label: string, max: number): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) return `${label} is required`;
  if (trimmed.length > max) return `${label} must be ${max} characters or fewer`;
  return null;
}

export function validateDeck(input: { name: string }): ValidationResult<{ name: string }> {
  const error = checkText(input.name, "Name", DECK_NAME_MAX);
  if (error) return { ok: false, errors: { name: error } };
  return { ok: true, value: { name: input.name.trim() } };
}
