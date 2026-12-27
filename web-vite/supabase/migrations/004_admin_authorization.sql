-- Admin identity. Being signed in is not enough: a user is an admin only when
-- their auth.users id is listed in private.admin_users.
-- This migration adds nobody. Run supabase/admin/grant_admin.sql afterwards.
-- No begin/commit here: Supabase runs each migration file in one transaction.

-- "private" is not in the Data API's exposed schemas, so PostgREST cannot reach it.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated, service_role;

create table private.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  note text,
  created_at timestamptz not null default now()
);

comment on table private.admin_users is
  'Admin allowlist. Managed only by the database owner through the SQL Editor.';

-- No policies and no grants on purpose: no API role can read or change the list.
alter table private.admin_users enable row level security;
revoke all on private.admin_users from public, anon, authenticated, service_role;

-- SECURITY DEFINER lets the check read the list without exposing it to callers.
-- It takes no argument, so a caller can only ask about themselves.
create function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from private.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function private.is_admin() from public, anon, authenticated, service_role;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

-- API entry point for the frontend: supabase.rpc('is_admin').
create function public.is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select private.is_admin();
$$;

revoke all on function public.is_admin() from public, anon, authenticated, service_role;
grant execute on function public.is_admin() to authenticated;
