"use client";
import Link from "next/link";
import { useMemo } from "react";
import { useStore } from "@/lib/data/store";
import { levelFor, missionsForDate, WEEKLY_CHALLENGE } from "@/lib/engine/gamification";
import { daysAway, dueCards, lastNDays, moduleStats, dateKey } from "@/lib/engine/state";
import { recommendNext } from "@/lib/engine/recommend";
import { c1Topics, speakingTopics, writingTopics } from "@/content";
import { Bar, ProgressRing } from "@/components/ui";
import { FloatingWords } from "@/components/FloatingWords";

export default function Dashboard() {
  const { state, ready } = useStore();
  const now = useMemo(() => new Date(), []);
  if (!ready) return <div className="h-64 animate-pulse rounded-2xl bg-neutral-100" />;

  const lvl = levelFor(state.xp);
  const todayXp = state.days[dateKey(now)]?.xp ?? 0;
  const w = moduleStats(state, "writing");
  const s = moduleStats(state, "speaking");
  const c = moduleStats(state, "c1");
  const due = dueCards(state, now);
  const week = lastNDays(state, now, 7);
  const maxXp = Math.max(30, ...week.map((d) => d.xp));
  const rec = recommendNext(state, now);
  const away = daysAway(state, now);
  const missions = missionsForDate(dateKey(now));
  const missionState = state.missions.date === dateKey(now) ? state.missions : { progress: {}, done: [] as string[] };
  const wItems = writingTopics.reduce((a, t) => a + t.items.length, 0);
  const sItems = speakingTopics.reduce((a, t) => a + t.items.length, 0);
  const idioms = speakingTopics.reduce((a, t) => a + t.idioms.length, 0);
  const cItems = c1Topics.reduce((a, t) => a + t.items.length, 0);
  const hour = now.getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <>
    <FloatingWords />
    <div className="relative z-10 space-y-6 [&_.card]:bg-white/85 [&_.card]:backdrop-blur-[2px]">
      {away !== null && away >= 3 ? (
        <div className="card border-neutral-300 bg-white">
          <div className="text-lg font-semibold">Welcome back, {state.name}! 👋</div>
          <p className="mt-1 text-sm text-muted">Great to see you. No catching up needed: one short session is all it takes to get going again.</p>
          <Link href="/just5" className="btn-speak mt-3">Start a 5-minute restart</Link>
        </div>
      ) : (
        <section className="relative overflow-hidden rounded-xl bg-brand-deep px-5 py-9 text-center text-white sm:px-10 sm:py-14">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_25%_20%,#0b1f9e_0%,transparent_70%),radial-gradient(55%_75%_at_60%_30%,#0061fe_0%,transparent_75%),radial-gradient(50%_70%_at_90%_80%,#1a7fc4_0%,transparent_75%),linear-gradient(180deg,#0040d8_0%,#0061fe_55%,#4f86c9_100%)]" />
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-white/70 px-3.5 py-1 text-xs font-semibold sm:text-sm">Level {lvl.index} · {lvl.name}</span>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">{greet}, {state.name}</h1>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/90 sm:text-base">One short session a day keeps the words fresh. Not feeling it? Start tiny.</p>
            <Link href="/just5" className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold transition hover:bg-white hover:text-brand sm:text-base">
              ⏱️ Just 5 Minutes <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card flex items-center gap-4">
          <ProgressRing value={todayXp / state.settings.dailyTargetXp}>
            <div>
              <div className="text-lg font-bold">{todayXp}</div>
              <div className="text-[10px] text-muted">/ {state.settings.dailyTargetXp} XP</div>
            </div>
          </ProgressRing>
          <div className="min-w-0 flex-1">
            <div className="label">Daily target</div>
            <div className="font-semibold">{todayXp >= state.settings.dailyTargetXp ? "Target reached 🎉" : `${state.settings.dailyTargetXp - todayXp} XP to go`}</div>
            <div className="mt-1 text-sm text-muted">🔥 {state.streak.current}-day streak · {state.streak.restDaysLeft} rest day{state.streak.restDaysLeft === 1 ? "" : "s"} left this week</div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-baseline justify-between">
            <div className="label">Level {lvl.index}</div>
            <div className="text-sm font-semibold">{state.xp} XP</div>
          </div>
          <div className="mt-1 font-semibold">{lvl.name}</div>
          <div className="mt-2"><Bar value={lvl.progress} /></div>
          <div className="mt-1 text-xs text-muted">{lvl.nextName ? `${lvl.xpForNext - lvl.xpIntoLevel} XP to ${lvl.nextName}` : "Top level reached"}</div>
        </div>
      </div>

      <div className="card border-brand-200">
        <div className="label text-brand">Recommended next</div>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-semibold">{rec.title}</div>
            <div className="text-sm text-muted">{rec.reason}</div>
          </div>
          <Link href={rec.href} className="btn-primary">Start</Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Link href="/writing" className="card group block border-brand-100 transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-2xl">🖋️</span>
            <span className="chip">IELTS Task 2</span>
          </div>
          <div className="mt-2 text-lg font-bold">Writing Vocabulary</div>
          <p className="text-sm text-muted">25 topics · {wItems} of 625 academic items available</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
            <div><div className="font-bold">{w.learned}</div><div className="text-xs text-muted">learned</div></div>
            <div><div className="font-bold">{w.mastered}</div><div className="text-xs text-muted">mastered</div></div>
            <div><div className="font-bold">{w.due}</div><div className="text-xs text-muted">to review</div></div>
          </div>
          <div className="mt-3"><Bar value={wItems ? w.learned / wItems : 0} /></div>
        </Link>
        <Link href="/speaking" className="card group block border-neutral-200 transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-2xl">🎙️</span>
            <span className="chip">IELTS Parts 1–3</span>
          </div>
          <div className="mt-2 text-lg font-bold">Speaking Vocabulary</div>
          <p className="text-sm text-muted">25 topics · {sItems} of 625 phrases · {idioms} of 125+ idioms available</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
            <div><div className="font-bold">{s.learned}</div><div className="text-xs text-muted">learned</div></div>
            <div><div className="font-bold">{s.mastered}</div><div className="text-xs text-muted">mastered</div></div>
            <div><div className="font-bold">{s.due}</div><div className="text-xs text-muted">to review</div></div>
          </div>
          <div className="mt-3"><Bar value={sItems + idioms ? s.learned / (sItems + idioms) : 0} color="bg-speak" /></div>
        </Link>
        <Link href="/c1" className="card group block border-c1/20 transition hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-2xl">🚀</span>
            <span className="chip">Advanced</span>
          </div>
          <div className="mt-2 text-lg font-bold">C1 Vocabulary</div>
          <p className="text-sm text-muted">25 topics · {cItems} of 625 C1 words available</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
            <div><div className="font-bold">{c.learned}</div><div className="text-xs text-muted">learned</div></div>
            <div><div className="font-bold">{c.mastered}</div><div className="text-xs text-muted">mastered</div></div>
            <div><div className="font-bold">{c.due}</div><div className="text-xs text-muted">to review</div></div>
          </div>
          <div className="mt-3"><Bar value={cItems ? c.learned / cItems : 0} color="bg-c1" /></div>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <div className="flex items-center justify-between">
            <div className="label">Today&apos;s missions</div>
            <span className="text-xs text-muted">{missionState.done.length}/3 done</span>
          </div>
          <ul className="mt-3 space-y-3">
            {missions.map((m) => {
              const p = Math.min(m.target, (missionState.progress as Record<string, number>)[m.metric] ?? 0);
              const done = missionState.done.includes(m.slug);
              return (
                <li key={m.slug}>
                  <div className="flex items-center justify-between text-sm">
                    <span className={done ? "text-muted line-through" : ""}>{done ? "✅" : "◻️"} {m.text}</span>
                    <span className="text-xs text-muted">+{m.xp} XP</span>
                  </div>
                  <div className="mt-1"><Bar value={p / m.target} color={done ? "bg-good" : "bg-brand"} /></div>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 rounded-lg bg-lime-50 p-3 text-sm">
            <span className="font-semibold">Weekly challenge:</span> {WEEKLY_CHALLENGE.text} ({state.weekly.days.length}/{WEEKLY_CHALLENGE.target}) {state.weekly.done ? "✅" : `· +${WEEKLY_CHALLENGE.xp} XP`}
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div className="label">This week</div>
            <span className="text-xs text-muted">{week.reduce((a, d) => a + d.xp, 0)} XP</span>
          </div>
          <div className="mt-4 flex h-32 items-end gap-2">
            {week.map((d) => (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                <div className="text-[10px] text-muted">{d.xp || ""}</div>
                <div className={`w-full rounded-t-md ${d.date === dateKey(now) ? "bg-brand" : "bg-brand-200"}`} style={{ height: `${Math.max(4, (d.xp / maxXp) * 100)}px` }} />
                <div className="text-[11px] text-muted">{d.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span>{due.length} item{due.length === 1 ? "" : "s"} need revision</span>
            <Link href="/revision" className="font-semibold text-brand">Review →</Link>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="label">Recent activity</div>
        {state.activity.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Nothing yet. Your first activity will show up here.</p>
        ) : (
          <ul className="mt-2 divide-y divide-line text-sm">
            {state.activity.slice(0, 5).map((a) => (
              <li key={a.at} className="flex items-center justify-between py-2">
                <span>{a.module === "writing" ? "🖋️" : a.module === "speaking" ? "🎙️" : a.module === "c1" ? "🚀" : "🎯"} {a.title}</span>
                <span className="text-muted">{a.total ? `${a.correct}/${a.total} · ` : ""}{new Date(a.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
    </>
  );
}
