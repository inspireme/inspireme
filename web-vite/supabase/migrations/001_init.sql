create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('consultation', 'speaking', 'contact')),
  name text not null,
  email text not null,
  phone text not null,
  program text,
  organisation text,
  event_date date,
  audience_size text,
  topic text,
  message text not null,
  source_page text not null,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'converted', 'closed')),
  internal_notes text,
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_type_status_idx on public.enquiries (type, status);

alter table public.enquiries enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on public.enquiries to anon;
grant select, update, delete on public.enquiries to authenticated;

create policy "Anyone can submit an enquiry"
  on public.enquiries
  for insert
  to anon
  with check (true);

create policy "Authenticated users can view enquiries"
  on public.enquiries
  for select
  to authenticated
  using (true);

create policy "Authenticated users can update enquiries"
  on public.enquiries
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can delete enquiries"
  on public.enquiries
  for delete
  to authenticated
  using (true);

-- Admin access uses Supabase Auth email/password. Create users in the Supabase
-- dashboard and disable public sign-ups; every authenticated account can access this CRM.
