-- READ-ONLY. Run after 003-006 and grant_admin.sql. Every row should show ok = true.
select 'RLS is on for every public table' as check_name,
  not exists (select 1 from pg_class
    where relnamespace = 'public'::regnamespace and relkind in ('r', 'p')
      and not relrowsecurity) as ok
union all
select 'exactly the 17 expected policies exist',
  (select count(*) from pg_policies where schemaname = 'public') = 17
  and not exists (select 1 from pg_policies where schemaname = 'public'
    and policyname !~ '^(enquiries|blog_posts|achievements|media_items)_(anon|authenticated|public|admin)_(select|insert|update|delete)$')
union all
select 'anon has no access to enquiries',
  not has_any_column_privilege('anon', 'public.enquiries', 'select, insert, update')
  and not has_table_privilege('anon', 'public.enquiries', 'delete, truncate')
union all
select 'anon cannot write CMS content',
  not exists (select 1
    from unnest(array['blog_posts', 'achievements', 'media_items']) as t
    where has_table_privilege('anon', 'public.' || t, 'insert, update, delete, truncate'))
union all
select 'admins can update only status and internal_notes on enquiries',
  (select array_agg(attname::text order by attname::text) from pg_attribute
    where attrelid = 'public.enquiries'::regclass and attnum > 0 and not attisdropped
      and has_column_privilege('authenticated', attrelid, attnum, 'update'))
    = array['internal_notes', 'status']
union all
select 'no API role can touch the admin list',
  not exists (select 1 from unnest(array['anon', 'authenticated', 'service_role']) as r
    where has_table_privilege(r, 'private.admin_users', 'select, insert, update, delete, truncate'))
union all
select 'anon cannot call is_admin',
  not has_function_privilege('anon', 'public.is_admin()', 'execute')
  and not has_function_privilege('anon', 'private.is_admin()', 'execute')
union all
select 'service_role can insert enquiries',
  has_table_privilege('service_role', 'public.enquiries', 'insert')
union all
select 'at least one admin exists',
  exists (select 1 from private.admin_users);
