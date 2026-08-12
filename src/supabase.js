/**
 * Supabase Client for C-MAC Ghana
 * Project: https://utbekobzypxxtyrvnjbd.supabase.co
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) 
  || localStorage.getItem('cmac_supabase_url') 
  || 'https://utbekobzypxxtyrvnjbd.supabase.co';

const SUPABASE_ANON_KEY = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY) 
  || localStorage.getItem('cmac_supabase_key') 
  || 'sb_publishable_bZ3COh14J-pfnS7q49NZfg_dJegMJbV';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
});
