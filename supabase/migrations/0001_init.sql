-- Phase 1: nền tảng. Chỉ tạo các cột cần cho đăng nhập Discord.
-- Không thêm cột cho Phase 2-3 (minecraft_uuid, coin_balance, ...) ở đây.

create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  discord_id text unique,
  discord_username text,
  discord_avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;

create policy "Users can view their own row"
  on public.users for select
  using (auth.uid() = id);

-- Đồng bộ thông tin Discord từ auth.users vào public.users mỗi khi
-- có tài khoản mới hoặc metadata (avatar, username) được cập nhật.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, discord_id, discord_username, discord_avatar_url)
  values (
    new.id,
    new.raw_user_meta_data ->> 'provider_id',
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do update set
    discord_id = excluded.discord_id,
    discord_username = excluded.discord_username,
    discord_avatar_url = excluded.discord_avatar_url;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

drop trigger if exists on_auth_user_updated on auth.users;
create trigger on_auth_user_updated
  after update of raw_user_meta_data on auth.users
  for each row execute function public.handle_new_user();
