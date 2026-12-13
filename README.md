# VocaBoost AI

**Learn Less Boring. Remember More. Speak Better. Write Smarter.**

An AI-powered English vocabulary platform for Uzbek-speaking learners, with two independent modules:

- **Writing Vocabulary**: 25 IELTS Task 2 topics × 25 academic items
- **Speaking Vocabulary**: 25 topics × 25 conversational phrases + at least 5 idioms each

Built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Supabase (Postgres, Auth, row-level security).

## Quick start (demo mode, no accounts or keys needed)

```bash
npm install
npm run dev        # http://localhost:3000
```

With no environment variables the app runs in **demo mode**: progress is stored in the browser, and AI feedback falls back to rule-based checks that say clearly what they cannot judge.

## Configuration

Copy `.env.example` to `.env.local`.

| Variable | Where | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | browser + server | Accounts, sync, classes. Safe to expose: RLS protects every row. |
| `OPENAI_API_KEY` | server only | AI feedback (Use It in Your Essay, Say It Naturally) and the AI Coach |
| `AI_MODEL` | server only | Default `gpt-4o-mini` |
| `AI_BASE_URL` | server only | Any OpenAI-compatible endpoint (default `https://api.openai.com/v1`) |

Never prefix the AI key with `NEXT_PUBLIC_`.

## Connecting Supabase

1. Create a project at supabase.com.
2. In the SQL editor run `supabase/migrations/0001_init.sql`, then `supabase/seed.sql` (regenerate it with `npm run seed:sql` after content changes).
3. Auth → URL configuration: add your site URL so email sign-in links work.
4. Set the two `NEXT_PUBLIC_SUPABASE_*` variables and restart. Users sign in at `/login` with an email link and choose student or teacher. Admin roles can only be set in the database.

## Deploying (Vercel)

Import the GitHub repository in Vercel, add the environment variables above, deploy. No other services are required.

## Project structure

```
src/content/          Vocabulary: writing/NN-topic.ts, speaking/NN-topic.ts, meta.ts (titles, prompts, IELTS questions)
src/lib/engine/       Pure, unit-tested logic: srs.ts, questions.ts, state.ts, gamification.ts, recommend.ts, feedback-rules.ts
src/lib/data/         Storage: local (demo) and Supabase repositories, React store
src/lib/ai/           Server-only AI provider, rate limit, PII scrubbing, rule-based coach
src/lib/audio/        Browser text-to-speech (UK/US, slow) and speech recognition
src/app/              Pages and API routes (/api/feedback, /api/coach)
supabase/             Migration, generated seed, RLS tests
tests/                Vitest: content checks and engine tests
```

## Content workflow

Content is written one topic at a time. Each topic file has `status: "draft"` until a qualified teacher reviews it and sets `status: "reviewed"` with `reviewedBy`. Automated checks (`npm run check:content`) enforce exactly 25 items, 5+ idioms per Speaking topic, every required field, IPA format, the item appearing in its example, and no duplicates across topics. The `/content` page shows the live completion tracker.

To add a topic: create `src/content/writing/NN-slug.ts` (copy an existing one), register it in `writing/registry.ts`, run `npm test`.

## Media

- **Audio** uses the device's built-in voices (UK and US, normal and 0.7× speed). Recorded audio can be added via the `audio_resources` table.
- **Speech recognition** (Chrome, Edge, Safari) shows which words were recognised. It is not a pronunciation score.
- **Video**: only licensed clips are embedded, registered in `src/content/videos.ts` with their licence and reviewer. Topics without one show a clearly labelled audio dialogue with subtitles.

## Tests

```bash
npm test                 # unit tests (engine + content checks)
npx tsc --noEmit         # type check
psql -f supabase/tests/rls_test.sql   # RLS tests, against a database with migration + seed applied
```

## Honest limits

- AI feedback is practice feedback, never an IELTS band score.
- Leaderboards need Supabase (they compare accounts) and are opt-in.
- In demo mode the teacher dashboard only sees the learner on the same device.
