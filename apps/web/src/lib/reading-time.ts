const WORDS_PER_MINUTE = 240;

/** Approximate spoken/silent reading time for essay copy. */
export function readingMinutesFromText(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function flattenCopy(parts: string[]): string {
  return parts.join("\n\n");
}
