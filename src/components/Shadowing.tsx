"use client";
import { useEffect, useRef, useState } from "react";
import { StopAudioButton, useStopOnUnmount } from "./StopAudio";
import type { LearnItem } from "@/content/types";
import { compareWords, listen, recognitionSupported, speak } from "@/lib/audio/speech";
import { useStore } from "@/lib/data/store";
import { completeSession, recordAnswer } from "@/lib/engine/state";

/**
 * Listen and repeat / shadowing. Speech recognition shows which words were
 * recognised. This is word recognition, not a pronunciation score.
 */
export function Shadowing({ items, title, mode }: { items: LearnItem[]; title: string; mode: "phrase" | "sentence" }) {
  const { state, update } = useStore();
  const [i, setI] = useState(0);
  const [heard, setHeard] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [supported, setSupported] = useState(true);
  const [hits, setHits] = useState(0);
  const stopRec = useRef<(() => void) | null>(null);
  useStopOnUnmount();
  useEffect(() => () => stopRec.current?.(), []);
  useEffect(() => setSupported(recognitionSupported()), []);
  if (!items.length) return null;
  if (i >= items.length)
    return (
      <div className="card text-center">
        <div className="text-3xl">🎧</div>
        <div className="mt-2 font-semibold">Practice complete</div>
        <p className="text-sm text-muted">{supported ? `${hits} of ${items.length} were recognised in full.` : "Keep shadowing aloud every day."}</p>
        <button className="btn-ghost mt-4" onClick={() => { setI(0); setHits(0); setHeard(null); }}>Practise again</button>
      </div>
    );
  const item = items[i];
  const target = mode === "phrase" ? item.term : item.example;
  const words = heard !== null ? compareWords(target, heard) : [];
  const allHeard = words.length > 0 && words.every((w) => w.heard);

  const record = () => {
    setErr(null);
    setHeard(null);
    setListening(true);
    stopRec.current = listen({
      accent: state.settings.accent,
      onResult: (t) => setHeard(t),
      onError: (e) => setErr(e === "not-allowed" ? "Microphone permission was blocked." : e === "no-speech" ? "No speech heard. Try again closer to the microphone." : `Recognition error: ${e}`),
      onEnd: () => setListening(false),
    });
  };
  const next = () => {
    const ok = supported ? allHeard : true;
    if (ok) setHits((h) => h + 1);
    update((s, now) => {
      let n = recordAnswer(s, item.key, ok, now);
      if (i === items.length - 1) n = completeSession(n, { module: "speaking", title, correct: hits + (ok ? 1 : 0), total: items.length, listening: true }, now);
      return n;
    });
    setHeard(null);
    setI((x) => x + 1);
  };

  return (
    <div className="card space-y-4">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>{i + 1} of {items.length}</span>
        <span className="chip">{state.settings.accent === "uk" ? "British model" : "American model"}</span>
      </div>
      <p className="text-xl font-semibold">{target}</p>
      {mode === "phrase" && item.ipa && <p className="text-muted">{item.ipa}</p>}
      <p className="text-sm text-muted">{item.uz}</p>
      <div className="flex flex-wrap gap-2">
        <button className="btn-ghost" onClick={() => speak(target, { accent: state.settings.accent })}>🔊 Listen</button>
        <button className="btn-ghost" onClick={() => speak(target, { accent: state.settings.accent, rate: 0.7 })}>🐢 Slow</button>
        {mode === "sentence" &&
          target.split(/\s+/).length > 3 &&
          target.split(/[,.;]/).filter((x) => x.trim()).map((chunk, k) => (
            <button key={k} className="chip" onClick={() => speak(chunk, { accent: state.settings.accent, rate: 0.85 })}>▶ {chunk.trim().split(" ").slice(0, 3).join(" ")}…</button>
          ))}
        <StopAudioButton />
      </div>
      {supported ? (
        <button className={listening ? "btn-ghost w-full border-red-300 text-red-600" : "btn-speak w-full"} onClick={listening ? () => stopRec.current?.() : record}>
          {listening ? "⏹ Stop recording" : "🎙️ Repeat it aloud"}
        </button>
      ) : (
        <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">Speech recognition isn't available in this browser (try Chrome, Edge or Safari). You can still listen and repeat aloud.</p>
      )}
      {err && <p className="text-sm text-red-600">{err}</p>}
      {heard !== null && (
        <div className="rounded-xl bg-neutral-50 p-3 text-sm">
          <div className="label mb-1">We recognised</div>
          <p className="italic">“{heard || "…"}”</p>
          <p className="mt-2 flex flex-wrap gap-1">
            {words.map((w, k) => (
              <span key={k} className={`rounded px-1.5 py-0.5 ${w.heard ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"}`}>{w.word}</span>
            ))}
          </p>
          <p className="mt-2 text-xs text-muted">Green words were recognised. This checks recognition, not pronunciation accuracy; compare your voice with the model audio.</p>
        </div>
      )}
      <button className="btn-primary w-full" onClick={next}>{i + 1 === items.length ? "Finish" : "Next"}</button>
    </div>
  );
}
