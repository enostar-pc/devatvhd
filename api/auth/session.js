import { clearSessionCookie, getAuthenticatedAdmin } from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const admin = getAuthenticatedAdmin(req);
    if (!admin) {
      return res.status(200).json({ authenticated: false });
    }
    return res.status(200).json({ authenticated: true, email: admin.email });
  }

  if (req.method === 'POST' || req.method === 'DELETE') {
    clearSessionCookie(res);
    return res.status(200).json({ ok: true, authenticated: false });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
