"use client";
import type { SupabaseClient } from "@supabase/supabase-js";
import { initialState, type LearnerState } from "../engine/state";
import type { Repository } from "./repository";

export const supabaseConfigured = () => !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

let client: SupabaseClient | null = null;
export async function getSupabase(): Promise<SupabaseClient | null> {
  if (!supabaseConfigured()) return null;
  if (!client) {
    const { createClient } = await import("@supabase/supabase-js");
    client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  }
  return client;
}

/** Returns a repository only when a user is signed in; otherwise the app stays in demo mode. */
export async function getSupabaseRepository(): Promise<Repository | null> {
  const sb = await getSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  if (!data.user) return null;
  return new SupabaseRepository(sb, data.user.id);
}

type Row = Record<string, unknown>;

export class SupabaseRepository implements Repository {
  mode = "supabase" as const;
  constructor(private sb: SupabaseClient, private uid: string) {}

  async load(): Promise<LearnerState | null> {
    const sb = this.sb;
    const uid = this.uid;
    const [prof, sp, progress, days, notebook, ach, sessions, feedback] = await Promise.all([
      sb.from("profiles").select("*").eq("id", uid).single(),
      sb.from("student_profiles").select("*").eq("user_id", uid).single(),
      sb.from("student_progress").select("*").eq("student_id", uid),
      sb.from("student_daily_stats").select("*").eq("student_id", uid).gte("day", new Date(Date.now() - 60 * 86_400_000).toISOString().slice(0, 10)),
      sb.from("saved_vocabulary").select("*").eq("student_id", uid).order("saved_at", { ascending: false }),
      sb.from("student_achievements").select("*").eq("student_id", uid),
      sb.from("learning_sessions").select("*").eq("student_id", uid).order("completed_at", { ascending: false }).limit(30),
      sb.from("ai_feedback").select("*").eq("student_id", uid).order("created_at", { ascending: false }).limit(20),
    ]);
    if (prof.error || sp.error) return null;
    const p = prof.data as Row;
    const s = sp.data as Row;
    const base = initialState(new Date());
    const st: LearnerState = {
      ...base,
      name: String(p.display_name),
      role: p.role === "teacher" ? "teacher" : "student",
      createdAt: String(p.created_at),
      xp: Number(s.xp),
      streak: { current: Number(s.streak_current), best: Number(s.streak_best), lastDate: (s.streak_last_date as string) ?? null, restDaysLeft: Number(s.rest_days_left), restWeek: (s.rest_week as string) ?? base.streak.restWeek },
      counters: { ...base.counters, ...(s.counters as object) },
      missions: { ...base.missions, ...(s.missions as object) },
      weekly: { ...base.weekly, ...(s.weekly as object) },
      records: { ...base.records, ...(s.records as object) },
      lists: (s.lists as string[]) ?? base.lists,
      settings: { ...base.settings, ...(s.settings as object), dailyTargetXp: Number(s.daily_target_xp), leaderboardOptIn: Boolean(s.leaderboard_opt_in) },
      cards: Object.fromEntries(
        ((progress.data ?? []) as Row[]).map((r) => [
          r.item_key as string,
          { key: r.item_key as string, ease: Number(r.ease), intervalDays: Number(r.interval_days), reps: Number(r.reps), lapses: Number(r.lapses), correct: Number(r.correct), wrong: Number(r.wrong), due: String(r.due_at), lastSeen: String(r.last_seen_at), status: r.status as "new" },
        ]),
      ),
      days: Object.fromEntries(((days.data ?? []) as Row[]).map((r) => [String(r.day), { xp: Number(r.xp), writing: Number(r.writing_answers), speaking: Number(r.speaking_answers), c1: Number(r.c1_answers ?? 0), sessions: Number(r.sessions) }])),
      notebook: ((notebook.data ?? []) as Row[]).map((r) => ({ id: String(r.id), itemKey: (r.item_key as string) ?? undefined, term: String(r.term), module: r.module as "writing", kind: r.kind as "writing", meaning: (r.meaning as string) ?? undefined, note: String(r.note), difficult: Boolean(r.difficult), lists: (r.lists as string[]) ?? [], savedAt: String(r.saved_at) })),
      achievements: Object.fromEntries(((ach.data ?? []) as Row[]).map((r) => [String(r.achievement_slug), String(r.earned_at)])),
      activity: ((sessions.data ?? []) as Row[]).map((r) => ({ at: String(r.completed_at), module: r.module as "writing", title: String(r.activity), correct: Number(r.correct), total: Number(r.total), xp: Number(r.xp) })),
      feedback: ((feedback.data ?? []) as Row[]).map((r) => ({ at: String(r.created_at), activity: r.activity as "use-it", target: String(r.target), input: String(r.input_text), summary: String(r.summary) })),
    };
    return st;
  }

  async save(s: LearnerState, prev: LearnerState | null): Promise<void> {
    const sb = this.sb;
    const uid = this.uid;
    const ops: PromiseLike<unknown>[] = [];
    ops.push(
      sb.from("student_profiles").update({
        xp: s.xp,
        streak_current: s.streak.current,
        streak_best: s.streak.best,
        streak_last_date: s.streak.lastDate,
        rest_days_left: s.streak.restDaysLeft,
        rest_week: s.streak.restWeek,
        daily_target_xp: s.settings.dailyTargetXp,
        leaderboard_opt_in: s.settings.leaderboardOptIn,
        settings: { accent: s.settings.accent, srs: s.settings.srs },
        counters: s.counters,
        missions: s.missions,
        weekly: s.weekly,
        records: s.records,
        lists: s.lists,
        updated_at: new Date().toISOString(),
      }).eq("user_id", uid),
    );
    if (prev && prev.name !== s.name) ops.push(sb.from("profiles").update({ display_name: s.name }).eq("id", uid));
    const changedCards = Object.values(s.cards).filter((c) => prev?.cards[c.key] !== c);
    if (changedCards.length)
      ops.push(sb.from("student_progress").upsert(changedCards.map((c) => ({ student_id: uid, item_key: c.key, ease: c.ease, interval_days: c.intervalDays, reps: c.reps, lapses: c.lapses, correct: c.correct, wrong: c.wrong, due_at: c.due, last_seen_at: c.lastSeen, status: c.status }))));
    const changedDays = Object.entries(s.days).filter(([k, v]) => prev?.days[k] !== v);
    if (changedDays.length)
      ops.push(sb.from("student_daily_stats").upsert(changedDays.map(([day, v]) => ({ student_id: uid, day, xp: v.xp, writing_answers: v.writing, speaking_answers: v.speaking, c1_answers: v.c1 ?? 0, sessions: v.sessions }))));
    const prevAct = new Set(prev?.activity.map((a) => a.at));
    const newAct = s.activity.filter((a) => !prevAct.has(a.at));
    if (prev && newAct.length)
      ops.push(sb.from("learning_sessions").insert(newAct.map((a) => ({ student_id: uid, module: a.module, activity: a.title, correct: a.correct, total: a.total, xp: a.xp, completed_at: a.at }))));
    const newAch = Object.entries(s.achievements).filter(([k]) => !prev?.achievements[k]);
    if (newAch.length) ops.push(sb.from("student_achievements").upsert(newAch.map(([slug, at]) => ({ student_id: uid, achievement_slug: slug, earned_at: at }))));
    const prevFb = new Set(prev?.feedback.map((f) => f.at));
    const newFb = s.feedback.filter((f) => !prevFb.has(f.at));
    if (prev && newFb.length) ops.push(sb.from("ai_feedback").insert(newFb.map((f) => ({ student_id: uid, activity: f.activity, target: f.target, input_text: f.input.slice(0, 2000), summary: f.summary, created_at: f.at }))));
    if (prev?.notebook !== s.notebook) {
      const keep = new Set(s.notebook.map((n) => n.id));
      const removed = (prev?.notebook ?? []).filter((n) => !keep.has(n.id)).map((n) => n.id);
      if (removed.length) ops.push(sb.from("saved_vocabulary").delete().eq("student_id", uid).in("id", removed));
      const changed = s.notebook.filter((n) => !prev?.notebook.includes(n));
      if (changed.length) ops.push(sb.from("saved_vocabulary").upsert(changed.map((n) => ({ id: n.id, student_id: uid, item_key: n.itemKey ?? null, term: n.term, module: n.module, kind: n.kind, meaning: n.meaning ?? null, note: n.note, difficult: n.difficult, lists: n.lists, saved_at: n.savedAt }))));
    }
    await Promise.all(ops);
  }
}
