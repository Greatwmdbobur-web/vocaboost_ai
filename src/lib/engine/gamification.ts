/** XP, levels, missions and achievements. All values are configuration, not code paths. */

export const XP_RULES = {
  correctAnswer: 2,
  newItemLearned: 5,
  reviewDone: 3,
  sessionComplete: 10,
  perfectBonus: 10,
  feedbackSentence: 8,
  missionBonus: 15,
};

export const LEVELS = [
  { name: "Word Starter", xp: 0 },
  { name: "Phrase Collector", xp: 150 },
  { name: "Confident Speaker", xp: 500 },
  { name: "Academic Writer", xp: 1200 },
  { name: "Vocabulary Strategist", xp: 2500 },
  { name: "Language Champion", xp: 4500 },
  { name: "Elite Wordsmith", xp: 8000 },
];

export function levelFor(xp: number) {
  let idx = 0;
  LEVELS.forEach((l, i) => {
    if (xp >= l.xp) idx = i;
  });
  const cur = LEVELS[idx];
  const next = LEVELS[idx + 1];
  return {
    index: idx + 1,
    name: cur.name,
    xpIntoLevel: xp - cur.xp,
    xpForNext: next ? next.xp - cur.xp : 0,
    nextName: next?.name,
    progress: next ? (xp - cur.xp) / (next.xp - cur.xp) : 1,
  };
}

export type MissionMetric =
  | "writingLearned"
  | "speakingLearned"
  | "idiomsPractised"
  | "listeningDone"
  | "reviewsDone"
  | "sentencesWritten"
  | "challengesWon"
  | "sessions";

export interface MissionDef {
  slug: string;
  text: string;
  metric: MissionMetric;
  target: number;
  xp: number;
}

export const MISSION_POOL: MissionDef[] = [
  { slug: "learn-5-academic", text: "Learn 5 academic words", metric: "writingLearned", target: 5, xp: 15 },
  { slug: "master-5-phrases", text: "Practise 5 conversational phrases", metric: "speakingLearned", target: 5, xp: 15 },
  { slug: "three-idioms", text: "Practise 3 idioms", metric: "idiomsPractised", target: 3, xp: 15 },
  { slug: "listening-quiz", text: "Complete one listening quiz", metric: "listeningDone", target: 1, xp: 15 },
  { slug: "review-10", text: "Review 10 items that are due", metric: "reviewsDone", target: 10, xp: 20 },
  { slug: "use-it", text: "Write or say 1 sentence with AI feedback", metric: "sentencesWritten", target: 1, xp: 20 },
  { slug: "win-challenge", text: "Score 80% or more in one quiz", metric: "challengesWon", target: 1, xp: 15 },
];

/** Three missions per day, chosen deterministically from the date. */
export function missionsForDate(date: string): MissionDef[] {
  let h = 0;
  for (const ch of date) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const pool = [...MISSION_POOL];
  const out: MissionDef[] = [];
  while (out.length < 3) {
    const i = h % pool.length;
    out.push(pool.splice(i, 1)[0]);
    h = Math.floor(h / 7) + 13;
  }
  return out;
}

export const WEEKLY_CHALLENGE = { text: "Learn on 4 different days this week", target: 4, xp: 50 };

export interface AchievementDef {
  slug: string;
  name: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { slug: "first-steps", name: "First Steps", description: "Finish your first activity.", icon: "👣" },
  { slug: "writing-25", name: "Essay Builder", description: "Learn 25 Writing items.", icon: "🖋️" },
  { slug: "speaking-25", name: "Smooth Talker", description: "Learn 25 Speaking phrases.", icon: "🎙️" },
  { slug: "idioms-10", name: "Idiom Explorer", description: "Practise 10 idioms.", icon: "🧩" },
  { slug: "streak-3", name: "Three in a Row", description: "Learn on 3 days in a row.", icon: "🔥" },
  { slug: "streak-7", name: "Week Strong", description: "Learn on 7 days in a row.", icon: "📅" },
  { slug: "perfect-quiz", name: "Perfect Score", description: "Get every question right in a quiz of 8 or more.", icon: "💯" },
  { slug: "sentences-5", name: "Use It Pro", description: "Get feedback on 5 of your own sentences.", icon: "✍️" },
  { slug: "revision-50", name: "Revision Hero", description: "Complete 50 reviews.", icon: "🔁" },
  { slug: "two-modules", name: "All-Rounder", description: "Practise Writing and Speaking on the same day.", icon: "⚖️" },
  { slug: "notebook-10", name: "Collector", description: "Save 10 items to your notebook.", icon: "📒" },
  { slug: "just-5", name: "Five Minutes Well Spent", description: "Finish a Just 5 Minutes session.", icon: "⏱️" },
];
