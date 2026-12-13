"use client";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/data/store";
import { planJust5 } from "@/lib/engine/recommend";
import { buildQuiz } from "@/lib/engine/questions";
import { allLearnItems } from "@/content";
import { QuestionRunner } from "@/components/QuestionRunner";
import { ItemCard } from "@/components/ItemCard";

export default function Just5Page() {
  const { state, ready } = useStore();
  const [seed, setSeed] = useState(0);
  const [phase, setPhase] = useState<"intro" | "learn" | "quiz">("intro");
  const plan = useMemo(() => (ready ? planJust5(state, new Date()) : null), [ready, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const questions = useMemo(() => (plan ? buildQuiz(plan.types, plan.items, allLearnItems().filter((i) => plan.module === "mixed" || i.module === plan.module), "easy", Math.max(5, plan.items.length), Math.random) : []), [plan]);
  if (!plan) return null;
  return (
    <div className="mx-auto max-w-2xl">
      {phase === "intro" && (
        <div className="card space-y-4 text-center">
          <div className="text-5xl">⏱️</div>
          <h1 className="text-2xl font-bold">Just 5 Minutes</h1>
          <p className="text-sm text-muted">Not in the mood? That&apos;s fine. Do one tiny thing and stop whenever you like.</p>
          <div className="rounded-2xl bg-brand-50 p-4">
            <div className="text-lg font-semibold">{plan.title}</div>
            <div className="text-sm text-muted">{plan.description}</div>
          </div>
          <div className="flex justify-center gap-2">
            <button className="btn-ghost" onClick={() => setSeed((s) => s + 1)}>Something else</button>
            <button className="btn-primary" onClick={() => setPhase(plan.title.startsWith("Learn") || plan.title.startsWith("Master") || plan.title.startsWith("Practise") ? "learn" : "quiz")}>Let&apos;s go</button>
          </div>
        </div>
      )}
      {phase === "learn" && (
        <div className="space-y-3">
          <h1 className="text-xl font-bold">{plan.title}</h1>
          <p className="text-sm text-muted">Read and listen to each one (about 2 minutes), then a quick check.</p>
          {plan.items.map((i) => <ItemCard key={i.key} item={i} open />)}
          <button className="btn-primary w-full" onClick={() => setPhase("quiz")}>Quick check</button>
        </div>
      )}
      {phase === "quiz" && <QuestionRunner questions={questions} title={`Just 5: ${plan.title}`} module={plan.module} just5 listening={plan.types.includes("listening")} />}
    </div>
  );
}
