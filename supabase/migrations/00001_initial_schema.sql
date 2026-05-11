-- =============================================================================
-- Al Bazar Safi - Initial Schema Migration
-- -----------------------------------------------------------------------------
-- Creates the full production-minded schema for the storefront:
--   * Custom enums for order status and delivery type
--   * Reusable helper functions (updated_at trigger, auto-profile, is_admin)
--   * Seven tables: profiles, categories, products, orders, order_items,
--     cart_items, favorites
--   * Foreign keys with deliberate cascade / restrict choices
--   * CHECK constraints that keep inventory and money values safe
--   * Indexes on foreign keys and hot query paths
--   * Row Level Security enabled on every table, with split per-action policies
--   * Seed data for the nine initial categories (idempotent)
--
-- Target: Supabase Postgres 15+. Safe to re-run (IF NOT EXISTS / ON CONFLICT).
-- =============================================================================


-- =============================================================================
-- 1. Extensions
-- =============================================================================

-- gen_random_uuid() lives in pgcrypto. Supabase enables it by default, but we
-- create it conditionally so this migration is portable to a fresh Postgres.
create extension if not exists pgcrypto;


-- =============================================================================
-- 2. Enums
-- =============================================================================

-- Order lifecycle states. Ordered from creation to terminal states.
-- pending -> confirmed -> preparing -> out_for_delivery -> delivered
-- `cancelled` is a terminal state reachable from any non-terminal state.
do $$
begin
  if not exists (select 1 from pg_type where typname = 'order_status') then
    create type public.order_status as enum (
      'pending',
      'confirmed',
      'preparing',
      'out_for_delivery',
      'delivered',
      'cancelled'
    );
  end if;
end$$;

-- How the customer wants to receive the order.
-- `home`   -> home delivery, requires an address
-- `pickup` -> customer picks up at the store
do $$
begin
  if not exists (select 1 from pg_type where typname = 'delivery_type') then
    create type public.delivery_type as enum (
      'home',
      'pickup'
    );
  end if;
end$$;


-- =============================================================================
-- 3. Helper functions
-- =============================================================================

-- -----------------------------------------------------------------------------
-- handle_updated_at()
-- Generic BEFORE UPDATE trigger that stamps updated_at = now().
-- Attached to every table that owns an updated_at column.
-- -----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

comment on function public.handle_updated_at() is
  'Trigger function: sets updated_at = now() on any BEFORE UPDATE.';


-- -----------------------------------------------------------------------------
-- handle_new_user()
-- Auto-creates a public.profiles row whenever a new auth.users row appears.
-- Runs as SECURITY DEFINER so it can write into `public` from the `auth`
-- trigger context regardless of the inserting role. search_path is pinned to
-- avoid trojan-schema attacks.
-- -----------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  insert into public.profiles (id, full_name, phone, address)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce(new.raw_user_meta_data->>'address', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

comment on function public.handle_new_user() is
  'Auto-provisions a public.profiles row for each new auth.users entry.';


-- -----------------------------------------------------------------------------
-- is_admin(uuid)
-- Reusable admin check used by RLS policies across the schema.
-- SECURITY DEFINER on purpose: it must be able to read profiles.is_admin
-- regardless of the caller's RLS context. Without SECURITY DEFINER, any
-- policy on `profiles` that calls back into `is_admin` would risk recursion
-- or under-evaluation.
-- STABLE so the planner can cache it within a single query.
-- -----------------------------------------------------------------------------
create or replace function public.is_admin(uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select p.is_admin from public.profiles p where p.id = uid),
    false
  );
$$;

comment on function public.is_admin(uuid) is
  'Returns true when the given user id is flagged as admin in public.profiles. '
  'SECURITY DEFINER so RLS policies can call it without recursion.';

-- Anyone authenticated (and the anon role, for consistency) can invoke the
-- check. The function itself only exposes a boolean.
grant execute on function public.is_admin(uuid) to anon, authenticated;


-- =============================================================================
-- 4. Tables
-- =============================================================================

-- -----------------------------------------------------------------------------
-- profiles
-- One row per auth.users entry. Populated automatically by handle_new_user().
-- is_admin is the single source of truth for admin authorization.
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text        not null default '',
  phone       text        not null default '',
  address     text        not null default '',
  is_admin    boolean     not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.profiles is
  'Extended profile data per authenticated user. id FK cascades from auth.users.';


-- -----------------------------------------------------------------------------
-- categories
-- Product taxonomy. Slug is used in URLs; name must be unique for admin UX.
-- -----------------------------------------------------------------------------
create table if not exists public.categories (
  id         uuid primary key default gen_random_uuid(),
  name       text        not null unique,
  slug       text        not null unique,
  created_at timestamptz not null default now()
);

comment on table public.categories is
  'Top-level product taxonomy. Managed by admins, read by everyone.';


-- -----------------------------------------------------------------------------
-- products
-- Storefront catalogue. quantity is the on-hand stock and is guarded by a
-- CHECK (>= 0) at the schema level: no code path can ever push it negative.
-- discount is a percentage in [0, 100]; actual monetary discount is derived.
-- is_active=false hides the product from the storefront but preserves history
-- for any order_items that reference it.
-- -----------------------------------------------------------------------------
create table if not exists public.products (
  id           uuid primary key default gen_random_uuid(),
  name         text          not null,
  slug         text          not null unique,
  description  text          not null default '',
  price        numeric(10,2) not null check (price >= 0),
  quantity     integer       not null default 0 check (quantity >= 0),
  category_id  uuid          not null references public.categories(id) on delete restrict,
  image_url    text          not null default '',
  unit         text          not null default '',
  discount     numeric(5,2)  not null default 0 check (discount >= 0 and discount <= 100),
  is_active    boolean       not null default true,
  created_at   timestamptz   not null default now(),
  updated_at   timestamptz   not null default now()
);

comment on table public.products is
  'Catalogue items. quantity is on-hand stock; CHECK (quantity >= 0) enforces '
  'no-negative-stock at the schema level. discount is a percentage 0..100.';

comment on column public.products.discount is
  'Percentage discount applied at display/checkout time, 0..100. Monetary '
  'amount is derived as price * discount / 100.';


-- -----------------------------------------------------------------------------
-- orders
-- Customer orders. Price snapshot lives in order_items.price_at_time_of_order
-- so products can be renamed/repriced later without rewriting history.
-- user_id -> profiles(id) ON DELETE RESTRICT so we do not silently drop order
-- history when a user is removed. In practice profiles cascades from
-- auth.users, so deleting an auth user with existing orders will be blocked
-- by this RESTRICT; that is the intentional, inventory-safe default.
-- -----------------------------------------------------------------------------
create table if not exists public.orders (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid                  not null references public.profiles(id) on delete restrict,
  total_amount  numeric(10,2)         not null check (total_amount >= 0),
  status        public.order_status   not null default 'pending',
  delivery_type public.delivery_type  not null default 'home',
  address       text                  not null default '',
  notes         text                  not null default '',
  created_at    timestamptz           not null default now(),
  updated_at    timestamptz           not null default now()
);

comment on table public.orders is
  'Customer orders. user_id uses ON DELETE RESTRICT to preserve order history; '
  'deleting a user with outstanding orders must be an explicit admin action.';


-- -----------------------------------------------------------------------------
-- order_items
-- One row per product line on an order. Quantity must be strictly positive.
-- price_at_time_of_order snapshots the unit price at checkout time.
-- order_id cascades so deleting an order removes its lines automatically.
-- product_id is RESTRICT so we cannot accidentally delete a product that is
-- still referenced by historical order lines; admins should deactivate via
-- products.is_active = false instead of deleting.
-- -----------------------------------------------------------------------------
create table if not exists public.order_items (
  id                      uuid primary key default gen_random_uuid(),
  order_id                uuid          not null references public.orders(id)   on delete cascade,
  product_id              uuid          not null references public.products(id) on delete restrict,
  quantity                integer       not null check (quantity > 0),
  price_at_time_of_order  numeric(10,2) not null check (price_at_time_of_order >= 0)
);

comment on table public.order_items is
  'Line items of an order. Carries a price snapshot so historical orders stay '
  'stable across product price changes. ON DELETE CASCADE from orders; '
  'products are RESTRICT-protected (deactivate instead of deleting).';


-- -----------------------------------------------------------------------------
-- cart_items
-- Transient per-user shopping cart. Unique on (user_id, product_id) so the
-- UI / upsert code can bump quantities instead of creating duplicates.
-- -----------------------------------------------------------------------------
create table if not exists public.cart_items (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid        not null references public.profiles(id) on delete cascade,
  product_id uuid        not null references public.products(id) on delete cascade,
  quantity   integer     not null check (quantity > 0),
  created_at timestamptz not null default now(),
  constraint cart_items_user_product_unique unique (user_id, product_id)
);

comment on table public.cart_items is
  'Per-user cart. (user_id, product_id) UNIQUE prevents duplicate lines; '
  'callers should upsert and increment quantity.';


-- -----------------------------------------------------------------------------
-- favorites
-- Transient per-user wishlist. Unique on (user_id, product_id) so a user
-- cannot favorite the same product twice.
-- -----------------------------------------------------------------------------
create table if not exists public.favorites (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid        not null references public.profiles(id) on delete cascade,
  product_id uuid        not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint favorites_user_product_unique unique (user_id, product_id)
);

comment on table public.favorites is
  'Per-user wishlist. (user_id, product_id) UNIQUE prevents duplicate favorites.';


-- =============================================================================
-- 5. Indexes
-- =============================================================================
-- Unique constraints above already create their own supporting indexes; we do
-- not duplicate them here. Below: foreign keys and hot query paths.

-- products: filter by category, by active status, and the common storefront
-- listing which filters is_active and narrows by category_id.
create index if not exists products_category_id_idx       on public.products (category_id);
create index if not exists products_is_active_idx         on public.products (is_active);
create index if not exists products_active_category_idx   on public.products (is_active, category_id);

-- orders: lookup by customer, by status (admin dashboards), and by recency.
create index if not exists orders_user_id_idx      on public.orders (user_id);
create index if not exists orders_status_idx       on public.orders (status);
create index if not exists orders_created_at_idx   on public.orders (created_at desc);

-- order_items: both FK directions are queried (order detail + product sales).
create index if not exists order_items_order_id_idx    on public.order_items (order_id);
create index if not exists order_items_product_id_idx  on public.order_items (product_id);

-- cart_items: per-user cart read + product joins.
create index if not exists cart_items_user_id_idx     on public.cart_items (user_id);
create index if not exists cart_items_product_id_idx  on public.cart_items (product_id);

-- favorites: per-user list + product joins.
create index if not exists favorites_user_id_idx     on public.favorites (user_id);
create index if not exists favorites_product_id_idx  on public.favorites (product_id);


-- =============================================================================
-- 6. Triggers
-- =============================================================================

-- updated_at bumpers for the three tables that carry updated_at.
drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.handle_updated_at();

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.handle_updated_at();

-- Auto-profile creation on signup. Attached to auth.users, not public.*.
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();


-- =============================================================================
-- 7. Row Level Security - enable on every table
-- =============================================================================

alter table public.profiles    enable row level security;
alter table public.categories  enable row level security;
alter table public.products    enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;
alter table public.cart_items  enable row level security;
alter table public.favorites   enable row level security;


-- =============================================================================
-- 8. Policies
-- =============================================================================
-- Conventions:
--   * One policy per action (select / insert / update / delete) for clarity.
--   * Policies are dropped-then-created so the migration is idempotent on
--     Postgres versions that do not support CREATE POLICY IF NOT EXISTS.
--   * `to anon, authenticated` is used for public-read policies; otherwise
--     `to authenticated`.
--   * `public.is_admin(auth.uid())` is the canonical admin check.

-- -----------------------------------------------------------------------------
-- profiles
-- -----------------------------------------------------------------------------

-- SELECT: self or admin.
drop policy if exists profiles_select_self_or_admin on public.profiles;
create policy profiles_select_self_or_admin
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id or public.is_admin(auth.uid()));

-- INSERT: normally done by the handle_new_user trigger (SECURITY DEFINER
-- bypasses RLS anyway). Allow an authenticated user to insert their own row
-- as a safety net, and allow admins to insert any row.
drop policy if exists profiles_insert_self_or_admin on public.profiles;
create policy profiles_insert_self_or_admin
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id or public.is_admin(auth.uid()));

-- UPDATE (self): user can update their own profile but CANNOT escalate
-- themselves to admin. The with-check pins is_admin to whatever the caller's
-- current value is, looked up via the SECURITY DEFINER is_admin() helper.
drop policy if exists profiles_update_self on public.profiles;
create policy profiles_update_self
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and is_admin = public.is_admin(auth.uid())
  );

-- UPDATE (admin): admins can update any profile, including toggling is_admin.
drop policy if exists profiles_update_admin on public.profiles;
create policy profiles_update_admin
  on public.profiles
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

-- DELETE: admins only. Regular account deletion flows through auth.users and
-- cascades into profiles automatically.
drop policy if exists profiles_delete_admin on public.profiles;
create policy profiles_delete_admin
  on public.profiles
  for delete
  to authenticated
  using (public.is_admin(auth.uid()));


-- -----------------------------------------------------------------------------
-- categories - public read, admin write
-- -----------------------------------------------------------------------------

drop policy if exists categories_select_public on public.categories;
create policy categories_select_public
  on public.categories
  for select
  to anon, authenticated
  using (true);

drop policy if exists categories_insert_admin on public.categories;
create policy categories_insert_admin
  on public.categories
  for insert
  to authenticated
  with check (public.is_admin(auth.uid()));

drop policy if exists categories_update_admin on public.categories;
create policy categories_update_admin
  on public.categories
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

drop policy if exists categories_delete_admin on public.categories;
create policy categories_delete_admin
  on public.categories
  for delete
  to authenticated
  using (public.is_admin(auth.uid()));


-- -----------------------------------------------------------------------------
-- products - split public / admin select, admin-only writes
-- -----------------------------------------------------------------------------

-- Public (storefront) can only see active products.
drop policy if exists products_select_public_active on public.products;
create policy products_select_public_active
  on public.products
  for select
  to anon, authenticated
  using (is_active = true);

-- Admins additionally see inactive products. A second policy is OR'd with the
-- public one, so admins effectively see everything.
drop policy if exists products_select_admin_all on public.products;
create policy products_select_admin_all
  on public.products
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

drop policy if exists products_insert_admin on public.products;
create policy products_insert_admin
  on public.products
  for insert
  to authenticated
  with check (public.is_admin(auth.uid()));

drop policy if exists products_update_admin on public.products;
create policy products_update_admin
  on public.products
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

drop policy if exists products_delete_admin on public.products;
create policy products_delete_admin
  on public.products
  for delete
  to authenticated
  using (public.is_admin(auth.uid()));


-- -----------------------------------------------------------------------------
-- orders - customer sees own, admin sees all; customer creates own
-- -----------------------------------------------------------------------------

drop policy if exists orders_select_owner_or_admin on public.orders;
create policy orders_select_owner_or_admin
  on public.orders
  for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin(auth.uid()));

-- Customers can create orders only for themselves. Admins do not get an
-- insert policy here on purpose: the intended admin workflow is to update
-- existing orders, not synthesise them from scratch. Add one later if the
-- admin UI needs it.
drop policy if exists orders_insert_own on public.orders;
create policy orders_insert_own
  on public.orders
  for insert
  to authenticated
  with check (user_id = auth.uid());

-- Only admins may update orders (status transitions, etc.). Customer-driven
-- cancellation will be handled by a SECURITY DEFINER RPC in a later task
-- that validates the current status before flipping it.
drop policy if exists orders_update_admin on public.orders;
create policy orders_update_admin
  on public.orders
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

drop policy if exists orders_delete_admin on public.orders;
create policy orders_delete_admin
  on public.orders
  for delete
  to authenticated
  using (public.is_admin(auth.uid()));


-- -----------------------------------------------------------------------------
-- order_items - derived from ownership of the parent order
-- -----------------------------------------------------------------------------

drop policy if exists order_items_select_owner_or_admin on public.order_items;
create policy order_items_select_owner_or_admin
  on public.order_items
  for select
  to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and (o.user_id = auth.uid() or public.is_admin(auth.uid()))
    )
  );

-- On insert, the caller must own the parent order (or be an admin). This
-- pairs with the `orders_insert_own` policy so a customer can insert lines
-- for the order they just created.
drop policy if exists order_items_insert_owner_or_admin on public.order_items;
create policy order_items_insert_owner_or_admin
  on public.order_items
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and (o.user_id = auth.uid() or public.is_admin(auth.uid()))
    )
  );

drop policy if exists order_items_update_admin on public.order_items;
create policy order_items_update_admin
  on public.order_items
  for update
  to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

drop policy if exists order_items_delete_admin on public.order_items;
create policy order_items_delete_admin
  on public.order_items
  for delete
  to authenticated
  using (public.is_admin(auth.uid()));


-- -----------------------------------------------------------------------------
-- cart_items - strictly per-user CRUD
-- -----------------------------------------------------------------------------

drop policy if exists cart_items_select_own on public.cart_items;
create policy cart_items_select_own
  on public.cart_items
  for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists cart_items_insert_own on public.cart_items;
create policy cart_items_insert_own
  on public.cart_items
  for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists cart_items_update_own on public.cart_items;
create policy cart_items_update_own
  on public.cart_items
  for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists cart_items_delete_own on public.cart_items;
create policy cart_items_delete_own
  on public.cart_items
  for delete
  to authenticated
  using (user_id = auth.uid());


-- -----------------------------------------------------------------------------
-- favorites - strictly per-user CRUD
-- -----------------------------------------------------------------------------

drop policy if exists favorites_select_own on public.favorites;
create policy favorites_select_own
  on public.favorites
  for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists favorites_insert_own on public.favorites;
create policy favorites_insert_own
  on public.favorites
  for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists favorites_update_own on public.favorites;
create policy favorites_update_own
  on public.favorites
  for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists favorites_delete_own on public.favorites;
create policy favorites_delete_own
  on public.favorites
  for delete
  to authenticated
  using (user_id = auth.uid());


-- =============================================================================
-- 9. Seed data - initial categories
-- =============================================================================
-- Idempotent via ON CONFLICT (slug) DO NOTHING. Names mirror the PRD.

insert into public.categories (name, slug) values
  ('Vegetables & Fruits',       'vegetables-and-fruits'),
  ('Meat',                      'meat'),
  ('Bakery',                    'bakery'),
  ('Drinks',                    'drinks'),
  ('Canned Food',               'canned-food'),
  ('Middle Eastern Products',   'middle-eastern-products'),
  ('Spices',                    'spices'),
  ('Nuts',                      'nuts'),
  ('Dates',                     'dates')
on conflict (slug) do nothing;


-- =============================================================================
-- End of migration 00001_initial_schema.sql
-- =============================================================================
