import type { SpeakingTopicContent } from "../types";
import { content as introduction } from "./01-introduction";
import { content as family } from "./02-family";
import { content as friends } from "./03-friends";
import { content as hobbies } from "./04-hobbies";
import { content as education } from "./05-education";
import { content as work } from "./06-work";
import { content as dailyRoutine } from "./07-daily-routine";
import { content as food } from "./08-food";
import { content as travel } from "./09-travel";
import { content as technology } from "./10-technology";
import { content as socialMedia } from "./11-social-media";
import { content as healthFitness } from "./12-health-fitness";
import { content as sports } from "./13-sports";
import { content as shopping } from "./14-shopping";
import { content as money } from "./15-money";
import { content as entertainment } from "./16-entertainment";
import { content as musicArt } from "./17-music-art";
import { content as books } from "./18-books";
import { content as environment } from "./19-environment";
import { content as cities } from "./20-cities";
import { content as transport } from "./21-transport";
import { content as weather } from "./22-weather";
import { content as childhood } from "./23-childhood";
import { content as futurePlans } from "./24-future-plans";
import { content as society } from "./25-society";

/** Topic slug -> content. A topic appears here only once its items are written. */
export const SPEAKING_CONTENT: Record<string, SpeakingTopicContent> = {
  introduction,
  family,
  friends,
  hobbies,
  education,
  work,
  "daily-routine": dailyRoutine,
  food,
  travel,
  technology,
  "social-media": socialMedia,
  "health-fitness": healthFitness,
  sports,
  shopping,
  money,
  entertainment,
  "music-art": musicArt,
  books,
  environment,
  cities,
  transport,
  weather,
  childhood,
  "future-plans": futurePlans,
  society,
};
