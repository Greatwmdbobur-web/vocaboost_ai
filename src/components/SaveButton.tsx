"use client";
import type { LearnItem } from "@/content/types";
import { useStore } from "@/lib/data/store";
import { removeFromNotebook, saveToNotebook } from "@/lib/engine/state";

export function SaveButton({ item }: { item: LearnItem }) {
  const { state, update } = useStore();
  const entry = state.notebook.find((n) => n.itemKey === item.key);
  return (
    <button
      type="button"
      className={`chip ${entry ? "border-amber-300 bg-amber-50 text-amber-800" : "hover:border-brand hover:text-brand"}`}
      onClick={() =>
        update((s, now) =>
          entry ? removeFromNotebook(s, entry.id) : saveToNotebook(s, { itemKey: item.key, term: item.term, module: item.module, kind: item.kind, meaning: item.meaning }, now),
        )
      }
      aria-pressed={!!entry}
    >
      {entry ? "★ Saved" : "☆ Save"}
    </button>
  );
}
