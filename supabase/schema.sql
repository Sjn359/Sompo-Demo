-- Berjaya Sompo AI Coach: basic data model.
-- Run once in Supabase: SQL Editor -> New query -> paste all -> Run.
-- learners 1 -> many attempts 1 -> many responses; items is the catalog.

create table if not exists learners (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  team        text,
  created_at  timestamptz not null default now()
);

create table if not exists items (
  id    text primary key,                 -- e.g. 'p:sme', 'c:prompting', 'r:claim', 'm:sme'
  kind  text not null check (kind in ('product','course','roleplay','module')),
  name  text not null
);

create table if not exists attempts (
  id          bigint generated always as identity primary key,
  learner_id  uuid not null references learners(id) on delete cascade,
  item_id     text not null references items(id),
  attempt_no  int  not null default 1,
  score       int  check (score between 0 and 100),
  passed      boolean not null default false,
  missed      jsonb not null default '[]'::jsonb,
  created_at  timestamptz not null default now()
);
create index if not exists attempts_learner_idx on attempts(learner_id);
create index if not exists attempts_item_idx    on attempts(item_id);

create table if not exists responses (
  id           bigint generated always as identity primary key,
  attempt_id   bigint not null references attempts(id) on delete cascade,
  seq          int  not null,
  speaker      text not null check (speaker in ('learner','coach','customer')),
  question     text,
  answer       text,
  score        int  check (score between 0 and 100),
  feedback     text,
  is_followup  boolean not null default false,
  created_at   timestamptz not null default now()
);
create index if not exists responses_attempt_idx on responses(attempt_id);

-- Calculated progress: one row per learner per item.
create or replace view learner_progress with (security_invoker = on) as
select
  l.id   as learner_id,
  l.name as learner_name,
  a.item_id,
  i.kind,
  i.name as item_name,
  count(*)                                             as attempts,
  max(a.score)                                         as best_score,
  (array_agg(a.score order by a.created_at desc))[1]   as latest_score,
  bool_or(a.passed)                                    as completed,
  count(*) > 1                                         as repeated,
  (count(*) >= 3 and not bool_or(a.passed))            as needs_coaching,
  max(a.created_at)                                    as last_attempt
from attempts a
join learners l on l.id = a.learner_id
join items    i on i.id = a.item_id
group by l.id, l.name, a.item_id, i.kind, i.name;

-- Private: row level security on, no policies. Only the server function
-- (using the Supabase secret key) can read or write. The public key gets nothing.
alter table learners  enable row level security;
alter table items     enable row level security;
alter table attempts  enable row level security;
alter table responses enable row level security;
revoke all on learners, items, attempts, responses, learner_progress from anon, authenticated;

-- Catalog (matches the ids used in the app).
insert into items (id, kind, name) values
  ('p:sme',        'product',  'SOMPO FlexiSME'),
  ('p:motor',      'product',  'SOMPO Motor'),
  ('p:travel',     'product',  'SOMPO TravelSafe+'),
  ('p:house',      'product',  'SOMPO Home Content'),
  ('c:prompting',  'course',   'Prompt Engineering'),
  ('c:work',       'course',   'AI for Insurance Work'),
  ('c:responsible','course',   'Responsible AI and Data Protection'),
  ('c:evaluate',   'course',   'Training and Evaluating AI'),
  ('r:sme',        'roleplay', 'Mr. Lim · "I already have fire insurance"'),
  ('r:motor',      'roleplay', 'Puan Aisyah · "Another quote is cheaper"'),
  ('r:claim',      'roleplay', 'Daniel · "My bag never arrived"'),
  ('r:vul',        'roleplay', 'Mdm. Wong · "My husband used to handle this"'),
  ('m:sme',        'module',   'Coaching module · SOMPO FlexiSME'),
  ('m:motor',      'module',   'Coaching module · SOMPO Motor'),
  ('m:travel',     'module',   'Coaching module · SOMPO TravelSafe+'),
  ('m:house',      'module',   'Coaching module · SOMPO Home Content'),
  ('m:prompting',  'module',   'Coaching module · Prompt Engineering'),
  ('m:work',       'module',   'Coaching module · AI for Insurance Work'),
  ('m:responsible','module',   'Coaching module · Responsible AI and Data Protection'),
  ('m:evaluate',   'module',   'Coaching module · Training and Evaluating AI')
on conflict (id) do update set kind = excluded.kind, name = excluded.name;
