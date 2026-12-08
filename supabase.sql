create table if not exists public.j360_state (user_id uuid primary key references auth.users(id) on delete cascade, payload jsonb not null, updated_at timestamptz not null default now());
alter table public.j360_state enable row level security;
drop policy if exists own_state on public.j360_state;
create policy own_state on public.j360_state for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.j360_state to authenticated;
revoke all on public.j360_state from anon;
