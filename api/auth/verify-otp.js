import crypto from 'crypto';
import {
  getAllowedAdminEmails,
  getSessionSecret,
  hashOtp,
  readJsonBody,
  setSessionCookie,
  signPayload,
  verifyPayload
} from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secret = getSessionSecret();
  if (!secret) {
    return res.status(503).json({ error: 'Server auth is not configured.' });
  }

  try {
    const body = await readJsonBody(req);
    const email = String(body?.email || '').trim().toLowerCase();
    const otp = String(body?.otp || '').trim();
    const challengeToken = String(body?.challengeToken || '').trim();

    if (!email || !otp || !challengeToken) {
      return res.status(400).json({ error: 'Email, OTP code, and verification token are required.' });
    }

    const allowed = getAllowedAdminEmails();
    if (!allowed.includes(email)) {
      return res.status(403).json({ error: 'Unauthorized email address.' });
    }

    const challenge = verifyPayload(challengeToken, secret);
    if (!challenge || challenge.type !== 'otp_challenge' || challenge.email !== email) {
      return res.status(401).json({ error: 'Verification code is invalid or expired. Please request a new code.' });
    }

    const expectedHash = hashOtp(otp, email, challenge.exp, secret);
    const actualBuf = Buffer.from(expectedHash, 'hex');
    const storedBuf = Buffer.from(String(challenge.otpHash || ''), 'hex');

    if (actualBuf.length !== storedBuf.length || !crypto.timingSafeEqual(actualBuf, storedBuf)) {
      return res.status(401).json({ error: 'Incorrect verification code. Please try again.' });
    }

    const sessionToken = signPayload(
      {
        type: 'session',
        email,
        exp: Date.now() + 12 * 60 * 60 * 1000
      },
      secret
    );

    setSessionCookie(res, sessionToken, 43200);
    return res.status(200).json({ ok: true, email });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Verification failed.' });
  }
}
