import { DEFAULT_SRS, isDue, newCard, review, type Card, type Grade, type SrsConfig } from "./srs";
import { ACHIEVEMENTS, MISSION_POOL, WEEKLY_CHALLENGE, XP_RULES, missionsForDate, type MissionMetric } from "./gamification";
import type { ItemKind, Module } from "@/content/types";

export interface DayStats {
  xp: number;
  writing: number; // answers in writing activities
  speaking: number;
  sessions: number;
}

export interface NotebookEntry {
  id: string;
  itemKey?: string; // link to a content item
  term: string; // copy for custom entries and search
  module: Module | "custom";
  kind: ItemKind | "custom";
  meaning?: string;
  note: string;
  difficult: boolean;
  lists: string[];
  savedAt: string;
}

export interface Activity {
  at: string;
  module: Module | "mixed";
  title: string;
  correct: number;
  total: number;
  xp: number;
}

export interface FeedbackRecord {
  at: string;
  activity: "use-it" | "say-it" | "coach";
  target: string;
  input: string;
  summary: string;
}

export interface TeacherClass {
  id: string;
  name: string;
  joinCode: string;
  writingTopics: string[];
  speakingTopics: string[];
  createdAt: string;
}

export interface LearnerState {
  version: 2;
  name: string;
  role: "student" | "teacher";
  createdAt: string;
  xp: number;
  days: Record<string, DayStats>;
  streak: { current: number; best: number; lastDate: string | null; restDaysLeft: number; restWeek: string };
  cards: Record<string, Card>;
  counters: Record<MissionMetric, number> & { notebookSaved: number };
  missions: { date: string; progress: Partial<Record<MissionMetric, number>>; done: string[] };
  weekly: { week: string; days: string[]; done: boolean };
  achievements: Record<string, string>;
  records: { bestQuizPct: number; bestDayXp: number; longestStreak: number };
  activity: Activity[];
  feedback: FeedbackRecord[];
  notebook: NotebookEntry[];
  lists: string[];
  classes: TeacherClass[];
  joinedClasses: string[];
  settings: { dailyTargetXp: number; accent: "uk" | "us"; leaderboardOptIn: boolean; srs: SrsConfig };
}

export const dateKey = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

/** ISO-like week key (year + week number, weeks start on Monday). */
export function weekKey(d: Date) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = (t.getUTCDay() + 6) % 7;
  t.setUTCDate(t.getUTCDate() - dayNum + 3);
  const firstThursday = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  const week = 1 + Math.round(((t.getTime() - firstThursday.getTime()) / 86_400_000 - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7);
  return `${t.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

export const REST_DAYS_PER_WEEK = 2;

export function initialState(now: Date, name = "Learner"): LearnerState {
  return {
    version: 2,
    name,
    role: "student",
    createdAt: now.toISOString(),
    xp: 0,
    days: {},
    streak: { current: 0, best: 0, lastDate: null, restDaysLeft: REST_DAYS_PER_WEEK, restWeek: weekKey(now) },
    cards: {},
    counters: { writingLearned: 0, speakingLearned: 0, idiomsPractised: 0, listeningDone: 0, reviewsDone: 0, sentencesWritten: 0, challengesWon: 0, sessions: 0, notebookSaved: 0 },
    missions: { date: dateKey(now), progress: {}, done: [] },
    weekly: { week: weekKey(now), days: [], done: false },
    achievements: {},
    records: { bestQuizPct: 0, bestDayXp: 0, longestStreak: 0 },
    activity: [],
    feedback: [],
    notebook: [],
    lists: ["My list"],
    classes: [],
    joinedClasses: [],
    settings: { dailyTargetXp: 50, accent: "uk", leaderboardOptIn: false, srs: DEFAULT_SRS },
  };
}

/** Days since the learner last studied (null if never). */
export function daysAway(s: LearnerState, now: Date): number | null {
  return s.streak.lastDate ? daysBetween(s.streak.lastDate, dateKey(now)) : null;
}

/**
 * Mark today as a learning day. Missed days are covered by rest days first
 * (2 per week, refilled every Monday). If rest days run out the streak restarts
 * quietly at 1: the best streak is kept and no penalty is applied.
 */
function touchStreak(s: LearnerState, now: Date): LearnerState {
  const today = dateKey(now);
  const wk = weekKey(now);
  let { current, best, lastDate, restDaysLeft, restWeek } = s.streak;
  if (restWeek !== wk) {
    restDaysLeft = REST_DAYS_PER_WEEK;
    restWeek = wk;
  }
  if (lastDate === today) return s;
  if (!lastDate) current = 1;
  else {
    const gap = daysBetween(lastDate, today) - 1; // missed days
    if (gap <= 0) current += 1;
    else if (gap <= restDaysLeft) {
      restDaysLeft -= gap;
      current += 1;
    } else current = 1;
  }
  best = Math.max(best, current);
  return { ...s, streak: { current, best, lastDate: today, restDaysLeft, restWeek }, records: { ...s.records, longestStreak: Math.max(s.records.longestStreak, best) } };
}

function rollDaily(s: LearnerState, now: Date): LearnerState {
  const today = dateKey(now);
  const wk = weekKey(now);
  let next = s;
  if (s.missions.date !== today) next = { ...next, missions: { date: today, progress: {}, done: [] } };
  if (s.weekly.week !== wk) next = { ...next, weekly: { week: wk, days: [], done: false } };
  return next;
}

function addXp(s: LearnerState, xp: number, now: Date, module?: Module | "mixed", answers = 0): LearnerState {
  const today = dateKey(now);
  const d = s.days[today] ?? { xp: 0, writing: 0, speaking: 0, sessions: 0 };
  const nd: DayStats = {
    ...d,
    xp: d.xp + xp,
    writing: d.writing + (module === "writing" ? answers : 0),
    speaking: d.speaking + (module === "speaking" ? answers : 0),
  };
  return { ...s, xp: s.xp + xp, days: { ...s.days, [today]: nd }, records: { ...s.records, bestDayXp: Math.max(s.records.bestDayXp, nd.xp) } };
}

function bump(s: LearnerState, metric: MissionMetric, by: number, now: Date): LearnerState {
  let next = rollDaily(s, now);
  next = { ...next, counters: { ...next.counters, [metric]: next.counters[metric] + by } };
  const todays = missionsForDate(next.missions.date);
  const progress = { ...next.missions.progress, [metric]: (next.missions.progress[metric] ?? 0) + by };
  const done = [...next.missions.done];
  let bonus = 0;
  for (const m of todays) {
    if (!done.includes(m.slug) && (progress[m.metric] ?? 0) >= m.target) {
      done.push(m.slug);
      bonus += m.xp;
    }
  }
  next = { ...next, missions: { ...next.missions, progress, done } };
  return bonus ? addXp(next, bonus, now) : next;
}

const metricForKind = (kind: string): MissionMetric => (kind === "writing" ? "writingLearned" : kind === "idiom" ? "idiomsPractised" : "speakingLearned");

/** Record one answer to an item: updates its card, XP and missions. */
export function recordAnswer(s: LearnerState, itemKey: string, correct: boolean, now: Date, grade?: Grade): LearnerState {
  let next = rollDaily(s, now);
  const existing = next.cards[itemKey];
  const card = existing ?? newCard(itemKey, now, next.settings.srs);
  const wasDue = existing ? isDue(existing, now) && existing.reps + existing.lapses > 0 : false;
  const g: Grade = grade ?? (correct ? 2 : 0);
  const updated = review(card, g, now, next.settings.srs);
  next = { ...next, cards: { ...next.cards, [itemKey]: updated } };
  const module: Module = itemKey.startsWith("writing:") ? "writing" : "speaking";
  let xp = correct ? XP_RULES.correctAnswer : 0;
  if (!existing && correct) {
    xp += XP_RULES.newItemLearned;
    next = bump(next, metricForKind(itemKey.split(":")[0]), 1, now);
  } else if (existing && itemKey.startsWith("idiom:")) {
    next = bump(next, "idiomsPractised", 1, now);
  }
  if (wasDue) {
    xp += XP_RULES.reviewDone;
    next = bump(next, "reviewsDone", 1, now);
  }
  next = addXp(next, xp, now, module, 1);
  next = touchStreak(next, now);
  return checkAchievements(next, now);
}

export interface SessionResult {
  module: Module | "mixed";
  title: string;
  correct: number;
  total: number;
  listening?: boolean;
  just5?: boolean;
}

/** Finish an activity: session XP, records, weekly challenge, activity log. */
export function completeSession(s: LearnerState, r: SessionResult, now: Date): LearnerState {
  let next = rollDaily(s, now);
  const perfect = r.total >= 8 && r.correct === r.total;
  const xp = XP_RULES.sessionComplete + (perfect ? XP_RULES.perfectBonus : 0);
  next = addXp(next, xp, now);
  const today = dateKey(now);
  const d = next.days[today];
  next = { ...next, days: { ...next.days, [today]: { ...d, sessions: d.sessions + 1 } } };
  next = bump(next, "sessions", 1, now);
  if (r.listening) next = bump(next, "listeningDone", 1, now);
  const pct = r.total ? Math.round((r.correct / r.total) * 100) : 0;
  if (r.total >= 5 && pct >= 80) next = bump(next, "challengesWon", 1, now);
  next = { ...next, records: { ...next.records, bestQuizPct: r.total >= 5 ? Math.max(next.records.bestQuizPct, pct) : next.records.bestQuizPct } };
  if (!next.weekly.days.includes(today)) {
    const days = [...next.weekly.days, today];
    const done = days.length >= WEEKLY_CHALLENGE.target;
    next = { ...next, weekly: { ...next.weekly, days, done } };
    if (done && !s.weekly.done) next = addXp(next, WEEKLY_CHALLENGE.xp, now);
  }
  const activity: Activity = { at: now.toISOString(), module: r.module, title: r.title, correct: r.correct, total: r.total, xp };
  next = { ...next, activity: [activity, ...next.activity].slice(0, 30) };
  next = touchStreak(next, now);
  if (perfect && !next.achievements["perfect-quiz"]) next = { ...next, achievements: { ...next.achievements, "perfect-quiz": now.toISOString() } };
  if (r.just5 && !next.achievements["just-5"]) next = { ...next, achievements: { ...next.achievements, "just-5": now.toISOString() } };
  return checkAchievements(next, now);
}

export function recordFeedback(s: LearnerState, f: Omit<FeedbackRecord, "at">, now: Date): LearnerState {
  let next = { ...s, feedback: [{ ...f, at: now.toISOString() }, ...s.feedback].slice(0, 20) };
  if (f.activity !== "coach") {
    next = bump(next, "sentencesWritten", 1, now);
    next = addXp(next, XP_RULES.feedbackSentence, now);
    next = touchStreak(next, now);
  }
  return checkAchievements(next, now);
}

export function checkAchievements(s: LearnerState, now: Date): LearnerState {
  const earned = { ...s.achievements };
  const give = (slug: string, cond: boolean) => {
    if (cond && !earned[slug]) earned[slug] = now.toISOString();
  };
  const today = s.days[dateKey(now)];
  give("first-steps", s.activity.length > 0 || Object.keys(s.cards).length > 0);
  give("writing-25", s.counters.writingLearned >= 25);
  give("speaking-25", s.counters.speakingLearned >= 25);
  give("idioms-10", s.counters.idiomsPractised >= 10);
  give("streak-3", s.streak.best >= 3);
  give("streak-7", s.streak.best >= 7);
  give("sentences-5", s.counters.sentencesWritten >= 5);
  give("revision-50", s.counters.reviewsDone >= 50);
  give("two-modules", !!today && today.writing > 0 && today.speaking > 0);
  give("notebook-10", s.notebook.length >= 10);
  const known = new Set(ACHIEVEMENTS.map((a) => a.slug));
  Object.keys(earned).forEach((k) => known.has(k) || delete earned[k]);
  return Object.keys(earned).length === Object.keys(s.achievements).length ? s : { ...s, achievements: earned };
}

// ---------- notebook ----------

export function saveToNotebook(s: LearnerState, e: Omit<NotebookEntry, "id" | "savedAt" | "difficult" | "lists" | "note"> & Partial<NotebookEntry>, now: Date): LearnerState {
  if (e.itemKey && s.notebook.some((n) => n.itemKey === e.itemKey)) return s;
  const entry: NotebookEntry = { id: `nb-${now.getTime()}-${s.notebook.length}`, note: "", difficult: false, lists: [], savedAt: now.toISOString(), ...e };
  return checkAchievements({ ...s, notebook: [entry, ...s.notebook], counters: { ...s.counters, notebookSaved: s.counters.notebookSaved + 1 } }, now);
}

export const removeFromNotebook = (s: LearnerState, id: string): LearnerState => ({ ...s, notebook: s.notebook.filter((n) => n.id !== id) });

export const updateNotebookEntry = (s: LearnerState, id: string, patch: Partial<NotebookEntry>): LearnerState => ({
  ...s,
  notebook: s.notebook.map((n) => (n.id === id ? { ...n, ...patch } : n)),
});

// ---------- queries ----------

export function dueCards(s: LearnerState, now: Date, module?: Module): Card[] {
  return Object.values(s.cards).filter((c) => isDue(c, now) && c.reps + c.lapses > 0 && (!module || (module === "writing" ? c.key.startsWith("writing:") : !c.key.startsWith("writing:"))));
}

export function moduleStats(s: LearnerState, module: Module) {
  const cards = Object.values(s.cards).filter((c) => (module === "writing" ? c.key.startsWith("writing:") : !c.key.startsWith("writing:")));
  const correct = cards.reduce((a, c) => a + c.correct, 0);
  const wrong = cards.reduce((a, c) => a + c.wrong, 0);
  return {
    seen: cards.length,
    learned: cards.filter((c) => c.correct > 0).length,
    mastered: cards.filter((c) => c.status === "mastered").length,
    accuracy: correct + wrong ? Math.round((correct / (correct + wrong)) * 100) : null,
    due: cards.filter((c) => isDue(c, new Date()) && c.reps + c.lapses > 0).length,
  };
}

export function lastNDays(s: LearnerState, now: Date, n = 7) {
  const out: { date: string; label: string; xp: number }[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86_400_000);
    const k = dateKey(d);
    out.push({ date: k, label: d.toLocaleDateString("en-GB", { weekday: "short" }), xp: s.days[k]?.xp ?? 0 });
  }
  return out;
}

export { MISSION_POOL };
