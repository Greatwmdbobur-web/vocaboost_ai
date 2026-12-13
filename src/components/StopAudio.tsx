"use client";
import { useEffect, useSyncExternalStore } from "react";
import { isSpeaking, stopSpeaking, subscribeSpeaking } from "@/lib/audio/speech";

export function useSpeaking() {
  return useSyncExternalStore(subscribeSpeaking, isSpeaking, () => false);
}

/** Stops audio when the component unmounts (e.g. leaving the page). */
export function useStopOnUnmount() {
  useEffect(() => () => stopSpeaking(), []);
}

/** A Stop button that appears only while audio is playing. */
export function StopAudioButton({ className = "btn-ghost", onStop }: { className?: string; onStop?: () => void }) {
  const speaking = useSpeaking();
  if (!speaking) return null;
  return (
    <button type="button" className={`${className} border-bad/40 text-bad`} onClick={() => { stopSpeaking(); onStop?.(); }} aria-label="Stop audio">
      ⏹ Stop
    </button>
  );
}
