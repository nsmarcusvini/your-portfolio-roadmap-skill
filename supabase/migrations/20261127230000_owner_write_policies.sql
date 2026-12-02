-- Owner-only writes for the studies progress tables.
--
-- One owner (the single Supabase Auth user). The owner id lives in a table in a
-- schema the API does not expose; policies ask is_owner() instead of reading it.
-- anon stays SELECT-only. Public signups are disabled in Auth, and the admin
-- also calls signInWithOtp with shouldCreateUser: false, but the database
-- does not rely on either: a stranger's JWT fails is_owner().

create schema if not exists private;

create table if not exists private.site_owner (
  user_id uuid primary key references auth.users (id) on delete cascade,
  -- at most one owner row
  singleton boolean not null default true unique check (singleton)
);

revoke all on private.site_owner from public, anon, authenticated;

create or replace function private.is_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from private.site_owner where user_id = (select auth.uid()));
$$;

revoke all on function private.is_owner() from public, anon;
grant usage on schema private to authenticated;
grant execute on function private.is_owner() to authenticated;

-- Write privileges for the signed-in role; the policies below are the real gate.
grant insert, update, delete on
  public.topic_progress, public.cert_progress, public.project_progress,
  public.deliverable_progress, public.skill_assessments, public.study_log
  to authenticated;
grant usage, select on sequence public.study_log_id_seq to authenticated;

-- topic_progress
create policy "owner insert" on public.topic_progress for insert to authenticated with check ((select private.is_owner()));
create policy "owner update" on public.topic_progress for update to authenticated using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "owner delete" on public.topic_progress for delete to authenticated using ((select private.is_owner()));

-- cert_progress
create policy "owner insert" on public.cert_progress for insert to authenticated with check ((select private.is_owner()));
create policy "owner update" on public.cert_progress for update to authenticated using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "owner delete" on public.cert_progress for delete to authenticated using ((select private.is_owner()));

-- project_progress
create policy "owner insert" on public.project_progress for insert to authenticated with check ((select private.is_owner()));
create policy "owner update" on public.project_progress for update to authenticated using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "owner delete" on public.project_progress for delete to authenticated using ((select private.is_owner()));

-- deliverable_progress
create policy "owner insert" on public.deliverable_progress for insert to authenticated with check ((select private.is_owner()));
create policy "owner update" on public.deliverable_progress for update to authenticated using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "owner delete" on public.deliverable_progress for delete to authenticated using ((select private.is_owner()));

-- skill_assessments
create policy "owner insert" on public.skill_assessments for insert to authenticated with check ((select private.is_owner()));
create policy "owner update" on public.skill_assessments for update to authenticated using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "owner delete" on public.skill_assessments for delete to authenticated using ((select private.is_owner()));

-- study_log
create policy "owner insert" on public.study_log for insert to authenticated with check ((select private.is_owner()));
create policy "owner update" on public.study_log for update to authenticated using ((select private.is_owner())) with check ((select private.is_owner()));
create policy "owner delete" on public.study_log for delete to authenticated using ((select private.is_owner()));
