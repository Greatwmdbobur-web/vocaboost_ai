import type { LearnItem } from "@/content/types";
import { shuffle } from "./random";

export type Difficulty = "easy" | "medium" | "hard";

export type QType =
  | "definition" // multiple choice: what does X mean
  | "term-from-definition" // which item matches this meaning / situation
  | "gap-fill-choice" // missing word in an example
  | "spelling" // type the missing word
  | "collocation"
  | "synonym"
  | "context-uz" // Uzbek sentence -> English item
  | "transformation"
  | "error-correction"
  | "usage" // which sentence uses X correctly
  | "listening" // hear and choose
  | "listen-spell" // hear and type
  | "picture"
  | "idiom-meaning"
  | "phrase-completion"
  | "register";

export interface Question {
  id: string;
  type: QType;
  itemKey: string;
  instruction: string;
  prompt: string;
  /** Text read aloud by the speaker button (listening questions hide the prompt). */
  audioText?: string;
  options?: string[];
  answer: string;
  input: "choice" | "text";
  hint?: string;
  explanation: string;
  visual?: string;
}

export const Q_LABEL: Record<QType, string> = {
  definition: "Multiple choice",
  "term-from-definition": "Word–definition matching",
  "gap-fill-choice": "Missing word",
  spelling: "Spelling",
  collocation: "Collocations",
  synonym: "Synonyms",
  "context-uz": "Contextual usage",
  transformation: "Sentence transformation",
  "error-correction": "Error correction",
  usage: "Word usage",
  listening: "Listening",
  "listen-spell": "Listen and spell",
  picture: "Picture identification",
  "idiom-meaning": "Idiom meaning",
  "phrase-completion": "Phrase completion",
  register: "Register",
};

const optionCount = (d: Difficulty) => (d === "easy" ? 3 : 4);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const BLANK = "_____";

/** Replace the first case-insensitive occurrence of term in text with a blank. */
export function blankOut(text: string, term: string): string | null {
  const re = new RegExp(esc(term), "i");
  return re.test(text) ? text.replace(re, BLANK) : null;
}

function distractors<T>(item: LearnItem, pool: LearnItem[], n: number, get: (i: LearnItem) => T | undefined, rand: () => number): T[] {
  const own = get(item);
  const seen = new Set<string>([String(own).toLowerCase()]);
  const out: T[] = [];
  for (const p of shuffle(pool, rand)) {
    if (p.key === item.key) continue;
    const v = get(p);
    if (v === undefined || v === "" ) continue;
    const k = String(v).toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(v);
    if (out.length >= n) break;
  }
  return out;
}

function choice(
  base: Omit<Question, "options" | "input">,
  item: LearnItem,
  pool: LearnItem[],
  d: Difficulty,
  rand: () => number,
  get: (i: LearnItem) => string | undefined,
): Question | null {
  const wrong = distractors(item, pool, optionCount(d) - 1, get, rand);
  if (wrong.length < 2) return null;
  return { ...base, input: "choice", options: shuffle([base.answer, ...wrong], rand) };
}

const explainItem = (i: LearnItem) => `"${i.term}" means: ${i.meaning} (${i.uz}). Example: ${i.example}`;

/**
 * Build one question of the given type for an item, using other items from the
 * same pool as distractors. Returns null when the item cannot support the type.
 */
export function makeQuestion(type: QType, item: LearnItem, pool: LearnItem[], d: Difficulty, rand: () => number): Question | null {
  const id = `${type}:${item.key}`;
  const hint = d === "easy" ? `Uzbek: ${item.uz}` : undefined;
  const base = { id, type, itemKey: item.key, explanation: explainItem(item), visual: undefined as string | undefined };
  switch (type) {
    case "definition":
      return choice({ ...base, instruction: "Choose the correct meaning.", prompt: item.term, answer: item.meaning }, item, pool, d, rand, (p) => p.meaning);
    case "term-from-definition":
      return choice({ ...base, instruction: item.module === "speaking" ? "Which expression fits this situation?" : "Which item matches this definition?", prompt: item.meaning, answer: item.term, hint }, item, pool, d, rand, (p) => p.term);
    case "gap-fill-choice": {
      const gapped = blankOut(item.example, item.term);
      if (!gapped) return null;
      return choice({ ...base, instruction: item.module === "speaking" ? "Complete the conversation." : "Complete the academic sentence.", prompt: gapped, answer: item.term, hint }, item, pool, d, rand, (p) => p.term);
    }
    case "spelling": {
      const gapped = blankOut(item.example, item.term);
      if (!gapped) return null;
      return { ...base, instruction: "Type the missing word or phrase.", prompt: gapped, answer: item.term, input: "text", hint: `${hint ?? ""}${hint ? " · " : ""}Starts with "${item.term.slice(0, d === "hard" ? 1 : 2)}"` };
    }
    case "collocation": {
      const col = item.collocations.find((c) => blankOut(c, item.term) && c.toLowerCase() !== item.term.toLowerCase());
      if (col) {
        return choice({ ...base, instruction: "Which item completes this common collocation?", prompt: blankOut(col, item.term)!, answer: item.term, explanation: `"${col}" is a natural collocation. ${explainItem(item)}` }, item, pool, d, rand, (p) => p.term);
      }
      if (!item.collocations.length) return null;
      return choice({ ...base, instruction: `Which phrase is a natural collocation with "${item.term}"?`, prompt: item.term, answer: item.collocations[0] }, item, pool, d, rand, (p) => p.collocations[0]);
    }
    case "synonym": {
      if (!item.synonyms.length) return null;
      return choice({ ...base, instruction: `Which is closest in meaning to "${item.term}"?`, prompt: item.term, answer: item.synonyms[0], explanation: `"${item.synonyms[0]}" is a near synonym of "${item.term}". Synonyms are rarely identical, so check collocations before swapping them. ${item.note ?? ""}` }, item, pool, d, rand, (p) => p.synonyms[0]);
    }
    case "context-uz":
      if (!item.exampleUz) return null;
      return choice({ ...base, instruction: "This sentence is in Uzbek. Which English item does the English version need?", prompt: item.exampleUz, answer: item.term }, item, pool, d, rand, (p) => p.term);
    case "transformation": {
      if (!item.synonyms.length) return null;
      const re = new RegExp(esc(item.term), "i");
      if (!re.test(item.example)) return null;
      const plain = item.example.replace(re, `[${item.synonyms[0]}]`);
      return choice({ ...base, instruction: "Rewrite the sentence: replace the word in [brackets] with a more precise item from this topic.", prompt: plain, answer: item.term }, item, pool, d, rand, (p) => p.term);
    }
    case "error-correction": {
      const re = new RegExp(esc(item.term), "i");
      if (!re.test(item.example)) return null;
      const wrongs = distractors(item, pool, 1, (p) => p.term, rand);
      if (!wrongs.length) return null;
      const faulty = item.example.replace(re, `*${wrongs[0]}*`);
      return choice({ ...base, instruction: "The item between *stars* is used wrongly. Which item should replace it?", prompt: faulty, answer: item.term, explanation: `"${wrongs[0]}" does not fit here. ${explainItem(item)}` }, item, pool, d, rand, (p) => (p.term === wrongs[0] ? undefined : p.term));
    }
    case "usage": {
      const re = new RegExp(esc(item.term), "i");
      if (!re.test(item.example)) return null;
      const others = distractors(item, pool, optionCount(d) - 1, (p) => (new RegExp(esc(p.term), "i").test(p.example) ? p.example.replace(new RegExp(esc(p.term), "i"), item.term) : undefined), rand);
      if (others.length < 2) return null;
      return { ...base, instruction: `Which sentence uses "${item.term}" correctly?`, prompt: item.term, answer: item.example, input: "choice", options: shuffle([item.example, ...others], rand), explanation: `Correct: ${item.example} ${item.note ?? ""}` };
    }
    case "listening":
      return choice({ ...base, instruction: "Listen and choose what you hear.", prompt: "", audioText: item.term, answer: item.term }, item, pool, d, rand, (p) => p.term);
    case "listen-spell":
      return { ...base, instruction: "Listen and type what you hear.", prompt: "", audioText: item.term, answer: item.term, input: "text", hint };
    case "picture":
      if (!item.visual) return null;
      return choice({ ...base, instruction: "Which item does this picture suggest?", prompt: item.meaning, visual: item.visual, answer: item.term }, item, pool, d, rand, (p) => p.term);
    case "idiom-meaning":
      if (item.kind !== "idiom") return null;
      return choice({ ...base, instruction: "What does this idiom mean?", prompt: item.term, answer: item.meaning }, item, pool.filter((p) => p.kind === "idiom").length >= 3 ? pool.filter((p) => p.kind === "idiom") : pool, d, rand, (p) => p.meaning);
    case "phrase-completion": {
      const words = item.term.split(" ");
      if (words.length < 2) return null;
      const last = words[words.length - 1];
      const stem = words.slice(0, -1).join(" ");
      return choice({ ...base, instruction: "Complete the phrase.", prompt: `${stem} ${BLANK}`, answer: last, hint }, item, pool, d, rand, (p) => {
        const w = p.term.split(" ");
        return w.length > 1 ? w[w.length - 1] : undefined;
      });
    }
    case "register":
      if (!item.register) return null;
      return { ...base, instruction: `How formal is "${item.term}"?`, prompt: item.example, answer: item.register, input: "choice", options: ["informal", "neutral", "semi-formal"], explanation: `"${item.term}" is ${item.register}. ${item.note ?? ""}` };
  }
}

/** Compare a typed answer leniently: case, extra spaces and curly apostrophes are ignored. */
export function isCorrect(q: Question, given: string): boolean {
  const n = (s: string) => s.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").trim().replace(/[.!?]$/, "");
  return n(given) === n(q.answer);
}

/** Build a set of questions, cycling through types and skipping unsupported pairs. */
export function buildQuiz(types: QType[], items: LearnItem[], pool: LearnItem[], d: Difficulty, count: number, rand: () => number): Question[] {
  const out: Question[] = [];
  const used = new Set<string>();
  const order = shuffle(items, rand);
  let guard = 0;
  while (out.length < count && guard < count * types.length * 4) {
    const type = types[guard % types.length];
    const item = order[Math.floor(guard / types.length) % order.length];
    guard++;
    if (!item) break;
    const q = makeQuestion(type, item, pool, d, rand);
    if (q && !used.has(q.id)) {
      used.add(q.id);
      out.push(q);
    }
  }
  return out;
}

/** Exercise sets shown on topic pages. */
export const WRITING_EXERCISES: { slug: string; name: string; types: QType[]; about: string }[] = [
  { slug: "matching", name: "Word–definition matching", types: ["term-from-definition"], about: "Match each academic item to its meaning." },
  { slug: "gap-fill", name: "Gap filling", types: ["spelling"], about: "Type the missing item into an academic sentence." },
  { slug: "sentence-completion", name: "Academic sentence completion", types: ["gap-fill-choice"], about: "Choose the item that completes the sentence." },
  { slug: "collocations", name: "Collocation matching", types: ["collocation"], about: "Learn which words go together." },
  { slug: "synonyms", name: "Synonym selection", types: ["synonym"], about: "Find the closest meaning, then check the usage note." },
  { slug: "context", name: "Contextual vocabulary quiz", types: ["context-uz", "definition"], about: "Use the Uzbek context to find the English item." },
  { slug: "transformation", name: "Sentence transformation", types: ["transformation"], about: "Upgrade a plain sentence with a precise item." },
  { slug: "error-correction", name: "Error correction", types: ["error-correction"], about: "Spot the wrong item and fix it." },
  { slug: "usage", name: "Academic word usage", types: ["usage"], about: "Pick the sentence that uses the item correctly." },
];

export const SPEAKING_EXERCISES: { slug: string; name: string; types: QType[]; about: string }[] = [
  { slug: "phrase-completion", name: "Phrase completion", types: ["phrase-completion"], about: "Finish common spoken phrases." },
  { slug: "conversation-gaps", name: "Conversation gap filling", types: ["gap-fill-choice"], about: "Complete what the speaker says." },
  { slug: "situations", name: "Situation-based quiz", types: ["context-uz"], about: "Read the situation in Uzbek and choose what to say in English." },
  { slug: "natural-expression", name: "Choose the natural expression", types: ["term-from-definition", "register"], about: "Pick what a speaker would naturally say, and how formal it is." },
  { slug: "idioms", name: "Idiom meaning", types: ["idiom-meaning"], about: "What do these idioms really mean?" },
  { slug: "listening", name: "Listen and select", types: ["listening", "listen-spell"], about: "Hear the phrase, then choose or type it." },
  { slug: "pictures", name: "Picture-based practice", types: ["picture"], about: "Name the phrase the picture suggests, then say it aloud." },
];
