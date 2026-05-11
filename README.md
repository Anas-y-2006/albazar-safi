# Al Bazar Safi

A responsive web storefront for an Arab grocery store platform. Fresh produce,
meat, bakery, spices, dates, and Middle Eastern essentials delivered with care.

> **Status:** Task 1 (foundation scaffold). UI modules and the Supabase schema
> are upcoming tasks.

## Tech stack

- **React 18** + **Vite 5** (JavaScript / JSX)
- **React Router v6** for client-side routing
- **Tailwind CSS 3** for styling (custom brand palette)
- **Zustand 4** for client state (cart, auth skeletons)
- **Supabase** (Auth, Postgres, Storage) - wiring scheduled for a later task

## Getting started

```bash
# 1. Install dependencies (requires network access to npm).
npm install

# 2. Copy the env template and fill in Supabase keys when they are ready.
cp .env.example .env.local

# 3. Start the dev server.
npm run dev
# → http://localhost:5173
```

### Scripts

| Script            | Purpose                                    |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Start the Vite dev server with HMR         |
| `npm run build`   | Production build into `dist/`              |
| `npm run preview` | Preview the production build locally       |
| `npm run lint`    | Run ESLint across `src/`                   |

## Folder structure

```
albazar-safi/
├─ public/                  Static assets served as-is (favicon, etc.)
├─ src/
│  ├─ assets/               Images, SVGs, media imported into components
│  ├─ components/
│  │  └─ layout/            Navbar, Footer, Layout, AdminLayout, RequireAdmin
│  ├─ hooks/                Custom React hooks (empty scaffold)
│  ├─ lib/                  Cross-cutting helpers
│  │  ├─ constants.js       CATEGORIES, SPECIAL_SECTIONS, SITE metadata
│  │  ├─ supabaseClient.js  Placeholder (env vars only; client not yet instantiated)
│  │  └─ utils.js           classNames, formatCurrency
│  ├─ pages/                Route-level screens: Home, Auth, Admin, NotFound
│  ├─ store/                Zustand stores (cart, auth skeletons)
│  ├─ App.jsx               Route table
│  ├─ main.jsx              App entry + <BrowserRouter>
│  └─ index.css             Tailwind directives + global styles + utility classes
├─ index.html               Vite HTML entry, Google Fonts link
├─ tailwind.config.js       Theme tokens (colors, fonts, shadows)
├─ postcss.config.js
├─ vite.config.js
├─ .env.example             VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
└─ .eslintrc.cjs
```

### Routes

| Path      | Layout        | Notes                                    |
| --------- | ------------- | ---------------------------------------- |
| `/`       | `Layout`      | Storefront home (hero, categories)       |
| `/auth`   | `Layout`      | Sign-in placeholder                      |
| `/admin`  | `AdminLayout` | Admin shell, guarded by `RequireAdmin`   |
| `*`       | `Layout`      | 404 `NotFound`                           |

The admin area uses a separate shell so it can diverge from the customer
storefront as features land. `RequireAdmin` is currently a pass-through; real
role enforcement comes with the Supabase Auth integration.

## Theme tokens

The palette reflects a premium Arab grocery feel: deep emerald green as the
primary brand, saffron gold for accents and CTAs, and warm off-white for
surfaces.

| Token           | Role                  | Hex        |
| --------------- | --------------------- | ---------- |
| `brand.DEFAULT` | Dark Emerald Green    | `#0f6a47`  |
| `brand.700`     | Primary button fill   | `#155e3e`  |
| `brand.900`     | Headings / deep ink   | `#0a2f20`  |
| `brand.950`     | Darkest surface       | `#062a1c`  |
| `saffron.DEFAULT` | Saffron Gold        | `#e3a008`  |
| `saffron.300`   | On-dark accent text   | `#ffca4a`  |
| `saffron.500`   | Accent CTAs           | `#e3a008`  |
| `cream.DEFAULT` | Off-white surface     | `#fdfbf6`  |
| `cream.100`     | Page background       | `#fdfbf6`  |
| `cream.200`     | Muted section surface | `#f6f0e0`  |

Full shade ramps (50 → 950) are defined in `tailwind.config.js`.

### Typography

- **Display / headings:** Playfair Display (serif) for an elegant, premium feel
- **Body / UI:** Inter (sans-serif) for clarity and legibility at small sizes

Both are loaded via a Google Fonts `<link>` in `index.html`.

## Upcoming tasks

- Supabase schema (products, categories, orders, users, addresses) and client wiring
- Product listing, product detail, cart, and checkout (COD) flows
- Admin dashboards for products, categories, and orders
- Home page curated sections (Today's Offers, Ramadan Special, Best Sellers, etc.)
- Arabic localisation (post-MVP)
