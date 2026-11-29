-- WishScouts initial schema (matches DATABASE_PLAN.md)
-- Run in Supabase SQL editor or via supabase db push

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid null,
  display_name text not null,
  welcome_message text not null default '',
  profile_image_url text null,
  age_note text null,
  age_years int null,
  gender_preference text not null default 'unspecified'
    check (gender_preference in ('girl', 'boy', 'unisex', 'unspecified')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists profiles_owner_user_id_idx on public.profiles (owner_user_id);

-- ---------------------------------------------------------------------------
-- wishlists
-- ---------------------------------------------------------------------------
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  owner_user_id uuid null,
  slug text not null unique,
  title text not null,
  subtitle text null,
  share_title text not null,
  currency text not null default 'USD',
  locale text not null default 'en-US',
  default_sort text not null default 'displayOrder',
  show_demo_badge boolean not null default true,
  enable_public_ai boolean not null default false,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists wishlists_profile_id_idx on public.wishlists (profile_id);
create index if not exists wishlists_owner_public_idx on public.wishlists (owner_user_id, is_public);

-- ---------------------------------------------------------------------------
-- products
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid null,
  name text not null,
  description text not null default '',
  image_url text null,
  category text not null,
  brand text null,
  model_number text null,
  upc text null,
  original_price numeric null,
  source_url text null,
  recommended_age_min int null,
  recommended_age_max int null,
  interests text[] not null default '{}',
  is_demo boolean not null default false,
  approved boolean not null default true,
  last_checked_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_category_idx on public.products (category);
create index if not exists products_approved_idx on public.products (approved);
create index if not exists products_interests_gin_idx on public.products using gin (interests);

-- ---------------------------------------------------------------------------
-- product_offers
-- ---------------------------------------------------------------------------
create table if not exists public.product_offers (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  retailer text not null,
  price numeric null,
  shipping numeric null,
  currency text not null default 'USD',
  url text not null,
  in_stock boolean null,
  condition text not null default 'new',
  match_confidence text not null default 'unverified',
  notes text null,
  is_preferred boolean not null default false,
  approved boolean not null default true,
  retrieved_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists product_offers_product_id_idx on public.product_offers (product_id);
create index if not exists product_offers_product_price_idx on public.product_offers (product_id, price);

-- ---------------------------------------------------------------------------
-- wishlist_items
-- ---------------------------------------------------------------------------
create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  wishlist_id uuid not null references public.wishlists (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  priority text not null default 'medium',
  is_top_wish boolean not null default false,
  preferred_color text null,
  preferred_size text null,
  preferred_variation text null,
  display_order int not null default 0,
  notes text null,
  reserved_by_name text null,
  reserved_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (wishlist_id, product_id)
);
create index if not exists wishlist_items_wishlist_order_idx
  on public.wishlist_items (wishlist_id, display_order);

-- ---------------------------------------------------------------------------
-- price_history
-- ---------------------------------------------------------------------------
create table if not exists public.price_history (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  offer_id uuid null references public.product_offers (id) on delete set null,
  retailer text not null,
  price numeric null,
  shipping numeric null,
  currency text not null default 'USD',
  url text null,
  observed_at timestamptz not null default now(),
  source text not null default 'manual'
);
create index if not exists price_history_product_observed_idx
  on public.price_history (product_id, observed_at desc);

-- ---------------------------------------------------------------------------
-- recommendation_runs + recommendation_items
-- ---------------------------------------------------------------------------
create table if not exists public.recommendation_runs (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid null,
  query_hash text not null,
  query jsonb not null default '{}'::jsonb,
  cached boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists recommendation_runs_query_hash_idx
  on public.recommendation_runs (query_hash, created_at desc);
create index if not exists recommendation_runs_owner_idx
  on public.recommendation_runs (owner_user_id);

create table if not exists public.recommendation_items (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.recommendation_runs (id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'pending',
  linked_product_id uuid null references public.products (id) on delete set null,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists recommendation_items_run_id_idx
  on public.recommendation_items (run_id, sort_order);

-- ---------------------------------------------------------------------------
-- categories
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- ai_usage_ledger (private)
-- ---------------------------------------------------------------------------
create table if not exists public.ai_usage_ledger (
  id uuid primary key default gen_random_uuid(),
  month_key text not null,
  monthly_budget_usd numeric not null default 1,
  reserved_usd numeric not null default 0,
  spent_usd numeric not null default 0,
  records jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (month_key)
);

-- ---------------------------------------------------------------------------
-- published_wishlists (sanitized public snapshots)
-- ---------------------------------------------------------------------------
create table if not exists public.published_wishlists (
  id uuid primary key default gen_random_uuid(),
  wishlist_id uuid not null references public.wishlists (id) on delete cascade,
  slug text not null unique,
  snapshot jsonb not null,
  published_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- RLS: locked down by default; service role bypasses RLS for server adapters
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.wishlists enable row level security;
alter table public.products enable row level security;
alter table public.product_offers enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.price_history enable row level security;
alter table public.recommendation_runs enable row level security;
alter table public.recommendation_items enable row level security;
alter table public.categories enable row level security;
alter table public.ai_usage_ledger enable row level security;
alter table public.published_wishlists enable row level security;

-- Public can read published snapshots only
drop policy if exists published_wishlists_public_read on public.published_wishlists;
create policy published_wishlists_public_read
  on public.published_wishlists
  for select
  to anon, authenticated
  using (true);

-- Authenticated owners (future multi-user): own rows only
drop policy if exists profiles_owner_all on public.profiles;
create policy profiles_owner_all on public.profiles
  for all to authenticated
  using (owner_user_id = auth.uid())
  with check (owner_user_id = auth.uid());

drop policy if exists wishlists_owner_all on public.wishlists;
create policy wishlists_owner_all on public.wishlists
  for all to authenticated
  using (owner_user_id = auth.uid())
  with check (owner_user_id = auth.uid());

drop policy if exists products_owner_all on public.products;
create policy products_owner_all on public.products
  for all to authenticated
  using (owner_user_id is null or owner_user_id = auth.uid())
  with check (owner_user_id is null or owner_user_id = auth.uid());
