-- Undoes 005: restores the policies and grants that were live after 003.
--
-- DANGER: this gives EVERY signed-in account full access to enquiries and CMS
-- content again. Turn off public sign-ups in the Supabase Dashboard first. If the
-- only problem is a locked-out admin, run admin/grant_admin.sql instead.
--
-- To confirm, change 'no' to 'yes' below.
begin;

set local app.confirm_insecure_rollback = 'no';

do $$
declare
  p record;
begin
  if current_setting('app.confirm_insecure_rollback') <> 'yes' then
    raise exception 'Rollback not confirmed: it reopens all data to every signed-in account.';
  end if;

  for p in
    select tablename, policyname
    from pg_catalog.pg_policies
    where schemaname = 'public'
      and tablename in ('enquiries', 'blog_posts', 'achievements', 'media_items')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end;
$$;

revoke all on public.enquiries, public.blog_posts, public.achievements, public.media_items
  from public, anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;
grant select on public.blog_posts, public.achievements, public.media_items to anon;
grant select, insert, update, delete
  on public.blog_posts, public.achievements, public.media_items
  to authenticated;

create policy "Authenticated users can view enquiries" on public.enquiries
  for select to authenticated using (true);
create policy "authenticated can read all enquiries" on public.enquiries
  for select to authenticated using (true);
create policy "Authenticated users can update enquiries" on public.enquiries
  for update to authenticated using (true) with check (true);
create policy "authenticated can update enquiries" on public.enquiries
  for update to authenticated using (true) with check (true);
create policy "Authenticated users can delete enquiries" on public.enquiries
  for delete to authenticated using (true);
-- Has no effect after 003, which removed the matching INSERT grant.
create policy "anon can insert enquiries" on public.enquiries
  for insert to anon with check (true);

create policy "Public can read published blog posts" on public.blog_posts
  for select to anon using (published = true);
create policy "Authenticated users manage blog posts" on public.blog_posts
  for all to authenticated using (true) with check (true);
create policy "Public can read achievements" on public.achievements
  for select to anon using (true);
create policy "Authenticated users manage achievements" on public.achievements
  for all to authenticated using (true) with check (true);
create policy "Public can read published media" on public.media_items
  for select to anon using (published = true);
create policy "Authenticated users manage media" on public.media_items
  for all to authenticated using (true) with check (true);

alter default privileges in schema public
  grant truncate, references, trigger, maintain on tables to anon, authenticated;

commit;
