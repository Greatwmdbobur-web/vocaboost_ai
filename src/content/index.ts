import { WRITING_TOPIC_META } from "./writing/meta";
import { SPEAKING_TOPIC_META } from "./speaking/meta";
import { WRITING_CONTENT } from "./writing/registry";
import { SPEAKING_CONTENT } from "./speaking/registry";
import { C1_TOPIC_META } from "./c1/meta";
import { C1_CONTENT } from "./c1/registry";
import { VIDEO_RESOURCES } from "./videos";
import type { C1Topic, LearnItem, Module, SpeakingTopic, WritingTopic } from "./types";

export const ITEMS_PER_TOPIC = 25;
export const MIN_IDIOMS_PER_TOPIC = 5;

export const writingTopics: WritingTopic[] = WRITING_TOPIC_META.map((m) => {
  const c = WRITING_CONTENT[m.slug];
  return {
    number: m.number,
    slug: m.slug,
    title: m.title,
    essayPrompt: m.essayPrompt,
    status: c?.status ?? "draft",
    reviewedBy: c?.reviewedBy,
    items: c?.items ?? [],
  };
});

export const speakingTopics: SpeakingTopic[] = SPEAKING_TOPIC_META.map((m) => {
  const c = SPEAKING_CONTENT[m.slug];
  return {
    number: m.number,
    slug: m.slug,
    title: m.title,
    part1: [...m.part1],
    part2: m.part2,
    part3: [...m.part3],
    status: c?.status ?? "draft",
    reviewedBy: c?.reviewedBy,
    items: c?.items ?? [],
    idioms: c?.idioms ?? [],
    dialogue: c?.dialogue ?? [],
  };
});

export const c1Topics: C1Topic[] = C1_TOPIC_META.map((m) => {
  const c = C1_CONTENT[m.slug];
  return {
    number: m.number,
    slug: m.slug,
    title: m.title,
    focus: m.focus,
    task: m.task,
    status: c?.status ?? "draft",
    reviewedBy: c?.reviewedBy,
    items: c?.items ?? [],
  };
});

export const getWritingTopic = (slug: string) => writingTopics.find((t) => t.slug === slug);
export const getSpeakingTopic = (slug: string) => speakingTopics.find((t) => t.slug === slug);
export const getC1Topic = (slug: string) => c1Topics.find((t) => t.slug === slug);

/** True when a topic has its content written (it may still be awaiting review). */
export const hasContent = (t: WritingTopic | SpeakingTopic | C1Topic) => t.items.length > 0;

export function writingLearnItems(t: WritingTopic): LearnItem[] {
  return t.items.map((i) => ({
    key: `writing:${i.id}`,
    kind: "writing",
    module: "writing",
    topicSlug: t.slug,
    topicTitle: t.title,
    term: i.term,
    ipa: i.ipa,
    uz: i.uz,
    meaning: i.definition,
    example: i.example,
    exampleUz: i.exampleUz,
    collocations: i.collocations,
    synonyms: i.synonyms,
    note: i.usageNote,
    cefr: i.cefr,
    pos: i.pos,
    visual: i.visual,
  }));
}

export function c1LearnItems(t: C1Topic): LearnItem[] {
  return t.items.map((i) => ({
    key: `c1:${i.id}`,
    kind: "c1",
    module: "c1",
    topicSlug: t.slug,
    topicTitle: t.title,
    term: i.term,
    ipa: i.ipa,
    uz: i.uz,
    meaning: i.definition,
    example: i.example,
    exampleUz: i.exampleUz,
    collocations: i.collocations,
    synonyms: i.synonyms,
    note: i.usageNote,
    cefr: i.cefr,
    pos: i.pos,
    visual: i.visual,
  }));
}

export function speakingLearnItems(t: SpeakingTopic): LearnItem[] {
  const phrases: LearnItem[] = t.items.map((i) => ({
    key: `speaking:${i.id}`,
    kind: "speaking",
    module: "speaking",
    topicSlug: t.slug,
    topicTitle: t.title,
    term: i.term,
    ipa: i.ipa,
    uz: i.uz,
    meaning: i.explanation,
    example: i.example,
    exampleUz: i.exampleUz,
    collocations: i.collocations,
    synonyms: [],
    register: i.register,
    cefr: i.cefr,
    visual: i.visual,
  }));
  const idioms: LearnItem[] = t.idioms.map((i) => ({
    key: `idiom:${i.id}`,
    kind: "idiom",
    module: "speaking",
    topicSlug: t.slug,
    topicTitle: t.title,
    term: i.idiom,
    uz: i.uz,
    meaning: i.explanation,
    example: i.example,
    exampleUz: "",
    collocations: [],
    synonyms: [],
    note: [i.context, i.warning].filter(Boolean).join(" "),
    register: i.register,
  }));
  return [...phrases, ...idioms];
}

let _all: LearnItem[] | null = null;
export function allLearnItems(): LearnItem[] {
  if (!_all) {
    _all = [...writingTopics.flatMap(writingLearnItems), ...speakingTopics.flatMap(speakingLearnItems), ...c1Topics.flatMap(c1LearnItems)];
  }
  return _all;
}

const _byKey = new Map<string, LearnItem>();
export function getLearnItem(key: string): LearnItem | undefined {
  if (_byKey.size === 0) allLearnItems().forEach((i) => _byKey.set(i.key, i));
  return _byKey.get(key);
}

export const videosForTopic = (module: Module, slug: string) =>
  VIDEO_RESOURCES.filter((v) => v.module === module && v.topicSlug === slug);

export * from "./types";
export { checkWritingTopic, checkSpeakingTopic, checkC1Topic, writingSpeakingTerms, contentTracker } from "./checks";
