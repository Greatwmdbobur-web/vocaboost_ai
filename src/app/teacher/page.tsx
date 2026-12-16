"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { c1Topics, getLearnItem, speakingTopics, writingTopics } from "@/content";
import { moduleOfKey, type Module } from "@/content/types";
import { useStore } from "@/lib/data/store";
import { getSupabase } from "@/lib/data/supabase";
import type { Card } from "@/lib/engine/srs";
import { PageHeader, Empty, Bar } from "@/components/ui";

interface StudentReport {
  id: string;
  name: string;
  xp: number;
  lastActive: string | null;
  cards: Card[];
}
interface ClassView {
  id: string;
  name: string;
  joinCode: string;
  writingTopics: string[];
  speakingTopics: string[];
  c1Topics: string[];
  students: StudentReport[];
}

const code = () => Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");

const MODULE_NAME: Record<Module, string> = { writing: "Writing", speaking: "Speaking", c1: "C1" };
const TOPIC_FIELD = { writing: "writingTopics", speaking: "speakingTopics", c1: "c1Topics" } as const;
const TOPICS = { writing: writingTopics, speaking: speakingTopics, c1: c1Topics };
const ON_CLASS: Record<Module, string> = { writing: "border-write bg-brand-50 text-write", speaking: "border-speak bg-neutral-100 text-neutral-800", c1: "border-c1 bg-c1-50 text-c1" };

function summarise(cards: Card[], module: Module) {
  const cs = cards.filter((c) => moduleOfKey(c.key) === module);
  const correct = cs.reduce((a, c) => a + c.correct, 0);
  const wrong = cs.reduce((a, c) => a + c.wrong, 0);
  return { learned: cs.filter((c) => c.correct > 0).length, mastered: cs.filter((c) => c.status === "mastered").length, accuracy: correct + wrong ? Math.round((100 * correct) / (correct + wrong)) : null };
}

export default function TeacherPage() {
  const { state, update, mode } = useStore();
  const [classes, setClasses] = useState<ClassView[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (mode === "demo") {
      const me: StudentReport = { id: "local", name: `${state.name} (this device)`, xp: state.xp, lastActive: state.streak.lastDate, cards: Object.values(state.cards) };
      setClasses(state.classes.map((c) => ({ ...c, c1Topics: c.c1Topics ?? [], students: [me] })));
      return;
    }
    const sb = await getSupabase();
    if (!sb) return;
    const { data: cls, error } = await sb.from("classes").select("id, name, join_code, class_assignments(module, topic_slug), class_members(student_id)");
    if (error) return setErr(error.message);
    const ids = [...new Set((cls ?? []).flatMap((c) => (c.class_members as { student_id: string }[]).map((m) => m.student_id)))];
    const [profiles, sps, progress] = ids.length
      ? await Promise.all([sb.from("profiles").select("id, display_name").in("id", ids), sb.from("student_profiles").select("user_id, xp, streak_last_date").in("user_id", ids), sb.from("student_progress").select("*").in("student_id", ids)])
      : [{ data: [] }, { data: [] }, { data: [] }];
    const prog = (progress.data ?? []) as Record<string, unknown>[];
    setClasses(
      (cls ?? []).map((c) => ({
        id: c.id as string,
        name: c.name as string,
        joinCode: c.join_code as string,
        writingTopics: (c.class_assignments as { module: string; topic_slug: string }[]).filter((a) => a.module === "writing").map((a) => a.topic_slug),
        speakingTopics: (c.class_assignments as { module: string; topic_slug: string }[]).filter((a) => a.module === "speaking").map((a) => a.topic_slug),
        c1Topics: (c.class_assignments as { module: string; topic_slug: string }[]).filter((a) => a.module === "c1").map((a) => a.topic_slug),
        students: (c.class_members as { student_id: string }[]).map((m) => {
          const p = (profiles.data ?? []).find((x: { id: string }) => x.id === m.student_id) as { display_name: string } | undefined;
          const sp = (sps.data ?? []).find((x: { user_id: string }) => x.user_id === m.student_id) as { xp: number; streak_last_date: string | null } | undefined;
          return {
            id: m.student_id,
            name: p?.display_name ?? "Student",
            xp: sp?.xp ?? 0,
            lastActive: sp?.streak_last_date ?? null,
            cards: prog.filter((r) => r.student_id === m.student_id).map((r) => ({ key: r.item_key as string, ease: Number(r.ease), intervalDays: Number(r.interval_days), reps: Number(r.reps), lapses: Number(r.lapses), correct: Number(r.correct), wrong: Number(r.wrong), due: String(r.due_at), lastSeen: String(r.last_seen_at), status: r.status as Card["status"] })),
          };
        }),
      })),
    );
  }, [mode, state]);
  useEffect(() => void load(), [load]);

  const create = async () => {
    const n = name.trim().slice(0, 80);
    if (!n) return;
    setName("");
    if (mode === "demo") {
      update((s, now) => ({ ...s, classes: [...s.classes, { id: `cls-${now.getTime()}`, name: n, joinCode: code(), writingTopics: [], speakingTopics: [], c1Topics: [], createdAt: now.toISOString() }] }));
    } else {
      const sb = await getSupabase();
      const { data: u } = await sb!.auth.getUser();
      const { error } = await sb!.from("classes").insert({ name: n, teacher_id: u.user!.id });
      if (error) setErr(error.message.includes("row-level") ? "Only teacher accounts can create classes." : error.message);
      load();
    }
  };

  const toggleAssign = async (c: ClassView, module: Module, slug: string) => {
    const list = c[TOPIC_FIELD[module]];
    const on = list.includes(slug);
    if (mode === "demo") {
      update((s) => ({ ...s, classes: s.classes.map((x) => (x.id !== c.id ? x : { ...x, [TOPIC_FIELD[module]]: on ? list.filter((t) => t !== slug) : [...list, slug] })) }));
    } else {
      const sb = await getSupabase();
      if (on) await sb!.from("class_assignments").delete().match({ class_id: c.id, module, topic_slug: slug });
      else await sb!.from("class_assignments").insert({ class_id: c.id, module, topic_slug: slug });
      load();
    }
  };

  const cls = classes.find((c) => c.id === selected) ?? classes[0];
  const report = useMemo(() => {
    if (!cls) return null;
    const all = cls.students.flatMap((s) => s.cards);
    const byItem = new Map<string, { wrong: number; total: number }>();
    all.forEach((c) => {
      const v = byItem.get(c.key) ?? { wrong: 0, total: 0 };
      byItem.set(c.key, { wrong: v.wrong + c.wrong, total: v.total + c.wrong + c.correct });
    });
    const hardest = [...byItem.entries()].filter(([, v]) => v.wrong > 0).sort((a, b) => b[1].wrong - a[1].wrong).slice(0, 8);
    const week = Date.now() - 7 * 86_400_000;
    const support = cls.students.filter((s) => {
      const w = summarise(s.cards, "writing");
      const sp = summarise(s.cards, "speaking");
      const c1 = summarise(s.cards, "c1");
      const acc = [w.accuracy, sp.accuracy, c1.accuracy].filter((x) => x !== null) as number[];
      return (acc.length && Math.min(...acc) < 60) || !s.lastActive || Date.parse(s.lastActive) < week;
    });
    return { hardest, support };
  }, [cls]);

  const exportCsv = () => {
    if (!cls) return;
    const rows = [["student", "xp", "last_active", "writing_learned", "writing_mastered", "writing_accuracy", "speaking_learned", "speaking_mastered", "speaking_accuracy", "c1_learned", "c1_mastered", "c1_accuracy"]];
    cls.students.forEach((s) => {
      const w = summarise(s.cards, "writing");
      const sp = summarise(s.cards, "speaking");
      const c1 = summarise(s.cards, "c1");
      rows.push([s.name, String(s.xp), s.lastActive ?? "", String(w.learned), String(w.mastered), String(w.accuracy ?? ""), String(sp.learned), String(sp.mastered), String(sp.accuracy ?? ""), String(c1.learned), String(c1.mastered), String(c1.accuracy ?? "")]);
    });
    const blob = new Blob([rows.map((r) => r.map((x) => `"${x.replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${cls.name}-report.csv`;
    a.click();
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Teacher Dashboard" subtitle={mode === "demo" ? "Demo mode: classes are stored in this browser and show only the learner on this device. Connect Supabase for real classes with joined students." : "Your classes, assignments and student progress."} />
      {err && <p className="text-sm text-red-600">{err}</p>}
      <form className="card flex gap-2" onSubmit={(e) => { e.preventDefault(); create(); }}>
        <input className="input" placeholder="New class name, e.g. IELTS Group B" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn-primary shrink-0">Create class</button>
      </form>
      {classes.length === 0 ? (
        <Empty title="No classes yet">Create a class, share its join code with students, then assign Writing and Speaking topics.</Empty>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {classes.map((c) => <button key={c.id} onClick={() => setSelected(c.id)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${cls?.id === c.id ? "bg-ink text-white" : "bg-white ring-1 ring-line"}`}>{c.name}</button>)}
          </div>
          {cls && report && (
            <div className="space-y-4">
              <div className="card flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-lg font-bold">{cls.name}</div>
                  <div className="text-sm text-muted">Join code <span className="font-mono font-bold text-ink">{cls.joinCode}</span> · {cls.students.length} student{cls.students.length === 1 ? "" : "s"}</div>
                </div>
                <button className="btn-ghost" onClick={exportCsv}>Export report (CSV)</button>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {(["writing", "speaking", "c1"] as const).map((m) => (
                  <div key={m} className="card">
                    <div className="label mb-2">Assign {MODULE_NAME[m]} topics</div>
                    <div className="flex max-h-52 flex-wrap gap-1.5 overflow-y-auto">
                      {TOPICS[m].map((t) => {
                        const on = cls[TOPIC_FIELD[m]].includes(t.slug);
                        return <button key={t.slug} disabled={!t.items.length} onClick={() => toggleAssign(cls, m, t.slug)} className={`chip ${on ? ON_CLASS[m] : ""} disabled:opacity-40`}>{t.number}. {t.title}</button>;
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="card overflow-x-auto p-0">
                <table className="w-full text-sm">
                  <thead className="bg-neutral-50 text-left text-xs text-muted">
                    <tr><th className="px-3 py-2">Student</th><th className="px-3 py-2">XP</th><th className="px-3 py-2">Writing learned / accuracy</th><th className="px-3 py-2">Speaking learned / accuracy</th><th className="px-3 py-2">C1 learned / accuracy</th><th className="px-3 py-2">Last active</th></tr>
                  </thead>
                  <tbody>
                    {cls.students.map((s) => {
                      const w = summarise(s.cards, "writing");
                      const sp = summarise(s.cards, "speaking");
                      const c1 = summarise(s.cards, "c1");
                      return (
                        <tr key={s.id} className="border-t border-line">
                          <td className="px-3 py-2 font-medium">{s.name}</td>
                          <td className="px-3 py-2">{s.xp}</td>
                          <td className="px-3 py-2"><div className="flex items-center gap-2"><span className="w-16">{w.learned} · {w.accuracy ?? "–"}{w.accuracy !== null && "%"}</span><Bar value={(w.accuracy ?? 0) / 100} color="bg-write" /></div></td>
                          <td className="px-3 py-2"><div className="flex items-center gap-2"><span className="w-16">{sp.learned} · {sp.accuracy ?? "–"}{sp.accuracy !== null && "%"}</span><Bar value={(sp.accuracy ?? 0) / 100} color="bg-speak" /></div></td>
                          <td className="px-3 py-2"><div className="flex items-center gap-2"><span className="w-16">{c1.learned} · {c1.accuracy ?? "–"}{c1.accuracy !== null && "%"}</span><Bar value={(c1.accuracy ?? 0) / 100} color="bg-c1" /></div></td>
                          <td className="px-3 py-2 text-muted">{s.lastActive ?? "never"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="card">
                  <div className="label mb-2">Most difficult vocabulary</div>
                  {report.hardest.length === 0 ? <p className="text-sm text-muted">No mistakes recorded yet.</p> : (
                    <ul className="space-y-1 text-sm">{report.hardest.map(([k, v]) => <li key={k} className="flex justify-between"><span>{getLearnItem(k)?.term ?? k} <span className="text-xs text-muted">({MODULE_NAME[moduleOfKey(k)]})</span></span><span className="text-muted">{v.wrong} wrong of {v.total}</span></li>)}</ul>
                  )}
                </div>
                <div className="card">
                  <div className="label mb-2">Students who may need support</div>
                  {report.support.length === 0 ? <p className="text-sm text-muted">Everyone is active with accuracy of 60% or above.</p> : (
                    <ul className="space-y-1 text-sm">{report.support.map((s) => <li key={s.id}>{s.name}: suggest a Just 5 Minutes session and revision of their difficult items.</li>)}</ul>
                  )}
                  <p className="mt-2 text-xs text-muted">Flagged when accuracy is under 60% in any module or no activity for 7 days.</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
