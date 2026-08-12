import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  // CORS setup for Vercel
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { form_type, sender_name, sender_email, subject_or_program, message } = req.body;

    if (!form_type || !sender_name || !sender_email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!supabaseUrl || !supabaseServiceKey || !resendApiKey) {
      console.error("Missing required environment variables for notification.");
      // We return 200 so the frontend doesn't crash if the user hasn't set up keys yet
      return res.status(200).json({ message: 'Skipped notification (missing keys)' });
    }

    // 1. Fetch admins from Supabase Auth
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    const { data: { users }, error: authError } = await supabaseAdmin.auth.admin.listUsers();
    
    if (authError) {
      console.error('Error fetching users:', authError);
      return res.status(500).json({ error: 'Failed to retrieve admins' });
    }

    const adminEmails = users
      .filter(u => u.user_metadata?.role === 'admin' || u.user_metadata?.role === 'manager')
      .map(u => u.email)
      .filter(email => email);

    if (adminEmails.length === 0) {
      return res.status(200).json({ message: 'No admins found to notify.' });
    }

    // 2. Build email content
    const subject = `[C-MAC Alert] New ${form_type.toUpperCase()} Submission from ${sender_name}`;
    
    const htmlBody = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #047857; border-bottom: 2px solid #34d399; padding-bottom: 10px;">New ${form_type.toUpperCase()} Submission</h2>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        <p><strong>From:</strong> ${sender_name} (<a href="mailto:${sender_email}">${sender_email}</a>)</p>
        ${subject_or_program ? `<p><strong>Subject / Program:</strong> ${subject_or_program}</p>` : ''}
        
        <div style="background: #f8fafc; padding: 15px; border-radius: 6px; margin: 20px 0; white-space: pre-wrap;">${message}</div>
        
        <div style="margin-top: 30px; text-align: center;">
          <a href="https://cmacgh.org/admin.html" style="background: #059669; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">Go to Admin Dashboard</a>
        </div>
      </div>
    `;

    // 3. Send via Resend REST API using native fetch
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'C-MAC Ghana Alerts <alerts@cmacgh.org>', // Note: Use 'onboarding@resend.dev' for testing if domain not verified
        to: adminEmails,
        subject: subject,
        html: htmlBody
      })
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error('Resend error:', errorText);
      return res.status(500).json({ error: 'Failed to send email' });
    }

    return res.status(200).json({ success: true });

  } catch (err) {
    console.error('Error in send-form-notification:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
