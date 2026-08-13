import { createClient } from '@supabase/supabase-js';

export async function onRequestPost(context) {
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

    // Verify requester
    const supabaseUser = createClient(supabaseUrl, supabaseAnonKey);
    const { data: { user }, error: authError } = await supabaseUser.auth.getUser(token);

    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Invalid or expired token' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    }

    if (user.user_metadata?.role !== 'admin') {
      return new Response(JSON.stringify({ error: 'Forbidden: Only administrators can invite managers' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
    }

    const body = await request.json();
    const { email, fullName, note = '', role = 'manager' } = body;

    if (!email || !fullName) {
      return new Response(JSON.stringify({ error: 'Email and Full Name are required' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    if (role !== 'manager' && role !== 'admin') {
      return new Response(JSON.stringify({ error: 'Invalid role specified' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const resendApiKey = env.RESEND_API_KEY;
    if (!resendApiKey) {
      return new Response(JSON.stringify({ error: 'Server configuration error: Missing Resend API Key' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);
    const { data: linkData, error: linkError } = await supabaseAdmin.auth.admin.generateLink({
      type: 'invite',
      email: email,
      options: {
        data: { role: role, full_name: fullName, assigned_note: note },
        redirectTo: 'https://cmacgh.org/admin.html'
      }
    });

    if (linkError || !linkData.properties?.action_link) {
      return new Response(JSON.stringify({ error: linkError?.message || 'Failed to generate invite link' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const actionLink = linkData.properties.action_link;

    const htmlBody = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #047857; text-align: center;">Welcome to C-MAC Innovation Hub</h2>
        <p style="font-size: 16px; color: #334155;">Hello <strong>${fullName}</strong>,</p>
        <p style="font-size: 16px; color: #334155;">You have been invited to join the C-MAC Ghana platform as a <strong>${role}</strong>.</p>
        <p style="font-size: 16px; color: #334155;">Click the button below to set up your password and access the administrative dashboard.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${actionLink}" style="background-color: #059669; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px; display: inline-block;">Set Up Your Password</a>
        </div>
        <p style="font-size: 14px; color: #64748b;">If the button above does not work, you can copy and paste the following link into your browser:</p>
        <p style="font-size: 12px; color: #94a3b8; word-break: break-all;">${actionLink}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
        <p style="font-size: 12px; color: #94a3b8; text-align: center;">&copy; ${new Date().getFullYear()} C-MAC Ghana. All rights reserved.</p>
      </div>
    `;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'C-MAC Admin <alerts@cmacgh.org>',
        to: email,
        subject: 'You have been invited to manage C-MAC Innovation Hub',
        html: htmlBody
      })
    });

    if (!resendResponse.ok) {
      return new Response(JSON.stringify({ error: 'Failed to send invitation email' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    return new Response(JSON.stringify({ success: true, message: 'Manager invited and email sent successfully' }), { status: 200, headers: { 'Content-Type': 'application/json' } });

  } catch (err) {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
