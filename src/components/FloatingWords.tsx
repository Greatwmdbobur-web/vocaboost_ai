"use client";
import { useEffect, useState } from "react";
import { c1Topics, speakingTopics, writingTopics } from "@/content";

type Word = {
  text: string;
  left: number; // % of width
  top: number; // % of height
  radius: number; // px, size of the circle the word travels on
  duration: number; // s, one full circle
  delay: number; // s, negative so words start mid-circle
  reverse: boolean;
  tone: "yellow" | "green";
  size: number; // rem
};

const FLAG_SLICES = 40;

function pick(): Word[] {
  const COUNT = window.innerWidth < 640 ? 14 : 22;
  const pool = [
    ...writingTopics.flatMap((t) => t.items.map((i) => i.term)),
    ...speakingTopics.flatMap((t) => t.items.map((i) => i.term)),
    ...c1Topics.flatMap((t) => t.items.map((i) => i.term)),
  ].filter((w) => w.length <= 24);
  const chosen = new Set<string>();
  while (chosen.size < Math.min(COUNT, pool.length)) chosen.add(pool[Math.floor(Math.random() * pool.length)]);
  return [...chosen].map((text, i) => ({
    text,
    // Spread the words over a rough grid so they don't pile up, then jitter.
    left: ((i % 4) * 25 + 4 + Math.random() * 14) % 96,
    top: (Math.floor(i / 4) * (100 / Math.ceil(COUNT / 4)) + 4 + Math.random() * 8) % 96,
    radius: 14 + Math.round(Math.random() * 26),
    duration: 14 + Math.round(Math.random() * 16),
    delay: -Math.round(Math.random() * 30),
    reverse: Math.random() < 0.5,
    tone: i % 2 === 0 ? "yellow" : "green",
    size: 0.75 + Math.random() * 0.35,
  }));
}

/** Home page only: the flag of Uzbekistan waving at the back, with vocabulary from the course drifting in slow circles in front of it, all behind the content. */
export function FloatingWords() {
  const [words, setWords] = useState<Word[]>([]);
  // Picked after mount so server and browser HTML match.
  useEffect(() => setWords(pick()), []);
  if (!words.length) return null;
  return (
    <div aria-hidden className="vb-float pointer-events-none fixed inset-0 z-0 overflow-hidden lg:left-64">
      <div className="absolute left-1/2 top-1/2 w-[max(105%,210vh)] -translate-x-1/2 -translate-y-1/2 opacity-30">
        <div className="vb-flag" style={{ ["--n" as string]: FLAG_SLICES }}>
          {Array.from({ length: FLAG_SLICES }, (_, i) => <i key={i} style={{ ["--i" as string]: i }} />)}
        </div>
      </div>
      {words.map((w) => (
        <span
          key={w.text}
          className="vb-orbit absolute"
          style={{
            left: `${w.left}%`,
            top: `${w.top}%`,
            animationDuration: `${w.duration}s`,
            animationDelay: `${w.delay}s`,
            animationDirection: w.reverse ? "reverse" : "normal",
            ["--r" as string]: `${w.radius}px`,
          }}
        >
          <span
            className={`vb-word inline-block whitespace-nowrap rounded-full px-3 py-1 font-semibold shadow-sm ${w.tone === "yellow" ? "bg-sunny/70 text-[#6b4f00]" : "bg-lime/80 text-[#3b5a00]"}`}
            style={{ fontSize: `${w.size}rem`, animationDuration: `${3 + (w.radius % 4)}s` }}
          >
            {w.text}
          </span>
        </span>
      ))}
    </div>
  );
}
