import type { WritingTopicContent } from "../types";
import { content as education } from "./01-education";
import { content as technologyAi } from "./02-technology-ai";
import { content as environmentClimate } from "./03-environment-climate";
import { content as workEmployment } from "./04-work-employment";
import { content as businessEntrepreneurship } from "./05-business-entrepreneurship";

/** Topic slug -> content. A topic appears here only once its items are written. */
export const WRITING_CONTENT: Record<string, WritingTopicContent> = {
  education,
  "technology-ai": technologyAi,
  "environment-climate": environmentClimate,
  "work-employment": workEmployment,
  "business-entrepreneurship": businessEntrepreneurship,
};
