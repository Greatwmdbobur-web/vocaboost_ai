"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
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

function NavItem({ href, label, icon, on }: { href: string; label: string; icon: string; on: boolean }) {
  return (
    <Link
      href={href}
      aria-current={on ? "page" : undefined}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${on ? "bg-brand-50 font-semibold text-brand" : "font-medium text-ink/80 hover:bg-canvas hover:text-ink"}`}
    >
      <span aria-hidden className="text-base">{icon}</span>
      {label}
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { state, mode, ready } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const lvl = levelFor(state.xp);

  useEffect(() => setMenuOpen(false), [path]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const statusBox = (
    <div className="rounded-xl border border-line bg-canvas p-3 text-xs text-muted">
      {ready && (
        <>
          <div className="font-semibold text-ink">{lvl.name}</div>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-lime px-1.5 py-0.5 font-bold text-ink">{state.xp} XP</span>
            <span>🔥 {state.streak.current} day streak</span>
          </div>
        </>
      )}
      <div className="mt-2">{mode === "demo" ? "Demo mode: progress is saved in this browser." : "Synced with your account."}</div>
    </div>
  );

  return (
    <div className="min-h-dvh lg:pl-64">
      {path === "/" && (
        <div className="relative z-20 bg-lime px-4 py-2 text-center text-xs font-semibold text-brand-deep sm:text-sm">
          <span aria-hidden>⚡ </span>Learn Less Boring. Remember More. Speak Better. Write Smarter.
        </div>
      )}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col overflow-y-auto border-r border-line bg-white px-4 py-5 lg:flex">
        <Link href="/" className="px-2"><Logo /></Link>
        <nav className="mt-6 flex flex-col gap-1">
          {NAV.map((n) => <NavItem key={n.href} {...n} on={active(n.href)} />)}
          <div className="label mt-5 px-3 pb-1">More</div>
          {MORE.map((n) => <NavItem key={n.href} {...n} on={active(n.href)} />)}
        </nav>
        <div className="mt-auto pt-4">{statusBox}</div>
      </aside>

      <header className="sticky top-0 z-30 border-b border-line bg-white lg:hidden">
        <div className="flex items-center justify-between gap-2 px-4 py-2.5">
          <Link href="/" aria-label="VocaBoost AI home"><Logo size={30} /></Link>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex h-8 items-center rounded-md bg-lime px-2 text-xs font-bold text-ink">🔥 {ready ? state.streak.current : 0}</span>
            <span className="inline-flex h-8 items-center rounded-md bg-brand-50 px-2 text-xs font-bold text-brand">{ready ? state.xp : 0} XP</span>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-lg bg-brand text-white transition hover:bg-brand-dark active:scale-95"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-black/40" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[min(20rem,86vw)] flex-col overflow-y-auto bg-white px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <Logo size={28} />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-lg bg-canvas text-lg">✕</button>
            </div>
            <nav className="mt-5 flex flex-col gap-1">
              {NAV.map((n) => <NavItem key={n.href} {...n} on={active(n.href)} />)}
              <div className="label mt-4 px-3 pb-1">More</div>
              {MORE.map((n) => <NavItem key={n.href} {...n} on={active(n.href)} />)}
            </nav>
            <div className="mt-5">{statusBox}</div>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-5xl px-4 pb-28 pt-5 lg:px-8 lg:pb-12 lg:pt-8">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-6 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        {NAV.filter((n) => MOBILE.includes(n.href)).map((n) => {
          const on = active(n.href);
          return (
            <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined} className={`flex flex-col items-center gap-0.5 pb-2 pt-1.5 text-[11px] font-semibold ${on ? "text-brand" : "text-neutral-500"}`}>
              <span className={`grid h-8 w-11 place-items-center rounded-lg text-lg transition ${on ? "bg-brand-50" : ""}`} aria-hidden>{n.icon}</span>
              {n.href === "/c1" ? "C1" : n.href === "/coach" ? "Coach" : n.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
