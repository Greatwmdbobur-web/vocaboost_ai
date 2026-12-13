"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/data/store";
import { DEFAULT_SRS } from "@/lib/engine/srs";
import { getSupabase, supabaseConfigured } from "@/lib/data/supabase";
import { PageHeader } from "@/components/ui";

export default function SettingsPage() {
  const { state, update, reset, mode } = useStore();
  const [confirm, setConfirm] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const [joinMsg, setJoinMsg] = useState<string | null>(null);
  const join = async () => {
    const sb = await getSupabase();
    if (!sb) return;
    const { error } = await sb.rpc("join_class", { code: joinCode });
    setJoinMsg(error ? "That code wasn't found. Check it with your teacher." : "You joined the class. Your teacher can now see your progress.");
  };
  const set = (patch: Partial<typeof state.settings>) => update((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <PageHeader title="Settings" />
      <div className="card space-y-4 lg:hidden">
        <div className="label">More pages</div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[["/quiz", "🎯 Quizzes"], ["/notebook", "📒 Notebook"], ["/progress", "🏆 Progress"], ["/teacher", "👩‍🏫 Teacher"], ["/content", "📊 Content tracker"], ["/just5", "⏱️ Just 5 Minutes"]].map(([h, l]) => <Link key={h} href={h} className="btn-ghost justify-start">{l}</Link>)}
        </div>
      </div>
      <div className="card space-y-4">
        <label className="block text-sm"><span className="label mb-1 block">Display name</span>
          <input className="input" defaultValue={state.name} maxLength={40} onBlur={(e) => update((s) => ({ ...s, name: e.target.value.trim() || "Learner" }))} />
        </label>
        <label className="block text-sm"><span className="label mb-1 block">Daily target: {state.settings.dailyTargetXp} XP</span>
          <input type="range" min={20} max={200} step={10} value={state.settings.dailyTargetXp} onChange={(e) => set({ dailyTargetXp: Number(e.target.value) })} className="w-full" />
          <span className="text-xs text-muted">About {Math.round(state.settings.dailyTargetXp / 10)} minutes a day. Pick something you can do even on a bad day.</span>
        </label>
        <div className="text-sm"><span className="label mb-1 block">Default accent</span>
          <div className="flex gap-2">{(["uk", "us"] as const).map((a) => <button key={a} onClick={() => set({ accent: a })} className={`option text-center ${state.settings.accent === a ? "border-brand bg-brand-50 font-semibold" : ""}`}>{a === "uk" ? "British" : "American"}</button>)}</div>
        </div>
        <div className="text-sm"><span className="label mb-1 block">Role (demo mode)</span>
          <div className="flex gap-2">{(["student", "teacher"] as const).map((r) => <button key={r} onClick={() => update((s) => ({ ...s, role: r }))} className={`option text-center capitalize ${state.role === r ? "border-brand bg-brand-50 font-semibold" : ""}`}>{r}</button>)}</div>
        </div>
      </div>
      <div className="card space-y-3 text-sm">
        <div className="label">Revision scheduler</div>
        <p className="text-muted">First intervals {state.settings.srs.firstIntervals.join(" and ")} days, starting ease {state.settings.srs.initialEase}, forgotten items return after {state.settings.srs.relearnMinutes} minutes, maximum interval {state.settings.srs.maxIntervalDays} days.</p>
        <label className="block"><span className="label mb-1 block">Maximum interval: {state.settings.srs.maxIntervalDays} days</span>
          <input type="range" min={30} max={365} step={15} value={state.settings.srs.maxIntervalDays} onChange={(e) => set({ srs: { ...state.settings.srs, maxIntervalDays: Number(e.target.value) } })} className="w-full" />
        </label>
        <button className="btn-ghost" onClick={() => set({ srs: DEFAULT_SRS })}>Restore defaults</button>
      </div>
      {mode === "supabase" && (
        <form className="card space-y-2 text-sm" onSubmit={(e) => { e.preventDefault(); join(); }}>
          <div className="label">Join a class</div>
          <div className="flex gap-2"><input className="input" placeholder="Class code from your teacher" value={joinCode} onChange={(e) => setJoinCode(e.target.value)} maxLength={8} /><button className="btn-primary shrink-0">Join</button></div>
          {joinMsg && <p className="text-muted">{joinMsg}</p>}
          <p className="text-xs text-muted">Joining shares your progress (not your notebook notes) with that teacher.</p>
        </form>
      )}
      <div className="card space-y-2 text-sm">
        <div className="label">Account and data</div>
        <p>{mode === "demo" ? "Demo mode: your progress is stored only in this browser." : "Signed in: progress is synced to your account."}</p>
        {supabaseConfigured() ? <Link href="/login" className="btn-ghost">{mode === "demo" ? "Sign in to sync" : "Account"}</Link> : <p className="text-muted">Accounts become available once the administrator connects Supabase.</p>}
        <p className="text-muted">We store only what's needed for learning: your name, answers, progress and notebook. AI requests have emails and phone numbers removed before they leave the server.</p>
        {confirm ? (
          <div className="flex gap-2"><button className="btn-ghost border-red-300 text-red-600" onClick={() => { reset(); setConfirm(false); }}>Yes, delete my local progress</button><button className="btn-ghost" onClick={() => setConfirm(false)}>Cancel</button></div>
        ) : (
          <button className="btn-ghost" onClick={() => setConfirm(true)}>Reset progress on this device</button>
        )}
      </div>
    </div>
  );
}
