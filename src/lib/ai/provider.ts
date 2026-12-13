import "server-only";

/**
 * Server-side AI provider. Uses any OpenAI-compatible Chat Completions endpoint.
 * The key is read from the server environment and never sent to the browser.
 */
export const aiConfigured = () => !!process.env.OPENAI_API_KEY;

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function chat(messages: ChatMessage[], opts: { json?: boolean; maxTokens?: number } = {}): Promise<string> {
  const base = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: process.env.AI_MODEL || "gpt-4o-mini",
      messages,
      temperature: 0.3,
      max_tokens: opts.maxTokens ?? 700,
      ...(opts.json ? { response_format: { type: "json_object" } } : {}),
    }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`AI provider error ${res.status}`);
  const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  return data.choices?.[0]?.message?.content ?? "";
}

// ---- simple in-memory rate limit (per server instance) ----
const hits = new Map<string, number[]>();
export function rateLimited(key: string, perMinute = 12) {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  hits.set(key, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > perMinute;
}

/** Remove email addresses and phone numbers before text leaves the server. */
export function scrub(text: string) {
  return text
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[email removed]")
    .replace(/\+?\d[\d\s-]{7,}\d/g, "[number removed]");
}

export const SAFETY = "You are VocaBoost AI, an English vocabulary coach for Uzbek-speaking students, some of whom may be teenagers. Stay on English learning. Do not ask for or store personal information. Be encouraging, specific and honest. Never give an official IELTS band score.";
