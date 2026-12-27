-- The live enquiries table was created by hand before 001, so "create table if
-- not exists" skipped it: event_date is text, and phone, message and source_page
-- are nullable. This brings it to the shape that 001 declares.
-- It never edits rows: if existing data does not fit, it stops and changes nothing.
-- No begin/commit here: Supabase runs each migration file in one transaction.

do $$
declare
  v_bad bigint;
begin
  -- Blocks writes between the checks and the changes below.
  lock table public.enquiries in access exclusive mode;

  select count(*) into v_bad
  from public.enquiries
  where phone is null or message is null or source_page is null;
  if v_bad > 0 then
    raise exception '% enquiries have no phone, message or source_page. Review them first.', v_bad;
  end if;

  if (
    select data_type
    from information_schema.columns
    where table_schema = 'public' and table_name = 'enquiries' and column_name = 'event_date'
  ) = 'text' then
    select count(*) into v_bad
    from public.enquiries
    where event_date::text !~ '^\d{4}-\d{2}-\d{2}$';
    if v_bad > 0 then
      raise exception '% enquiries have an event_date that is not YYYY-MM-DD. Review them first.', v_bad;
    end if;
    alter table public.enquiries alter column event_date type date using event_date::date;
  end if;
end;
$$;

alter table public.enquiries
  alter column phone set not null,
  alter column message set not null,
  alter column source_page set not null;
