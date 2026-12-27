-- Replaces every policy and API grant on the four application tables.
-- Requires 003 (server-side enquiry insert) and 004 (private.is_admin).
-- No begin/commit here: Supabase runs each migration file in one transaction.

-- Permissive policies are combined with OR, so one forgotten policy reopens the
-- table. The live database has policies that are in no migration file, therefore
-- all policies are removed by lookup and not by a fixed list of names.
do $$
declare
  p record;
begin
  for p in
    select tablename, policyname
    from pg_catalog.pg_policies
    where schemaname = 'public'
      and tablename in ('enquiries', 'blog_posts', 'achievements', 'media_items')
  loop
    raise notice 'Dropping policy "%" on public.%', p.policyname, p.tablename;
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end;
$$;

alter table public.enquiries enable row level security;
alter table public.blog_posts enable row level security;
alter table public.achievements enable row level security;
alter table public.media_items enable row level security;

revoke all on public.enquiries, public.blog_posts, public.achievements, public.media_items
  from public, anon, authenticated;

-- enquiries: no public access. Rows are created only by the submit-enquiry Edge
-- Function (service_role). Admins may change only the follow-up columns.
grant select, delete on public.enquiries to authenticated;
grant update (status, internal_notes) on public.enquiries to authenticated;

create policy enquiries_admin_select on public.enquiries
  for select to authenticated
  using ((select private.is_admin()));
create policy enquiries_admin_update on public.enquiries
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));
create policy enquiries_admin_delete on public.enquiries
  for delete to authenticated
  using ((select private.is_admin()));

-- CMS tables: visitors read published content, admins do everything.
grant select on public.blog_posts, public.achievements, public.media_items to anon;
grant select, insert, update, delete
  on public.blog_posts, public.achievements, public.media_items
  to authenticated;

-- blog_posts: drafts and posts dated in the future are hidden from non-admins.
create policy blog_posts_anon_select on public.blog_posts
  for select to anon
  using (published is true and (published_at is null or published_at <= now()));
create policy blog_posts_authenticated_select on public.blog_posts
  for select to authenticated
  using (
    (published is true and (published_at is null or published_at <= now()))
    or (select private.is_admin())
  );
create policy blog_posts_admin_insert on public.blog_posts
  for insert to authenticated
  with check ((select private.is_admin()));
create policy blog_posts_admin_update on public.blog_posts
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));
create policy blog_posts_admin_delete on public.blog_posts
  for delete to authenticated
  using ((select private.is_admin()));

-- achievements: the table has no draft flag, so every row is public content.
create policy achievements_public_select on public.achievements
  for select to anon, authenticated
  using (true);
create policy achievements_admin_insert on public.achievements
  for insert to authenticated
  with check ((select private.is_admin()));
create policy achievements_admin_update on public.achievements
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));
create policy achievements_admin_delete on public.achievements
  for delete to authenticated
  using ((select private.is_admin()));

-- media_items: unpublished items are hidden from non-admins.
create policy media_items_anon_select on public.media_items
  for select to anon
  using (published is true);
create policy media_items_authenticated_select on public.media_items
  for select to authenticated
  using (published is true or (select private.is_admin()));
create policy media_items_admin_insert on public.media_items
  for insert to authenticated
  with check ((select private.is_admin()));
create policy media_items_admin_update on public.media_items
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));
create policy media_items_admin_delete on public.media_items
  for delete to authenticated
  using ((select private.is_admin()));

-- Tables created later by this role start with no API access at all. (The live
-- defaults include TRUNCATE, which row level security does not cover.)
alter default privileges in schema public revoke all on tables from anon, authenticated;
