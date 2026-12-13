import type { LearnerState } from "../engine/state";
import type { Repository } from "./repository";

const KEY = "vocaboost:v2";

export class LocalRepository implements Repository {
  mode = "demo" as const;
  async load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const s = JSON.parse(raw) as LearnerState;
      return s.version === 2 ? s : null;
    } catch {
      return null;
    }
  }
  async save(state: LearnerState) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }
  static clear() {
    localStorage.removeItem(KEY);
  }
}
