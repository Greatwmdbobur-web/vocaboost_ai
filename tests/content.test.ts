import { describe, expect, it } from "vitest";
import { c1Topics, checkC1Topic, checkSpeakingTopic, checkWritingTopic, speakingTopics, writingSpeakingTerms, writingTopics } from "@/content";

describe("content structure", () => {
  it("has exactly 25 Writing and 25 Speaking topics", () => {
    expect(writingTopics).toHaveLength(25);
    expect(speakingTopics).toHaveLength(25);
    expect(new Set(writingTopics.map((t) => t.slug)).size).toBe(25);
    expect(new Set(speakingTopics.map((t) => t.slug)).size).toBe(25);
  });

  it("has exactly 25 C1 topics", () => {
    expect(c1Topics).toHaveLength(25);
    expect(new Set(c1Topics.map((t) => t.slug)).size).toBe(25);
  });

  const external = writingSpeakingTerms(writingTopics, speakingTopics);
  for (const t of c1Topics.filter((t) => t.items.length)) {
    it(`C1 topic ${t.number} (${t.title}) passes all checks`, () => {
      expect(checkC1Topic(t, c1Topics, external).errors).toEqual([]);
    });
  }

  for (const t of writingTopics.filter((t) => t.items.length)) {
    it(`Writing topic ${t.number} (${t.title}) passes all checks`, () => {
      expect(checkWritingTopic(t, writingTopics).errors).toEqual([]);
    });
  }
  for (const t of speakingTopics.filter((t) => t.items.length)) {
    it(`Speaking topic ${t.number} (${t.title}) passes all checks`, () => {
      expect(checkSpeakingTopic(t, speakingTopics).errors).toEqual([]);
    });
  }

  it("never marks content reviewed without a named reviewer", () => {
    for (const t of [...writingTopics, ...speakingTopics, ...c1Topics]) {
      if (t.status === "reviewed") expect(t.reviewedBy).toBeTruthy();
    }
  });

  it("keeps Writing and Speaking items distinct", () => {
    const w = new Set(writingTopics.flatMap((t) => t.items.map((i) => i.term.toLowerCase())));
    const overlap = speakingTopics.flatMap((t) => t.items.map((i) => i.term.toLowerCase())).filter((x) => w.has(x));
    expect(overlap).toEqual([]);
  });
});
