import { c1Topics, contentTracker, speakingTopics, writingTopics, videosForTopic, ITEMS_PER_TOPIC } from "@/content";
import { PageHeader, StatusBadge } from "@/components/ui";

export const metadata = { title: "Content tracker" };

export default function ContentPage() {
  const rows = contentTracker(writingTopics, speakingTopics, (m, s) => videosForTopic(m, s).length, c1Topics);
  const w = rows.filter((r) => r.module === "writing");
  const s = rows.filter((r) => r.module === "speaking");
  const c = rows.filter((r) => r.module === "c1");
  const sum = (rs: typeof rows, f: (r: (typeof rows)[number]) => number) => rs.reduce((a, r) => a + f(r), 0);
  const tile = (label: string, value: string) => (
    <div className="card p-4"><div className="text-2xl font-bold">{value}</div><div className="text-xs text-muted">{label}</div></div>
  );
  const table = (rs: typeof rows, speaking: boolean) => (
    <div className="card overflow-x-auto p-0">
      <table className="w-full text-sm">
        <thead className="bg-neutral-50 text-left text-xs text-muted">
          <tr>
            <th className="px-3 py-2">#</th><th className="px-3 py-2">Topic</th><th className="px-3 py-2">Items</th>
            {speaking && <th className="px-3 py-2">Idioms</th>}
            <th className="px-3 py-2">Audio</th><th className="px-3 py-2">Video</th><th className="px-3 py-2">Quizzes</th><th className="px-3 py-2">Quality</th>
          </tr>
        </thead>
        <tbody>
          {rs.map((r) => (
            <tr key={r.slug} className="border-t border-line align-top">
              <td className="px-3 py-2 text-muted">{r.number}</td>
              <td className="px-3 py-2 font-medium">{r.title}{!r.checks.ok && r.items > 0 && <div className="mt-1 text-xs text-red-600">{r.checks.errors.slice(0, 3).join("; ")}</div>}</td>
              <td className="px-3 py-2">{r.items}/{ITEMS_PER_TOPIC}</td>
              {speaking && <td className="px-3 py-2">{r.idioms}/5+</td>}
              <td className="px-3 py-2">{r.audio === "synthetic" ? "TTS only" : "–"}</td>
              <td className="px-3 py-2">{r.videos ? r.videos : "–"}</td>
              <td className="px-3 py-2">{r.quizzesReady ? "✓" : "–"}</td>
              <td className="px-3 py-2"><StatusBadge status={r.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  return (
    <div className="space-y-6">
      <PageHeader title="Content completion tracker" subtitle="Computed live from the content files and automated checks. A topic counts as verified only after a named teacher reviews it." />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tile("Writing items (of 625)", String(sum(w, (r) => r.items)))}
        {tile("Speaking items (of 625)", String(sum(s, (r) => r.items)))}
        {tile("Idioms (of 125+)", String(sum(s, (r) => r.idioms ?? 0)))}
        {tile("C1 items (of 625)", String(sum(c, (r) => r.items)))}
        {tile("Topics reviewed (of 75)", String(rows.filter((r) => r.status === "reviewed").length))}
        {tile("Topics passing checks", String(rows.filter((r) => r.status === "checked" || r.status === "reviewed").length))}
        {tile("Licensed videos", String(sum(rows, (r) => r.videos)))}
        {tile("Recorded audio", "0 (browser TTS)")}
        {tile("Topics with quizzes", String(rows.filter((r) => r.quizzesReady).length))}
      </div>
      <h2 className="text-lg font-bold">Writing</h2>
      {table(w, false)}
      <h2 className="text-lg font-bold">Speaking</h2>
      {table(s, true)}
      <h2 className="text-lg font-bold">C1 Vocabulary</h2>
      {table(c, false)}
      <p className="text-xs text-muted">Checks: exactly 25 items, at least 5 idioms (Speaking), all fields present, IPA in slashes, valid CEFR, the item appears in its example, and no duplicates across topics. C1 items must be CEFR C1 and must not repeat any Writing or Speaking item. Translations, CEFR levels and naturalness still need a human reviewer.</p>
    </div>
  );
}
