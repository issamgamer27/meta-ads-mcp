-- Meta Ads MCP - Initial Schema
-- Run this in Supabase SQL Editor

create table if not exists public.meta_account_aliases (
  id uuid primary key default gen_random_uuid(),
  ad_account_id text not null unique,
  alias text not null,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.meta_tool_calls (
  id uuid primary key default gen_random_uuid(),
  tool_name text not null,
  arguments jsonb,
  result jsonb,
  error text,
  duration_ms integer,
  ad_account_id text,
  created_at timestamptz default now()
);

alter table public.meta_account_aliases enable row level security;
alter table public.meta_tool_calls enable row level security;

-- Allow service role full access
create policy "service_role_all_aliases" on public.meta_account_aliases
  for all using (true) with check (true);

create policy "service_role_all_tool_calls" on public.meta_tool_calls
  for all using (true) with check (true);
