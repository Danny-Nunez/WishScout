-- Soft gift reservations on wishlist items (public claim-with-name)

alter table public.wishlist_items
  add column if not exists reserved_by_name text null,
  add column if not exists reserved_at timestamptz null;

comment on column public.wishlist_items.reserved_by_name is
  'Display name of the person who reserved this gift (honor-system claim)';
comment on column public.wishlist_items.reserved_at is
  'When the gift was reserved';
