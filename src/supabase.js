/**
 * Supabase Client for C-MAC Ghana
 * Project: https://utbekobzypxxtyrvnjbd.supabase.co
 */

const SUPABASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) 
  || localStorage.getItem('cmac_supabase_url') 
  || 'https://utbekobzypxxtyrvnjbd.supabase.co';

const SUPABASE_ANON_KEY = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY) 
  || localStorage.getItem('cmac_supabase_key') 
  || 'sb_publishable_bZ3COh14J-pfnS7q49NZfg_dJegMJbV';

function getSupabaseClient() {
  if (typeof window !== 'undefined' && window.supabase && typeof window.supabase.createClient === 'function') {
    return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      }
    });
  }

  // Graceful fallback mock if offline or CDN is loading
  return {
    auth: {
      signInWithPassword: async () => ({ data: null, error: null }),
      signUp: async () => ({ data: null, error: null }),
      signOut: async () => ({ error: null }),
      getSession: async () => ({ data: { session: null }, error: null }),
    },
    from: () => ({
      select: () => ({ order: () => Promise.resolve({ data: null, error: null }) }),
      insert: (data) => Promise.resolve({ data, error: null }),
      update: () => ({ eq: () => Promise.resolve({ data: null, error: null }) }),
      delete: () => ({ eq: () => Promise.resolve({ data: null, error: null }) }),
      upsert: () => Promise.resolve({ data: null, error: null })
    })
  };
}

export const supabase = getSupabaseClient();
