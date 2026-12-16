"use client";
import { useMemo, useState } from "react";
import { allLearnItems, c1Topics, speakingTopics, writingTopics } from "@/content";
import type { Module } from "@/content/types";
import { buildQuiz, type Difficulty, type QType } from "@/lib/engine/questions";
import { QuestionRunner } from "@/components/QuestionRunner";
import { PageHeader } from "@/components/ui";

const QUIZ_TYPES: { id: string; name: string; types: QType[]; modules?: Module[] }[] = [
  { id: "mc", name: "Multiple choice", types: ["definition"] },
  { id: "matching", name: "Word–definition matching", types: ["term-from-definition"] },
  { id: "picture", name: "Picture identification", types: ["picture"] },
  { id: "listening", name: "Listening quiz", types: ["listening"] },
  { id: "spelling", name: "Spelling test", types: ["listen-spell", "spelling"] },
  { id: "missing", name: "Missing word", types: ["gap-fill-choice"] },
  { id: "collocation", name: "Collocations", types: ["collocation"] },
  { id: "synonym", name: "Synonyms", types: ["synonym"], modules: ["writing", "c1"] },
  { id: "idiom", name: "Idiom meanings", types: ["idiom-meaning"], modules: ["speaking"] },
  { id: "context", name: "Contextual usage", types: ["usage", "context-uz"] },
  { id: "academic", name: "Academic vocabulary", types: ["term-from-definition", "gap-fill-choice", "collocation", "error-correction", "usage"], modules: ["writing", "c1"] },
  { id: "conversational", name: "Conversational expressions", types: ["term-from-definition", "gap-fill-choice", "phrase-completion", "register"], modules: ["speaking"] },
];

const MODULE_NAME: Record<Module, string> = { writing: "Writing", speaking: "Speaking", c1: "C1 Vocabulary" };

export default function QuizPage() {
  const [typeId, setTypeId] = useState("mc");
  const [module, setModule] = useState<"all" | Module>("all");
  const [topic, setTopic] = useState("all");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [timed, setTimed] = useState(false);
  const [run, setRun] = useState(0);
  const qt = QUIZ_TYPES.find((q) => q.id === typeId)!;
  const allowed: Module[] = qt.modules ?? ["writing", "speaking", "c1"];
  const effModule: "all" | Module = allowed.length === 1 ? allowed[0] : module !== "all" && allowed.includes(module) ? module : "all";

  const pool = useMemo(() => {
    let items = allLearnItems().filter((i) => allowed.includes(i.module));
    if (effModule !== "all") items = items.filter((i) => i.module === effModule);
    if (topic !== "all") items = items.filter((i) => `${i.module}:${i.topicSlug}` === topic);
    return items;
  }, [effModule, topic, typeId]); // eslint-disable-line react-hooks/exhaustive-deps

  const questions = useMemo(() => (run ? buildQuiz(qt.types, pool, pool, difficulty, 10, Math.random) : []), [run]); // eslint-disable-line react-hooks/exhaustive-deps
  const topics = [...writingTopics.filter((t) => t.items.length).map((t) => ({ v: `writing:${t.slug}`, l: `Writing: ${t.title}`, m: "writing" })), ...speakingTopics.filter((t) => t.items.length).map((t) => ({ v: `speaking:${t.slug}`, l: `Speaking: ${t.title}`, m: "speaking" })), ...c1Topics.filter((t) => t.items.length).map((t) => ({ v: `c1:${t.slug}`, l: `C1: ${t.title}`, m: "c1" }))].filter((t) => allowed.includes(t.m as Module) && (effModule === "all" || t.m === effModule));

  if (run && questions.length)
    return (
      <div className="mx-auto max-w-2xl">
        <button className="mb-3 text-sm text-muted hover:text-brand" onClick={() => setRun(0)}>← Quiz settings</button>
        <QuestionRunner key={run} questions={questions} title={`${qt.name} quiz`} module={effModule === "all" ? "mixed" : effModule} timedSeconds={timed ? 20 : undefined} listening={qt.id === "listening"} restart={() => setRun((r) => r + 1)} />
      </div>
    );

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Word Quiz" subtitle="Every question is generated from the vocabulary database, never invented. Mistakes go straight to Revision." />
      <div className="card space-y-5">
        <div>
          <div className="label mb-2">Quiz type</div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {QUIZ_TYPES.map((q) => (
              <button key={q.id} onClick={() => { setTypeId(q.id); setTopic("all"); }} className={`option text-sm ${typeId === q.id ? "border-brand bg-brand-50 font-semibold" : ""}`}>{q.name}</button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            <span className="label mb-1 block">Module</span>
            <select className="input" value={effModule} disabled={allowed.length === 1} onChange={(e) => { setModule(e.target.value as "all" | Module); setTopic("all"); }}>
              <option value="all">{allowed.length === 3 ? "All modules" : allowed.map((m) => MODULE_NAME[m]).join(" and ")}</option>
              {allowed.map((m) => <option key={m} value={m}>{MODULE_NAME[m]}</option>)}
            </select>
          </label>
          <label className="text-sm">
            <span className="label mb-1 block">Topic</span>
            <select className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="all">All available topics</option>
              {topics.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}
            </select>
          </label>
        </div>
        <div>
          <div className="label mb-2">Difficulty</div>
          <div className="grid grid-cols-3 gap-2">
            {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
              <button key={d} onClick={() => setDifficulty(d)} className={`option text-center capitalize ${difficulty === d ? "border-brand bg-brand-50 font-semibold" : ""}`}>{d}</button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} /> Timed (20 seconds per question). Off by default.</label>
        <button className="btn-primary w-full" onClick={() => setRun((r) => r + 1)} disabled={pool.length < 3}>Start quiz</button>
        {run > 0 && !questions.length && <p className="text-sm text-muted">This quiz type needs more items in the chosen topic. Try another topic or type.</p>}
      </div>
    </div>
  );
}
