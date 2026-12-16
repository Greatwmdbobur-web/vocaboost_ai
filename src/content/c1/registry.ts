import type { WritingTopicContent } from "../types";
import { content as argumentPersuasion } from "./01-argument-persuasion";
import { content as causeEffect } from "./02-cause-effect";
import { content as changeDevelopment } from "./03-change-development";
import { content as certaintyDoubt } from "./04-certainty-doubt";
import { content as evaluationCriticism } from "./05-evaluation-criticism";
import { content as emotionsAttitudes } from "./06-emotions-attitudes";
import { content as characterPersonality } from "./07-character-personality";
import { content as communicationDiscourse } from "./08-communication-discourse";
import { content as conflictResolution } from "./09-conflict-resolution";
import { content as powerInfluence } from "./10-power-influence";
import { content as decisionsRisk } from "./11-decisions-risk";
import { content as successFailure } from "./12-success-failure";
import { content as timeSequence } from "./13-time-sequence";
import { content as quantityDegree } from "./14-quantity-degree";
import { content as comparisonContrast } from "./15-comparison-contrast";
import { content as problemsSolutions } from "./16-problems-solutions";
import { content as ethicsMorality } from "./17-ethics-morality";
import { content as knowledgeLearning } from "./18-knowledge-learning";
import { content as thinkingPerception } from "./19-thinking-perception";
import { content as relationshipsBehaviour } from "./20-relationships-behaviour";
import { content as moneyEconomy } from "./21-money-economy";
import { content as lawRules } from "./22-law-rules";
import { content as natureScience } from "./23-nature-science";
import { content as mindWellbeing } from "./24-mind-wellbeing";
import { content as trendsData } from "./25-trends-data";

/** C1 topic content by slug. Topics without an entry show as "in preparation". */
export const C1_CONTENT: Record<string, WritingTopicContent> = {
  "argument-persuasion": argumentPersuasion,
  "cause-effect": causeEffect,
  "change-development": changeDevelopment,
  "certainty-doubt": certaintyDoubt,
  "evaluation-criticism": evaluationCriticism,
  "emotions-attitudes": emotionsAttitudes,
  "character-personality": characterPersonality,
  "communication-discourse": communicationDiscourse,
  "conflict-resolution": conflictResolution,
  "power-influence": powerInfluence,
  "decisions-risk": decisionsRisk,
  "success-failure": successFailure,
  "time-sequence": timeSequence,
  "quantity-degree": quantityDegree,
  "comparison-contrast": comparisonContrast,
  "problems-solutions": problemsSolutions,
  "ethics-morality": ethicsMorality,
  "knowledge-learning": knowledgeLearning,
  "thinking-perception": thinkingPerception,
  "relationships-behaviour": relationshipsBehaviour,
  "money-economy": moneyEconomy,
  "law-rules": lawRules,
  "nature-science": natureScience,
  "mind-wellbeing": mindWellbeing,
  "trends-data": trendsData,
};
