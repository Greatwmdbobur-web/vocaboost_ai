import { NextResponse } from "next/server";
import { getLearnItem } from "@/content";
import { aiConfigured, chat, rateLimited, SAFETY, scrub } from "@/lib/ai/provider";
import { ruleSpeakingFeedback, ruleWritingFeedback, type SentenceFeedback } from "@/lib/engine/feedback-rules";

export const runtime = "nodejs";

interface Body {
  mode: "use-it" | "say-it";
  itemKeys: string[];
  text: string;
  question?: string;
  level?: string;
}

const RUBRIC_WRITING = `Evaluate ONE sentence a student wrote to practise an academic vocabulary item for IELTS Writing Task 2.
Rate each criterion as "good", "needs work" or "incorrect": Grammar, Meaning (semantic appropriateness of the target item), Collocation, Academic register, Naturalness.
Do NOT reward unnecessarily complicated vocabulary: clear, accurate, natural academic English is best.
Return JSON: {"criteria":[{"name":string,"rating":string,"comment":string}], "improved": string (one improved version keeping the student's idea and the target item), "summary": string (2 sentences, encouraging and specific)}.`;

const RUBRIC_SPEAKING = `Evaluate a student's spoken answer (typed, or transcribed by browser speech recognition, so ignore missing punctuation) to an everyday or IELTS-style Speaking question.
Rate each criterion as "good", "needs work" or "incorrect": Vocabulary range, Appropriateness of expressions, Collocations, Fluency (development and linking of ideas), Grammar, Naturalness.
Explain WHY an expression is or isn't appropriate in this context. Pronunciation cannot be judged from text; do not rate it.
This is practice feedback, NOT an IELTS band score; never give a band.
Return JSON: {"criteria":[{"name":string,"rating":string,"comment":string}], "improved": string (a natural model answer of 3-4 sentences using the target items), "summary": string}.`;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(`fb:${ip}`)) return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const text = typeof body.text === "string" ? body.text.trim() : "";
  if (!text || text.length > 1200) return NextResponse.json({ error: "Write between 1 and 1200 characters." }, { status: 400 });
  if (body.mode !== "use-it" && body.mode !== "say-it") return NextResponse.json({ error: "Unknown mode" }, { status: 400 });
  const items = (Array.isArray(body.itemKeys) ? body.itemKeys.slice(0, 8) : []).map((k) => getLearnItem(String(k))).filter(Boolean) as NonNullable<ReturnType<typeof getLearnItem>>[];
  if (!items.length) return NextResponse.json({ error: "Unknown vocabulary item" }, { status: 400 });

  const rules: SentenceFeedback =
    body.mode === "use-it" ? ruleWritingFeedback(text, items[0].term, items[0].collocations, items[0].example) : ruleSpeakingFeedback(text, items.map((i) => i.term), items[0].example);

  if (!aiConfigured()) return NextResponse.json(rules);

  const context = items
    .map((i) => `- "${i.term}" (${i.pos ?? i.register ?? ""}, ${i.cefr ?? ""}): ${i.meaning} Uzbek: ${i.uz}. Collocations: ${i.collocations.join(", ") || "n/a"}. Reviewed example: ${i.example}${i.note ? ` Note: ${i.note}` : ""}`)
    .join("\n");
  const user =
    body.mode === "use-it"
      ? `Target item:\n${context}\n\nStudent sentence: """${scrub(text)}"""`
      : `Question: ${String(body.question ?? "").slice(0, 300)}\nTarget items:\n${context}\n\nStudent answer: """${scrub(text)}"""`;
  try {
    const raw = await chat(
      [
        { role: "system", content: `${SAFETY}\n${body.mode === "use-it" ? RUBRIC_WRITING : RUBRIC_SPEAKING}` },
        { role: "user", content: user },
      ],
      { json: true },
    );
    const parsed = JSON.parse(raw) as Partial<SentenceFeedback>;
    if (!Array.isArray(parsed.criteria)) throw new Error("bad shape");
    const out: SentenceFeedback = {
      source: "ai",
      criteria: parsed.criteria.slice(0, 8).map((c) => ({ name: String(c.name), rating: (["good", "needs work", "incorrect"].includes(String(c.rating)) ? c.rating : "needs work") as SentenceFeedback["criteria"][number]["rating"], comment: String(c.comment) })),
      improved: parsed.improved ? String(parsed.improved) : undefined,
      summary: String(parsed.summary ?? ""),
      disclaimer: body.mode === "say-it" ? "AI practice feedback. This is not an official IELTS score." : "AI-generated feedback. Check it against the model example.",
    };
    return NextResponse.json(out);
  } catch {
    return NextResponse.json({ ...rules, disclaimer: "AI feedback is unavailable right now, so these are basic automatic checks." });
  }
}
