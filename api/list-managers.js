import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or invalid Authorization header' });
    }
    const token = authHeader.split(' ')[1];

    const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://utbekobzypxxtyrvnjbd.supabase.co';
    const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_bZ3COh14J-pfnS7q49NZfg_dJegMJbV';
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!serviceRoleKey) {
      console.error('Missing SUPABASE_SERVICE_ROLE_KEY in environment');
      return res.status(500).json({ error: 'Server configuration error: Missing Service Role Key' });
    }

    // 1. Verify requester is an admin using their token
    const supabaseUser = createClient(supabaseUrl, supabaseAnonKey);
    const { data: { user }, error: authError } = await supabaseUser.auth.getUser(token);

    if (authError || !user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    if (user.user_metadata?.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden: Only administrators can list managers' });
    }

    // 2. Fetch all users using Service Role
    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);
    const { data, error } = await supabaseAdmin.auth.admin.listUsers();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // 3. Filter and map to safe public fields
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

    return res.status(200).json({ 
      success: true, 
      managers
    });

  } catch (err) {
    console.error('API Error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
