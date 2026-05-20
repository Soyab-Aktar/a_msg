create extension if not exists pgcrypto;

create table if not exists public.question_responses (
  id uuid primary key default gen_random_uuid(),
  question_text text not null,
  selected_answers text[] not null,
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.question_responses
drop column if exists selected_answer;

alter table public.question_responses
add column if not exists selected_answers text[] not null default '{}';

alter table public.question_responses enable row level security;

create policy "Allow public inserts for surprise responses"
on public.question_responses
for insert
to anon
with check (true);

create policy "Allow authenticated reads for owner review"
on public.question_responses
for select
to authenticated
using (true);
