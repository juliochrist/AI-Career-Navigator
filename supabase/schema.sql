create extension if not exists pgcrypto;

create table if not exists public.assessment_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  answers jsonb not null,
  scores jsonb not null,
  top_careers jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists assessment_results_user_created_at_idx
on public.assessment_results (user_id, created_at desc);

alter table public.assessment_results enable row level security;

drop policy if exists "Users can select their own assessment results" on public.assessment_results;
drop policy if exists "Users can insert their own assessment results" on public.assessment_results;
drop policy if exists "Users can delete their own assessment results" on public.assessment_results;

create policy "Users can select their own assessment results"
on public.assessment_results
for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can insert their own assessment results"
on public.assessment_results
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Users can delete their own assessment results"
on public.assessment_results
for delete
to authenticated
using (auth.uid() = user_id);
