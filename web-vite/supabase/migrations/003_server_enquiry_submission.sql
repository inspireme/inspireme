create table if not exists public.enquiry_rate_limits (
  ip_hash text primary key,
  window_start timestamptz not null,
  request_count integer not null check (request_count > 0)
);

create index if not exists enquiry_rate_limits_window_start_idx
  on public.enquiry_rate_limits (window_start);

alter table public.enquiry_rate_limits enable row level security;
revoke all on public.enquiry_rate_limits from PUBLIC, anon, authenticated;
grant select, insert, update, delete on public.enquiry_rate_limits to service_role;

drop policy if exists "Anyone can submit an enquiry" on public.enquiries;
revoke insert on public.enquiries from PUBLIC, anon, authenticated;
grant insert on public.enquiries to service_role;

create or replace function public.consume_enquiry_rate_limit(
  p_ip_hash text,
  p_window_seconds integer default 60,
  p_max_requests integer default 5
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_request_count integer;
begin
  if p_ip_hash = '' or p_window_seconds < 1 or p_max_requests < 1 then
    raise exception 'Invalid rate limit parameters.';
  end if;

  delete from public.enquiry_rate_limits
  where window_start < v_now - interval '1 day';

  insert into public.enquiry_rate_limits as current_limit (
    ip_hash,
    window_start,
    request_count
  )
  values (p_ip_hash, v_now, 1)
  on conflict (ip_hash) do update
  set
    window_start = case
      when current_limit.window_start <= v_now - (p_window_seconds * interval '1 second')
        then v_now
      else current_limit.window_start
    end,
    request_count = case
      when current_limit.window_start <= v_now - (p_window_seconds * interval '1 second')
        then 1
      else current_limit.request_count + 1
    end
  returning request_count into v_request_count;

  return v_request_count <= p_max_requests;
end;
$$;

revoke all on function public.consume_enquiry_rate_limit(text, integer, integer)
  from PUBLIC, anon, authenticated;
grant execute on function public.consume_enquiry_rate_limit(text, integer, integer)
  to service_role;
