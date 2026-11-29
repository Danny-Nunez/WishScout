# WishScouts

Festive family wishlist app for discovering gifts, comparing retailer prices, and sharing a public Christmas list. Built for **Agent Right Fit LLC** — currently powered by Juliet’s Christmas wishlist as the primary demo.

WishScouts has two faces:

1. **Public wishlist** — a shareable Christmas page with an animated North Pole village, optional music, soft gift reservations, and live price cards
2. **Admin portal** — AI gift discovery, product catalog, price checks, and publishing (available locally and on Vercel when `ALLOW_ADMIN=true`)

---

## Features

### Public wishlist
- Animated village hero (cottages, elves, snowfall, countdown)
- Christmas invitation welcome screen with optional music
- Product cards with retailer offers, sale callouts, and image lightbox
- Soft gift reservations (“Mark reserved” with a first name)
- Auto-refresh of the published snapshot while the page is open
- `noindex` metadata to reduce accidental search indexing

### Admin portal
- **Discovery** — OpenAI web-search gift recommendations for a shopper profile
- **Products** — catalog CRUD, URL import, shopping search, wishlist attach
- **Wishlists** — manage Juliet’s list items, sizes, priorities, order
- **Prices** — ping live prices and refresh comparison offers
- **Settings** — profile, AI budget snapshot, display options
- Daily scheduled price check while the Node server is running

### Storage
- Default: JSON collections under `data/collections/`
- Optional: Supabase/Postgres via migrations + repository adapters
- Publishing always writes a sanitized public snapshot to `public/data/wishlist.json`

---

## Tech stack

| Layer | Choice |
| --- | --- |
| App | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Validation | Zod |
| AI | OpenAI Responses API + web search |
| Optional DB | Supabase (`@supabase/supabase-js`) |
| Tests | Vitest |

---

## Quick start

### Requirements
- Node.js 20+ (22 recommended)
- npm
- An OpenAI API key (admin AI features)

### Install

```bash
npm install
cp .env.example .env
```

Edit `.env` and set at least:

```bash
OPENAI_API_KEY=sk-...
ADMIN_SESSION_SECRET=replace-with-a-long-random-string
```

### Seed & run

```bash
npm run migrate
npm run dev
```

| Surface | URL |
| --- | --- |
| Public wishlist | http://127.0.0.1:3000/ |
| Admin login | http://127.0.0.1:3000/admin/login |

Default admin credentials: **admin / admin** (override with `ADMIN_USERNAME` / `ADMIN_PASSWORD`).

The dev server listens on `0.0.0.0`, so other devices on your LAN can open `http://<your-mac-ip>:3000/`.

---

## Day-to-day gift flow

1. Sign in at `/admin/login`
2. Open **Discovery**
3. Confirm age, interests, occasion, and budget
4. Generate recommendations (OpenAI + web search)
5. Click **Add to Juliet’s wishlist**
6. Open the public page — publish runs automatically after catalog/wishlist changes

Alternate paths:
- **Products → Search product** for a shopping query (e.g. “squishy fidget”)
- **Products → Add product** with a retailer URL to autofill fields
- **Prices** to re-check advertised prices on existing items

---

## Environment variables

Copy from [`.env.example`](.env.example). Important keys:

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Required for Discovery, shopping search, URL extract, price tools |
| `OPENAI_MODEL` | Default model (e.g. `gpt-4.1-mini`) |
| `OPENAI_SEARCH_MODEL` | Shopping/search model (e.g. `gpt-4o`) |
| `AI_BUDGET_UNLIMITED` | `true` skips monthly spend caps (local default) |
| `AI_MONTHLY_BUDGET_USD` | Cap when unlimited is `false` |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Local admin login |
| `ADMIN_SESSION_SECRET` | Cookie signing secret |
| `ALLOW_ADMIN` | Set `true` only if you intentionally expose admin APIs outside development |
| `STORAGE_PROVIDER` | `json` (default) or `supabase` |
| `SUPABASE_*` | Required when using Supabase storage |
| `PRICE_CHECK_HOUR` / `PRICE_CHECK_TIMEZONE` | Daily price-check schedule (default 8:00 `America/New_York`) |

Never commit `.env` — it is gitignored.

---

## Architecture

```
src/
  app/                 # Next.js routes (public page, admin UI, API)
  components/
    public/            # Wishlist page, welcome overlay, village canvas
    admin/             # Discovery, catalog, prices, settings panels
  lib/
    ai/                # OpenAI client, discovery, product search, budget
    repositories/      # Storage-agnostic interfaces + json/supabase adapters
    services/          # Wishlist, publish, price checks, catalog-from-URL
    schemas/           # Zod models for wishlist + collections
    auth/              # Admin session cookies
public/
  data/wishlist.json   # Published public snapshot
  images/              # Product + decorative assets
data/
  collections/         # JSON source of truth when STORAGE_PROVIDER=json
  wishlist.json        # Legacy/compat publish target
supabase/migrations/   # Postgres schema + gift reservation columns
```

### Data flow
1. Admin edits products / wishlist items through repositories
2. `publishPrimaryWishlist()` builds a sanitized `WishlistDocument`
3. Snapshot is written to `public/data/wishlist.json` (and `data/wishlist.json`)
4. Public page loads that snapshot; soft reservations update via `/api/public/reserve`

### Admin vs production
- `npm run build` produces a normal Next.js server build (admin + public + APIs) for Vercel/Node hosting
- Optional `npm run build:static` still exports a public-only static site to `out/`
- Production admin requires `ALLOW_ADMIN=true` plus admin credentials in the host env

---

## Admin routes

| Path | Role |
| --- | --- |
| `/admin` | Dashboard / AI budget snapshot |
| `/admin/discovery` | AI gift recommendations |
| `/admin/products` | Catalog + shopping search |
| `/admin/wishlists` | List membership, sizes, order |
| `/admin/prices` | Live price ping / offer refresh |
| `/admin/settings` | Profile + display settings |
| `/admin/login` | Session login |

Protected by cookie sessions (`middleware.ts`). Production hosts with `ALLOW_ADMIN` unset hide `/admin` and reject admin APIs.

---

## Supabase (optional)

1. Create a Supabase project
2. Run both SQL migrations in the SQL editor (in order):
   - [`supabase/migrations/20261128000000_init.sql`](supabase/migrations/20261128000000_init.sql)
   - [`supabase/migrations/20261129000000_gift_reservations.sql`](supabase/migrations/20261129000000_gift_reservations.sql)
3. Add project URL + keys to `.env`
4. Import existing JSON once:

```bash
npm run migrate:supabase
```

5. Set `STORAGE_PROVIDER=supabase` and restart `npm run dev`

Until step 5, the app continues using JSON files. Schema intent and RLS notes live in [`DATABASE_PLAN.md`](DATABASE_PLAN.md).

---

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Full local app (admin + public), LAN-reachable |
| `npm run migrate` | Seed `data/collections` from legacy wishlist (safe to re-run) |
| `npm run migrate:supabase` | One-time JSON → Supabase import |
| `npm run build` | Next.js server production build (admin + public + APIs) |
| `npm run build:static` | Optional static public export to `out/` (no admin/API) |
| `npm start` | Run `next start` after `npm run build` |
| `npm test` | Vitest unit tests |
| `npm run test:watch` | Vitest watch mode |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |

---

## Testing

```bash
npm test
npm run typecheck
npm run lint
```

Tests cover schemas, publish snapshots, budget controls, discovery helpers, Supabase mappers, and URL/image utilities.

---

## Production (Vercel / Node server)

```bash
npm run build
npm start
```

On Vercel, keep the Framework Preset as **Next.js** and use the default build (`npm run build`). Do **not** set the Output Directory to `out/`.

Required Vercel env vars:
- `ALLOW_ADMIN=true`
- `ADMIN_USERNAME` / `ADMIN_PASSWORD` / `ADMIN_SESSION_SECRET`
- `STORAGE_PROVIDER=supabase`
- `SUPABASE_URL` / `SUPABASE_SECRET_KEY` / `SUPABASE_PUBLISHABLE_KEY`
- `OPENAI_API_KEY` (for discovery / AI admin tools)

After changing env vars, trigger a **Redeploy**. Then open `/admin/login`.

### Optional static public-only export

```bash
npm run build:static
```

Deploy the `out/` folder to a static host if you want a public site **without** admin.

---

## Security notes

- Keep `.env` / `.env.local` out of Git
- AI usage ledgers live under `data/private/` (gitignored)
- Public visitors never call OpenAI; reservation is a soft honor-system claim
- SSRF protections wrap outbound fetches for URL import / price tools
- `noindex` reduces search discovery but is **not** access control — anyone with the URL can view the public page
- Change default admin credentials before any networked use

---

## Project conventions

- Prefer repository interfaces over direct file/DB access in services
- Prefer Zod schemas in `src/lib/schemas` for shared shapes
- Public UI lives under `src/components/public`; admin under `src/components/admin`
- Village animation is canvas-based (`src/components/public/village-hero/`)
- Welcome overlay CSS uses prefixed global classes (`wsWelcome*`) so Tailwind Turbopack does not strip module hashes

Agent-facing Next.js notes are in [`AGENTS.md`](AGENTS.md).

---

## License / ownership

Private project for **Agent Right Fit LLC** / WishScouts. Not published as an open-source package unless you add an explicit license file.
