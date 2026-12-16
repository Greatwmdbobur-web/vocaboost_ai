-- VocaBoost AI: adds the separate C1 Vocabulary module (25 topics x 25 C1 items).

create table public.c1_topics (
  slug text primary key,
  number smallint not null unique check (number between 1 and 25),
  title text not null,
  focus text not null,
  task text not null,
  review_status text not null default 'draft' check (review_status in ('draft', 'checked', 'reviewed')),
  reviewed_by text
);

create table public.c1_vocabulary (
  id text primary key,
  topic_slug text not null references public.c1_topics(slug) on delete cascade,
  term text not null,
  part_of_speech text not null,
  ipa text not null,
  uz text not null,
  definition text not null,
  example text not null,
  example_uz text not null,
  synonyms text[] not null default '{}',
  usage_note text not null,
  cefr text not null check (cefr = 'C1'),
  visual text,
  unique (topic_slug, term)
);

create or replace function public.enforce_topic_limit() returns trigger language plpgsql as $$
declare n integer;
begin
  if tg_table_name = 'writing_vocabulary' then
    select count(*) into n from public.writing_vocabulary where topic_slug = new.topic_slug;
  elsif tg_table_name = 'c1_vocabulary' then
    select count(*) into n from public.c1_vocabulary where topic_slug = new.topic_slug;
  else
    select count(*) into n from public.speaking_vocabulary where topic_slug = new.topic_slug;
  end if;
  if n >= 25 then
    raise exception 'Topic % already has 25 items', new.topic_slug;
  end if;
  return new;
end $$;
create trigger c1_limit before insert on public.c1_vocabulary for each row execute function public.enforce_topic_limit();

alter table public.c1_topics enable row level security;
alter table public.c1_vocabulary enable row level security;
create policy "content read" on public.c1_topics for select to authenticated using (true);
create policy "content read" on public.c1_vocabulary for select to authenticated using (true);

-- Allow 'c1' wherever a module or item kind is stored.
alter table public.class_assignments drop constraint class_assignments_module_check,
  add constraint class_assignments_module_check check (module in ('writing', 'speaking', 'c1'));
alter table public.vocabulary_examples drop constraint vocabulary_examples_item_kind_check,
  add constraint vocabulary_examples_item_kind_check check (item_kind in ('writing', 'speaking', 'idiom', 'c1'));
alter table public.vocabulary_collocations drop constraint vocabulary_collocations_item_kind_check,
  add constraint vocabulary_collocations_item_kind_check check (item_kind in ('writing', 'speaking', 'c1'));
alter table public.audio_resources drop constraint audio_resources_item_kind_check,
  add constraint audio_resources_item_kind_check check (item_kind in ('writing', 'speaking', 'idiom', 'c1'));
alter table public.video_resources drop constraint video_resources_module_check,
  add constraint video_resources_module_check check (module in ('writing', 'speaking', 'c1'));
alter table public.quizzes drop constraint quizzes_module_check,
  add constraint quizzes_module_check check (module in ('writing', 'speaking', 'c1', 'mixed'));
alter table public.learning_sessions drop constraint learning_sessions_module_check,
  add constraint learning_sessions_module_check check (module in ('writing', 'speaking', 'c1', 'mixed'));
alter table public.saved_vocabulary drop constraint saved_vocabulary_module_check,
  add constraint saved_vocabulary_module_check check (module in ('writing', 'speaking', 'c1', 'custom'));

alter table public.student_daily_stats add column c1_answers integer not null default 0;

-- Progress rows for C1 items ('c1:<id>') belong to the C1 module.
drop view public.revision_schedule;
alter table public.student_progress drop column module;
alter table public.student_progress add column module text generated always as (
  case when item_key like 'writing:%' then 'writing' when item_key like 'c1:%' then 'c1' else 'speaking' end
) stored;
create view public.revision_schedule with (security_invoker = true) as
  select student_id, module, item_key, due_at, lapses, correct, wrong
  from public.student_progress
  where due_at <= now() and reps + lapses > 0;
