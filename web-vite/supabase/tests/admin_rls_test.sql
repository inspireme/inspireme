-- Behaviour test for 003-006. Run on a LOCAL or STAGING database only, never on
-- production: it creates test users and rows, then rolls everything back.
-- It raises an exception on the first failure.
begin;

create function pg_temp.act_as(p_role text, p_user uuid default null) returns void
language plpgsql as $$
begin
  perform set_config('request.jwt.claims',
    case when p_user is null then '' else json_build_object('sub', p_user, 'role', p_role)::text end, true);
  perform set_config('role', p_role, true);
end $$;

-- Runs a statement as the current role. Returns affected rows, or -1 if denied.
create function pg_temp.try(p_sql text) returns bigint
language plpgsql as $$
declare n bigint;
begin
  execute p_sql;
  get diagnostics n = row_count;
  return n;
exception when insufficient_privilege then
  return -1;
end $$;

create function pg_temp.expect(p_name text, p_sql text, p_expected bigint) returns void
language plpgsql as $$
declare n bigint := pg_temp.try(p_sql);
begin
  if n is distinct from p_expected then
    raise exception 'FAIL: % (expected %, got %)', p_name, p_expected, n;
  end if;
  raise notice 'ok: %', p_name;
end $$;

insert into auth.users (id, email) values
  ('00000000-0000-4000-9000-000000000001', 'rls-admin@test.invalid'),
  ('00000000-0000-4000-9000-000000000002', 'rls-user@test.invalid');
insert into private.admin_users (user_id) values ('00000000-0000-4000-9000-000000000001');

-- Fixed ids keep the test independent of any rows that already exist.
insert into public.enquiries (id, type, name, email, phone, message, source_page)
  values ('00000000-0000-4000-9000-0000000000e1', 'contact', 'T', 't@test.invalid', '00000', 'rls test message', '/contact');
insert into public.blog_posts (id, title, slug, published, published_at) values
  ('00000000-0000-4000-9000-0000000000b1', 'live', 'rls-live', true, now() - interval '1 day'),
  ('00000000-0000-4000-9000-0000000000b2', 'undated', 'rls-undated', true, null),
  ('00000000-0000-4000-9000-0000000000b3', 'future', 'rls-future', true, now() + interval '1 day'),
  ('00000000-0000-4000-9000-0000000000b4', 'draft', 'rls-draft', false, null),
  ('00000000-0000-4000-9000-0000000000b5', 'null flag', 'rls-null', null, null);
insert into public.achievements (id, title) values ('00000000-0000-4000-9000-0000000000a1', 'a');
insert into public.media_items (id, title, url, published) values
  ('00000000-0000-4000-9000-0000000000c1', 'live', 'https://test.invalid', true),
  ('00000000-0000-4000-9000-0000000000c2', 'draft', 'https://test.invalid', false);

-- Visitor -------------------------------------------------------------------
select pg_temp.act_as('anon');
select pg_temp.expect('anon cannot read enquiries', 'select 1 from public.enquiries', -1);
select pg_temp.expect('anon cannot insert enquiries', $$insert into public.enquiries (type, name, email, phone, message, source_page) values ('contact','x','x','x','x','/')$$, -1);
select pg_temp.expect('anon cannot update enquiries', $$update public.enquiries set status = 'closed'$$, -1);
select pg_temp.expect('anon cannot delete enquiries', 'delete from public.enquiries', -1);
select pg_temp.expect('anon reads only live posts', $$select 1 from public.blog_posts where slug like 'rls-%'$$, 2);
select pg_temp.expect('anon reads achievements', $$select 1 from public.achievements where id = '00000000-0000-4000-9000-0000000000a1'$$, 1);
select pg_temp.expect('anon reads only published media', $$select 1 from public.media_items where url = 'https://test.invalid'$$, 1);
select pg_temp.expect('anon cannot insert posts', $$insert into public.blog_posts (title, slug) values ('x','rls-x')$$, -1);
select pg_temp.expect('anon cannot update achievements', $$update public.achievements set title = 'x'$$, -1);
select pg_temp.expect('anon cannot delete media', 'delete from public.media_items', -1);
select pg_temp.expect('anon cannot truncate', 'truncate public.blog_posts', -1);
select pg_temp.expect('anon cannot call is_admin', 'select public.is_admin()', -1);
select pg_temp.expect('anon cannot read the admin list', 'select 1 from private.admin_users', -1);
select pg_temp.expect('anon cannot call the rate limiter', $$select public.consume_enquiry_rate_limit('x')$$, -1);
reset role;

-- Signed-in account that is not an admin --------------------------------------
select pg_temp.act_as('authenticated', '00000000-0000-4000-9000-000000000002');
select pg_temp.expect('user is not an admin', 'select 1 where public.is_admin()', 0);
select pg_temp.expect('user sees no enquiries', 'select 1 from public.enquiries', 0);
select pg_temp.expect('user updates no enquiries', $$update public.enquiries set status = 'closed'$$, 0);
select pg_temp.expect('user deletes no enquiries', 'delete from public.enquiries', 0);
select pg_temp.expect('user cannot insert enquiries', $$insert into public.enquiries (type, name, email, phone, message, source_page) values ('contact','x','x','x','x','/')$$, -1);
select pg_temp.expect('user reads only live posts', $$select 1 from public.blog_posts where slug like 'rls-%'$$, 2);
select pg_temp.expect('user reads only published media', $$select 1 from public.media_items where url = 'https://test.invalid'$$, 1);
select pg_temp.expect('user cannot insert posts', $$insert into public.blog_posts (title, slug) values ('x','rls-x')$$, -1);
select pg_temp.expect('user cannot insert achievements', $$insert into public.achievements (title) values ('x')$$, -1);
select pg_temp.expect('user cannot insert media', $$insert into public.media_items (title, url) values ('x','x')$$, -1);
select pg_temp.expect('user updates no posts', $$update public.blog_posts set title = 'x'$$, 0);
select pg_temp.expect('user updates no achievements', $$update public.achievements set title = 'x'$$, 0);
select pg_temp.expect('user updates no media', $$update public.media_items set title = 'x'$$, 0);
select pg_temp.expect('user deletes no posts', 'delete from public.blog_posts', 0);
select pg_temp.expect('user deletes no achievements', 'delete from public.achievements', 0);
select pg_temp.expect('user deletes no media', 'delete from public.media_items', 0);
select pg_temp.expect('user cannot read the admin list', 'select 1 from private.admin_users', -1);
select pg_temp.expect('user cannot make themselves admin', $$insert into private.admin_users (user_id) values ('00000000-0000-4000-9000-000000000002')$$, -1);
reset role;

-- Admin -----------------------------------------------------------------------
select pg_temp.act_as('authenticated', '00000000-0000-4000-9000-000000000001');
select pg_temp.expect('admin is an admin', 'select 1 where public.is_admin()', 1);
select pg_temp.expect('admin reads enquiries', $$select 1 from public.enquiries where id = '00000000-0000-4000-9000-0000000000e1'$$, 1);
select pg_temp.expect('admin updates follow-up', $$update public.enquiries set status = 'contacted', internal_notes = 'n' where id = '00000000-0000-4000-9000-0000000000e1'$$, 1);
select pg_temp.expect('admin cannot rewrite the sender', $$update public.enquiries set email = 'x' where id = '00000000-0000-4000-9000-0000000000e1'$$, -1);
select pg_temp.expect('admin deletes enquiries', $$delete from public.enquiries where id = '00000000-0000-4000-9000-0000000000e1'$$, 1);
select pg_temp.expect('admin reads all posts', $$select 1 from public.blog_posts where slug like 'rls-%'$$, 5);
select pg_temp.expect('admin inserts posts', $$insert into public.blog_posts (title, slug) values ('x','rls-x')$$, 1);
select pg_temp.expect('admin updates drafts', $$update public.blog_posts set published = true where slug = 'rls-draft'$$, 1);
select pg_temp.expect('admin deletes posts', $$delete from public.blog_posts where slug like 'rls-%'$$, 6);
select pg_temp.expect('admin inserts achievements', $$insert into public.achievements (id, title) values ('00000000-0000-4000-9000-0000000000a2','x')$$, 1);
select pg_temp.expect('admin updates achievements', $$update public.achievements set title = 'y' where id = '00000000-0000-4000-9000-0000000000a2'$$, 1);
select pg_temp.expect('admin deletes achievements', $$delete from public.achievements where id = '00000000-0000-4000-9000-0000000000a2'$$, 1);
select pg_temp.expect('admin inserts media', $$insert into public.media_items (title, url) values ('x','https://test.invalid')$$, 1);
select pg_temp.expect('admin updates media', $$update public.media_items set title = 'y' where url = 'https://test.invalid'$$, 3);
select pg_temp.expect('admin deletes media', $$delete from public.media_items where url = 'https://test.invalid'$$, 3);
select pg_temp.expect('admin cannot edit the admin list', 'delete from private.admin_users', -1);
reset role;

-- Edge Function -----------------------------------------------------------------
select pg_temp.act_as('service_role');
select pg_temp.expect('Edge Function inserts enquiries', $$insert into public.enquiries (type, name, email, phone, message, source_page, event_date) values ('speaking','x','x','x','x','/','2027-01-31')$$, 1);
select pg_temp.expect('Edge Function uses the rate limiter', $$select public.consume_enquiry_rate_limit('rls-test')$$, 1);
select pg_temp.expect('service_role cannot read the admin list', 'select 1 from private.admin_users', -1);
reset role;

-- Revocation applies to the same, still valid session -----------------------------
delete from private.admin_users where user_id = '00000000-0000-4000-9000-000000000001';
select pg_temp.act_as('authenticated', '00000000-0000-4000-9000-000000000001');
select pg_temp.expect('revoked admin sees no enquiries', 'select 1 from public.enquiries', 0);
reset role;

rollback;
