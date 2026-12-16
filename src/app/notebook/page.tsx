"use client";
import { useMemo, useState } from "react";
import { getLearnItem } from "@/content";
import { CEFR_LEVELS } from "@/content/types";
import { useStore } from "@/lib/data/store";
import { removeFromNotebook, saveToNotebook, updateNotebookEntry, type NotebookEntry } from "@/lib/engine/state";
import { Flashcards } from "@/components/Flashcards";
import { SpeakButtons } from "@/components/SpeakButtons";
import { PageHeader, Empty } from "@/components/ui";

function toCsv(rows: NotebookEntry[]) {
  const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
  const head = ["term", "module", "topic", "uzbek", "meaning", "example", "cefr", "note", "difficult", "lists"];
  const lines = rows.map((n) => {
    const it = n.itemKey ? getLearnItem(n.itemKey) : undefined;
    return [n.term, n.module, it?.topicTitle ?? "", it?.uz ?? "", n.meaning ?? it?.meaning ?? "", it?.example ?? "", it?.cefr ?? "", n.note, n.difficult ? "yes" : "", n.lists.join("; ")].map((x) => esc(String(x))).join(",");
  });
  return [head.join(","), ...lines].join("\n");
}

export default function NotebookPage() {
  const { state, update } = useStore();
  const [collection, setCollection] = useState<"all" | "writing" | "speaking" | "c1" | "custom">("all");
  const [q, setQ] = useState("");
  const [cefr, setCefr] = useState("all");
  const [list, setList] = useState("all");
  const [onlyHard, setOnlyHard] = useState(false);
  const [review, setReview] = useState(false);
  const [newTerm, setNewTerm] = useState("");
  const [newList, setNewList] = useState("");

  const rows = useMemo(
    () =>
      state.notebook.filter((n) => {
        const it = n.itemKey ? getLearnItem(n.itemKey) : undefined;
        if (collection !== "all" && n.module !== collection) return false;
        if (cefr !== "all" && it?.cefr !== cefr) return false;
        if (list !== "all" && !n.lists.includes(list)) return false;
        if (onlyHard && !n.difficult) return false;
        const hay = `${n.term} ${n.note} ${it?.topicTitle ?? ""} ${it?.uz ?? ""}`.toLowerCase();
        return !q || hay.includes(q.toLowerCase());
      }),
    [state.notebook, collection, cefr, list, onlyHard, q],
  );
  const reviewItems = rows.map((n) => (n.itemKey ? getLearnItem(n.itemKey) : undefined)).filter(Boolean) as NonNullable<ReturnType<typeof getLearnItem>>[];

  const exportCsv = () => {
    const blob = new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "vocaboost-notebook.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  if (review)
    return (
      <div className="mx-auto max-w-2xl">
        <button className="mb-3 text-sm text-muted hover:text-brand" onClick={() => setReview(false)}>← Notebook</button>
        <Flashcards items={reviewItems} title="Notebook review" onDone={() => setReview(false)} />
      </div>
    );

  return (
    <div>
      <PageHeader title="My Vocabulary Notebook" subtitle="Everything you've saved, organised into Writing, Speaking and C1 collections automatically.">
        <div className="flex gap-2">
          <button className="btn-ghost" onClick={exportCsv} disabled={!rows.length}>Export CSV</button>
          <button className="btn-primary" onClick={() => setReview(true)} disabled={!reviewItems.length}>Review saved</button>
        </div>
      </PageHeader>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["all", "writing", "speaking", "c1", "custom"] as const).map((c) => (
          <button key={c} onClick={() => setCollection(c)} className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${collection === c ? "bg-ink text-white" : "bg-white ring-1 ring-line"}`}>
            {c === "all" ? `All (${state.notebook.length})` : `${c} (${state.notebook.filter((n) => n.module === c).length})`}
          </button>
        ))}
      </div>
      <div className="card mb-4 grid gap-3 sm:grid-cols-4">
        <input className="input sm:col-span-2" placeholder="Search words, notes or topics" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input" value={cefr} onChange={(e) => setCefr(e.target.value)}>
          <option value="all">All CEFR levels</option>
          {CEFR_LEVELS.map((l) => <option key={l}>{l}</option>)}
        </select>
        <select className="input" value={list} onChange={(e) => setList(e.target.value)}>
          <option value="all">All lists</option>
          {state.lists.map((l) => <option key={l}>{l}</option>)}
        </select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={onlyHard} onChange={(e) => setOnlyHard(e.target.checked)} /> Difficult only</label>
        <form className="flex gap-2 sm:col-span-3" onSubmit={(e) => { e.preventDefault(); const l = newList.trim(); if (l && !state.lists.includes(l)) update((s) => ({ ...s, lists: [...s.lists, l.slice(0, 40)] })); setNewList(""); }}>
          <input className="input" placeholder="New list name" value={newList} onChange={(e) => setNewList(e.target.value)} />
          <button className="btn-ghost shrink-0">Create list</button>
        </form>
      </div>
      <form className="mb-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); const t = newTerm.trim(); if (t) update((s, now) => saveToNotebook(s, { term: t.slice(0, 120), module: "custom", kind: "custom" }, now)); setNewTerm(""); }}>
        <input className="input" placeholder="Add your own word or expression" value={newTerm} onChange={(e) => setNewTerm(e.target.value)} />
        <button className="btn-ghost shrink-0">Add</button>
      </form>
      {rows.length === 0 ? (
        <Empty title="Nothing here yet">Tap ☆ Save on any word, phrase or idiom to collect it here.</Empty>
      ) : (
        <ul className="space-y-2">
          {rows.map((n) => {
            const it = n.itemKey ? getLearnItem(n.itemKey) : undefined;
            return (
              <li key={n.id} className="card space-y-2 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{n.term}</span>
                  <SpeakButtons text={n.term} compact />
                  <span className="chip capitalize">{n.module}</span>
                  {it?.cefr && <span className="chip">{it.cefr}</span>}
                  {it && <span className="chip">{it.topicTitle}</span>}
                  <button className={`chip ${n.difficult ? "border-red-200 bg-red-50 text-red-700" : ""}`} onClick={() => update((s) => updateNotebookEntry(s, n.id, { difficult: !n.difficult }))}>{n.difficult ? "⚑ Difficult" : "⚐ Mark difficult"}</button>
                  <button className="chip ml-auto hover:text-red-600" onClick={() => update((s) => removeFromNotebook(s, n.id))}>Remove</button>
                </div>
                {it && <p className="text-sm text-muted">{it.uz} · {it.meaning}</p>}
                <textarea className="input min-h-10 text-sm" placeholder="Personal note…" defaultValue={n.note} maxLength={1000} onBlur={(e) => e.target.value !== n.note && update((s) => updateNotebookEntry(s, n.id, { note: e.target.value }))} />
                <div className="flex flex-wrap gap-1">
                  {state.lists.map((l) => (
                    <button key={l} className={`chip ${n.lists.includes(l) ? "border-brand text-brand" : ""}`} onClick={() => update((s) => updateNotebookEntry(s, n.id, { lists: n.lists.includes(l) ? n.lists.filter((x) => x !== l) : [...n.lists, l] }))}>
                      {n.lists.includes(l) ? "✓ " : "+ "}{l}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
