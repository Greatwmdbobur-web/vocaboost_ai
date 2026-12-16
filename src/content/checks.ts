import type { C1Topic, Module, SpeakingTopic, WritingTopic } from "./types";
import { CEFR_LEVELS } from "./types";

export interface CheckResult {
  ok: boolean;
  errors: string[];
}

const IPA_RE = /^\/[^/]+\/$/;
const norm = (s: string) => s.toLowerCase().replace(/[’']/g, "'").trim();

/** Does the example contain the term (case-insensitive)? */
export function termInExample(term: string, example: string) {
  return norm(example).includes(norm(term));
}

export function checkWritingTopic(t: WritingTopic, others: WritingTopic[] = []): CheckResult {
  const errors: string[] = [];
  if (t.items.length !== 25) errors.push(`${t.items.length} items (needs exactly 25)`);
  const seen = new Set<string>();
  const elsewhere = new Map<string, string>();
  others.filter((o) => o.slug !== t.slug).forEach((o) => o.items.forEach((i) => elsewhere.set(norm(i.term), o.title)));
  for (const i of t.items) {
    const k = norm(i.term);
    if (seen.has(k)) errors.push(`duplicate in topic: ${i.term}`);
    seen.add(k);
    if (elsewhere.has(k)) errors.push(`"${i.term}" also in ${elsewhere.get(k)}`);
    const missing = (["term", "pos", "ipa", "uz", "definition", "example", "exampleUz", "usageNote"] as const).filter((f) => !i[f]?.trim());
    if (missing.length) errors.push(`${i.term}: missing ${missing.join(", ")}`);
    if (i.collocations.length === 0) errors.push(`${i.term}: no collocations`);
    if (i.ipa && !IPA_RE.test(i.ipa)) errors.push(`${i.term}: IPA should be in /slashes/`);
    if (!CEFR_LEVELS.includes(i.cefr)) errors.push(`${i.term}: bad CEFR`);
    if (!termInExample(i.term, i.example)) errors.push(`${i.term}: term not found in example`);
  }
  return { ok: errors.length === 0, errors };
}

/**
 * C1 topics follow the Writing item format, must be C1 level, and must not repeat
 * any term from other C1 topics or from the Writing and Speaking modules (`external`).
 */
export function checkC1Topic(t: C1Topic, others: C1Topic[] = [], external: Map<string, string> = new Map()): CheckResult {
  const base = checkWritingTopic({ ...t, essayPrompt: t.task }, others.map((o) => ({ ...o, essayPrompt: o.task })));
  const errors = [...base.errors];
  for (const i of t.items) {
    if (i.cefr !== "C1") errors.push(`${i.term}: C1 topics need CEFR C1 (got ${i.cefr})`);
    const where = external.get(norm(i.term));
    if (where) errors.push(`"${i.term}" already in ${where}`);
  }
  return { ok: errors.length === 0, errors };
}

/** Every Writing and Speaking term (and idiom), mapped to where it appears. */
export function writingSpeakingTerms(writing: WritingTopic[], speaking: SpeakingTopic[]): Map<string, string> {
  const m = new Map<string, string>();
  writing.forEach((t) => t.items.forEach((i) => m.set(norm(i.term), `Writing: ${t.title}`)));
  speaking.forEach((t) => {
    t.items.forEach((i) => m.set(norm(i.term), `Speaking: ${t.title}`));
    t.idioms.forEach((i) => m.set(norm(i.idiom), `Speaking: ${t.title}`));
  });
  return m;
}

export function checkSpeakingTopic(t: SpeakingTopic, others: SpeakingTopic[] = []): CheckResult {
  const errors: string[] = [];
  if (t.items.length !== 25) errors.push(`${t.items.length} items (needs exactly 25)`);
  if (t.idioms.length < 5) errors.push(`${t.idioms.length} idioms (needs at least 5)`);
  const seen = new Set<string>();
  const elsewhere = new Map<string, string>();
  others
    .filter((o) => o.slug !== t.slug)
    .forEach((o) => [...o.items.map((i) => i.term), ...o.idioms.map((i) => i.idiom)].forEach((x) => elsewhere.set(norm(x), o.title)));
  for (const i of t.items) {
    const k = norm(i.term);
    if (seen.has(k)) errors.push(`duplicate in topic: ${i.term}`);
    seen.add(k);
    if (elsewhere.has(k)) errors.push(`"${i.term}" also in ${elsewhere.get(k)}`);
    const missing = (["term", "uz", "explanation", "example", "exampleUz", "register"] as const).filter((f) => !i[f]?.trim());
    if (missing.length) errors.push(`${i.term}: missing ${missing.join(", ")}`);
    if (i.ipa && !IPA_RE.test(i.ipa)) errors.push(`${i.term}: IPA should be in /slashes/`);
    if (!CEFR_LEVELS.includes(i.cefr)) errors.push(`${i.term}: bad CEFR`);
    if (!termInExample(i.term, i.example)) errors.push(`${i.term}: term not found in example`);
  }
  for (const d of t.idioms) {
    const k = norm(d.idiom);
    if (seen.has(k)) errors.push(`duplicate in topic: ${d.idiom}`);
    seen.add(k);
    if (elsewhere.has(k)) errors.push(`idiom "${d.idiom}" also in ${elsewhere.get(k)}`);
    const missing = (["idiom", "uz", "explanation", "example", "context", "register"] as const).filter((f) => !d[f]?.trim());
    if (missing.length) errors.push(`${d.idiom}: missing ${missing.join(", ")}`);
  }
  if (t.items.length && t.dialogue.length === 0) errors.push("no dialogue");
  return { ok: errors.length === 0, errors };
}

export interface TrackerRow {
  module: Module;
  number: number;
  slug: string;
  title: string;
  items: number;
  idioms: number | null;
  audio: "synthetic" | "none";
  videos: number;
  quizzesReady: boolean;
  checks: CheckResult;
  status: "not started" | "draft" | "checked" | "reviewed";
}

export function contentTracker(
  writing: WritingTopic[],
  speaking: SpeakingTopic[],
  videoCount: (module: Module, slug: string) => number,
  c1: C1Topic[] = [],
): TrackerRow[] {
  const rows: TrackerRow[] = [];
  for (const t of writing) {
    const checks = checkWritingTopic(t, writing);
    rows.push({
      module: "writing", number: t.number, slug: t.slug, title: t.title,
      items: t.items.length, idioms: null,
      audio: t.items.length ? "synthetic" : "none",
      videos: videoCount("writing", t.slug),
      quizzesReady: t.items.length >= 4,
      checks,
      status: t.items.length === 0 ? "not started" : t.status === "reviewed" && checks.ok ? "reviewed" : checks.ok ? "checked" : "draft",
    });
  }
  for (const t of speaking) {
    const checks = checkSpeakingTopic(t, speaking);
    rows.push({
      module: "speaking", number: t.number, slug: t.slug, title: t.title,
      items: t.items.length, idioms: t.idioms.length,
      audio: t.items.length ? "synthetic" : "none",
      videos: videoCount("speaking", t.slug),
      quizzesReady: t.items.length >= 4,
      checks,
      status: t.items.length === 0 ? "not started" : t.status === "reviewed" && checks.ok ? "reviewed" : checks.ok ? "checked" : "draft",
    });
  }
  const external = writingSpeakingTerms(writing, speaking);
  for (const t of c1) {
    const checks = checkC1Topic(t, c1, external);
    rows.push({
      module: "c1", number: t.number, slug: t.slug, title: t.title,
      items: t.items.length, idioms: null,
      audio: t.items.length ? "synthetic" : "none",
      videos: videoCount("c1", t.slug),
      quizzesReady: t.items.length >= 4,
      checks,
      status: t.items.length === 0 ? "not started" : t.status === "reviewed" && checks.ok ? "reviewed" : checks.ok ? "checked" : "draft",
    });
  }
  return rows;
}
