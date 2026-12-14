export const MIN_BOX = 1;
export const MAX_BOX = 5;

// Correct: up one box (max 5). Wrong: back to box 1.
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

// Lowest box first; cards within the same box are shuffled.
// `random` is injectable so tests can be deterministic.
export function orderForStudy<T extends { box: number }>(
  cards: T[],
  random: () => number = Math.random,
): T[] {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  // Array.prototype.sort is stable, so the shuffle order survives within each box.
  return shuffled.sort((a, b) => a.box - b.box);
}
