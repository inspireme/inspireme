-- Undoes 003: visitors can insert enquiries directly again, with no rate limit.
-- The submit-enquiry Edge Function stops working. Only short-lived rate-limit
-- counters are deleted; enquiries are kept. Run after 006, 005 and 004.
begin;
drop function public.consume_enquiry_rate_limit(text, integer, integer);
drop table public.enquiry_rate_limits;
revoke insert on public.enquiries from service_role;
grant insert on public.enquiries to anon;
create policy "Anyone can submit an enquiry" on public.enquiries
  for insert to anon with check (true);
commit;
