import { allLearnItems, speakingTopics, writingTopics } from "@/content";
import type { LearnItem, Module } from "@/content/types";
import { isDifficult, prioritise } from "./srs";
import { dueCards, moduleStats, type LearnerState } from "./state";
import type { QType } from "./questions";

export interface Recommendation {
  title: string;
  reason: string;
  href: string;
}

/** Rule-based next step. Every recommendation states its reason in plain words. */
export function recommendNext(s: LearnerState, now: Date): Recommendation {
  const due = dueCards(s, now);
  if (due.length >= 5) return { title: `Review ${Math.min(due.length, 15)} items`, reason: `You have ${due.length} items due for revision. Reviewing them now is the best way to stop forgetting them.`, href: "/revision" };
  const w = moduleStats(s, "writing");
  const sp = moduleStats(s, "speaking");
  const nextModule: Module = w.learned <= sp.learned ? "writing" : "speaking";
  const topics = nextModule === "writing" ? writingTopics : speakingTopics;
  const learned = new Set(Object.values(s.cards).filter((c) => c.correct > 0).map((c) => c.key));
  for (const t of topics) {
    if (!t.items.length) continue;
    const keys = t.items.map((i) => `${nextModule}:${i.id}`);
    const left = keys.filter((k) => !learned.has(k)).length;
    if (left > 0) {
      return {
        title: `${nextModule === "writing" ? "Writing" : "Speaking"}: ${t.title}`,
        reason: left === keys.length ? `Start a new topic. You have practised ${nextModule === "writing" ? w.learned : sp.learned} ${nextModule} items so far, so this keeps your two modules balanced.` : `${left} items in this topic are still new to you.`,
        href: `/${nextModule}/${t.slug}`,
      };
    }
  }
  if (due.length) return { title: `Review ${due.length} items`, reason: "Everything available is learned; keep it fresh.", href: "/revision" };
  return { title: "Take a mixed quiz", reason: "You have practised every available item. A mixed quiz checks what you remember.", href: "/quiz" };
}

export interface Just5Plan {
  title: string;
  description: string;
  items: LearnItem[];
  types: QType[];
  module: Module | "mixed";
}

/**
 * Just 5 Minutes: a short, low-pressure session. Prefers due items, then
 * difficult ones, then new items from the less-practised module.
 */
export function planJust5(s: LearnerState, now: Date, rand: () => number = Math.random): Just5Plan {
  const all = allLearnItems();
  const byKey = new Map(all.map((i) => [i.key, i]));
  const due = prioritise(Object.values(s.cards), now).map((c) => byKey.get(c.key)).filter(Boolean) as LearnItem[];
  if (due.length >= 5) return { title: "Five due reviews", description: "Quick recall of items you're about to forget.", items: due.slice(0, 5), types: ["term-from-definition", "gap-fill-choice", "definition"], module: "mixed" };
  const difficult = Object.values(s.cards).filter(isDifficult).map((c) => byKey.get(c.key)).filter(Boolean) as LearnItem[];
  const options: Just5Plan[] = [];
  const fresh = (pred: (i: LearnItem) => boolean) => all.filter((i) => pred(i) && !s.cards[i.key]);
  const w = fresh((i) => i.module === "writing");
  const sp = fresh((i) => i.kind === "speaking");
  const id = fresh((i) => i.kind === "idiom");
  if (w.length >= 5) options.push({ title: "Learn five academic words", description: "Five Writing items with meanings and examples.", items: w.slice(0, 5), types: ["term-from-definition", "gap-fill-choice"], module: "writing" });
  if (sp.length >= 5) options.push({ title: "Master five conversational phrases", description: "Five Speaking phrases with audio.", items: sp.slice(0, 5), types: ["listening", "gap-fill-choice", "term-from-definition"], module: "speaking" });
  if (id.length >= 3) options.push({ title: "Practise three idioms", description: "Three idioms with natural examples.", items: id.slice(0, 3), types: ["idiom-meaning"], module: "speaking" });
  const heard = all.filter((i) => i.module === "speaking");
  if (heard.length >= 5) options.push({ title: "One-minute listening quiz", description: "Listen and choose what you hear.", items: heard.slice(0, 5), types: ["listening"], module: "speaking" });
  if (difficult.length >= 3) options.unshift({ title: "Fix three tricky items", description: "Items you've missed before, one more time.", items: difficult.slice(0, 5), types: ["term-from-definition", "gap-fill-choice"], module: "mixed" });
  if (!options.length) return { title: "Mixed five", description: "Five random items.", items: all.slice(0, 5), types: ["term-from-definition"], module: "mixed" };
  return options[Math.floor(rand() * Math.min(options.length, 3))];
}
