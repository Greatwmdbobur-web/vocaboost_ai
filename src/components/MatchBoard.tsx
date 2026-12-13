"use client";
import { useEffect, useMemo, useState } from "react";
import type { LearnItem } from "@/content/types";
import { shuffle } from "@/lib/engine/random";
import { useStore } from "@/lib/data/store";
import { completeSession, recordAnswer } from "@/lib/engine/state";

/** Tap a term, then its meaning. Untimed; mistakes go to revision. */
export function MatchBoard({ items, title, getRight, onDone }: { items: LearnItem[]; title: string; getRight?: (i: LearnItem) => string; onDone?: () => void }) {
  const { update } = useStore();
  const right = getRight ?? ((i: LearnItem) => i.meaning);
  const [round, setRound] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const set = useMemo(() => shuffle(items).slice(0, 6), [items, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const rightOrder = useMemo(() => shuffle(set), [set]);
  const [sel, setSel] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [errors, setErrors] = useState<Set<string>>(new Set());

  const pickRight = (key: string) => {
    if (!sel) return;
    if (sel === key) {
      const firstTry = !errors.has(key);
      update((s, now) => recordAnswer(s, key, firstTry, now));
      const nm = [...matched, key];
      setMatched(nm);
      setSel(null);
      if (nm.length === set.length) {
        update((s, now) => completeSession(s, { module: set[0].module, title, correct: set.length - errors.size, total: set.length }, now));
      }
    } else {
      setErrors((e) => new Set(e).add(sel));
      setWrong(key);
      setTimeout(() => setWrong(null), 500);
    }
  };

  if (!mounted) return <div className="h-64 animate-pulse rounded-2xl bg-neutral-100" />;
  if (set.length < 2) return <div className="card text-sm text-muted">Not enough items to match yet.</div>;
  if (matched.length === set.length)
    return (
      <div className="card text-center">
        <div className="text-3xl">✅</div>
        <div className="mt-2 font-semibold">All matched with {errors.size} mistake{errors.size === 1 ? "" : "s"}</div>
        <div className="mt-4 flex justify-center gap-2">
          <button className="btn-ghost" onClick={() => { setMatched([]); setErrors(new Set()); setRound((r) => r + 1); }}>New round</button>
          {onDone && <button className="btn-primary" onClick={onDone}>Done</button>}
        </div>
      </div>
    );
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="space-y-2">
        {set.map((i) => (
          <button key={i.key} disabled={matched.includes(i.key)} onClick={() => setSel(i.key)} className={`option min-h-16 font-semibold ${matched.includes(i.key) ? "option-correct opacity-60" : sel === i.key ? "border-brand bg-brand-50" : ""}`}>
            {i.term}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {rightOrder.map((i) => (
          <button key={i.key} disabled={matched.includes(i.key)} onClick={() => pickRight(i.key)} className={`option min-h-16 text-xs leading-snug ${matched.includes(i.key) ? "option-correct opacity-60" : wrong === i.key ? "option-wrong" : ""}`}>
            {right(i)}
          </button>
        ))}
      </div>
    </div>
  );
}
