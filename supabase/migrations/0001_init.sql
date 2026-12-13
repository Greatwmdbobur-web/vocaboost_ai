-- VocaBoost AI schema v2: separate Writing and Speaking modules.
-- Run in the Supabase SQL editor or with `supabase db push`.

create extension if not exists pgcrypto;

-- ---------- users and roles ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  display_name text not null default 'Learner' check (char_length(display_name) between 1 and 60),
  created_at timestamptz not null default now()
);

create table public.student_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  xp integer not null default 0 check (xp >= 0),
  streak_current integer not null default 0,
  streak_best integer not null default 0,
  streak_last_date date,
  rest_days_left smallint not null default 2,
  rest_week text,
  daily_target_xp smallint not null default 50 check (daily_target_xp between 10 and 500),
  leaderboard_opt_in boolean not null default false,
  settings jsonb not null default '{}'::jsonb,
  counters jsonb not null default '{}'::jsonb,
  missions jsonb not null default '{}'::jsonb,
  weekly jsonb not null default '{}'::jsonb,
  records jsonb not null default '{}'::jsonb,
  lists text[] not null default array['My list'],
  updated_at timestamptz not null default now()
);

create table public.teachers (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  institution text
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers(user_id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  join_code text not null unique default upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 6)),
  created_at timestamptz not null default now()
);

create table public.class_members (
  class_id uuid not null references public.classes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);
create index on public.class_members (student_id);

create table public.class_assignments (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  module text not null check (module in ('writing', 'speaking')),
  topic_slug text not null,
  due_at timestamptz,
  created_at timestamptz not null default now(),
  unique (class_id, module, topic_slug)
);

-- ---------- content ----------
create table public.writing_topics (
  slug text primary key,
  number smallint not null unique check (number between 1 and 25),
  title text not null,
  essay_prompt text not null,
  review_status text not null default 'draft' check (review_status in ('draft', 'checked', 'reviewed')),
  reviewed_by text
);

create table public.speaking_topics (
  slug text primary key,
  number smallint not null unique check (number between 1 and 25),
  title text not null,
  part1 text[] not null default '{}',
  part2 text not null default '',
  part3 text[] not null default '{}',
  review_status text not null default 'draft' check (review_status in ('draft', 'checked', 'reviewed')),
  reviewed_by text
);

create table public.writing_vocabulary (
  id text primary key,
  topic_slug text not null references public.writing_topics(slug) on delete cascade,
  term text not null,
  part_of_speech text not null,
  ipa text not null,
  uz text not null,
  definition text not null,
  example text not null,
  example_uz text not null,
  synonyms text[] not null default '{}',
  usage_note text not null,
  cefr text not null check (cefr in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  visual text,
  unique (topic_slug, term)
);

create table public.speaking_vocabulary (
  id text primary key,
  topic_slug text not null references public.speaking_topics(slug) on delete cascade,
  term text not null,
  ipa text,
  uz text not null,
  explanation text not null,
  example text not null,
  example_uz text not null,
  register text not null check (register in ('informal', 'neutral', 'semi-formal')),
  cefr text not null check (cefr in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  visual text,
  unique (topic_slug, term)
);

create table public.idioms (
  id text primary key,
  speaking_topic_slug text not null references public.speaking_topics(slug) on delete cascade,
  idiom text not null,
  uz text not null,
  explanation text not null,
  example text not null,
  context text not null,
  register text not null check (register in ('informal', 'neutral', 'semi-formal')),
  warning text,
  unique (speaking_topic_slug, idiom)
);

-- Exactly 25 core items per topic: refuse a 26th.
create or replace function public.enforce_topic_limit() returns trigger language plpgsql as $$
declare n integer;
begin
  if tg_table_name = 'writing_vocabulary' then
    select count(*) into n from public.writing_vocabulary where topic_slug = new.topic_slug;
  else
    select count(*) into n from public.speaking_vocabulary where topic_slug = new.topic_slug;
  end if;
  if n >= 25 then
    raise exception 'Topic % already has 25 items', new.topic_slug;
  end if;
  return new;
end $$;
create trigger writing_limit before insert on public.writing_vocabulary for each row execute function public.enforce_topic_limit();
create trigger speaking_limit before insert on public.speaking_vocabulary for each row execute function public.enforce_topic_limit();

create table public.vocabulary_examples (
  id bigint generated always as identity primary key,
  item_kind text not null check (item_kind in ('writing', 'speaking', 'idiom')),
  item_id text not null,
  sentence text not null,
  translation_uz text,
  is_dialogue boolean not null default false
);
create index on public.vocabulary_examples (item_kind, item_id);

create table public.vocabulary_collocations (
  id bigint generated always as identity primary key,
  item_kind text not null check (item_kind in ('writing', 'speaking')),
  item_id text not null,
  collocation text not null,
  unique (item_kind, item_id, collocation)
);

create table public.audio_resources (
  id bigint generated always as identity primary key,
  item_kind text not null check (item_kind in ('writing', 'speaking', 'idiom')),
  item_id text not null,
  accent text not null check (accent in ('uk', 'us')),
  storage_path text not null,
  source text not null, -- e.g. 'recorded: <speaker>' ; browser TTS is not stored here
  unique (item_kind, item_id, accent)
);

create table public.video_resources (
  id uuid primary key default gen_random_uuid(),
  module text not null check (module in ('writing', 'speaking')),
  topic_slug text not null,
  title text not null,
  url text not null,
  provider text not null,
  licence text not null,
  subtitles_vtt text,
  target_terms text[] not null default '{}',
  verified_by text not null
);

-- ---------- quizzes ----------
create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  created_by uuid references public.profiles(id) on delete set null,
  class_id uuid references public.classes(id) on delete cascade,
  module text not null check (module in ('writing', 'speaking', 'mixed')),
  topic_slug text,
  title text not null,
  difficulty text not null default 'medium' check (difficulty in ('easy', 'medium', 'hard')),
  created_at timestamptz not null default now()
);

create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  item_kind text not null,
  item_id text not null,
  type text not null,
  prompt text not null,
  options jsonb,
  answer text not null,
  explanation text not null
);

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  quiz_id uuid references public.quizzes(id) on delete set null,
  module text not null,
  title text not null,
  correct integer not null,
  total integer not null,
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
create index on public.quiz_attempts (student_id, created_at desc);

-- ---------- learning data ----------
create table public.learning_sessions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  module text not null check (module in ('writing', 'speaking', 'mixed')),
  activity text not null,
  correct integer not null default 0,
  total integer not null default 0,
  xp integer not null default 0,
  completed_at timestamptz not null default now()
);
create index on public.learning_sessions (student_id, completed_at desc);

create table public.student_daily_stats (
  student_id uuid not null references public.profiles(id) on delete cascade,
  day date not null,
  xp integer not null default 0,
  writing_answers integer not null default 0,
  speaking_answers integer not null default 0,
  sessions integer not null default 0,
  primary key (student_id, day)
);

create table public.student_progress (
  student_id uuid not null references public.profiles(id) on delete cascade,
  item_key text not null, -- '<kind>:<item id>'
  item_kind text generated always as (split_part(item_key, ':', 1)) stored,
  module text generated always as (case when item_key like 'writing:%' then 'writing' else 'speaking' end) stored,
  ease real not null,
  interval_days integer not null,
  reps integer not null,
  lapses integer not null,
  correct integer not null,
  wrong integer not null,
  due_at timestamptz not null,
  last_seen_at timestamptz not null,
  status text not null check (status in ('new', 'learning', 'review', 'mastered')),
  primary key (student_id, item_key)
);
create index on public.student_progress (student_id, due_at);

create view public.revision_schedule with (security_invoker = true) as
  select student_id, module, item_key, due_at, lapses, correct, wrong
  from public.student_progress
  where due_at <= now() and reps + lapses > 0;

create table public.saved_vocabulary (
  id text not null,
  student_id uuid not null references public.profiles(id) on delete cascade,
  item_key text,
  term text not null check (char_length(term) <= 120),
  module text not null check (module in ('writing', 'speaking', 'custom')),
  kind text not null,
  meaning text,
  note text not null default '' check (char_length(note) <= 1000),
  difficult boolean not null default false,
  lists text[] not null default '{}',
  saved_at timestamptz not null default now(),
  primary key (student_id, id)
);

create table public.achievements (
  slug text primary key,
  name text not null,
  description text not null
);

create table public.student_achievements (
  student_id uuid not null references public.profiles(id) on delete cascade,
  achievement_slug text not null references public.achievements(slug),
  earned_at timestamptz not null default now(),
  primary key (student_id, achievement_slug)
);

create table public.daily_missions (
  slug text primary key,
  description text not null,
  metric text not null,
  target integer not null,
  xp integer not null
);

create table public.ai_feedback (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  activity text not null check (activity in ('use-it', 'say-it', 'coach')),
  target text not null,
  input_text text not null check (char_length(input_text) <= 2000),
  summary text not null,
  created_at timestamptz not null default now()
);
create index on public.ai_feedback (student_id, created_at desc);

-- ---------- helper functions ----------
create or replace function public.is_teacher_of(student uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.class_members m join public.classes c on c.id = m.class_id
    where m.student_id = student and c.teacher_id = auth.uid()
  );
$$;

create or replace function public.is_class_member(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.class_members where class_id = cid and student_id = auth.uid());
$$;

create or replace function public.is_class_teacher(cid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.classes where id = cid and teacher_id = auth.uid());
$$;

create or replace function public.join_class(code text) returns uuid
language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  select id into cid from public.classes where join_code = upper(trim(code));
  if cid is null then raise exception 'Unknown class code'; end if;
  insert into public.class_members (class_id, student_id) values (cid, auth.uid()) on conflict do nothing;
  return cid;
end $$;

-- Create profile rows when a user signs up. Role comes from sign-up metadata, default student.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare r text := coalesce(new.raw_user_meta_data->>'role', 'student');
begin
  if r not in ('student', 'teacher') then r := 'student'; end if;
  insert into public.profiles (id, role, display_name)
    values (new.id, r, coalesce(nullif(new.raw_user_meta_data->>'display_name', ''), 'Learner'));
  insert into public.student_profiles (user_id) values (new.id);
  if r = 'teacher' then insert into public.teachers (user_id) values (new.id); end if;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Opt-in weekly leaderboard: only learners who chose to appear.
create or replace function public.weekly_leaderboard() returns table (display_name text, xp bigint)
language sql stable security definer set search_path = public as $$
  select p.display_name, sum(d.xp)::bigint
  from public.student_daily_stats d
  join public.student_profiles s on s.user_id = d.student_id and s.leaderboard_opt_in
  join public.profiles p on p.id = d.student_id
  where d.day >= date_trunc('week', now())::date
  group by p.display_name
  order by 2 desc
  limit 20;
$$;

-- ---------- row-level security ----------
alter table public.profiles enable row level security;
alter table public.student_profiles enable row level security;
alter table public.teachers enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.class_assignments enable row level security;
alter table public.writing_topics enable row level security;
alter table public.speaking_topics enable row level security;
alter table public.writing_vocabulary enable row level security;
alter table public.speaking_vocabulary enable row level security;
alter table public.idioms enable row level security;
alter table public.vocabulary_examples enable row level security;
alter table public.vocabulary_collocations enable row level security;
alter table public.audio_resources enable row level security;
alter table public.video_resources enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.learning_sessions enable row level security;
alter table public.student_daily_stats enable row level security;
alter table public.student_progress enable row level security;
alter table public.saved_vocabulary enable row level security;
alter table public.achievements enable row level security;
alter table public.student_achievements enable row level security;
alter table public.daily_missions enable row level security;
alter table public.ai_feedback enable row level security;

-- Content is readable by any signed-in user; only the service role writes it.
create policy "content read" on public.writing_topics for select to authenticated using (true);
create policy "content read" on public.speaking_topics for select to authenticated using (true);
create policy "content read" on public.writing_vocabulary for select to authenticated using (true);
create policy "content read" on public.speaking_vocabulary for select to authenticated using (true);
create policy "content read" on public.idioms for select to authenticated using (true);
create policy "content read" on public.vocabulary_examples for select to authenticated using (true);
create policy "content read" on public.vocabulary_collocations for select to authenticated using (true);
create policy "content read" on public.audio_resources for select to authenticated using (true);
create policy "content read" on public.video_resources for select to authenticated using (true);
create policy "content read" on public.achievements for select to authenticated using (true);
create policy "content read" on public.daily_missions for select to authenticated using (true);

-- Profiles: own row, or teacher of the student. Role cannot be changed by the user.
create policy "own profile" on public.profiles for select to authenticated using (id = auth.uid() or public.is_teacher_of(id));
create policy "update own name" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));

create policy "own student profile" on public.student_profiles for select to authenticated using (user_id = auth.uid() or public.is_teacher_of(user_id));
create policy "update own student profile" on public.student_profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "own teacher row" on public.teachers for select to authenticated using (user_id = auth.uid());

-- Classes: teacher manages own classes; members can read the class they joined.
create policy "teacher classes" on public.classes for all to authenticated using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy "member reads class" on public.classes for select to authenticated using (public.is_class_member(id));
create policy "members visible to teacher and self" on public.class_members for select to authenticated using (student_id = auth.uid() or public.is_class_teacher(class_id));
create policy "teacher removes members" on public.class_members for delete to authenticated using (public.is_class_teacher(class_id));
create policy "assignments read" on public.class_assignments for select to authenticated using (public.is_class_teacher(class_id) or public.is_class_member(class_id));
create policy "assignments write" on public.class_assignments for all to authenticated using (public.is_class_teacher(class_id)) with check (public.is_class_teacher(class_id));

-- Quizzes created by teachers for their classes.
create policy "quiz read" on public.quizzes for select to authenticated using (created_by = auth.uid() or class_id is null or public.is_class_member(class_id));
create policy "quiz write" on public.quizzes for all to authenticated using (created_by = auth.uid()) with check (created_by = auth.uid() and exists (select 1 from public.teachers t where t.user_id = auth.uid()));
create policy "question read" on public.quiz_questions for select to authenticated using (exists (select 1 from public.quizzes q where q.id = quiz_id));
create policy "question write" on public.quiz_questions for all to authenticated using (exists (select 1 from public.quizzes q where q.id = quiz_id and q.created_by = auth.uid())) with check (exists (select 1 from public.quizzes q where q.id = quiz_id and q.created_by = auth.uid()));

-- Student-owned learning data: the student reads and writes own rows; their teachers read.
do $$
declare t text;
begin
  foreach t in array array['quiz_attempts', 'learning_sessions', 'student_daily_stats', 'student_progress', 'saved_vocabulary', 'student_achievements', 'ai_feedback'] loop
    execute format('create policy "own rows" on public.%I for all to authenticated using (student_id = auth.uid()) with check (student_id = auth.uid())', t);
    -- Teachers see learning results, but not a student's private notebook.
    if t <> 'saved_vocabulary' then
      execute format('create policy "teacher reads" on public.%I for select to authenticated using (public.is_teacher_of(student_id))', t);
    end if;
  end loop;
end $$;

-- AI feedback older than 30 days can be removed by a scheduled job:
-- delete from public.ai_feedback where created_at < now() - interval '30 days';
