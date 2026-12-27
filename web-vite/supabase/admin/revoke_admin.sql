-- Removes admin rights from one user. Takes effect on their next request.
-- The account itself stays. Refuses to remove the last admin.
do $$
declare
  v_email constant text := 'admin@example.com';
  v_user_id uuid;
begin
  lock table private.admin_users in exclusive mode;

  select a.user_id into v_user_id
  from private.admin_users a
  join auth.users u on u.id = a.user_id
  where lower(u.email) = lower(v_email);

  if v_user_id is null then
    raise exception '% is not an admin.', v_email;
  end if;
  if (select count(*) from private.admin_users) = 1 then
    raise exception 'This is the last admin. Grant another admin first.';
  end if;

  delete from private.admin_users where user_id = v_user_id;
end;
$$;

select a.user_id, u.email, a.created_at, u.last_sign_in_at
from private.admin_users a
join auth.users u on u.id = a.user_id
order by a.created_at;
