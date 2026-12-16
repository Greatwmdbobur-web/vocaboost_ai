"use client";
import { useEffect, useMemo, useState } from "react";
import { useStore } from "@/lib/data/store";
import { ACHIEVEMENTS, LEVELS, levelFor } from "@/lib/engine/gamification";
import { lastNDays, moduleStats } from "@/lib/engine/state";
import { getSupabase } from "@/lib/data/supabase";
import { PageHeader, Bar } from "@/components/ui";

export default function ProgressPage() {
  const { state, update, mode } = useStore();
  const now = useMemo(() => new Date(), []);
  const days = lastNDays(state, now, 28);
  const max = Math.max(30, ...days.map((d) => d.xp));
  const lvl = levelFor(state.xp);
  const w = moduleStats(state, "writing");
  const s = moduleStats(state, "speaking");
  const c1 = moduleStats(state, "c1");
  const [board, setBoard] = useState<{ display_name: string; xp: number }[] | null>(null);
  useEffect(() => {
    if (mode !== "supabase" || !state.settings.leaderboardOptIn) return;
    getSupabase().then((sb) => sb?.rpc("weekly_leaderboard").then(({ data }) => setBoard((data as { display_name: string; xp: number }[]) ?? [])));
  }, [mode, state.settings.leaderboardOptIn]);

  return (
    <div className="space-y-6">
      <PageHeader title="Progress & Achievements" subtitle={`Level ${lvl.index}: ${lvl.name} · ${state.xp} XP`} />
      <div className="card">
        <div className="label mb-3">Last 4 weeks (XP per day)</div>
        <div className="flex h-36 items-end gap-1">
          {days.map((d) => (
            <div key={d.date} className="flex-1" title={`${d.date}: ${d.xp} XP`}>
              <div className="w-full rounded-t bg-brand" style={{ height: `${Math.max(2, (d.xp / max) * 130)}px`, opacity: d.xp ? 1 : 0.25 }} />
            </div>
          ))}
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-muted"><span>4 weeks ago</span><span>Today</span></div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[{ n: "Writing", st: w, c: "bg-write" }, { n: "Speaking", st: s, c: "bg-speak" }, { n: "C1 Vocabulary", st: c1, c: "bg-c1" }].map(({ n, st, c }) => (
          <div key={n} className="card">
            <div className="font-semibold">{n}</div>
            <div className="mt-2 grid grid-cols-4 gap-2 text-center text-sm">
              <div><div className="font-bold">{st.seen}</div><div className="text-xs text-muted">seen</div></div>
              <div><div className="font-bold">{st.learned}</div><div className="text-xs text-muted">learned</div></div>
              <div><div className="font-bold">{st.mastered}</div><div className="text-xs text-muted">mastered</div></div>
              <div><div className="font-bold">{st.accuracy ?? "–"}{st.accuracy !== null && "%"}</div><div className="text-xs text-muted">accuracy</div></div>
            </div>
            <div className="mt-3"><Bar value={st.seen ? st.mastered / st.seen : 0} color={c} /></div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="label mb-3">Personal records</div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div><div className="text-2xl font-bold">{state.records.longestStreak}</div><div className="text-xs text-muted">longest streak (days)</div></div>
          <div><div className="text-2xl font-bold">{state.records.bestDayXp}</div><div className="text-xs text-muted">best day (XP)</div></div>
          <div><div className="text-2xl font-bold">{state.records.bestQuizPct}%</div><div className="text-xs text-muted">best quiz score</div></div>
        </div>
      </div>
      <div className="card">
        <div className="label mb-3">Badges · {Object.keys(state.achievements).length}/{ACHIEVEMENTS.length}</div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a) => {
            const got = state.achievements[a.slug];
            return (
              <div key={a.slug} className={`rounded-xl border p-3 text-center ${got ? "border-amber-200 bg-amber-50" : "border-line opacity-55"}`}>
                <div className={`text-3xl ${got ? "" : "grayscale"}`}>{a.icon}</div>
                <div className="mt-1 text-sm font-semibold">{a.name}</div>
                <div className="text-xs text-muted">{a.description}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="card">
        <div className="label mb-2">Levels</div>
        <ol className="grid gap-1 text-sm sm:grid-cols-2">
          {LEVELS.map((l, i) => <li key={l.name} className={i + 1 === lvl.index ? "font-semibold text-brand" : i + 1 < lvl.index ? "text-muted line-through" : ""}>{i + 1}. {l.name} · {l.xp} XP</li>)}
        </ol>
      </div>
      <div className="card space-y-2">
        <div className="label">Weekly leaderboard</div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={state.settings.leaderboardOptIn} onChange={(e) => update((st) => ({ ...st, settings: { ...st.settings, leaderboardOptIn: e.target.checked } }))} /> Show me on the leaderboard (off by default)</label>
        {mode === "demo" ? (
          <p className="text-sm text-muted">Leaderboards compare learners across accounts, so they appear once the app is connected to a database and you sign in. In demo mode only your own records are shown.</p>
        ) : !state.settings.leaderboardOptIn ? (
          <p className="text-sm text-muted">You are not on the leaderboard. Your progress stays private.</p>
        ) : (
          <ol className="text-sm">{(board ?? []).map((b, i) => <li key={i} className="flex justify-between border-b border-line py-1"><span>{i + 1}. {b.display_name}</span><span>{b.xp} XP</span></li>)}</ol>
        )}
      </div>
    </div>
  );
}
