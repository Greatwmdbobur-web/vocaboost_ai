"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { useStore } from "@/lib/data/store";
import { levelFor } from "@/lib/engine/gamification";

const NAV = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/writing", label: "Writing", icon: "🖋️" },
  { href: "/speaking", label: "Speaking", icon: "🎙️" },
  { href: "/c1", label: "C1 Vocabulary", icon: "🚀" },
  { href: "/quiz", label: "Quizzes", icon: "🎯" },
  { href: "/revision", label: "Revision", icon: "🔁" },
  { href: "/notebook", label: "Notebook", icon: "📒" },
  { href: "/coach", label: "AI Coach", icon: "✨" },
  { href: "/progress", label: "Progress", icon: "🏆" },
];
const MORE = [
  { href: "/teacher", label: "Teacher", icon: "👩‍🏫" },
  { href: "/content", label: "Content tracker", icon: "📊" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];
const MOBILE = ["/", "/writing", "/speaking", "/c1", "/revision", "/coach"];

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { state, mode, ready } = useStore();
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const lvl = levelFor(state.xp);
  return (
    <div className="min-h-dvh lg:pl-64">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-line bg-white px-4 py-5 lg:flex">
        <Link href="/" className="px-2"><Logo /></Link>
        <nav className="mt-6 flex flex-col gap-0.5">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium ${active(n.href) ? "bg-brand-50 text-brand" : "text-neutral-600 hover:bg-neutral-50"}`}>
              <span aria-hidden>{n.icon}</span>
              {n.label}
            </Link>
          ))}
          <div className="label mt-5 px-3 pb-1">More</div>
          {MORE.map((n) => (
            <Link key={n.href} href={n.href} className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium ${active(n.href) ? "bg-brand-50 text-brand" : "text-neutral-600 hover:bg-neutral-50"}`}>
              <span aria-hidden>{n.icon}</span>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto rounded-xl bg-neutral-50 p-3 text-xs text-muted">
          {ready && (
            <>
              <div className="font-semibold text-ink">{lvl.name}</div>
              <div>{state.xp} XP · 🔥 {state.streak.current} day streak</div>
            </>
          )}
          <div className="mt-2">{mode === "demo" ? "Demo mode: progress is saved in this browser." : "Synced with your account."}</div>
        </div>
      </aside>

      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/"><Logo size={28} /></Link>
        <div className="flex items-center gap-2 text-sm">
          <span className="chip">🔥 {ready ? state.streak.current : 0}</span>
          <span className="chip">{ready ? state.xp : 0} XP</span>
          <Link href="/settings" className="chip" aria-label="More">☰</Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-28 pt-5 lg:px-8 lg:pb-12 lg:pt-8">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-6 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        {NAV.filter((n) => MOBILE.includes(n.href)).map((n) => (
          <Link key={n.href} href={n.href} className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${active(n.href) ? "text-brand" : "text-neutral-500"}`}>
            <span className="text-lg" aria-hidden>{n.icon}</span>
            {n.href === "/c1" ? "C1" : n.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
