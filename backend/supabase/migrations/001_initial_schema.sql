-- ProofHire AI — Initial Supabase PostgreSQL Schema
-- Run this migration in the Supabase SQL Editor

create extension if not exists "uuid-ossp";

-- 1. PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text not null,
  role text not null default 'recruiter' check (role in ('recruiter', 'admin')),
  created_at timestamptz not null default now()
);

-- 2. JOBS
create table if not exists public.jobs (
  id uuid primary key default uuid_generate_v4(),
  recruiter_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  department text default 'Engineering',
  description text not null,
  requirements jsonb not null default '[]'::jsonb,
  seniority text default 'Mid-Level',
  status text not null default 'open' check (status in ('open', 'closed', 'draft')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_jobs_recruiter_id on public.jobs(recruiter_id);

-- 3. CANDIDATES
create table if not exists public.candidates (
  id uuid primary key default uuid_generate_v4(),
  recruiter_id uuid not null references auth.users(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  github_username text not null,
  full_name text,
  email text,
  phone text,
  avatar_url text,
  bio text,
  resume_url text,
  resume_text text,
  github_summary jsonb not null default '{}'::jsonb,
  status text not null default 'Evaluated' check (status in ('Evaluated', 'Shortlisted', 'Rejected')),
  created_at timestamptz not null default now()
);

create index if not exists idx_candidates_job_id on public.candidates(job_id);
create index if not exists idx_candidates_recruiter_id on public.candidates(recruiter_id);
create unique index if not exists idx_candidates_job_github on public.candidates(job_id, lower(github_username));

-- 4. EVALUATIONS
create table if not exists public.evaluations (
  id uuid primary key default uuid_generate_v4(),
  candidate_id uuid not null unique references public.candidates(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  overall_score int not null check (overall_score >= 0 and overall_score <= 100),
  skills_score int not null default 0 check (skills_score >= 0 and skills_score <= 100),
  experience_score int not null default 0 check (experience_score >= 0 and experience_score <= 100),
  education_score int not null default 0 check (education_score >= 0 and education_score <= 100),
  score_breakdown jsonb not null default '{}'::jsonb,
  verified_skills jsonb not null default '[]'::jsonb,
  missing_skills jsonb not null default '[]'::jsonb,
  strengths jsonb not null default '[]'::jsonb,
  weaknesses jsonb not null default '[]'::jsonb,
  recommendation text default 'Consider',
  interview_questions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_evaluations_candidate_id on public.evaluations(candidate_id);
create index if not exists idx_evaluations_job_id on public.evaluations(job_id);

-- Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.candidates enable row level security;
alter table public.evaluations enable row level security;

create policy "Users manage own profile"
  on public.profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Recruiters manage own jobs"
  on public.jobs for all
  using (auth.uid() = recruiter_id)
  with check (auth.uid() = recruiter_id);

create policy "Recruiters manage own candidates"
  on public.candidates for all
  using (auth.uid() = recruiter_id)
  with check (auth.uid() = recruiter_id);

create policy "Recruiters view own evaluations"
  on public.evaluations for all
  using (
    exists (
      select 1 from public.jobs
      where jobs.id = evaluations.job_id and jobs.recruiter_id = auth.uid()
    )
  );
