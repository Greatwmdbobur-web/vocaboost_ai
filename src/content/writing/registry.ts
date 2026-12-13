import type { WritingTopicContent } from "../types";
import { content as education } from "./01-education";
import { content as technologyAi } from "./02-technology-ai";
import { content as environmentClimate } from "./03-environment-climate";
import { content as workEmployment } from "./04-work-employment";
import { content as businessEntrepreneurship } from "./05-business-entrepreneurship";
import { content as globalisationTrade } from "./06-globalisation-trade";
import { content as healthHealthcare } from "./07-health-healthcare";
import { content as scienceResearch } from "./08-science-research";
import { content as socialMedia } from "./09-social-media";
import { content as governmentPublicServices } from "./10-government-public-services";
import { content as crimePunishment } from "./11-crime-punishment";
import { content as povertyInequality } from "./12-poverty-inequality";
import { content as cultureTraditions } from "./13-culture-traditions";
import { content as urbanisation } from "./14-urbanisation";
import { content as transportInfrastructure } from "./15-transport-infrastructure";
import { content as tourismTravel } from "./16-tourism-travel";
import { content as familyRelationships } from "./17-family-relationships";
import { content as mediaAdvertising } from "./18-media-advertising";
import { content as consumerism } from "./19-consumerism";
import { content as foodAgriculture } from "./20-food-agriculture";
import { content as housing } from "./21-housing";
import { content as arts } from "./22-arts";
import { content as sports } from "./23-sports";
import { content as population } from "./24-population";
import { content as globalChallenges } from "./25-global-challenges";

/** Topic slug -> content. A topic appears here only once its items are written. */
export const WRITING_CONTENT: Record<string, WritingTopicContent> = {
  education,
  "technology-ai": technologyAi,
  "environment-climate": environmentClimate,
  "work-employment": workEmployment,
  "business-entrepreneurship": businessEntrepreneurship,
  "globalisation-trade": globalisationTrade,
  "health-healthcare": healthHealthcare,
  "science-research": scienceResearch,
  "social-media": socialMedia,
  "government-public-services": governmentPublicServices,
  "crime-punishment": crimePunishment,
  "poverty-inequality": povertyInequality,
  "culture-traditions": cultureTraditions,
  urbanisation,
  "transport-infrastructure": transportInfrastructure,
  "tourism-travel": tourismTravel,
  "family-relationships": familyRelationships,
  "media-advertising": mediaAdvertising,
  consumerism,
  "food-agriculture": foodAgriculture,
  housing,
  arts,
  sports,
  population,
  "global-challenges": globalChallenges,
};
