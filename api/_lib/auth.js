import crypto from 'crypto';

export const SESSION_COOKIE_NAME = 'devatv_admin_session';

export const getAllowedAdminEmails = () => {
  const raw = process.env.ADMIN_EMAILS || 'devatvin@gmail.com,enostarhermas@gmail.com';
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
};

export const getSessionSecret = () => {
  return process.env.ADMIN_SESSION_SECRET || '';
};

const base64UrlEncode = (input) => {
  return Buffer.from(input).toString('base64url');
};

const base64UrlDecode = (input) => {
  return Buffer.from(input, 'base64url').toString('utf8');
};

export const signPayload = (payload, secret) => {
  const body = base64UrlEncode(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
};

export const verifyPayload = (token, secret) => {
  if (!token || !secret || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [body, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(body).digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(body));
    if (!parsed || typeof parsed.exp !== 'number' || Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

export const hashOtp = (otp, email, exp, secret) => {
  return crypto
    .createHmac('sha256', secret)
    .update(`${String(otp).trim()}:${email.toLowerCase()}:${exp}`)
    .digest('hex');
};

export const parseCookies = (req) => {
  const header = req.headers?.cookie || '';
  const result = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        result[key] = decodeURIComponent(val);
      } catch {
        result[key] = val;
      }
    }
  });
  return result;
};

export const getAuthenticatedAdmin = (req) => {
  const secret = getSessionSecret();
  if (!secret) return null;
  const cookies = parseCookies(req);
  const token = cookies[SESSION_COOKIE_NAME];
  const payload = verifyPayload(token, secret);
  if (!payload || payload.type !== 'session' || !payload.email) return null;

  const allowed = getAllowedAdminEmails();
  if (!allowed.includes(payload.email.toLowerCase())) return null;
  return payload;
};

export const setSessionCookie = (res, token, maxAgeSeconds = 43200) => {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
};

export const clearSessionCookie = (res) => {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    'Max-Age=0'
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
};

export const readJsonBody = async (req) => {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
};
