import type { LearnerState } from "../engine/state";

/** Storage behind the learner state. Demo mode uses the browser; production uses Supabase. */
export interface Repository {
  mode: "demo" | "supabase";
  load(): Promise<LearnerState | null>;
  save(state: LearnerState, previous: LearnerState | null): Promise<void>;
}
