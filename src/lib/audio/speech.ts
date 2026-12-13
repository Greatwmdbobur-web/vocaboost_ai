"use client";
/**
 * Browser speech helpers. Text-to-speech uses the voices installed on the
 * device (quality varies by browser). Speech recognition is available in
 * Chromium browsers and Safari; it recognises words, it does not score
 * pronunciation.
 */
export type Accent = "uk" | "us";

let voicesCache: SpeechSynthesisVoice[] = [];
function loadVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const v = window.speechSynthesis.getVoices();
  if (v.length) voicesCache = v;
  return voicesCache;
}
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => loadVoices();
}

export const ttsSupported = () => typeof window !== "undefined" && "speechSynthesis" in window;

export function voiceFor(accent: Accent): SpeechSynthesisVoice | undefined {
  const lang = accent === "uk" ? "en-GB" : "en-US";
  const v = loadVoices();
  return v.find((x) => x.lang === lang && /natural|neural|google|siri|premium/i.test(x.name)) ?? v.find((x) => x.lang === lang) ?? v.find((x) => x.lang.startsWith("en"));
}

export function hasAccentVoice(accent: Accent) {
  const lang = accent === "uk" ? "en-GB" : "en-US";
  return loadVoices().some((v) => v.lang === lang);
}

// ---- playback state (shared, so any Stop button can stop any audio) ----
let generation = 0;
let speakingNow = false;
const listeners = new Set<() => void>();
function setSpeaking(v: boolean) {
  if (speakingNow === v) return;
  speakingNow = v;
  listeners.forEach((l) => l());
}
export function subscribeSpeaking(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
export const isSpeaking = () => speakingNow;

export function speak(text: string, opts: { accent?: Accent; rate?: number; onEnd?: () => void } = {}) {
  if (!ttsSupported()) return false;
  const my = ++generation;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = voiceFor(opts.accent ?? "uk");
  if (v) u.voice = v;
  u.lang = opts.accent === "us" ? "en-US" : "en-GB";
  u.rate = opts.rate ?? 1;
  // Callbacks from an utterance that was stopped or replaced are ignored,
  // so a stopped dialogue does not carry on to its next line.
  u.onend = () => {
    if (my !== generation) return;
    setSpeaking(false);
    opts.onEnd?.();
  };
  u.onerror = () => {
    if (my === generation) setSpeaking(false);
  };
  setSpeaking(true);
  window.speechSynthesis.speak(u);
  return true;
}

/** Stop whatever is playing, including a dialogue that plays line after line. */
export function stopSpeaking() {
  generation++;
  if (ttsSupported()) window.speechSynthesis.cancel();
  setSpeaking(false);
}

// ---- recognition ----
type RecCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
};

function recCtor(): RecCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export const recognitionSupported = () => recCtor() !== null;

export function listen(opts: { accent?: Accent; continuous?: boolean; onResult: (text: string, confidence: number) => void; onError?: (e: string) => void; onEnd?: () => void }) {
  const C = recCtor();
  if (!C) {
    opts.onError?.("not-supported");
    return () => {};
  }
  const r = new C();
  r.lang = opts.accent === "us" ? "en-US" : "en-GB";
  r.interimResults = false;
  r.continuous = !!opts.continuous;
  r.maxAlternatives = 1;
  r.onresult = (e) => {
    const parts: string[] = [];
    let conf = 0;
    for (let i = 0; i < e.results.length; i++) {
      parts.push(e.results[i][0].transcript);
      conf = Math.max(conf, e.results[i][0].confidence ?? 0);
    }
    opts.onResult(parts.join(" ").trim(), conf);
  };
  r.onerror = (e) => opts.onError?.(e.error);
  r.onend = () => opts.onEnd?.();
  r.start();
  return () => r.stop();
}

/** Compare recognised text with a target phrase word by word. */
export function compareWords(target: string, heard: string) {
  const clean = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
  const h = new Set(clean(heard));
  return clean(target).map((w) => ({ word: w, heard: h.has(w) }));
}
