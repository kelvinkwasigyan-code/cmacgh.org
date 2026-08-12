import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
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
      return res.status(403).json({ error: 'Forbidden: Only administrators can invite managers' });
    }

    // 2. Extract invite details
    const { email, fullName, note = '', role = 'manager' } = req.body;
    if (!email || !fullName) {
      return res.status(400).json({ error: 'Email and Full Name are required' });
    }

    if (role !== 'manager' && role !== 'admin') {
      return res.status(400).json({ error: 'Invalid role specified' });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      console.error('Missing RESEND_API_KEY');
      return res.status(500).json({ error: 'Server configuration error: Missing Resend API Key' });
    }

    // 3. Generate Invite Link using Service Role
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
      console.error('Link Generation Error:', linkError);
      return res.status(400).json({ error: linkError?.message || 'Failed to generate invite link' });
    }

    const actionLink = linkData.properties.action_link;

    // 4. Send Email via Resend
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
        from: 'C-MAC Admin <alerts@cmacgh.org>', // Make sure alerts@cmacgh.org is verified in Resend, or use onboarding@resend.dev
        to: email,
        subject: 'You have been invited to manage C-MAC Innovation Hub',
        html: htmlBody
      })
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error('Resend Error:', errorText);
      return res.status(500).json({ error: 'Failed to send invitation email' });
    }

    return res.status(200).json({ 
      success: true, 
      message: 'Manager invited and email sent successfully'
    });

  } catch (err) {
    console.error('API Error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
