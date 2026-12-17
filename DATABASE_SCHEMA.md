# ProofHire AI — Database Schema (Supabase PostgreSQL)

## 1. Entity Relationship Diagram

```text
auth.users (Supabase Managed)
   │ 1
   │
   ▼ *
jobs
   │ 1
   │
   ▼ *
candidates
   │ 1
   │
   ▼ 1
evaluations
```

---

## 2. SQL Schema & Indexes

Run this SQL in the **Supabase SQL Editor**:

```sql
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. JOBS TABLE
create table public.jobs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text not null,
  required_skills jsonb not null default '[]'::jsonb,
  seniority text default 'Mid-Level',
  created_at timestamptz not null default now()
);

create index idx_jobs_user_id on public.jobs(user_id);

-- 2. CANDIDATES TABLE
create table public.candidates (
  id uuid primary key default uuid_generate_v4(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  github_username text not null,
  full_name text,
  avatar_url text,
  bio text,
  resume_text text,
  github_summary jsonb not null default '{}'::jsonb,
  status text not null default 'Evaluated' check (status in ('Evaluated', 'Shortlisted', 'Rejected')),
  created_at timestamptz not null default now()
);

create index idx_candidates_job_id on public.candidates(job_id);
create unique index idx_candidates_job_github on public.candidates(job_id, lower(github_username));

-- 3. EVALUATIONS TABLE
create table public.evaluations (
  id uuid primary key default uuid_generate_v4(),
  candidate_id uuid not null unique references public.candidates(id) on delete cascade,
  overall_score int not null check (overall_score >= 0 and overall_score <= 100),
  score_breakdown jsonb not null default '{}'::jsonb,
  verified_skills jsonb not null default '[]'::jsonb,
  missing_skills jsonb not null default '[]'::jsonb,
  strengths jsonb not null default '[]'::jsonb,
  gaps jsonb not null default '[]'::jsonb,
  interview_questions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_evaluations_candidate_id on public.evaluations(candidate_id);
```

---

## 3. Row Level Security (RLS) Policies

```sql
alter table public.jobs enable row level security;
alter table public.candidates enable row level security;
alter table public.evaluations enable row level security;

-- Jobs: users can only access their own jobs
create policy "Users manage own jobs"
  on public.jobs for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Candidates: users can only access candidates belonging to their jobs
create policy "Users manage candidates of own jobs"
  on public.candidates for all
  using (
    exists (
      select 1 from public.jobs
      where jobs.id = candidates.job_id and jobs.user_id = auth.uid()
    )
  );

-- Evaluations: users can only access evaluations of their candidates
create policy "Users manage evaluations of own candidates"
  on public.evaluations for all
  using (
    exists (
      select 1 from public.candidates
      join public.jobs on jobs.id = candidates.job_id
      where candidates.id = evaluations.candidate_id and jobs.user_id = auth.uid()
    )
  );
```
