"use client";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/data/store";
import { recordFeedback } from "@/lib/engine/state";
import { PageHeader } from "@/components/ui";

type Msg = { role: "user" | "assistant"; content: string };

const QUICK = {
  writing: ["Explain \"foster\" simply", "What's the difference between \"acquire\" and \"enrol\"?", "Improve my sentence: Education is very important for kids.", "Is \"a lot of\" OK in an IELTS essay?", "Give me 3 academic collocations with \"curriculum\""],
  speaking: ["What does \"break the ice\" mean?", "Ask me an IELTS Part 1 question", "Is \"I'm really into\" too informal for IELTS?", "Make a short dialogue using \"get on well with\"", "Correct me: I am agree with you."],
};

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <p key={i} className={line.trim() ? "" : "h-2"}>
          {line.split(/(\*\*[^*]+\*\*)/).map((p, k) => (p.startsWith("**") ? <strong key={k}>{p.slice(2, -2)}</strong> : <span key={k}>{p}</span>))}
        </p>
      ))}
    </>
  );
}

export default function CoachPage() {
  const { update } = useStore();
  const [mode, setMode] = useState<"writing" | "speaking">("writing");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [source, setSource] = useState<string | null>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const send = async (content: string) => {
    if (!content.trim() || busy) return;
    const next = [...msgs, { role: "user" as const, content: content.trim() }];
    setMsgs(next);
    setText("");
    setBusy(true);
    try {
      const res = await fetch("/api/coach", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode, messages: next }) });
      const data = await res.json();
      setMsgs([...next, { role: "assistant", content: res.ok ? data.reply : data.error ?? "Something went wrong." }]);
      setSource(data.source ?? null);
      if (res.ok) update((s, now) => recordFeedback(s, { activity: "coach", target: mode, input: content.slice(0, 300), summary: String(data.reply).slice(0, 200) }, now));
    } catch {
      setMsgs([...next, { role: "assistant", content: "I couldn't reach the server. Check your connection and try again." }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-3xl flex-col">
      <PageHeader title="AI Vocabulary Coach" subtitle="Ask about words, collocations, register, idioms or IELTS questions. Answers are grounded in the VocaBoost word bank where possible.">
        <div className="flex rounded-full bg-white p-1 ring-1 ring-line">
          {(["writing", "speaking"] as const).map((m) => (
            <button key={m} onClick={() => setMode(m)} className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${mode === m ? (m === "writing" ? "bg-write text-white" : "bg-speak text-white") : "text-neutral-600"}`}>{m}</button>
          ))}
        </div>
      </PageHeader>
      <div className="card min-h-80 space-y-3">
        {msgs.length === 0 && (
          <div className="text-sm text-muted">
            <p>{mode === "writing" ? "Writing coach: academic vocabulary, collocations, register and better sentences." : "Speaking coach: natural expressions, idioms, dialogues and IELTS Speaking practice."}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK[mode].map((q) => <button key={q} className="chip hover:border-brand hover:text-brand" onClick={() => send(q)}>{q}</button>)}
            </div>
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${m.role === "user" ? "ml-auto bg-brand text-white" : "bg-neutral-100"}`}>
            <Rich text={m.content} />
          </div>
        ))}
        {busy && <div className="w-24 animate-pulse rounded-2xl bg-neutral-100 px-4 py-3 text-sm">…</div>}
        <div ref={end} />
      </div>
      {source === "rules" && <p className="mt-2 text-xs text-muted">Running without an AI connection: answers come from the word bank only.</p>}
      {source === "ai" && <p className="mt-2 text-xs text-muted">AI-generated. Check important points with your teacher.</p>}
      <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder={mode === "writing" ? "Ask about a word or paste a sentence…" : "Ask about a phrase or idiom…"} maxLength={800} />
        <button className="btn-primary shrink-0" disabled={busy || !text.trim()}>Send</button>
      </form>
    </div>
  );
}
