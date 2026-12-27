-- Makes one existing, email-confirmed user an admin. Run in the SQL Editor.
-- Replace the address below, and do not commit the real one.
do $$
declare
  v_email constant text := 'admin@example.com';
  v_user_id uuid;
begin
  select id into v_user_id
  from auth.users
  where lower(email) = lower(v_email)
    and email_confirmed_at is not null
    and is_sso_user is false;

  if v_user_id is null then
    raise exception 'No confirmed user has the email %.', v_email;
  end if;

  insert into private.admin_users (user_id)
  values (v_user_id)
  on conflict (user_id) do nothing;
end;
$$;

select a.user_id, u.email, a.created_at, u.last_sign_in_at
from private.admin_users a
join auth.users u on u.id = a.user_id
order by a.created_at;
