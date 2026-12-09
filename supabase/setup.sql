-- Petdle: accounts, cloud saves and leaderboards.
-- Paste this whole file into Supabase → SQL Editor → New query, then press Run. Safe to run again.

-- Player names (one per account, picked at sign-up)
create table if not exists public.profiles (
  user_id uuid primary key references auth.users on delete cascade,
  name text not null unique check (name ~ '^[A-Za-z0-9_ -]{3,16}$'),
  created_at timestamptz not null default now()
);

-- One cloud save per account (the whole game state)
create table if not exists public.saves (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Daily game scores: one per player, game and day. Higher v is better.
create table if not exists public.scores (
  user_id uuid not null references auth.users on delete cascade,
  day date not null,
  game text not null,
  v real not null,
  txt text not null check (length(txt) <= 40),
  created_at timestamptz not null default now(),
  primary key (user_id, day, game),
  -- only today's or yesterday's games (time zones), and only scores that are possible
  check (day between current_date - 1 and current_date + 1),
  check (
    (game = 'slots'   and v between 0 and 100) or
    (game = 'word'    and v between 0 and 6) or
    (game = 'fetch'   and v between 0 and 9) or
    (game = 'nap'     and v between -999 and 0) or
    (game = 'bubbles' and v between 0 and 500) or
    (game = 'seek'    and v between 0 and 25) or
    (game = 'rumble'  and v between 0 and 3100)
  )
);

-- All-time stats, refreshed whenever a player's save syncs
create table if not exists public.stats (
  user_id uuid primary key references auth.users on delete cascade,
  streak int not null default 0 check (streak between 0 and 100000),
  dust real not null default 0 check (dust >= 0),
  stars int not null default 0 check (stars >= 0),
  badges int not null default 0 check (badges between 0 and 200),
  games int not null default 0 check (games >= 0),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.saves enable row level security;
alter table public.scores enable row level security;
alter table public.stats enable row level security;

-- Names and boards are public; saves are private. Players only write their own rows.
drop policy if exists "names are public" on public.profiles;
create policy "names are public" on public.profiles for select using (true);

drop policy if exists "own save" on public.saves;
create policy "own save" on public.saves for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "scores are public" on public.scores;
create policy "scores are public" on public.scores for select using (true);
drop policy if exists "add own score" on public.scores;
create policy "add own score" on public.scores for insert with check (auth.uid() = user_id);
-- no update policy: a score can't be changed once posted

drop policy if exists "stats are public" on public.stats;
create policy "stats are public" on public.stats for select using (true);
drop policy if exists "write own stats" on public.stats;
create policy "write own stats" on public.stats for insert with check (auth.uid() = user_id);
drop policy if exists "update own stats" on public.stats;
create policy "update own stats" on public.stats for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Create the profile from the name given at sign-up
create or replace function public.new_player() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (user_id, name) values (new.id, trim(new.raw_user_meta_data->>'name'));
  return new;
end $$;
drop trigger if exists on_new_player on auth.users;
create trigger on_new_player after insert on auth.users for each row execute function public.new_player();

-- Boards with player names
create or replace view public.daily_board with (security_invoker = true) as
  select s.day, s.game, s.v, s.txt, s.created_at, s.user_id, p.name from public.scores s join public.profiles p using (user_id);
create or replace view public.stats_board with (security_invoker = true) as
  select t.*, p.name from public.stats t join public.profiles p using (user_id);

grant select on public.daily_board, public.stats_board to anon, authenticated;

-- Saves carry a revision number (data.rev). Refuse any save that isn't newer than the stored one,
-- so a forgotten tab or an old device can't overwrite newer progress.
create or replace function public.saves_guard() returns trigger
language plpgsql set search_path = public as $$
begin
  if coalesce((new.data->>'rev')::int, 0) <= coalesce((old.data->>'rev')::int, 0) then
    raise exception 'stale save' using errcode = 'P0001';
  end if;
  return new;
end $$;
drop trigger if exists saves_guard on public.saves;
create trigger saves_guard before update on public.saves for each row execute function public.saves_guard();
