-- Run in Supabase SQL editor or via CLI migration
create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  source text default 'website'
);

alter table public.contact_submissions enable row level security;

-- Public can insert (website form); no public reads
create policy "Allow anon insert contact_submissions"
  on public.contact_submissions
  for insert
  to anon
  with check (true);

-- Service role bypasses RLS by default when using service key
