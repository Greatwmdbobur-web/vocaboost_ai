"use client";
import { useEffect, useRef, useState } from "react";
import type { FeedbackCriterion, SentenceFeedback } from "@/lib/engine/feedback-rules";
import { listen, recognitionSupported } from "@/lib/audio/speech";
import { useStore } from "@/lib/data/store";
import { recordFeedback } from "@/lib/engine/state";

const ratingStyle: Record<string, string> = {
  good: "bg-green-50 text-green-800 border-green-200",
  "needs work": "bg-amber-50 text-amber-900 border-amber-200",
  incorrect: "bg-red-50 text-red-800 border-red-200",
  "not checked": "bg-neutral-50 text-neutral-600 border-neutral-200",
};

export function CriteriaList({ criteria }: { criteria: FeedbackCriterion[] }) {
  return (
    <ul className="space-y-2">
      {criteria.map((c) => (
        <li key={c.name} className={`rounded-xl border p-3 text-sm ${ratingStyle[c.rating] ?? ""}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold">{c.name}</span>
            <span className="text-xs font-semibold uppercase">{c.rating}</span>
          </div>
          <p className="mt-1">{c.comment}</p>
        </li>
      ))}
    </ul>
  );
}

/** Use It in Your Essay (writing) and Say It Naturally (speaking). */
export function FeedbackBox({ mode, itemKeys, targetLabel, question, placeholder }: { mode: "use-it" | "say-it"; itemKeys: string[]; targetLabel: string; question?: string; placeholder?: string }) {
  const { update, state } = useStore();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [fb, setFb] = useState<SentenceFeedback | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [rec, setRec] = useState(false);
  const stopRec = useRef<(() => void) | null>(null);
  useEffect(() => () => stopRec.current?.(), []);

  const submit = async () => {
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode, itemKeys, text, question }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      setFb(data);
      update((s, now) => recordFeedback(s, { activity: mode, target: targetLabel, input: text, summary: data.summary }, now));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };
  const dictate = () => {
    setRec(true);
    stopRec.current = listen({ accent: state.settings.accent, continuous: true, onResult: (t) => setText((x) => (x ? `${x} ${t}` : t)), onError: (e) => setErr(e === "not-allowed" ? "Microphone permission was blocked." : `Recognition: ${e}`), onEnd: () => setRec(false) });
  };

  return (
    <div className="space-y-3">
      {question && <p className="rounded-xl bg-neutral-100 p-3 text-sm font-medium text-neutral-900">🗨️ {question}</p>}
      <textarea className="input min-h-28" value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} maxLength={1200} />
      <div className="flex flex-wrap gap-2">
        <button className={mode === "say-it" ? "btn-speak" : "btn-primary"} onClick={submit} disabled={busy || !text.trim()}>{busy ? "Checking…" : "Get feedback"}</button>
        {mode === "say-it" && recognitionSupported() && (
          <button className="btn-ghost" onClick={rec ? () => stopRec.current?.() : dictate}>{rec ? "⏹ Stop recording" : "🎙️ Speak your answer"}</button>
        )}
      </div>
      {err && <p className="text-sm text-red-600">{err}</p>}
      {fb && (
        <div className="space-y-3">
          <p className="text-sm font-medium">{fb.summary}</p>
          <CriteriaList criteria={fb.criteria} />
          {fb.improved && (
            <div className="rounded-xl bg-brand-50 p-3 text-sm">
              <div className="label mb-1">{fb.source === "ai" ? "Improved version" : "Model example"}</div>
              <p>{fb.improved}</p>
            </div>
          )}
          {fb.disclaimer && <p className="text-xs text-muted">{fb.disclaimer}</p>}
        </div>
      )}
    </div>
  );
}
