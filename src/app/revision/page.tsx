"use client";
import { useMemo, useState } from "react";
import { getLearnItem } from "@/content";
import { moduleOfKey, type LearnItem, type Module } from "@/content/types";

const NAME: Record<Module, string> = { writing: "Writing", speaking: "Speaking", c1: "C1 Vocabulary" };
const ICON: Record<Module, string> = { writing: "🖋️", speaking: "🎙️", c1: "🚀" };
import { useStore } from "@/lib/data/store";
import { prioritise, isDifficult } from "@/lib/engine/srs";
import { moduleStats } from "@/lib/engine/state";
import { buildQuiz } from "@/lib/engine/questions";
import { allLearnItems } from "@/content";
import { Flashcards } from "@/components/Flashcards";
import { QuestionRunner } from "@/components/QuestionRunner";
import { PageHeader } from "@/components/ui";

export default function RevisionPage() {
  const { state, ready } = useStore();
  const [mode, setMode] = useState<null | { module: Module; style: "recall" | "quiz" }>(null);
  const now = useMemo(() => new Date(), [mode]); // eslint-disable-line react-hooks/exhaustive-deps
  const queue = (module: Module) =>
    prioritise(Object.values(state.cards).filter((c) => c.reps + c.lapses > 0 && moduleOfKey(c.key) === module), now)
      .map((c) => getLearnItem(c.key))
      .filter(Boolean) as LearnItem[];
  if (!ready) return null;

  if (mode) {
    const items = queue(mode.module).slice(0, 15);
    const pool = allLearnItems().filter((i) => i.module === mode.module);
    return (
      <div className="mx-auto max-w-2xl">
        <button className="mb-3 text-sm text-muted hover:text-brand" onClick={() => setMode(null)}>← Revision</button>
        {mode.style === "recall" ? (
          <Flashcards items={items} title={`${NAME[mode.module]} revision`} onDone={() => setMode(null)} />
        ) : (
          <QuestionRunner questions={buildQuiz(["term-from-definition", "gap-fill-choice", "spelling"], items, pool, "medium", items.length, Math.random)} title={`${NAME[mode.module]} revision quiz`} module={mode.module} />
        )}
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Smart Revision" subtitle="Spaced repetition brings items back just before you're likely to forget them. Difficult items come first. Writing, Speaking and C1 Vocabulary are tracked separately." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {(["writing", "speaking", "c1"] as const).map((m) => {
          const q = queue(m);
          const st = moduleStats(state, m);
          const hard = Object.values(state.cards).filter((c) => moduleOfKey(c.key) === m && isDifficult(c));
          return (
            <div key={m} className="card space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold">{ICON[m]} {NAME[m]}</div>
                <span className="chip">{q.length} due</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div><div className="font-bold">{st.learned}</div><div className="text-xs text-muted">learned</div></div>
                <div><div className="font-bold">{st.mastered}</div><div className="text-xs text-muted">mastered (21+ days)</div></div>
                <div><div className="font-bold">{st.accuracy ?? "–"}{st.accuracy !== null ? "%" : ""}</div><div className="text-xs text-muted">accuracy</div></div>
              </div>
              {hard.length > 0 && <p className="text-sm text-muted">Difficult: {hard.slice(0, 6).map((c) => getLearnItem(c.key)?.term).filter(Boolean).join(", ")}</p>}
              {q.length ? (
                <div className="grid grid-cols-2 gap-2">
                  <button className="btn-primary" onClick={() => setMode({ module: m, style: "recall" })}>Active recall</button>
                  <button className="btn-ghost" onClick={() => setMode({ module: m, style: "quiz" })}>Retrieval quiz</button>
                </div>
              ) : (
                <p className="text-sm text-muted">{st.seen ? "Nothing due right now. Come back later." : "Learn some items first; they'll appear here when it's time to review."}</p>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-xs text-muted">How scheduling works: a correct answer pushes the next review further away (1 day, then 3, then growing with your ease); a wrong answer brings the item back in 10 minutes. The intervals are configurable and are a starting point, not a scientific optimum.</p>
    </div>
  );
}
