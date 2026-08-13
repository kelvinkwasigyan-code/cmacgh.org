import { createClient } from '@supabase/supabase-js';

export async function onRequestGet(context) {
  const { request, env } = context;

  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'Missing or invalid Authorization header' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    }
    const token = authHeader.split(' ')[1];

    const supabaseUrl = env.VITE_SUPABASE_URL || 'https://utbekobzypxxtyrvnjbd.supabase.co';
    const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_bZ3COh14J-pfnS7q49NZfg_dJegMJbV';
    const serviceRoleKey = env.SUPABASE_SERVICE_ROLE_KEY;

    if (!serviceRoleKey) {
      return new Response(JSON.stringify({ error: 'Server configuration error: Missing Service Role Key' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    const supabaseUser = createClient(supabaseUrl, supabaseAnonKey);
    const { data: { user }, error: authError } = await supabaseUser.auth.getUser(token);

    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Invalid or expired token' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    }

    if (user.user_metadata?.role !== 'admin') {
      return new Response(JSON.stringify({ error: 'Forbidden: Only administrators can list managers' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);
    const { data, error } = await supabaseAdmin.auth.admin.listUsers();

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const managers = data.users
      .filter(u => u.user_metadata?.role === 'manager' || u.user_metadata?.role === 'admin')
      .map(u => ({
        id: u.id,
        email: u.email,
        full_name: u.user_metadata?.full_name || 'Unknown',
        role: u.user_metadata?.role || 'manager',
        assigned_note: u.user_metadata?.assigned_note || '',
        created_at: u.created_at,
        last_sign_in_at: u.last_sign_in_at
      }));

    return new Response(JSON.stringify({ success: true, managers }), { status: 200, headers: { 'Content-Type': 'application/json' } });

  } catch (err) {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
