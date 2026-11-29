# WishScouts PostgreSQL Migration Plan

This document describes the intended Supabase/PostgreSQL schema for replacing the local JSON filesystem adapter. No Supabase adapter is implemented yet — repositories remain storage-agnostic.

## Design principles

- UUID primary keys on all tables
- Soft ownership via `owner_user_id` for future multi-family accounts
- Public wishlist publishing remains a sanitized snapshot (or a `published_wishlists` table), never a direct table dump
- Row Level Security (RLS) will enforce that authenticated users only read/write their own rows
- Anonymous public access will only hit published snapshots, never admin/research tables

## Proposed tables

### `profiles`
| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| owner_user_id | uuid nullable | Future auth user |
| display_name | text | |
| welcome_message | text | |
| profile_image_url | text nullable | |
| age_note | text nullable | |
| age_years | int nullable | |
| gender_preference | text | girl/boy/unisex/unspecified |
| created_at / updated_at | timestamptz | |

Indexes: `(owner_user_id)`

### `wishlists`
| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| profile_id | uuid FK → profiles | |
| owner_user_id | uuid nullable | |
| slug | text unique | public path key |
| title / subtitle / share_title | text | |
| currency / locale | text | |
| default_sort | text | |
| show_demo_badge | boolean | |
| enable_public_ai | boolean | default false |
| is_public | boolean | |
| created_at / updated_at | timestamptz | |

Indexes: `(profile_id)`, unique `(slug)`, `(owner_user_id, is_public)`

### `products`
Global catalog (not wishlist-specific).

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| owner_user_id | uuid nullable | private catalog items |
| name / description | text | |
| image_url | text nullable | |
| category | text | |
| brand / model_number / upc | text nullable | |
| original_price | numeric nullable | |
| source_url | text nullable | |
| recommended_age_min/max | int nullable | |
| interests | text[] | |
| is_demo / approved | boolean | |
| last_checked_at | timestamptz nullable | |
| created_at / updated_at | timestamptz | |

Indexes: `(category)`, `(approved)`, GIN `(interests)`

### `product_offers`
| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| product_id | uuid FK → products ON DELETE CASCADE | |
| retailer | text | |
| price / shipping | numeric nullable | |
| currency | text | |
| url | text | |
| in_stock | boolean nullable | |
| condition / match_confidence | text | |
| notes | text nullable | |
| is_preferred / approved | boolean | |
| retrieved_at / created_at / updated_at | timestamptz | |

Indexes: `(product_id)`, `(product_id, price)`

### `wishlist_items`
Join table between wishlists and products.

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| wishlist_id | uuid FK → wishlists ON DELETE CASCADE | |
| product_id | uuid FK → products | |
| priority | text | |
| is_top_wish | boolean | |
| preferred_color/size/variation | text nullable | |
| display_order | int | |
| notes | text nullable | |
| created_at / updated_at | timestamptz | |

Indexes: unique `(wishlist_id, product_id)`, `(wishlist_id, display_order)`

### `price_history`
| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| product_id | uuid FK → products ON DELETE CASCADE | |
| offer_id | uuid nullable FK → product_offers | |
| retailer | text | |
| price / shipping | numeric nullable | |
| currency | text | |
| url | text nullable | |
| observed_at | timestamptz | |
| source | text | manual/ai-refresh/discovery/import |

Indexes: `(product_id, observed_at desc)`

### `recommendation_runs`
| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| owner_user_id | uuid nullable | |
| query_hash | text | cache key |
| query | jsonb | DiscoveryQuery |
| cached | boolean | |
| created_at / updated_at | timestamptz | |

Indexes: `(query_hash, created_at desc)`, `(owner_user_id)`

### `recommendation_items`
| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| run_id | uuid FK → recommendation_runs ON DELETE CASCADE | |
| payload | jsonb | full recommendation fields |
| status | text | pending/approved/rejected/added |
| linked_product_id | uuid nullable FK → products | |
| created_at / updated_at | timestamptz | |

### `categories`
| Column | Type | Notes |
| --- | --- | --- |
| id | uuid PK | |
| name | text unique | |
| description | text nullable | |
| created_at / updated_at | timestamptz | |

### `ai_usage_ledger` (private)
Never exposed publicly. Mirrors `data/private/ai-usage.json`.

### `published_wishlists` (optional later)
Materialized sanitized public JSON or relational projection used by static hosts/CDN.

## Future RLS sketch

- Enable RLS on all owner-scoped tables
- Policy: `owner_user_id = auth.uid()` for select/insert/update/delete
- Public role: no direct table access; only `published_wishlists` readable where `is_public = true`
- Service role used by trusted publish jobs only

## Adapter swap path

1. Keep `WishScoutsRepositories` interfaces unchanged ✅
2. Add `src/lib/repositories/supabase/*` implementing the same methods ✅
3. Select adapter via `STORAGE_PROVIDER=json|supabase` ✅
4. Migrate JSON collections with `npm run migrate:supabase` ✅
5. Apply `supabase/migrations/20261128000000_init.sql`, set env keys, then `STORAGE_PROVIDER=supabase`

Server paths use `SUPABASE_SECRET_KEY` via `getSupabaseAdmin` so admin APIs bypass RLS. Public static export still reads the published JSON snapshot.
