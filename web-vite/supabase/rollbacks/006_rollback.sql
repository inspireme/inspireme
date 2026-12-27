-- Undoes 006: returns enquiries to the shape the live database had before it.
-- No rows are lost; dates become YYYY-MM-DD text.
begin;
alter table public.enquiries
  alter column event_date type text using to_char(event_date, 'YYYY-MM-DD'),
  alter column phone drop not null,
  alter column message drop not null,
  alter column source_page drop not null;
commit;
