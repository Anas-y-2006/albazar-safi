// Placeholder Supabase client.
//
// The real client will be initialized here once the `@supabase/supabase-js`
// package is added and the database schema is provisioned. For now we only
// surface the configured environment variables so the rest of the app can be
// wired up progressively without touching env loading again.
//
// Expected env vars (see .env.example):
//   VITE_SUPABASE_URL       - project URL
//   VITE_SUPABASE_ANON_KEY  - public anon key (safe to expose in the browser)

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

// Intentionally not instantiating a client yet. When ready:
//
//   import { createClient } from '@supabase/supabase-js';
//   export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
export const supabase = null;
