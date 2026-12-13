"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { initialState, type LearnerState } from "../engine/state";
import { LocalRepository } from "./local";
import type { Repository } from "./repository";
import { getSupabaseRepository, supabaseConfigured } from "./supabase";

interface StoreValue {
  state: LearnerState;
  ready: boolean;
  mode: "demo" | "supabase";
  /** Apply a pure update. `now` is passed in so engine functions stay testable. */
  update: (fn: (s: LearnerState, now: Date) => LearnerState) => void;
  reset: () => void;
}

const Ctx = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LearnerState>(() => initialState(new Date(0)));
  const [ready, setReady] = useState(false);
  const repoRef = useRef<Repository | null>(null);
  const prevRef = useRef<LearnerState | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let repo: Repository = new LocalRepository();
      if (supabaseConfigured()) {
        const sb = await getSupabaseRepository();
        if (sb) repo = sb;
      }
      repoRef.current = repo;
      const loaded = await repo.load();
      if (cancelled) return;
      const s = loaded ?? initialState(new Date());
      prevRef.current = s;
      setState(s);
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!ready || !repoRef.current) return;
    const repo = repoRef.current;
    const flush = () => {
      const prev = prevRef.current;
      if (prev === state) return;
      prevRef.current = state; // diff is always against the last saved state
      void repo.save(state, prev);
    };
    // Browser storage is cheap: save immediately so a reload never loses progress.
    if (repo.mode === "demo") return flush();
    const t = setTimeout(flush, 400);
    window.addEventListener("pagehide", flush);
    return () => {
      clearTimeout(t);
      window.removeEventListener("pagehide", flush);
    };
  }, [state, ready]);

  const update = useCallback((fn: (s: LearnerState, now: Date) => LearnerState) => setState((s) => fn(s, new Date())), []);
  const reset = useCallback(() => {
    LocalRepository.clear();
    setState(initialState(new Date()));
  }, []);

  const value = useMemo(() => ({ state, ready, mode: repoRef.current?.mode ?? "demo", update, reset }), [state, ready, update, reset]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
