import type { WritingTopicContent } from "../types";
import { content as argumentPersuasion } from "./01-argument-persuasion";
import { content as causeEffect } from "./02-cause-effect";
import { content as changeDevelopment } from "./03-change-development";
import { content as certaintyDoubt } from "./04-certainty-doubt";
import { content as evaluationCriticism } from "./05-evaluation-criticism";

/** C1 topic content by slug. Topics without an entry show as "in preparation". */
export const C1_CONTENT: Record<string, WritingTopicContent> = {
  "argument-persuasion": argumentPersuasion,
  "cause-effect": causeEffect,
  "change-development": changeDevelopment,
  "certainty-doubt": certaintyDoubt,
  "evaluation-criticism": evaluationCriticism,
};
