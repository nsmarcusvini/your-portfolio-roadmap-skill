-- Studies progress: the live half of src/data/studies.ts.
--
-- The plan (roadmap, modules, topics, projects, certs, skills) stays in code.
-- Only what changes while studying lives here, keyed by the same string ids
-- the code uses (topic 'f-css.1', project 'vanilla-store', deliverable
-- 'vanilla-store/baseline', ...).
--
-- Access model: the site is public, so everything is world-readable and nothing
-- is writable from the API. The owner edits through Studio / service role,
-- which bypass RLS. No seed rows: an empty table means "nothing started".

-- ---------------------------------------------------------------------------
-- updated_at
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

-- progress.topics: absent row = 'planned'.
create table public.topic_progress (
  topic_id   text primary key,
  status     text not null check (status in ('planned', 'active', 'done')),
  updated_at timestamptz not null default now()
);

-- progress.certs
create table public.cert_progress (
  cert_id        text primary key,
  status         text not null check (status in ('planned', 'scheduled', 'passed')),
  exam_date      date,
  credential_url text,
  updated_at     timestamptz not null default now()
);

-- progress.projects: status is optional; when null the page derives it from the deliverables.
create table public.project_progress (
  project_id text primary key,
  status     text check (status in ('planned', 'active', 'done')),
  url        text,
  updated_at timestamptz not null default now()
);

-- progress.deliverables: keyed 'projectId/deliverableId' in code.
create table public.deliverable_progress (
  project_id     text not null,
  deliverable_id text not null,
  done           boolean not null default true,
  updated_at     timestamptz not null default now(),
  primary key (project_id, deliverable_id)
);

-- progress.skills: self-assessment 0-5, kept as history for the evolution chart.
create table public.skill_assessments (
  skill_id    text not null,
  assessed_on date not null default current_date,
  level       smallint not null check (level between 0 and 5),
  created_at  timestamptz not null default now(),
  primary key (skill_id, assessed_on)
);

-- Study log (hours per session or week). progress.hours is derived from this.
create table public.study_log (
  id         bigint generated always as identity primary key,
  logged_on  date not null default current_date,
  phase      smallint check (phase between 0 and 5),
  week       smallint check (week >= 0),
  hours      numeric(4, 1) not null check (hours >= 0),
  topics     text[] not null default '{}',
  notes      text,
  links      jsonb not null default '[]'::jsonb check (jsonb_typeof(links) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index study_log_logged_on_idx on public.study_log (logged_on desc);

-- ---------------------------------------------------------------------------
-- Views the page reads (security_invoker so RLS of the tables applies)
-- ---------------------------------------------------------------------------

-- Latest level per skill: replaces progress.skills.
create view public.skill_current
with (security_invoker = true) as
select distinct on (skill_id) skill_id, level, assessed_on
from public.skill_assessments
order by skill_id, assessed_on desc;

-- Total hours: replaces progress.hours.
create view public.study_hours
with (security_invoker = true) as
select coalesce(sum(hours), 0)::numeric(8, 1) as hours
from public.study_log;

-- ---------------------------------------------------------------------------
-- updated_at triggers
-- ---------------------------------------------------------------------------
create trigger topic_progress_updated_at       before update on public.topic_progress       for each row execute function public.set_updated_at();
create trigger cert_progress_updated_at        before update on public.cert_progress        for each row execute function public.set_updated_at();
create trigger project_progress_updated_at     before update on public.project_progress     for each row execute function public.set_updated_at();
create trigger deliverable_progress_updated_at before update on public.deliverable_progress for each row execute function public.set_updated_at();
create trigger study_log_updated_at            before update on public.study_log            for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- RLS: read-only for the API roles, writes only via Studio / service role.
-- ---------------------------------------------------------------------------
alter table public.topic_progress       enable row level security;
alter table public.cert_progress        enable row level security;
alter table public.project_progress     enable row level security;
alter table public.deliverable_progress enable row level security;
alter table public.skill_assessments    enable row level security;
alter table public.study_log            enable row level security;

create policy "public read" on public.topic_progress       for select to anon, authenticated using (true);
create policy "public read" on public.cert_progress        for select to anon, authenticated using (true);
create policy "public read" on public.project_progress     for select to anon, authenticated using (true);
create policy "public read" on public.deliverable_progress for select to anon, authenticated using (true);
create policy "public read" on public.skill_assessments    for select to anon, authenticated using (true);
create policy "public read" on public.study_log            for select to anon, authenticated using (true);

-- Belt and braces: Supabase grants all privileges to anon/authenticated by default.
-- Take everything back and give only SELECT, so a future mistaken policy cannot open writes.
revoke all on public.topic_progress, public.cert_progress, public.project_progress,
              public.deliverable_progress, public.skill_assessments, public.study_log,
              public.skill_current, public.study_hours
  from anon, authenticated;

grant select on public.topic_progress, public.cert_progress, public.project_progress,
                public.deliverable_progress, public.skill_assessments, public.study_log,
                public.skill_current, public.study_hours
  to anon, authenticated;
