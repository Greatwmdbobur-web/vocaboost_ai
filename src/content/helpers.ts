import type { Cefr, Idiom, Register, SpeakingItem, WritingItem } from "./types";

export const slugify = (s: string) =>
  s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Compact constructor for Writing items. Argument order:
 * term, part of speech, IPA, CEFR, Uzbek, definition, example, example (Uzbek),
 * collocations, synonyms, academic usage note, visual association (optional).
 */
export function w(
  topic: string,
  term: string,
  pos: string,
  ipa: string,
  cefr: Cefr,
  uz: string,
  definition: string,
  example: string,
  exampleUz: string,
  collocations: string[],
  synonyms: string[],
  usageNote: string,
  visual?: string,
): WritingItem {
  return { id: `${topic}-${slugify(term)}`, term, pos, ipa, cefr, uz, definition, example, exampleUz, collocations, synonyms, usageNote, visual };
}

/**
 * Compact constructor for Speaking items. Argument order:
 * term, IPA, CEFR, register, Uzbek, spoken explanation, example, example (Uzbek),
 * collocations, visual association (optional).
 */
export function s(
  topic: string,
  term: string,
  ipa: string,
  cefr: Cefr,
  register: Register,
  uz: string,
  explanation: string,
  example: string,
  exampleUz: string,
  collocations: string[],
  visual?: string,
): SpeakingItem {
  return { id: `${topic}-${slugify(term)}`, term, ipa: ipa || undefined, cefr, register, uz, explanation, example, exampleUz, collocations, visual };
}

/** Idiom constructor: idiom, Uzbek meaning, explanation, example, context, register, warning (optional). */
export function idiom(
  topic: string,
  text: string,
  uz: string,
  explanation: string,
  example: string,
  context: string,
  register: Register,
  warning?: string,
): Idiom {
  return { id: `${topic}-idiom-${slugify(text)}`, idiom: text, uz, explanation, example, context, register, warning };
}
