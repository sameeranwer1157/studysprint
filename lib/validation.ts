export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: Partial<Record<keyof T, string>> };

export const DECK_NAME_MAX = 80;
export const CARD_TEXT_MAX = 200;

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

export function validateCard(input: {
  front: string;
  back: string;
}): ValidationResult<{ front: string; back: string }> {
  const errors: { front?: string; back?: string } = {};
  const frontError = checkText(input.front, "Front", CARD_TEXT_MAX);
  const backError = checkText(input.back, "Back", CARD_TEXT_MAX);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;
  if (frontError || backError) return { ok: false, errors };
  return { ok: true, value: { front: input.front.trim(), back: input.back.trim() } };
}
