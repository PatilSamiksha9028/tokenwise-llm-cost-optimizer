create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  public_report jsonb not null,
  email text,
  company text,
  created_at timestamptz not null default now()
);
create index if not exists reports_created_at_idx on public.reports(created_at desc);
alter table public.reports enable row level security;
-- No public policies are added. Use the service role only in server routes.
