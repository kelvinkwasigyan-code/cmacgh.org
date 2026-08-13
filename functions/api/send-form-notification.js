import { createClient } from '@supabase/supabase-js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,OPTIONS,PATCH,DELETE,POST,PUT',
  'Access-Control-Allow-Headers': 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version',
};

export async function onRequestOptions(context) {
  return new Response(null, { headers: corsHeaders });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const { form_type, sender_name, sender_email, subject_or_program, message } = body;

    if (!form_type || !sender_name || !sender_email || !message) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
    }

    const supabaseUrl = env.VITE_SUPABASE_URL || env.SUPABASE_URL;
    const supabaseServiceKey = env.SUPABASE_SERVICE_ROLE_KEY;
    const resendApiKey = env.RESEND_API_KEY;

    if (!supabaseUrl || !supabaseServiceKey || !resendApiKey) {
      console.error("Missing required environment variables for notification.");
      return new Response(JSON.stringify({ message: 'Skipped notification (missing keys)' }), { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    const { data: { users }, error: authError } = await supabaseAdmin.auth.admin.listUsers();
    
    if (authError) {
      console.error('Error fetching users:', authError);
      return new Response(JSON.stringify({ error: 'Failed to retrieve admins' }), { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
    }

    const adminEmails = users
      .filter(u => u.user_metadata?.role === 'admin' || u.user_metadata?.role === 'manager')
      .map(u => u.email)
      .filter(email => email);

    if (adminEmails.length === 0) {
      return new Response(JSON.stringify({ message: 'No admins found to notify.' }), { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
    }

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

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'C-MAC Ghana Alerts <alerts@cmacgh.org>',
        to: adminEmails,
        subject: subject,
        html: htmlBody
      })
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error('Resend error:', errorText);
      return new Response(JSON.stringify({ error: 'Failed to send email' }), { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
    }

    return new Response(JSON.stringify({ success: true }), { status: 200, headers: { 'Content-Type': 'application/json', ...corsHeaders } });

  } catch (err) {
    console.error('Error in send-form-notification:', err);
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
  }
}
