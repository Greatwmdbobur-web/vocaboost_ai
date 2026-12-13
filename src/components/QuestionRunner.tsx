"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { getLearnItem } from "@/content";
import type { Module } from "@/content/types";
import { isCorrect, Q_LABEL, type Question } from "@/lib/engine/questions";
import { useStore } from "@/lib/data/store";
import { completeSession, recordAnswer } from "@/lib/engine/state";
import { speak } from "@/lib/audio/speech";
import { SpeakButtons } from "./SpeakButtons";
import { SaveButton } from "./SaveButton";
import { Bar } from "./ui";
import { StopAudioButton, useStopOnUnmount } from "./StopAudio";

interface Props {
  questions: Question[];
  title: string;
  module: Module | "mixed";
  timedSeconds?: number; // optional per-question timer; untimed by default
  listening?: boolean;
  just5?: boolean;
  onFinish?: (correct: number, total: number) => void;
  restart?: () => void;
}

export function QuestionRunner({ questions, title, module, timedSeconds, listening, just5, onFinish, restart }: Props) {
  const { update, state } = useStore();
  const [idx, setIdx] = useState(0);
  const [given, setGiven] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState<Question[]>([]);
  const [left, setLeft] = useState(timedSeconds ?? 0);
  const inputRef = useRef<HTMLInputElement>(null);
  const q = questions[idx];
  useStopOnUnmount();
  const done = idx >= questions.length;
  const item = useMemo(() => (q ? getLearnItem(q.itemKey) : undefined), [q]);

  useEffect(() => {
    if (q?.audioText) speak(q.audioText, { accent: state.settings.accent });
    setLeft(timedSeconds ?? 0);
    if (q?.input === "text") setTimeout(() => inputRef.current?.focus(), 50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  useEffect(() => {
    if (!timedSeconds || given !== null || done) return;
    if (left <= 0) {
      answer("");
      return;
    }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, given, timedSeconds, done]);

  function answer(value: string) {
    if (given !== null || !q) return;
    const ok = isCorrect(q, value);
    setGiven(value);
    if (ok) setScore((s) => s + 1);
    else setMistakes((m) => [...m, q]);
    update((s, now) => recordAnswer(s, q.itemKey, ok, now));
  }

  function next() {
    const n = idx + 1;
    setGiven(null);
    setTyped("");
    setIdx(n);
    if (n >= questions.length) {
      update((s, now) => completeSession(s, { module, title, correct: score, total: questions.length, listening, just5 }, now));
      onFinish?.(score, questions.length);
    }
  }

  if (!questions.length) return <div className="card text-sm text-muted">Not enough content for this activity yet.</div>;

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="card space-y-4">
        <div className="text-center">
          <div className="text-4xl">{pct >= 80 ? "🏆" : pct >= 50 ? "👏" : "🌱"}</div>
          <div className="mt-2 text-xl font-bold">{score} / {questions.length} correct</div>
          <p className="text-sm text-muted">{pct >= 80 ? "Excellent work." : pct >= 50 ? "Good progress. The ones you missed are now in Revision." : "Every mistake is now scheduled for Revision, so you'll see it again soon."}</p>
        </div>
        {mistakes.length > 0 && (
          <div>
            <div className="label mb-2">Review these</div>
            <ul className="space-y-2 text-sm">
              {mistakes.map((m) => {
                const it = getLearnItem(m.itemKey);
                return (
                  <li key={m.id} className="rounded-xl bg-neutral-50 p-3">
                    <span className="font-semibold">{it?.term}</span>: {it?.meaning} <span className="text-muted">({it?.uz})</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-2">
          {restart && <button className="btn-ghost" onClick={() => { setIdx(0); setScore(0); setMistakes([]); restart(); }}>Try again</button>}
          {mistakes.length > 0 && <Link href="/revision" className="btn-ghost">Go to Revision</Link>}
          <Link href="/" className="btn-primary">Back to dashboard</Link>
        </div>
      </div>
    );
  }

  const correct = given !== null && isCorrect(q, given);
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 text-sm text-muted">
        <span className="shrink-0">{idx + 1}/{questions.length}</span>
        <Bar value={idx / questions.length} />
        {timedSeconds ? <span className={`chip shrink-0 ${left <= 5 ? "border-red-200 text-red-600" : ""}`}>⏱ {left}s</span> : null}
      </div>
      <div className="card space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="label">{Q_LABEL[q.type]}</span>
          {item && <SaveButton item={item} />}
        </div>
        <p className="text-sm text-muted">{q.instruction}</p>
        {q.visual && <div className="text-6xl" aria-hidden>{q.visual}</div>}
        {q.audioText && (
          <div className="flex items-center gap-2">
            <button className="btn-ghost" onClick={() => speak(q.audioText!, { accent: state.settings.accent })}>🔊 Play again</button>
            <button className="btn-ghost" onClick={() => speak(q.audioText!, { accent: state.settings.accent, rate: 0.7 })}>🐢 Slow</button>
            <StopAudioButton />
          </div>
        )}
        {q.prompt && <p className={`font-medium ${q.prompt.length < 40 ? "text-xl" : "text-base"}`}>{q.prompt}</p>}
        {q.hint && given === null && <p className="text-xs text-muted">Hint: {q.hint}</p>}

        {q.input === "choice" ? (
          <div className="grid gap-2">
            {q.options!.map((o) => {
              const state = given === null ? "" : o === q.answer ? "option-correct" : o === given ? "option-wrong" : "opacity-60";
              return (
                <button key={o} className={`option ${state}`} onClick={() => answer(o)} disabled={given !== null}>
                  {o}
                </button>
              );
            })}
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (given === null && typed.trim()) answer(typed); }} className="flex gap-2">
            <input ref={inputRef} className={`input ${given === null ? "" : correct ? "border-good" : "border-bad"}`} value={typed} onChange={(e) => setTyped(e.target.value)} disabled={given !== null} placeholder="Type your answer" autoComplete="off" autoCapitalize="off" spellCheck={false} />
            {given === null && <button className="btn-primary" type="submit">Check</button>}
          </form>
        )}

        {given !== null && (
          <div className={`rounded-xl p-3 text-sm ${correct ? "bg-green-50 text-green-900" : "bg-red-50 text-red-900"}`}>
            <div className="font-semibold">{correct ? "Correct!" : given === "" ? `Time's up. Answer: ${q.answer}` : `Not quite. Answer: ${q.answer}`}</div>
            {!correct && <p className="mt-1">{q.explanation}</p>}
            {correct && item && <p className="mt-1 text-green-800">{item.uz}</p>}
            {item && <div className="mt-2"><SpeakButtons text={item.term} /></div>}
          </div>
        )}
      </div>
      {given !== null && (
        <button className="btn-primary w-full" onClick={next} autoFocus>
          {idx + 1 >= questions.length ? "See results" : "Next"}
        </button>
      )}
    </div>
  );
}
