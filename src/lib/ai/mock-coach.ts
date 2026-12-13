import { allLearnItems } from "@/content";
import type { LearnItem } from "@/content/types";

/**
 * Coach answers without an AI provider. It only uses the vocabulary database,
 * so everything it says comes from written content, and it says what it can't do.
 */
export function mockCoach(message: string, mode: "writing" | "speaking"): string {
  const lower = message.toLowerCase();
  const items = allLearnItems();
  const mentioned = items.filter((i) => lower.includes(i.term.toLowerCase())).sort((a, b) => b.term.length - a.term.length);
  const describe = (i: LearnItem) =>
    [
      `**${i.term}**${i.ipa ? ` ${i.ipa}` : ""} (${[i.pos, i.register, i.cefr].filter(Boolean).join(", ")})`,
      `Meaning: ${i.meaning}`,
      `Uzbek: ${i.uz}`,
      `Example: ${i.example}`,
      i.collocations.length ? `Collocations: ${i.collocations.join(", ")}` : "",
      i.synonyms.length ? `Similar: ${i.synonyms.join(", ")}` : "",
      i.note ? `Note: ${i.note}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  if (mentioned.length >= 2 && /differ|vs|versus|compare|or\b/.test(lower)) {
    const [a, b] = mentioned;
    return `Here is how they compare:\n\n${describe(a)}\n\n${describe(b)}\n\nTip: look at the collocations. They show which word fits a given context.`;
  }
  if (mentioned.length) return describe(mentioned[0]);

  if (/idiom/.test(lower)) {
    const idioms = items.filter((i) => i.kind === "idiom").slice(0, 3);
    if (idioms.length) return `Here are some idioms from the Speaking topics:\n\n${idioms.map((i) => `**${i.term}**: ${i.meaning} (${i.uz})\nExample: ${i.example}`).join("\n\n")}`;
  }
  const pool = items.filter((i) => (mode === "writing" ? i.module === "writing" : i.module === "speaking"));
  const sample = pool.slice(0, 3).map((i) => `"${i.term}"`).join(", ");
  return `I'm running without an AI connection, so I can only explain items that are in the VocaBoost word bank${sample ? ` (for example ${sample})` : ""}. Type one of them and I'll show its meaning, Uzbek translation, example and collocations. Full conversation, sentence correction and dialogues need the AI provider to be connected.`;
}
