-- READ-ONLY. Run before applying 003-006. Every row should show ok = true.
select 'only 001 and 002 are applied' as check_name,
  (select array_agg(version order by version) from supabase_migrations.schema_migrations)
    = array['001', '002'] as ok
union all
select 'admin objects do not exist yet',
  to_regclass('private.admin_users') is null and to_regprocedure('public.is_admin()') is null
union all
select 'no enquiry lacks phone, message or source_page (006)',
  not exists (select 1 from public.enquiries
    where phone is null or message is null or source_page is null)
union all
select 'every event_date is YYYY-MM-DD (006)',
  not exists (select 1 from public.enquiries where event_date::text !~ '^\d{4}-\d{2}-\d{2}$')
union all
select 'a confirmed user exists to become admin',
  exists (select 1 from auth.users where email_confirmed_at is not null)
union all
select 'no unknown tables or views in public',
  not exists (select 1 from pg_class
    where relnamespace = 'public'::regnamespace and relkind in ('r', 'p', 'v', 'm', 'f')
      and relname not in ('enquiries', 'blog_posts', 'achievements', 'media_items'));
