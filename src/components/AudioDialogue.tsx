"use client";
import { useEffect, useMemo, useState } from "react";
import type { DialogueLine, LearnItem, VideoResource } from "@/content/types";
import { speak } from "@/lib/audio/speech";
import { useStore } from "@/lib/data/store";
import { saveToNotebook } from "@/lib/engine/state";
import { StopAudioButton, useSpeaking, useStopOnUnmount } from "./StopAudio";

function Highlighted({ text, terms }: { text: string; terms: LearnItem[] }) {
  const parts = useMemo(() => {
    const sorted = [...terms].sort((a, b) => b.term.length - a.term.length);
    const re = sorted.length ? new RegExp(`(${sorted.map((t) => t.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi") : null;
    return re ? text.split(re) : [text];
  }, [text, terms]);
  return (
    <>
      {parts.map((p, i) => {
        const hit = terms.find((t) => t.term.toLowerCase() === p.toLowerCase());
        return hit ? <mark key={i} className="rounded bg-amber-100 px-0.5 text-inherit" title={`${hit.uz}: ${hit.meaning}`}>{p}</mark> : <span key={i}>{p}</span>;
      })}
    </>
  );
}

/**
 * Video slot for a topic. Shows a licensed video when one is registered;
 * otherwise a clearly labelled audio dialogue built from the topic's own
 * content, with subtitles, highlighted vocabulary and sentence replay.
 */
export function TopicMedia({ videos, dialogue, items, topicTitle }: { videos: VideoResource[]; dialogue: DialogueLine[]; items: LearnItem[]; topicTitle: string }) {
  const { state, update } = useStore();
  const [line, setLine] = useState<number | null>(null);
  const speaking = useSpeaking();
  useStopOnUnmount();
  useEffect(() => { if (!speaking) setLine(null); }, [speaking]);
  const [saved, setSaved] = useState<string | null>(null);
  const terms = items;
  const playAll = (from = 0) => {
    if (from >= dialogue.length) return setLine(null);
    setLine(from);
    speak(dialogue[from].line, { accent: dialogue[from].speaker === "A" ? state.settings.accent : state.settings.accent === "uk" ? "us" : "uk", onEnd: () => playAll(from + 1) });
  };
  const saveSelection = () => {
    const sel = window.getSelection()?.toString().trim();
    if (!sel || sel.length > 60) return;
    const match = items.find((i) => i.term.toLowerCase() === sel.toLowerCase());
    update((s, now) => saveToNotebook(s, match ? { itemKey: match.key, term: match.term, module: match.module, kind: match.kind, meaning: match.meaning } : { term: sel, module: "custom", kind: "custom", note: `From: ${topicTitle}` }, now));
    setSaved(sel);
  };

  return (
    <div className="space-y-4">
      {videos.map((v) => (
        <div key={v.id} className="card space-y-2">
          <div className="aspect-video overflow-hidden rounded-xl bg-black">
            <iframe src={v.url} title={v.title} className="h-full w-full" allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
          </div>
          <div className="text-sm font-semibold">{v.title}</div>
          <div className="text-xs text-muted">{v.provider} · Licence: {v.licence} · Checked by {v.verifiedBy}</div>
        </div>
      ))}
      {dialogue.length > 0 && (
        <div className="card space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-semibold">Audio dialogue</div>
              <div className="text-xs text-muted">{videos.length ? "Extra practice" : "No licensed video for this topic yet, so here is an audio dialogue with subtitles instead."} Voices are your device&apos;s text-to-speech.</div>
            </div>
            <div className="flex gap-2">
              {line === null ? <button className="btn-speak" onClick={() => playAll(0)}>▶ Play dialogue</button> : <StopAudioButton className="btn-ghost" onStop={() => setLine(null)} />}
            </div>
          </div>
          <ol className="space-y-2" onMouseUp={saveSelection} onTouchEnd={saveSelection}>
            {dialogue.map((d, i) => (
              <li key={i} className={`flex gap-3 rounded-xl p-2 text-sm transition ${line === i ? "bg-neutral-100" : ""}`}>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${d.speaker === "A" ? "bg-brand" : "bg-speak"}`}>{d.speaker}</span>
                <span className="flex-1"><Highlighted text={d.line} terms={terms} /></span>
                <button className="chip shrink-0" onClick={() => { setLine(i); speak(d.line, { accent: state.settings.accent, onEnd: () => setLine(null) }); }} aria-label="Replay this sentence">↻</button>
              </li>
            ))}
          </ol>
          <p className="text-xs text-muted">Highlighted words are from this topic (hover or long-press for the meaning). Select any word or phrase to save it to your notebook.{saved ? ` Saved “${saved}”.` : ""}</p>
        </div>
      )}
    </div>
  );
}
