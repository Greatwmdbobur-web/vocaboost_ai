/**
 * Rule-based sentence feedback used when no AI provider is configured.
 * It checks only what rules can check reliably and says so; it never pretends
 * to judge meaning or naturalness the way a model or teacher would.
 */
export type Rating = "good" | "needs work" | "incorrect" | "not checked";

export interface FeedbackCriterion {
  name: string;
  rating: Rating;
  comment: string;
}

export interface SentenceFeedback {
  source: "ai" | "rules";
  criteria: FeedbackCriterion[];
  improved?: string;
  summary: string;
  disclaimer?: string;
}

const INFORMAL = ["gonna", "wanna", "gotta", "kinda", "stuff", "a lot of", "lots of", "things", "get", "got", "really", "very very", "ok", "okay", "kids", "huge", "awesome", "cool"];
const CONTRACTIONS = /\b\w+'(s|t|re|ve|ll|d|m)\b/i;

function stemMatch(sentence: string, term: string) {
  const s = sentence.toLowerCase();
  const t = term.toLowerCase();
  if (s.includes(t)) return true;
  // allow simple inflection of the last word (plural, -ed, -ing, -s)
  const words = t.split(" ");
  const last = words.pop()!;
  const stem = last.replace(/(e|y)$/, "");
  const re = new RegExp(`${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s+")}${words.length ? "\\s+" : ""}${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\w{0,4}\\b`, "i");
  return re.test(sentence);
}

export function ruleWritingFeedback(sentence: string, term: string, collocations: string[], example: string): SentenceFeedback {
  const text = sentence.trim();
  const words = text.split(/\s+/).filter(Boolean);
  const criteria: FeedbackCriterion[] = [];
  const used = stemMatch(text, term);
  criteria.push({ name: "Target item", rating: used ? "good" : "incorrect", comment: used ? `You used "${term}".` : `The sentence doesn't seem to contain "${term}".` });
  const mech: string[] = [];
  if (!/^[A-Z0-9"']/.test(text)) mech.push("start with a capital letter");
  if (!/[.!?]$/.test(text)) mech.push("end with a full stop");
  if (words.length < 8) mech.push("develop the idea further (academic sentences are usually 12 to 30 words)");
  if (words.length > 45) mech.push("split it into two sentences");
  criteria.push({ name: "Grammar and punctuation (basic)", rating: mech.length ? "needs work" : "good", comment: mech.length ? `Try to ${mech.join(", ")}.` : "Capitalisation, punctuation and length look fine. Full grammar checking needs AI feedback." });
  const col = collocations.find((c) => text.toLowerCase().includes(c.toLowerCase()));
  criteria.push({ name: "Collocation", rating: col ? "good" : "not checked", comment: col ? `"${col}" is a natural collocation.` : `Common collocations: ${collocations.slice(0, 3).join(", ")}.` });
  const informal = INFORMAL.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(text));
  const contr = CONTRACTIONS.test(text);
  const regIssues = [...informal.map((w) => `"${w}"`), ...(contr ? ["contractions such as don't or it's"] : [])];
  criteria.push({ name: "Academic register", rating: regIssues.length ? "needs work" : "good", comment: regIssues.length ? `Avoid ${regIssues.join(", ")} in academic writing.` : "No informal words found." });
  criteria.push({ name: "Meaning and naturalness", rating: "not checked", comment: "Rules cannot judge meaning. Compare your sentence with the model example below." });
  const ok = criteria.filter((c) => c.rating === "good").length;
  return {
    source: "rules",
    criteria,
    improved: example,
    summary: used ? `${ok} of 4 checks passed. Compare with the model sentence.` : `Include "${term}" in your sentence and try again.`,
    disclaimer: "Basic automatic checks only. Connect an AI provider for full feedback on grammar, meaning and naturalness.",
  };
}

const FILLERS = ["um", "uh", "erm", "like"];
const MARKERS = ["actually", "to be honest", "i'd say", "for example", "for instance", "i mean", "well", "on the other hand", "personally", "as far as i'm concerned", "the thing is", "i suppose"];

export function ruleSpeakingFeedback(answer: string, targets: string[], example: string): SentenceFeedback {
  const text = answer.trim();
  const words = text.split(/\s+/).filter(Boolean);
  const usedTargets = targets.filter((t) => stemMatch(text, t));
  const criteria: FeedbackCriterion[] = [];
  criteria.push({ name: "Vocabulary range", rating: usedTargets.length >= 2 ? "good" : usedTargets.length === 1 ? "needs work" : "incorrect", comment: usedTargets.length ? `You used: ${usedTargets.join(", ")}.` : `Try to include at least one of: ${targets.slice(0, 4).join(", ")}.` });
  criteria.push({ name: "Answer length (fluency)", rating: words.length >= 25 ? "good" : words.length >= 12 ? "needs work" : "incorrect", comment: words.length >= 25 ? `${words.length} words: a well-developed answer.` : `${words.length} words. Add a reason or an example to extend your answer.` });
  const markers = MARKERS.filter((m) => text.toLowerCase().includes(m));
  criteria.push({ name: "Discourse markers", rating: markers.length ? "good" : "needs work", comment: markers.length ? `Good use of ${markers.map((m) => `"${m}"`).join(", ")}.` : 'Link ideas with markers such as "to be honest", "for example" or "the thing is".' });
  const fillers = FILLERS.filter((f) => new RegExp(`\\b${f}\\b`, "i").test(text));
  if (fillers.length) criteria.push({ name: "Fillers", rating: "needs work", comment: `Recognised fillers: ${fillers.join(", ")}. A short pause sounds better.` });
  criteria.push({ name: "Grammar, collocations and naturalness", rating: "not checked", comment: "Rules cannot judge these reliably. Connect AI for detailed feedback." });
  return {
    source: "rules",
    criteria,
    improved: example,
    summary: `${criteria.filter((c) => c.rating === "good").length} checks passed. This is practice feedback, not an IELTS band score.`,
    disclaimer: "Basic automatic checks only. This is not an official IELTS score.",
  };
}
