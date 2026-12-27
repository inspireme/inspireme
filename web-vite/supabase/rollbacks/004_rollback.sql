-- Undoes 004. Roll back 005 first: while its policies use private.is_admin(),
-- the drop below fails and nothing changes (there is no CASCADE on purpose).
-- This deletes the admin list, so save the output of this query beforehand:
--   select * from private.admin_users;
begin;
drop function public.is_admin();
drop function private.is_admin();
drop table private.admin_users;
drop schema private;
commit;
