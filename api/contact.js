import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = req.body;

  // Honeypot check — silently succeed without sending
  if (body.website) {
    return res.status(200).json({ ok: true });
  }

  // Basic required field check
  if (!body.name || !body.email || !body.phone) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }

  try {
    await resend.emails.send({
      from: 'Paradigm Health Site <noreply@paradigmhealth.leadology.app>',
      to: 'team@paradigmhealth.org',
      replyTo: body.email,
      subject: `New consultation request — ${body.name}`,
      text: [
        `Name: ${body.name}`,
        `Email: ${body.email}`,
        `Phone: ${body.phone}`,
        `City/Zip: ${body.city || 'Not provided'}`,
        `Interested in: ${body.path || 'Not specified'}`,
        `Referral source: ${body.source || 'Not specified'}`,
        `Message: ${body.message || 'None'}`,
        ``,
        `Submitted: ${new Date().toISOString()}`,
      ].join('\n'),
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Resend error:', err);
    return res.status(500).json({ ok: false, error: 'Send failed' });
  }
}
