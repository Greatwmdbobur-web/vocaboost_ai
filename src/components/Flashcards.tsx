"use client";
import { useState } from "react";
import type { LearnItem } from "@/content/types";
import { SpeakButtons } from "./SpeakButtons";
import { SaveButton } from "./SaveButton";
import { useStore } from "@/lib/data/store";
import { completeSession, recordAnswer } from "@/lib/engine/state";
import type { Grade } from "@/lib/engine/srs";

/** Active-recall flashcards: see the term, recall the meaning, then grade yourself. */
export function Flashcards({ items, title, onDone }: { items: LearnItem[]; title: string; onDone?: () => void }) {
  const { update } = useStore();
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  if (!items.length) return null;
  if (i >= items.length)
    return (
      <div className="card text-center">
        <div className="text-3xl">🎉</div>
        <div className="mt-2 font-semibold">Set complete</div>
        <p className="text-sm text-muted">You knew {known} of {items.length}. Items you found hard will come back in Revision.</p>
        <button className="btn-ghost mt-4" onClick={() => { setI(0); setKnown(0); setFlipped(false); }}>Go again</button>
        {onDone && <button className="btn-primary ml-2 mt-4" onClick={onDone}>Done</button>}
      </div>
    );
  const item = items[i];
  const grade = (g: Grade) => {
    update((s, now) => {
      let n = recordAnswer(s, item.key, g > 0, now, g);
      if (i === items.length - 1) n = completeSession(n, { module: item.module, title: `Flashcards: ${title}`, correct: known + (g > 0 ? 1 : 0), total: items.length }, now);
      return n;
    });
    if (g > 0) setKnown((k) => k + 1);
    setFlipped(false);
    setI((x) => x + 1);
  };
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>Card {i + 1} of {items.length}</span>
        <SaveButton item={item} />
      </div>
      <button type="button" onClick={() => setFlipped((f) => !f)} className="card flex min-h-64 w-full flex-col items-center justify-center gap-3 text-center transition hover:shadow-md">
        {!flipped ? (
          <>
            <span className="text-4xl" aria-hidden>{item.visual ?? "💬"}</span>
            <span className="text-2xl font-bold">{item.term}</span>
            {item.ipa && <span className="text-muted">{item.ipa}</span>}
            <span className="text-xs text-muted">Recall the meaning, then tap to check</span>
          </>
        ) : (
          <>
            <span className="text-lg font-semibold">{item.uz}</span>
            <span className="max-w-xl text-sm">{item.meaning}</span>
            <span className="max-w-xl text-sm italic text-muted">{item.example}</span>
          </>
        )}
      </button>
      <div className="flex justify-center"><SpeakButtons text={item.term} /></div>
      {flipped ? (
        <div className="grid grid-cols-4 gap-2">
          <button className="btn-ghost border-red-200 text-red-700" onClick={() => grade(0)}>Again</button>
          <button className="btn-ghost" onClick={() => grade(1)}>Hard</button>
          <button className="btn-ghost border-brand-200 text-brand" onClick={() => grade(2)}>Good</button>
          <button className="btn-ghost border-green-200 text-green-700" onClick={() => grade(3)}>Easy</button>
        </div>
      ) : (
        <button className="btn-primary w-full" onClick={() => setFlipped(true)}>Show answer</button>
      )}
    </div>
  );
}
