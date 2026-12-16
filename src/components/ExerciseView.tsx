"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { c1LearnItems, getC1Topic, getSpeakingTopic, getWritingTopic, speakingLearnItems, writingLearnItems } from "@/content";
import { BLANK, buildQuiz, SPEAKING_EXERCISES, WRITING_EXERCISES, type Difficulty, type Question, type QType } from "@/lib/engine/questions";
import { shuffle } from "@/lib/engine/random";
import { QuestionRunner } from "./QuestionRunner";
import { MatchBoard } from "./MatchBoard";
import type { LearnItem, Module } from "@/content/types";

const ALL_WRITING: QType[] = ["term-from-definition", "gap-fill-choice", "collocation", "synonym", "context-uz", "error-correction", "usage", "spelling"];
const ALL_SPEAKING: QType[] = ["term-from-definition", "gap-fill-choice", "phrase-completion", "listening", "context-uz", "idiom-meaning", "register"];

function dialogueQuestions(lines: { line: string }[], items: LearnItem[]): Question[] {
  const out: Question[] = [];
  const phrases = items.filter((i) => i.kind !== "idiom");
  lines.forEach((l, k) => {
    const hit = [...items].sort((a, b) => b.term.length - a.term.length).find((i) => l.line.toLowerCase().includes(i.term.toLowerCase()));
    if (!hit) return;
    const re = new RegExp(hit.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const wrong = shuffle(phrases.filter((p) => p.key !== hit.key)).slice(0, 3).map((p) => p.term);
    out.push({ id: `dlg-${k}`, type: "gap-fill-choice", itemKey: hit.key, instruction: "Complete this line of the dialogue.", prompt: l.line.replace(re, BLANK), answer: hit.term, input: "choice", options: shuffle([hit.term, ...wrong]), explanation: `${hit.term}: ${hit.meaning} (${hit.uz})` });
  });
  return out;
}

export function ExerciseView({ module, slug, exercise }: { module: Module; slug: string; exercise: string }) {
  const topic = module === "writing" ? getWritingTopic(slug) : module === "c1" ? getC1Topic(slug) : getSpeakingTopic(slug);
  const items = useMemo(() => {
    if (module === "writing") { const t = getWritingTopic(slug); return t ? writingLearnItems(t) : []; }
    if (module === "c1") { const t = getC1Topic(slug); return t ? c1LearnItems(t) : []; }
    const t = getSpeakingTopic(slug);
    return t ? speakingLearnItems(t) : [];
  }, [module, slug]);
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [timed, setTimed] = useState(false);
  const [round, setRound] = useState(0);
  const [started, setStarted] = useState(false);
  const list = module === "speaking" ? SPEAKING_EXERCISES : WRITING_EXERCISES;
  const def = list.find((e) => e.slug === exercise);
  const special: Record<string, string> = { "flashcards-quiz": "Mixed topic quiz", dialogue: "Dialogue completion", "idiom-matching": "Idiom matching" };
  const name = def?.name ?? special[exercise] ?? "Exercise";

  const questions = useMemo(() => {
    if (!topic) return [];
    if (exercise === "dialogue" && "dialogue" in topic) return dialogueQuestions(topic.dialogue, items);
    const types = def?.types ?? (module === "speaking" ? ALL_SPEAKING : ALL_WRITING);
    const count = difficulty === "easy" ? 8 : difficulty === "medium" ? 10 : 12;
    return buildQuiz(types, items, items, difficulty, count, Math.random);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise, difficulty, round, items]);

  if (!topic) return null;
  const back = `/${module}/${slug}`;
  const isMatch = exercise === "matching" || exercise === "idiom-matching";
  return (
    <div className="mx-auto max-w-2xl">
      <Link href={back} className="text-sm text-muted hover:text-brand">← {topic.title}</Link>
      <h1 className="mb-1 mt-2 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mb-5 text-sm text-muted">{def?.about ?? (isMatch ? "Tap an item, then its meaning. No timer." : "Practise with questions built from this topic's vocabulary.")}</p>
      {isMatch ? (
        <MatchBoard items={exercise === "idiom-matching" ? items.filter((i) => i.kind === "idiom") : items.filter((i) => i.kind !== "idiom")} title={`${name}: ${topic.title}`} />
      ) : !started ? (
        <div className="card space-y-4">
          <div>
            <div className="label mb-2">Difficulty</div>
            <div className="grid grid-cols-3 gap-2">
              {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
                <button key={d} onClick={() => setDifficulty(d)} className={`option text-center capitalize ${difficulty === d ? "border-brand bg-brand-50 font-semibold" : ""}`}>{d}</button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">Easy: 3 options and Uzbek hints. Medium: 4 options. Hard: 4 options, fewer hints, more questions.</p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} /> Timed mode (20 seconds per question). Off by default.
          </label>
          <button className="btn-primary w-full" onClick={() => setStarted(true)} disabled={!questions.length}>Start · {questions.length} questions</button>
        </div>
      ) : (
        <QuestionRunner key={round} questions={questions} title={`${name}: ${topic.title}`} module={module} timedSeconds={timed ? 20 : undefined} listening={exercise === "listening"} restart={() => setRound((r) => r + 1)} />
      )}
    </div>
  );
}
