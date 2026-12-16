"use client";
import Link from "next/link";
import type { C1Topic, Module, SpeakingTopic, WritingTopic } from "@/content/types";
import { useStore } from "@/lib/data/store";
import { Bar } from "./ui";

const ACCENT_BG: Record<Module, string> = { writing: "bg-write", speaking: "bg-speak", c1: "bg-c1" };

export function TopicGrid({ module, topics }: { module: Module; topics: (WritingTopic | SpeakingTopic | C1Topic)[] }) {
  const { state } = useStore();
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {topics.map((t) => {
        const keys = module !== "speaking" ? t.items.map((i) => `${module}:${i.id}`) : [...t.items.map((i) => `speaking:${i.id}`), ...(t as SpeakingTopic).idioms.map((i) => `idiom:${i.id}`)];
        const learned = keys.filter((k) => (state.cards[k]?.correct ?? 0) > 0).length;
        const ready = t.items.length > 0;
        const body = (
          <>
            <div className="flex items-center justify-between">
              <span className={`grid h-8 w-8 place-items-center rounded-lg text-sm font-bold text-white ${ACCENT_BG[module]}`}>{t.number}</span>
              {ready ? <span className="chip">{t.status === "reviewed" ? "Reviewed" : "Draft"}</span> : <span className="chip">Coming soon</span>}
            </div>
            <div className="mt-2 font-semibold leading-snug">{t.title}</div>
            <div className="mt-1 text-xs text-muted">
              {ready ? `${t.items.length} items${module === "speaking" ? ` · ${(t as SpeakingTopic).idioms.length} idioms` : ""}` : "Content in preparation"}
            </div>
            {ready && (
              <div className="mt-3">
                <Bar value={keys.length ? learned / keys.length : 0} color={ACCENT_BG[module]} />
                <div className="mt-1 text-xs text-muted">{learned}/{keys.length} learned</div>
              </div>
            )}
          </>
        );
        return ready ? (
          <Link key={t.slug} href={`/${module}/${t.slug}`} className="card block transition hover:-translate-y-0.5 hover:shadow-md">{body}</Link>
        ) : (
          <div key={t.slug} className="card opacity-60" aria-disabled>{body}</div>
        );
      })}
    </div>
  );
}
