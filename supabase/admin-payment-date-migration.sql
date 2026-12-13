-- Store the payment date selected by an administrator when membership payment is confirmed.
alter table public.applications
  add column if not exists payment_confirmed_on date;
