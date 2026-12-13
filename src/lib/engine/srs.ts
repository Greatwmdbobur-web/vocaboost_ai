/**
 * Spaced-repetition scheduler (SM-2 family, configurable).
 * The defaults are a starting point, not a claim of optimality: srs_config can be
 * tuned per deployment, and the planned next step is fitting parameters to real
 * retention data (FSRS-style) once enough reviews exist.
 */
export type Grade = 0 | 1 | 2 | 3; // again, hard, good, easy

export interface SrsConfig {
  initialEase: number;
  minEase: number;
  maxIntervalDays: number;
  hardFactor: number;
  easyBonus: number;
  /** Interval in days after the first and second successful reviews. */
  firstIntervals: [number, number];
  /** Minutes until a forgotten item is shown again. */
  relearnMinutes: number;
}

export const DEFAULT_SRS: SrsConfig = {
  initialEase: 2.5,
  minEase: 1.3,
  maxIntervalDays: 180,
  hardFactor: 1.2,
  easyBonus: 1.3,
  firstIntervals: [1, 3],
  relearnMinutes: 10,
};

export type CardStatus = "new" | "learning" | "review" | "mastered";

export interface Card {
  key: string;
  ease: number;
  intervalDays: number;
  reps: number;
  lapses: number;
  correct: number;
  wrong: number;
  due: string; // ISO
  lastSeen: string; // ISO
  status: CardStatus;
}

const DAY = 86_400_000;

export function newCard(key: string, now: Date, cfg: SrsConfig = DEFAULT_SRS): Card {
  return { key, ease: cfg.initialEase, intervalDays: 0, reps: 0, lapses: 0, correct: 0, wrong: 0, due: now.toISOString(), lastSeen: now.toISOString(), status: "new" };
}

export function review(card: Card, grade: Grade, now: Date, cfg: SrsConfig = DEFAULT_SRS): Card {
  const c = { ...card, lastSeen: now.toISOString() };
  if (grade === 0) {
    c.lapses += 1;
    c.wrong += 1;
    c.reps = 0;
    c.ease = Math.max(cfg.minEase, c.ease - 0.2);
    c.intervalDays = 0;
    c.due = new Date(now.getTime() + cfg.relearnMinutes * 60_000).toISOString();
    c.status = "learning";
    return c;
  }
  c.correct += 1;
  c.reps += 1;
  if (grade === 1) c.ease = Math.max(cfg.minEase, c.ease - 0.15);
  if (grade === 3) c.ease = c.ease + 0.15;
  let interval: number;
  if (c.reps === 1) interval = cfg.firstIntervals[0];
  else if (c.reps === 2) interval = cfg.firstIntervals[1];
  else interval = Math.round(Math.max(1, c.intervalDays) * (grade === 1 ? cfg.hardFactor : c.ease));
  if (grade === 3) interval = Math.round(interval * cfg.easyBonus);
  interval = Math.min(cfg.maxIntervalDays, Math.max(1, interval));
  c.intervalDays = interval;
  c.due = new Date(now.getTime() + interval * DAY).toISOString();
  c.status = interval >= 21 ? "mastered" : c.reps >= 1 ? "review" : "learning";
  return c;
}

export const isDue = (c: Card, now: Date) => new Date(c.due).getTime() <= now.getTime();

/** Difficult = forgotten at least twice, or under 60% accuracy after 3+ answers. */
export function isDifficult(c: Card) {
  const total = c.correct + c.wrong;
  return c.lapses >= 2 || (total >= 3 && c.correct / total < 0.6);
}

/** Order due cards: difficult first, then most overdue. */
export function prioritise(cards: Card[], now: Date): Card[] {
  return cards
    .filter((c) => isDue(c, now))
    .sort((a, b) => Number(isDifficult(b)) - Number(isDifficult(a)) || new Date(a.due).getTime() - new Date(b.due).getTime());
}
