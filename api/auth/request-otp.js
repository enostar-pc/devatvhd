import crypto from 'crypto';
import {
  getAllowedAdminEmails,
  getSessionSecret,
  hashOtp,
  readJsonBody,
  signPayload
} from '../_lib/auth.js';

const sendOtpEmail = async ({ to, otp }) => {
  const subject = 'Deva TV Admin Verification Code';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px;">
      <h2 style="color: #0B1A4A; margin: 0 0 12px;">Deva TV Admin Portal</h2>
      <p style="color: #475569; font-size: 14px; line-height: 1.6;">
        Use the one-time verification code below to sign in to the Deva TV Admin Panel. This code expires in 10 minutes.
      </p>
      <div style="background: #f8fafc; border: 2px solid #f59e0b; border-radius: 12px; padding: 16px; text-align: center; margin: 20px 0;">
        <span style="font-size: 32px; font-weight: 800; letter-spacing: 8px; color: #0B1A4A;">${otp}</span>
      </div>
      <p style="color: #94a3b8; font-size: 12px; margin: 0;">
        If you did not request this sign-in code, you can safely ignore this email.
      </p>
    </div>
  `;

  if (process.env.RESEND_API_KEY) {
    const fromEmail = process.env.OTP_FROM_EMAIL || 'Deva TV Admin <onboarding@resend.dev>';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [to],
        subject,
        html
      })
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Resend error (${response.status}): ${errText}`);
    }
    return 'resend';
  }

  if (process.env.BREVO_API_KEY) {
    const senderEmail = process.env.OTP_FROM_EMAIL || 'devatvin@gmail.com';
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': process.env.BREVO_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sender: { name: 'Deva TV Admin', email: senderEmail },
        to: [{ email: to }],
        subject,
        htmlContent: html
      })
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Brevo error (${response.status}): ${errText}`);
    }
    return 'brevo';
  }

  if (process.env.OTP_WEBHOOK_URL) {
    const response = await fetch(process.env.OTP_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, subject, otp, html })
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Webhook error (${response.status}): ${errText}`);
    }
    return 'webhook';
  }

  return null;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secret = getSessionSecret();
  if (!secret) {
    return res.status(503).json({
      error: 'Server auth is not configured yet. Please add ADMIN_SESSION_SECRET in Vercel Environment Variables.'
    });
  }

  try {
    const body = await readJsonBody(req);
    const email = String(body?.email || '').trim().toLowerCase();

    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const allowed = getAllowedAdminEmails();
    if (!allowed.includes(email)) {
      return res.status(403).json({ error: 'This email address is not authorized as a site admin.' });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    const exp = Date.now() + 10 * 60 * 1000;
    const otpHash = hashOtp(otp, email, exp, secret);

    const provider = await sendOtpEmail({ to: email, otp });
    if (!provider) {
      return res.status(503).json({
        error:
          'Email OTP provider is not configured on Vercel. Add RESEND_API_KEY, BREVO_API_KEY, or OTP_WEBHOOK_URL in Vercel Environment Variables.'
      });
    }

    const challengeToken = signPayload(
      { type: 'otp_challenge', email, exp, otpHash },
      secret
    );

    return res.status(200).json({
      ok: true,
      challengeToken,
      expiresInSeconds: 600,
      provider
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to send verification code.' });
  }
}
