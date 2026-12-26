create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text,
  excerpt text,
  content text,
  cover_image_url text,
  published boolean default false,
  published_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  category text check (category in ('speaking', 'running', 'certificates')),
  title text not null,
  subtitle text,
  date_label text,
  distance_or_result text,
  location text,
  story text,
  lesson text,
  image_url text,
  is_upcoming boolean default false,
  is_featured boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists public.media_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text check (type in ('interview', 'podcast', 'article', 'social')),
  url text not null,
  thumbnail_url text,
  published boolean default true,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- Keep this migration safe to re-run over the earlier CMS schema.
alter table public.blog_posts alter column category drop not null;
alter table public.blog_posts alter column excerpt drop not null;
alter table public.blog_posts alter column content drop not null;
alter table public.blog_posts alter column published drop not null;
alter table public.blog_posts alter column created_at drop not null;
alter table public.achievements alter column category drop not null;
alter table public.achievements alter column is_upcoming drop not null;
alter table public.achievements alter column is_featured drop not null;
alter table public.achievements alter column sort_order drop not null;
alter table public.achievements alter column created_at drop not null;
update public.media_items
set url = 'https://example.com/replace-before-publishing',
    published = false
where url is null;
alter table public.media_items alter column url set not null;
alter table public.media_items alter column type drop not null;
alter table public.media_items alter column published drop not null;
alter table public.media_items alter column sort_order drop not null;
alter table public.media_items alter column created_at drop not null;

create index if not exists blog_posts_published_idx
  on public.blog_posts (published, published_at desc);
create index if not exists achievements_category_order_idx
  on public.achievements (category, sort_order, created_at desc);
create index if not exists media_items_published_order_idx
  on public.media_items (published, sort_order, created_at desc);

alter table public.blog_posts enable row level security;
alter table public.achievements enable row level security;
alter table public.media_items enable row level security;

grant usage on schema public to anon, authenticated;
revoke all on public.blog_posts, public.achievements, public.media_items
  from PUBLIC, anon, authenticated;
grant select on public.blog_posts, public.achievements, public.media_items
  to anon;
grant select, insert, update, delete
  on public.blog_posts, public.achievements, public.media_items
  to authenticated;

drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts"
  on public.blog_posts for select to anon
  using (published = true);
drop policy if exists "Authenticated users manage blog posts" on public.blog_posts;
create policy "Authenticated users manage blog posts"
  on public.blog_posts for all to authenticated
  using (true) with check (true);

drop policy if exists "Public can read achievements" on public.achievements;
create policy "Public can read achievements"
  on public.achievements for select to anon
  using (true);
drop policy if exists "Authenticated users manage achievements" on public.achievements;
create policy "Authenticated users manage achievements"
  on public.achievements for all to authenticated
  using (true) with check (true);

drop policy if exists "Public can read published media" on public.media_items;
create policy "Public can read published media"
  on public.media_items for select to anon
  using (published = true);
drop policy if exists "Authenticated users manage media" on public.media_items;
create policy "Authenticated users manage media"
  on public.media_items for all to authenticated
  using (true) with check (true);
