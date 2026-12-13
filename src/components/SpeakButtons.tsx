"use client";
import { useEffect, useState } from "react";
import { speak, stopSpeaking, ttsSupported, type Accent } from "@/lib/audio/speech";
import { useSpeaking } from "./StopAudio";
import { useStore } from "@/lib/data/store";

/** UK and US playback at normal and slow speed. Uses the device's built-in voices. */
export function SpeakButtons({ text, compact = false, label }: { text: string; compact?: boolean; label?: string }) {
  const { state } = useStore();
  const [ok, setOk] = useState(true);
  const [playing, setPlaying] = useState<string | null>(null);
  const speaking = useSpeaking();
  useEffect(() => { if (!speaking) setPlaying(null); }, [speaking]);
  useEffect(() => setOk(ttsSupported()), []);
  if (!ok) return <span className="text-xs text-muted">Audio isn't available in this browser.</span>;
  const play = (accent: Accent, rate: number) => {
    const id = `${accent}${rate}`;
    if (playing === id) { stopSpeaking(); setPlaying(null); return; }
    setPlaying(id);
    speak(text, { accent, rate, onEnd: () => setPlaying(null) });
  };
  const btn = (accent: Accent, rate: number, t: string) => (
    <button type="button" onClick={() => play(accent, rate)} className={`chip hover:border-brand hover:text-brand ${playing === `${accent}${rate}` ? "border-brand text-brand" : ""}`} aria-label={`Play ${accent.toUpperCase()} ${rate < 1 ? "slow" : "normal"}${label ? `: ${label}` : ""}`}>
      {t}
    </button>
  );
  if (compact) return playing ? <button type="button" onClick={() => { stopSpeaking(); setPlaying(null); }} className="chip border-bad/40 text-bad" aria-label="Stop audio">⏹</button> : btn(state.settings.accent, 1, "🔊");
  return (
    <span className="inline-flex flex-wrap gap-1.5">
      {btn("uk", 1, "🔊 UK")}
      {btn("us", 1, "🔊 US")}
      {btn(state.settings.accent, 0.7, "🐢 Slow")}
      {playing && <button type="button" onClick={() => { stopSpeaking(); setPlaying(null); }} className="chip border-bad/40 text-bad" aria-label="Stop audio">⏹ Stop</button>}
    </span>
  );
}
