export type Cefr = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export const CEFR_LEVELS: Cefr[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

/**
 * draft    = written, not yet passed automated checks
 * checked  = passes scripts/check-content (counts, fields, duplicates, term in example)
 * reviewed = signed off by a qualified human reviewer. Never set by code or AI.
 */
export type ReviewStatus = "draft" | "checked" | "reviewed";

export type Module = "writing" | "speaking" | "c1";
export type ItemKind = "writing" | "speaking" | "idiom" | "c1";

/** Which module an item key (`writing:…`, `speaking:…`, `idiom:…`, `c1:…`) belongs to. */
export const moduleOfKey = (key: string): Module =>
  key.startsWith("writing:") ? "writing" : key.startsWith("c1:") ? "c1" : "speaking";

export interface WritingItem {
  id: string;
  term: string;
  pos: string;
  ipa: string;
  uz: string;
  definition: string;
  example: string;
  exampleUz: string;
  collocations: string[];
  synonyms: string[];
  usageNote: string;
  cefr: Cefr;
  /** Emoji or short scene description used as a visual association. */
  visual?: string;
}

export interface WritingTopic {
  number: number;
  slug: string;
  title: string;
  essayPrompt: string;
  status: ReviewStatus;
  reviewedBy?: string;
  items: WritingItem[];
}

/** What a topic content file provides; titles and prompts come from meta.ts. */
/** A topic of the separate C1 Vocabulary module: 25 advanced (C1) items. */
export interface C1Topic {
  number: number;
  slug: string;
  title: string;
  /** One line on what the words help the learner do. */
  focus: string;
  /** A short writing or speaking task for "Use It". */
  task: string;
  status: ReviewStatus;
  reviewedBy?: string;
  items: WritingItem[];
}

export interface WritingTopicContent {
  status: Exclude<ReviewStatus, "checked">;
  reviewedBy?: string;
  items: WritingItem[];
}

export interface SpeakingTopicContent {
  status: Exclude<ReviewStatus, "checked">;
  reviewedBy?: string;
  items: SpeakingItem[];
  idioms: Idiom[];
  dialogue: DialogueLine[];
}

export type Register = "informal" | "neutral" | "semi-formal";

export interface SpeakingItem {
  id: string;
  term: string;
  ipa?: string;
  uz: string;
  explanation: string;
  example: string;
  exampleUz: string;
  collocations: string[];
  register: Register;
  cefr: Cefr;
  visual?: string;
}

export interface Idiom {
  id: string;
  idiom: string;
  uz: string;
  explanation: string;
  example: string;
  context: string;
  register: Register;
  warning?: string;
}

export interface DialogueLine {
  speaker: "A" | "B";
  line: string;
}

export interface SpeakingTopic {
  number: number;
  slug: string;
  title: string;
  part1: string[];
  part2: string;
  part3: string[];
  status: ReviewStatus;
  reviewedBy?: string;
  items: SpeakingItem[];
  idioms: Idiom[];
  dialogue: DialogueLine[];
}

export interface VideoResource {
  id: string;
  module: Module;
  topicSlug: string;
  title: string;
  /** Embed URL. Only added when the licence allows embedding. */
  url: string;
  provider: string;
  licence: string;
  subtitlesVtt?: string;
  targetTerms: string[];
  verifiedBy: string;
}

/** A unified view of any learnable item, used by exercises, quizzes and revision. */
export interface LearnItem {
  key: string; // `${kind}:${id}`
  kind: ItemKind;
  module: Module;
  topicSlug: string;
  topicTitle: string;
  term: string;
  ipa?: string;
  uz: string;
  meaning: string;
  example: string;
  exampleUz: string;
  collocations: string[];
  synonyms: string[];
  note?: string;
  register?: Register;
  cefr?: Cefr;
  pos?: string;
  visual?: string;
}
