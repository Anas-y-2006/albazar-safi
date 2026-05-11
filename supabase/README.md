# Supabase

Database layer for **Al Bazar Safi**. Everything here is applied to your
Supabase project's Postgres instance; no runtime code lives in this folder.

## Layout

```
supabase/
  migrations/
    00001_initial_schema.sql   # tables, enums, triggers, RLS, seed categories
```

Migrations are numbered and applied in lexical order.

## Applying migrations

Pick whichever workflow matches how you manage the project.

### Option 1: Supabase CLI (recommended)

```bash
# one-time, links your local folder to the remote project
supabase link --project-ref <your-project-ref>

# push every migration under supabase/migrations/ to the linked project
supabase db push
```

### Option 2: Supabase Studio SQL editor

1. Open your project in [Supabase Studio](https://supabase.com/dashboard).
2. Go to **SQL Editor** -> **New query**.
3. Paste the contents of `migrations/00001_initial_schema.sql`.
4. Run.

The migration is idempotent (`if not exists`, `on conflict do nothing`,
`drop policy if exists ... ; create policy ...`), so re-running it on an
already-initialised database is safe.

## After applying

1. Create a user through Supabase Auth (sign up via the app or Studio).
2. In Studio -> **Table editor** -> `profiles`, flip `is_admin` to `true`
   for that user. This is how the very first admin is bootstrapped; every
   subsequent admin can be promoted via the admin UI once it exists.
