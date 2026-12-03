import { clearSessionCookie, getAuthenticatedAdmin, getSessionSecret } from '../_lib/auth.js';

const getServerStatus = () => ({
  hasSessionSecret: Boolean(getSessionSecret()),
  hasEmailProvider: Boolean(
    process.env.RESEND_API_KEY || process.env.BREVO_API_KEY || process.env.OTP_WEBHOOK_URL
  ),
  hasGitHubToken: Boolean(process.env.GITHUB_TOKEN)
});

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const admin = getAuthenticatedAdmin(req);
    const serverStatus = getServerStatus();
    if (!admin) {
      return res.status(200).json({ authenticated: false, serverStatus });
    }
    return res.status(200).json({ authenticated: true, email: admin.email, serverStatus });
  }

  if (req.method === 'POST' || req.method === 'DELETE') {
    clearSessionCookie(res);
    return res.status(200).json({ ok: true, authenticated: false });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
