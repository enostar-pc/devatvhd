<?php
require_once __DIR__ . '/../_lib/auth.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    send_json(405, ['error' => 'Method not allowed']);
}

$secret = get_session_secret();
if ($secret === '') {
    send_json(503, [
        'error' => 'Hostinger Admin Auth is not configured yet. Please create api/secrets.php with ADMIN_SESSION_SECRET.'
    ]);
}

function post_json_curl($url, $headers, $payload) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 12);
    $body = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);

    if ($body === false) {
        throw new Exception('Network request failed: ' . $err);
    }
    return [$status, $body];
}

function send_otp_email($to, $otp) {
    $subject = 'Deva TV Admin Verification Code';
    $html = '
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px;">
      <h2 style="color: #0B1A4A; margin: 0 0 12px;">Deva TV Admin Portal</h2>
      <p style="color: #475569; font-size: 14px; line-height: 1.6;">
        Use the one-time verification code below to sign in to the Deva TV Admin Panel. This code expires in 10 minutes.
      </p>
      <div style="background: #f8fafc; border: 2px solid #f59e0b; border-radius: 12px; padding: 16px; text-align: center; margin: 20px 0;">
        <span style="font-size: 32px; font-weight: 800; letter-spacing: 8px; color: #0B1A4A;">' . htmlspecialchars($otp, ENT_QUOTES, 'UTF-8') . '</span>
      </div>
      <p style="color: #94a3b8; font-size: 12px; margin: 0;">
        If you did not request this sign-in code, you can safely ignore this email.
      </p>
    </div>';

    $resendKey = trim((string) get_secret_value('RESEND_API_KEY', ''));
    if ($resendKey !== '') {
        $fromEmail = trim((string) get_secret_value('OTP_FROM_EMAIL', 'Deva TV Admin <onboarding@resend.dev>'));
        [$status, $body] = post_json_curl(
            'https://api.resend.com/emails',
            [
                'Authorization: Bearer ' . $resendKey,
                'Content-Type: application/json'
            ],
            [
                'from' => $fromEmail,
                'to' => [$to],
                'subject' => $subject,
                'html' => $html
            ]
        );
        if ($status < 200 || $status >= 300) {
            throw new Exception("Resend error ($status): $body");
        }
        return 'resend';
    }

    $brevoKey = trim((string) get_secret_value('BREVO_API_KEY', ''));
    if ($brevoKey !== '') {
        $senderEmail = trim((string) get_secret_value('OTP_FROM_EMAIL', 'devatvin@gmail.com'));
        [$status, $body] = post_json_curl(
            'https://api.brevo.com/v3/smtp/email',
            [
                'api-key: ' . $brevoKey,
                'Content-Type: application/json'
            ],
            [
                'sender' => ['name' => 'Deva TV Admin', 'email' => $senderEmail],
                'to' => [['email' => $to]],
                'subject' => $subject,
                'htmlContent' => $html
            ]
        );
        if ($status < 200 || $status >= 300) {
            throw new Exception("Brevo error ($status): $body");
        }
        return 'brevo';
    }

    $webhookUrl = trim((string) get_secret_value('OTP_WEBHOOK_URL', ''));
    if ($webhookUrl !== '') {
        [$status, $body] = post_json_curl(
            $webhookUrl,
            ['Content-Type: application/json'],
            [
                'to' => $to,
                'subject' => $subject,
                'otp' => $otp,
                'html' => $html
            ]
        );
        if ($status < 200 || $status >= 300) {
            throw new Exception("Webhook error ($status): $body");
        }
        return 'webhook';
    }

    $usePhpMail = get_secret_value('USE_PHP_MAIL', false);
    if ($usePhpMail === true || $usePhpMail === 'true' || $usePhpMail === '1') {
        $fromEmail = trim((string) get_secret_value('OTP_FROM_EMAIL', 'noreply@devatvhd.in'));
        $headers = [
            'MIME-Version: 1.0',
            'Content-type: text/html; charset=UTF-8',
            'From: Deva TV Admin <' . $fromEmail . '>'
        ];
        $sent = @mail($to, $subject, $html, implode("\r\n", $headers));
        if (!$sent) {
            throw new Exception('Hostinger PHP mail() failed to send email. Verify OTP_FROM_EMAIL or use OTP_WEBHOOK_URL.');
        }
        return 'php_mail';
    }

    return null;
}

try {
    $body = read_json_body();
    $email = strtolower(trim((string) ($body['email'] ?? '')));

    if ($email === '' || strpos($email, '@') === false) {
        send_json(400, ['error' => 'Please enter a valid email address.']);
    }

    $allowed = get_allowed_admin_emails();
    if (!in_array($email, $allowed, true)) {
        send_json(403, ['error' => 'This email address is not authorized as a site admin.']);
    }

    $otp = (string) random_int(100000, 999999);
    $exp = (int) round((microtime(true) * 1000) + (10 * 60 * 1000));
    $otpHash = hash_otp($otp, $email, $exp, $secret);

    $provider = send_otp_email($email, $otp);
    if ($provider === null) {
        send_json(503, [
            'error' => 'Email OTP provider is not configured in api/secrets.php (set OTP_WEBHOOK_URL, BREVO_API_KEY, RESEND_API_KEY, or USE_PHP_MAIL).'
        ]);
    }

    $challengeToken = sign_payload([
        'type' => 'otp_challenge',
        'email' => $email,
        'exp' => $exp,
        'otpHash' => $otpHash
    ], $secret);

    send_json(200, [
        'ok' => true,
        'challengeToken' => $challengeToken,
        'expiresInSeconds' => 600,
        'provider' => $provider
    ]);
} catch (Exception $e) {
    send_json(500, ['error' => $e->getMessage() ?: 'Failed to send verification code.']);
}
