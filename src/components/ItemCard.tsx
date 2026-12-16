"use client";
import type { LearnItem } from "@/content/types";
import { SpeakButtons } from "./SpeakButtons";
import { SaveButton } from "./SaveButton";
import { useStore } from "@/lib/data/store";

export function ItemCard({ item, open = false }: { item: LearnItem; open?: boolean }) {
  const { state } = useStore();
  const card = state.cards[item.key];
  return (
    <details className="card group p-0 [&_summary::-webkit-details-marker]:hidden" open={open}>
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4">
        <span className="text-2xl" aria-hidden>{item.visual ?? (item.kind === "idiom" ? "🧩" : "💬")}</span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-semibold">{item.term}</span>
            {item.ipa && <span className="text-sm text-muted">{item.ipa}</span>}
          </div>
          <div className="truncate text-sm text-muted">{item.uz}</div>
        </div>
        <div className="hidden shrink-0 gap-1 sm:flex">
          {item.cefr && <span className="chip">{item.cefr}</span>}
          {item.register && <span className="chip">{item.register}</span>}
          {card && <span className={`chip ${card.status === "mastered" ? "border-green-200 text-green-700" : ""}`}>{card.status}</span>}
        </div>
        <span className="text-muted transition group-open:rotate-90">›</span>
      </summary>
      <div className="space-y-3 border-t border-line p-4 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <SpeakButtons text={item.term} label={item.term} />
          <SaveButton item={item} />
          {item.pos && <span className="chip">{item.pos}</span>}
        </div>
        <p><span className="label mr-1">{item.module === "speaking" ? "Explanation" : "Definition"}</span>{item.meaning}</p>
        <div className="rounded-xl bg-neutral-50 p-3">
          <div className="flex items-start justify-between gap-2">
            <p className="italic">{item.example}</p>
            <SpeakButtons text={item.example} compact label="example" />
          </div>
          {item.exampleUz && <p className="mt-1 text-muted">{item.exampleUz}</p>}
        </div>
        {item.collocations.length > 0 && <p><span className="label mr-1">Collocations</span>{item.collocations.join(" · ")}</p>}
        {item.synonyms.length > 0 && <p><span className="label mr-1">Synonyms</span>{item.synonyms.join(", ")}</p>}
        {item.note && <p><span className="label mr-1">{item.kind === "idiom" ? "When to use" : "Usage note"}</span>{item.note}</p>}
        {card && (
          <p className="text-xs text-muted">
            Your history: {card.correct} correct, {card.wrong} wrong · next review {new Date(card.due).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
          </p>
        )}
      </div>
    </details>
  );
}
