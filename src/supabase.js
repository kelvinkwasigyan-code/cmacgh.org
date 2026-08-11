/**
 * Supabase Client for C-MAC Ghana
 * Project: https://utbekobzypxxtyrvnjbd.supabase.co
 */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = import.meta.env?.VITE_SUPABASE_URL || 'https://utbekobzypxxtyrvnjbd.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env?.VITE_SUPABASE_ANON_KEY || 'sb_publishable_bZ3COh14J-pfnS7q49NZfg_dJegMJbV';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
});

export async function fetchLivePublications() {
  try {
    const { data, error } = await supabase
      .from('publications')
      .select('*')
      .order('year', { ascending: false });

    if (error) throw error;
    return data && data.length > 0 ? data : null;
  } catch (err) {
    console.warn('Supabase fetch failed, using local/cached data', err);
    return null;
  }
}

export async function fetchLiveProjects() {
  try {
    const { data, error } = await supabase
      .from('research_projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data && data.length > 0 ? data : null;
  } catch (err) {
    console.warn('Supabase projects fetch failed, using local/cached data', err);
    return null;
  }
}
