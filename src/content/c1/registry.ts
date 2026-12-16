import type { WritingTopicContent } from "../types";
import { content as argumentPersuasion } from "./01-argument-persuasion";

/** C1 topic content by slug. Topics without an entry show as "in preparation". */
export const C1_CONTENT: Record<string, WritingTopicContent> = {
  "argument-persuasion": argumentPersuasion,
};
