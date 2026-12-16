"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { c1LearnItems, getC1Topic, getSpeakingTopic, getWritingTopic, speakingLearnItems, videosForTopic, writingLearnItems } from "@/content";
import { SPEAKING_EXERCISES, WRITING_EXERCISES } from "@/lib/engine/questions";
import { ItemCard } from "./ItemCard";
import { Flashcards } from "./Flashcards";
import { FeedbackBox } from "./FeedbackBox";
import { Shadowing } from "./Shadowing";
import { TopicMedia } from "./AudioDialogue";
import { StatusBadge } from "./ui";
import { useStore } from "@/lib/data/store";

function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string }[]; value: T; onChange: (t: T) => void }) {
  return (
    <div className="-mx-4 mb-5 flex gap-1 overflow-x-auto px-4 pb-1">
      {tabs.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${value === t.id ? "bg-ink text-white" : "bg-white text-neutral-600 ring-1 ring-line hover:bg-neutral-50"}`}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

function ExerciseLinks({ base, list, accent }: { base: string; list: { slug: string; name: string; about: string }[]; accent: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {list.map((e) => (
        <Link key={e.slug} href={`${base}/${e.slug}`} className="card block transition hover:-translate-y-0.5 hover:shadow-md">
          <div className={`font-semibold ${accent}`}>{e.name}</div>
          <div className="mt-1 text-sm text-muted">{e.about}</div>
        </Link>
      ))}
    </div>
  );
}

export function WritingTopicView({ slug }: { slug: string }) {
  const t = getWritingTopic(slug)!;
  const items = useMemo(() => writingLearnItems(t), [t]);
  const [tab, setTab] = useState<"learn" | "cards" | "practice" | "use" | "media">("learn");
  const [target, setTarget] = useState(items[0].key);
  const targetItem = items.find((i) => i.key === target)!;
  const { state } = useStore();
  const learned = items.filter((i) => (state.cards[i.key]?.correct ?? 0) > 0).length;
  return (
    <div>
      <Link href="/writing" className="text-sm text-muted hover:text-brand">← Writing topics</Link>
      <div className="mb-4 mt-2 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="label text-write">Writing topic {t.number}</div>
          <h1 className="text-2xl font-bold tracking-tight">{t.title}</h1>
          <p className="mt-1 text-sm text-muted">{learned}/{items.length} learned</p>
        </div>
        <StatusBadge status={t.status === "reviewed" ? "reviewed" : "checked"} />
      </div>
      {t.status !== "reviewed" && <p className="mb-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">Draft content: written and automatically checked, waiting for review by a qualified English teacher. Report anything that looks wrong to your teacher.</p>}
      <div className="card mb-5 bg-brand-50/50 text-sm"><span className="label mr-1">Essay question</span>{t.essayPrompt}</div>
      <Tabs value={tab} onChange={setTab} tabs={[{ id: "learn", label: "Words" }, { id: "cards", label: "Flashcards" }, { id: "practice", label: "Exercises" }, { id: "use", label: "Use It in Your Essay" }, { id: "media", label: "Listen" }]} />
      {tab === "learn" && <div className="space-y-2">{items.map((i) => <ItemCard key={i.key} item={i} />)}</div>}
      {tab === "cards" && <Flashcards items={items} title={t.title} />}
      {tab === "practice" && (
        <ExerciseLinks base={`/writing/${slug}`} accent="text-write" list={[{ slug: "flashcards-quiz", name: "Mixed topic quiz", about: "All question types for this topic." }, ...WRITING_EXERCISES]} />
      )}
      {tab === "use" && (
        <div className="card space-y-4">
          <div>
            <div className="font-semibold">Use It in Your Essay</div>
            <p className="text-sm text-muted">Write one sentence for the essay question above using the target item. Feedback covers grammar, meaning, collocation, academic register and naturalness. Clear and accurate beats complicated.</p>
          </div>
          <select className="input" value={target} onChange={(e) => setTarget(e.target.value)}>
            {items.map((i) => <option key={i.key} value={i.key}>{i.term}</option>)}
          </select>
          <p className="text-sm"><span className="font-semibold">{targetItem.term}</span>: {targetItem.meaning} <span className="text-muted">Collocations: {targetItem.collocations.join(", ")}</span></p>
          <FeedbackBox key={target} mode="use-it" itemKeys={[target]} targetLabel={targetItem.term} placeholder={`Write an academic sentence using "${targetItem.term}"…`} />
        </div>
      )}
      {tab === "media" && (
        <TopicMedia videos={videosForTopic("writing", slug)} items={items} topicTitle={t.title} dialogue={items.map((i, k) => ({ speaker: k % 2 ? "B" : "A", line: i.example }))} />
      )}
    </div>
  );
}

export function C1TopicView({ slug }: { slug: string }) {
  const t = getC1Topic(slug)!;
  const items = useMemo(() => c1LearnItems(t), [t]);
  const [tab, setTab] = useState<"learn" | "cards" | "practice" | "use" | "media">("learn");
  const [target, setTarget] = useState(items[0].key);
  const targetItem = items.find((i) => i.key === target)!;
  const { state } = useStore();
  const learned = items.filter((i) => (state.cards[i.key]?.correct ?? 0) > 0).length;
  return (
    <div>
      <Link href="/c1" className="text-sm text-muted hover:text-brand">← C1 topics</Link>
      <div className="mb-4 mt-2 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="label text-c1">C1 topic {t.number}</div>
          <h1 className="text-2xl font-bold tracking-tight">{t.title}</h1>
          <p className="mt-1 text-sm text-muted">{learned}/{items.length} learned</p>
        </div>
        <StatusBadge status={t.status === "reviewed" ? "reviewed" : "checked"} />
      </div>
      {t.status !== "reviewed" && <p className="mb-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">Draft content: written and automatically checked, waiting for review by a qualified English teacher. Report anything that looks wrong to your teacher.</p>}
      <div className="card mb-5 bg-c1-50 text-sm"><span className="label mr-1">Focus</span>{t.focus} <span className="label ml-2 mr-1">Task</span>{t.task}</div>
      <Tabs value={tab} onChange={setTab} tabs={[{ id: "learn", label: "Words" }, { id: "cards", label: "Flashcards" }, { id: "practice", label: "Exercises" }, { id: "use", label: "Use It" }, { id: "media", label: "Listen" }]} />
      {tab === "learn" && <div className="space-y-2">{items.map((i) => <ItemCard key={i.key} item={i} />)}</div>}
      {tab === "cards" && <Flashcards items={items} title={t.title} />}
      {tab === "practice" && (
        <ExerciseLinks base={`/c1/${slug}`} accent="text-c1" list={[{ slug: "flashcards-quiz", name: "Mixed topic quiz", about: "All question types for this topic." }, ...WRITING_EXERCISES]} />
      )}
      {tab === "use" && (
        <div className="card space-y-4">
          <div>
            <div className="font-semibold">Use It</div>
            <p className="text-sm text-muted">Write one sentence for the task above using the target word. Feedback covers grammar, meaning, collocation, register and naturalness. Clear and accurate beats complicated.</p>
          </div>
          <select className="input" value={target} onChange={(e) => setTarget(e.target.value)}>
            {items.map((i) => <option key={i.key} value={i.key}>{i.term}</option>)}
          </select>
          <p className="text-sm"><span className="font-semibold">{targetItem.term}</span>: {targetItem.meaning} <span className="text-muted">Collocations: {targetItem.collocations.join(", ")}</span></p>
          <FeedbackBox key={target} mode="use-it" itemKeys={[target]} targetLabel={targetItem.term} placeholder={`Write a sentence using "${targetItem.term}"…`} />
        </div>
      )}
      {tab === "media" && (
        <TopicMedia videos={videosForTopic("c1", slug)} items={items} topicTitle={t.title} dialogue={items.map((i, k) => ({ speaker: k % 2 ? "B" : "A", line: i.example }))} />
      )}
    </div>
  );
}

export function SpeakingTopicView({ slug }: { slug: string }) {
  const t = getSpeakingTopic(slug)!;
  const all = useMemo(() => speakingLearnItems(t), [t]);
  const phrases = all.filter((i) => i.kind === "speaking");
  const idioms = all.filter((i) => i.kind === "idiom");
  const [tab, setTab] = useState<"learn" | "idioms" | "media" | "cards" | "practice" | "repeat" | "say">("learn");
  const questions = [...t.part1.map((q) => ({ q, part: "Part 1" })), { q: t.part2, part: "Part 2" }, ...t.part3.map((q) => ({ q, part: "Part 3" }))];
  const [qi, setQi] = useState(0);
  const suggest = useMemo(() => phrases.filter((_, k) => (k + qi) % 6 === 0).slice(0, 4), [phrases, qi]);
  const { state } = useStore();
  const learned = all.filter((i) => (state.cards[i.key]?.correct ?? 0) > 0).length;
  return (
    <div>
      <Link href="/speaking" className="text-sm text-muted hover:text-speak">← Speaking topics</Link>
      <div className="mb-4 mt-2 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="label text-speak">Speaking topic {t.number}</div>
          <h1 className="text-2xl font-bold tracking-tight">{t.title}</h1>
          <p className="mt-1 text-sm text-muted">{learned}/{all.length} learned · {phrases.length} phrases · {idioms.length} idioms</p>
        </div>
        <StatusBadge status={t.status === "reviewed" ? "reviewed" : "checked"} />
      </div>
      {t.status !== "reviewed" && <p className="mb-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">Draft content: written and automatically checked, waiting for review by a qualified English teacher.</p>}
      <Tabs value={tab} onChange={setTab} tabs={[{ id: "learn", label: "Phrases" }, { id: "idioms", label: "Idioms" }, { id: "media", label: "Dialogue" }, { id: "cards", label: "Flashcards" }, { id: "practice", label: "Exercises" }, { id: "repeat", label: "Listen & Repeat" }, { id: "say", label: "Say It Naturally" }]} />
      {tab === "learn" && <div className="space-y-2">{phrases.map((i) => <ItemCard key={i.key} item={i} />)}</div>}
      {tab === "idioms" && (
        <div className="space-y-2">
          {t.idioms.map((d) => {
            const li = idioms.find((i) => i.key === `idiom:${d.id}`)!;
            return (
              <div key={d.id}>
                <ItemCard item={li} />
                {d.warning && <p className="mx-4 -mt-1 rounded-b-xl bg-amber-50 p-2 text-xs text-amber-900">⚠️ {d.warning}</p>}
              </div>
            );
          })}
        </div>
      )}
      {tab === "media" && <TopicMedia videos={videosForTopic("speaking", slug)} dialogue={t.dialogue} items={all} topicTitle={t.title} />}
      {tab === "cards" && <Flashcards items={all} title={t.title} />}
      {tab === "practice" && (
        <ExerciseLinks base={`/speaking/${slug}`} accent="text-speak" list={[{ slug: "dialogue", name: "Dialogue completion", about: "Fill the gaps in the topic dialogue." }, { slug: "idiom-matching", name: "Idiom matching", about: "Match each idiom to its meaning." }, ...SPEAKING_EXERCISES]} />
      )}
      {tab === "repeat" && (
        <div className="space-y-6">
          <div>
            <div className="mb-2 font-semibold">Pronunciation practice: phrases</div>
            <Shadowing items={phrases.slice(0, 10)} title={`Pronunciation: ${t.title}`} mode="phrase" />
          </div>
          <div>
            <div className="mb-2 font-semibold">Shadowing: full sentences</div>
            <Shadowing items={phrases.slice(10, 20)} title={`Shadowing: ${t.title}`} mode="sentence" />
          </div>
        </div>
      )}
      {tab === "say" && (
        <div className="card space-y-4">
          <div>
            <div className="font-semibold">Say It Naturally</div>
            <p className="text-sm text-muted">Answer the question aloud or in writing using this topic&apos;s vocabulary. You&apos;ll get feedback on range, appropriateness, collocations, fluency, grammar and naturalness. Practice feedback only, not an IELTS band score.</p>
          </div>
          <select className="input" value={qi} onChange={(e) => setQi(Number(e.target.value))}>
            {questions.map((q, k) => <option key={k} value={k}>{q.part}: {q.q.slice(0, 80)}{q.q.length > 80 ? "…" : ""}</option>)}
          </select>
          <p className="text-sm"><span className="label mr-1">Try using</span>{suggest.map((s) => s.term).join(" · ")}</p>
          <FeedbackBox key={qi} mode="say-it" itemKeys={suggest.map((s) => s.key)} targetLabel={questions[qi].q} question={questions[qi].q} placeholder="Your answer…" />
        </div>
      )}
    </div>
  );
}
