-- RLS and constraint checks. Run against a database with the migration and seed applied.
-- Uses request.jwt.claim.sub to impersonate users, as Supabase's auth.uid() does.
\set ON_ERROR_STOP 1
grant usage on schema public to authenticated;
grant usage on schema auth to authenticated; -- as in Supabase
grant execute on function auth.uid() to authenticated;
grant all on all tables in schema public to authenticated;
grant all on all sequences in schema public to authenticated;
grant execute on all functions in schema public to authenticated;

insert into auth.users (id, raw_user_meta_data) values
  ('00000000-0000-0000-0000-00000000000a', '{"role":"student","display_name":"Ali"}'),
  ('00000000-0000-0000-0000-00000000000b', '{"role":"student","display_name":"Bek"}'),
  ('00000000-0000-0000-0000-00000000000c', '{"role":"teacher","display_name":"Teacher"}'),
  ('00000000-0000-0000-0000-00000000000d', '{"role":"admin","display_name":"Sneaky"}');

do $$ begin
  assert (select role from public.profiles where id = '00000000-0000-0000-0000-00000000000d') = 'student', 'admin role must not be self-assigned';
  assert (select count(*) from public.teachers) = 1, 'one teacher row';
end $$;

set role authenticated;

-- Student A writes progress
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
insert into public.student_progress (student_id, item_key, ease, interval_days, reps, lapses, correct, wrong, due_at, last_seen_at, status)
  values (auth.uid(), 'writing:education-curriculum', 2.5, 1, 1, 0, 1, 0, now(), now(), 'review');
do $$ begin
  assert (select count(*) from public.student_progress) = 1, 'A sees own progress';
  assert (select module from public.student_progress limit 1) = 'writing', 'generated module column';
  assert (select count(*) from public.writing_vocabulary) = 25, 'content readable';
end $$;

-- Student B cannot see or write A's data
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000b', false);
do $$ begin
  assert (select count(*) from public.student_progress) = 0, 'B cannot see A progress';
  assert (select count(*) from public.profiles) = 1, 'B sees only own profile';
  begin
    insert into public.student_progress (student_id, item_key, ease, interval_days, reps, lapses, correct, wrong, due_at, last_seen_at, status)
      values ('00000000-0000-0000-0000-00000000000a', 'x:y', 2.5, 1, 1, 0, 1, 0, now(), now(), 'review');
    raise exception 'B wrote A row';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.writing_vocabulary (id, topic_slug, term, part_of_speech, ipa, uz, definition, example, example_uz, usage_note, cefr)
      values ('hack', 'technology-ai', 'x', 'n', '/x/', 'x', 'x', 'x', 'x', 'x', 'B1');
    raise exception 'student wrote content';
  exception when insufficient_privilege then null;
  end;
  update public.profiles set role = 'teacher' where id = auth.uid();
exception when insufficient_privilege then null;
end $$;
do $$ begin
  assert (select role from public.profiles where id = auth.uid()) = 'student', 'B cannot promote self';
end $$;

-- Teacher creates a class; A joins; teacher sees A but not B
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000c', false);
insert into public.classes (teacher_id, name, join_code) values (auth.uid(), 'IELTS group', 'ABC123');
do $$ begin
  assert (select count(*) from public.student_progress) = 0, 'teacher sees nothing before joins';
end $$;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
select public.join_class('abc123');
insert into public.saved_vocabulary (id, student_id, term, module, kind, note) values ('nb1', auth.uid(), 'foster', 'writing', 'writing', 'private note');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000c', false);
do $$ begin
  assert (select count(*) from public.student_progress) = 1, 'teacher sees member progress';
  assert (select count(*) from public.profiles) = 2, 'teacher sees self + member';
  assert (select count(*) from public.class_members) = 1, 'teacher sees members';
  assert (select count(*) from public.saved_vocabulary) = 0, 'teacher cannot read private notebook';
end $$;
-- Student cannot create a class
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000b', false);
do $$ begin
  begin
    insert into public.classes (teacher_id, name) values ('00000000-0000-0000-0000-00000000000c', 'fake');
    raise exception 'student created class for teacher';
  exception when insufficient_privilege then null;
  end;
  assert (select count(*) from public.classes) = 0, 'B sees no classes';
end $$;

reset role;
-- 26th item refused
do $$ begin
  begin
    insert into public.writing_vocabulary (id, topic_slug, term, part_of_speech, ipa, uz, definition, example, example_uz, usage_note, cefr)
      values ('extra', 'education', 'extra', 'n', '/x/', 'x', 'x', 'x', 'x', 'x', 'B1');
    raise exception '26th item accepted';
  exception when raise_exception then
    if sqlerrm = '26th item accepted' then raise; end if;
  end;
end $$;
select 'RLS TESTS PASSED' as result;
