import { describe, expect, it } from "vitest";
import { newCard, review, isDifficult, DEFAULT_SRS } from "@/lib/engine/srs";
import { completeSession, initialState, recordAnswer, saveToNotebook, dueCards, recordFeedback } from "@/lib/engine/state";
import { levelFor, missionsForDate } from "@/lib/engine/gamification";
import { buildQuiz, isCorrect, makeQuestion, WRITING_EXERCISES, SPEAKING_EXERCISES, type QType } from "@/lib/engine/questions";
import { rng } from "@/lib/engine/random";
import { allLearnItems, writingLearnItems, speakingLearnItems, writingTopics, speakingTopics } from "@/content";
import { ruleSpeakingFeedback, ruleWritingFeedback } from "@/lib/engine/feedback-rules";
import { planJust5, recommendNext } from "@/lib/engine/recommend";

const T0 = new Date("2026-12-07T10:00:00"); // Monday

describe("spaced repetition", () => {
  it("grows intervals on success and resets on a lapse", () => {
    let c = newCard("writing:x", T0);
    c = review(c, 2, T0);
    expect(c.intervalDays).toBe(DEFAULT_SRS.firstIntervals[0]);
    c = review(c, 2, T0);
    expect(c.intervalDays).toBe(DEFAULT_SRS.firstIntervals[1]);
    c = review(c, 2, T0);
    expect(c.intervalDays).toBeGreaterThan(DEFAULT_SRS.firstIntervals[1]);
    const lapsed = review(c, 0, T0);
    expect(lapsed.intervalDays).toBe(0);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.ease).toBeLessThan(c.ease);
  });
  it("flags repeatedly forgotten items as difficult", () => {
    let c = newCard("k", T0);
    c = review(c, 0, T0);
    c = review(c, 0, T0);
    expect(isDifficult(c)).toBe(true);
  });
});

describe("learner state", () => {
  it("awards XP, streak and first-steps on a first correct answer", () => {
    const s = recordAnswer(initialState(T0), "writing:education-curriculum", true, T0);
    expect(s.xp).toBeGreaterThan(0);
    expect(s.streak.current).toBe(1);
    expect(s.achievements["first-steps"]).toBeTruthy();
    expect(s.counters.writingLearned).toBe(1);
  });
  it("uses rest days instead of breaking the streak", () => {
    let s = recordAnswer(initialState(T0), "k1", true, T0);
    s = recordAnswer(s, "k2", true, new Date("2026-12-08T10:00:00"));
    expect(s.streak.current).toBe(2);
    s = recordAnswer(s, "k3", true, new Date("2026-12-10T10:00:00")); // missed 1 day
    expect(s.streak.current).toBe(3);
    expect(s.streak.restDaysLeft).toBe(1);
  });
  it("restarts quietly after a long break and keeps the best streak", () => {
    let s = recordAnswer(initialState(T0), "k1", true, T0);
    s = recordAnswer(s, "k2", true, new Date("2026-12-08T10:00:00"));
    s = recordAnswer(s, "k3", true, new Date("2026-12-20T10:00:00"));
    expect(s.streak.current).toBe(1);
    expect(s.streak.best).toBe(2);
  });
  it("tracks Writing and Speaking separately and schedules wrong answers for revision", () => {
    let s = recordAnswer(initialState(T0), "speaking:introduction-born-and-raised", false, T0);
    expect(dueCards(s, new Date(T0.getTime() + 11 * 60_000), "speaking")).toHaveLength(1);
    expect(dueCards(s, new Date(T0.getTime() + 11 * 60_000), "writing")).toHaveLength(0);
  });
  it("completes sessions, records perfect scores and the weekly log", () => {
    const s = completeSession(initialState(T0), { module: "writing", title: "Quiz", correct: 8, total: 8 }, T0);
    expect(s.achievements["perfect-quiz"]).toBeTruthy();
    expect(s.records.bestQuizPct).toBe(100);
    expect(s.weekly.days).toHaveLength(1);
  });
  it("saves notebook entries once", () => {
    let s = saveToNotebook(initialState(T0), { itemKey: "writing:a", term: "a", module: "writing", kind: "writing" }, T0);
    s = saveToNotebook(s, { itemKey: "writing:a", term: "a", module: "writing", kind: "writing" }, T0);
    expect(s.notebook).toHaveLength(1);
  });
  it("counts feedback sentences toward missions", () => {
    const s = recordFeedback(initialState(T0), { activity: "use-it", target: "foster", input: "x", summary: "y" }, T0);
    expect(s.counters.sentencesWritten).toBe(1);
  });
});

describe("gamification config", () => {
  it("computes levels", () => {
    expect(levelFor(0).index).toBe(1);
    expect(levelFor(160).name).toBe("Phrase Collector");
  });
  it("gives three distinct missions per day", () => {
    const m = missionsForDate("2026-12-12");
    expect(new Set(m.map((x) => x.slug)).size).toBe(3);
  });
});

describe("question generation", () => {
  const w = writingTopics.find((t) => t.items.length)!;
  const sp = speakingTopics.find((t) => t.items.length)!;
  const wItems = writingLearnItems(w);
  const sItems = speakingLearnItems(sp);

  it("builds every Writing exercise from real items with the answer among options", () => {
    for (const ex of WRITING_EXERCISES) {
      const qs = buildQuiz(ex.types, wItems, wItems, "medium", 10, rng(1));
      expect(qs.length, ex.name).toBeGreaterThan(0);
      for (const q of qs) {
        if (q.input === "choice") expect(q.options).toContain(q.answer);
        expect(new Set(q.options ?? []).size).toBe((q.options ?? []).length);
      }
    }
  });
  it("builds every Speaking exercise", () => {
    for (const ex of SPEAKING_EXERCISES) {
      const qs = buildQuiz(ex.types, sItems, sItems, "easy", 5, rng(2));
      expect(qs.length, ex.name).toBeGreaterThan(0);
    }
  });
  it("accepts typed answers leniently", () => {
    const q = makeQuestion("spelling" as QType, wItems[0], wItems, "medium", rng(3))!;
    expect(isCorrect(q, ` ${q.answer.toUpperCase()}. `)).toBe(true);
    expect(isCorrect(q, "wrong")).toBe(false);
  });
  it("covers the whole item bank", () => {
    expect(allLearnItems().length).toBeGreaterThan(0);
  });
});

describe("rule-based feedback", () => {
  it("flags informal register and missing target", () => {
    const f = ruleWritingFeedback("kids gonna get stuff", "foster", ["foster creativity"], "Model.");
    expect(f.criteria.find((c) => c.name === "Target item")?.rating).toBe("incorrect");
    expect(f.criteria.find((c) => c.name === "Academic register")?.rating).toBe("needs work");
  });
  it("accepts inflected targets", () => {
    const f = ruleWritingFeedback("Group work fosters cooperation among students in many schools today.", "foster", ["foster cooperation"], "Model.");
    expect(f.criteria[0].rating).toBe("good");
  });
  it("never claims an IELTS band", () => {
    const f = ruleSpeakingFeedback("To be honest I'm originally from Samarkand.", ["I'm originally from"], "x");
    expect(f.summary).toMatch(/not an IELTS band score/);
  });
});

describe("recommendations", () => {
  it("recommends a topic for a new learner and plans a Just 5 session", () => {
    const s = initialState(T0);
    expect(recommendNext(s, T0).href).toMatch(/^\/(writing|speaking)\//);
    expect(planJust5(s, T0, rng(4)).items.length).toBeGreaterThanOrEqual(3);
  });
});
