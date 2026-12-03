<?php
/**
 * Hostinger Admin Secrets Configuration
 *
 * Copy this file to `api/secrets.php` inside `public_html` on Hostinger
 * (or place it one folder above `public_html` as `devatv-secrets.php`).
 * Never commit `secrets.php` with live keys to a public repository.
 */
return [
    // Required: Random 64-character secret used to sign OTP challenges & session cookies
    'ADMIN_SESSION_SECRET' => 'REPLACE_WITH_64_CHAR_RANDOM_SECRET',

    // Allowed Admin Emails (comma-separated)
    'ADMIN_EMAILS' => 'devatvin@gmail.com,enostarhermas@gmail.com',

    // Email OTP Provider (configure at least ONE):
    // Option A: Google Apps Script Webhook URL (same as Vercel OTP_WEBHOOK_URL)
    'OTP_WEBHOOK_URL' => '',

    // Option B: Hostinger built-in PHP mail() (set true & use a domain email like noreply@yourdomain.in)
    'USE_PHP_MAIL' => false,
    'OTP_FROM_EMAIL' => 'noreply@devatvhd.in',

    // Option C: Brevo or Resend API keys
    'BREVO_API_KEY' => '',
    'RESEND_API_KEY' => '',
];
