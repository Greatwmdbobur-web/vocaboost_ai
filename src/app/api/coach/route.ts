import { NextResponse } from "next/server";
import { allLearnItems } from "@/content";
import { aiConfigured, chat, rateLimited, SAFETY, scrub, type ChatMessage } from "@/lib/ai/provider";
import { mockCoach } from "@/lib/ai/mock-coach";

export const runtime = "nodejs";

interface Body {
  mode: "writing" | "speaking";
  messages: { role: "user" | "assistant"; content: string }[];
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(`coach:${ip}`, 15)) return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const mode = body.mode === "speaking" ? "speaking" : "writing";
  const msgs = (Array.isArray(body.messages) ? body.messages : [])
    .slice(-10)
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: scrub(m.content.slice(0, 800)) }));
  const last = msgs.filter((m) => m.role === "user").at(-1)?.content ?? "";
  if (!last.trim()) return NextResponse.json({ error: "Empty message" }, { status: 400 });

  if (!aiConfigured()) return NextResponse.json({ reply: mockCoach(last, mode), source: "rules" });

  // Ground the answer in reviewed items the message mentions.
  const lower = last.toLowerCase();
  const grounding = allLearnItems()
    .filter((i) => lower.includes(i.term.toLowerCase()))
    .slice(0, 4)
    .map((i) => `"${i.term}": ${i.meaning} | Uzbek: ${i.uz} | Example: ${i.example}${i.note ? ` | Note: ${i.note}` : ""}`)
    .join("\n");
  const system: ChatMessage = {
    role: "system",
    content: `${SAFETY}
Mode: ${mode === "writing" ? "WRITING coach. Explain academic vocabulary, suggest academic collocations, identify inappropriate word choices, improve sentences, explain register, give academic examples suited to IELTS Writing Task 2." : "SPEAKING coach. Teach natural expressions, explain idioms (with register warnings), suggest conversational alternatives, correct unnatural phrases, write short dialogues, and practise IELTS Speaking questions one at a time."}
Always explain WHY an expression is appropriate or inappropriate in its context. Give an Uzbek translation for key items. Keep answers under 180 words, using short paragraphs or bullets.
${grounding ? `Reviewed database entries to stay consistent with:\n${grounding}` : ""}`,
  };
  try {
    const reply = await chat([system, ...msgs]);
    return NextResponse.json({ reply, source: "ai" });
  } catch {
    return NextResponse.json({ reply: mockCoach(last, mode), source: "rules", note: "AI is unavailable right now." });
  }
}
