<?php
require_once __DIR__ . '/../_lib/auth.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    send_json(405, ['error' => 'Method not allowed']);
}

$secret = get_session_secret();
if ($secret === '') {
    send_json(503, ['error' => 'Server auth is not configured.']);
}

try {
    $body = read_json_body();
    $email = strtolower(trim((string) ($body['email'] ?? '')));
    $otp = trim((string) ($body['otp'] ?? ''));
    $challengeToken = trim((string) ($body['challengeToken'] ?? ''));

    if ($email === '' || $otp === '' || $challengeToken === '') {
        send_json(400, ['error' => 'Email, OTP code, and verification token are required.']);
    }

    $allowed = get_allowed_admin_emails();
    if (!in_array($email, $allowed, true)) {
        send_json(403, ['error' => 'Unauthorized email address.']);
    }

    $challenge = verify_payload($challengeToken, $secret);
    if (!$challenge || ($challenge['type'] ?? '') !== 'otp_challenge' || strtolower($challenge['email'] ?? '') !== $email) {
        send_json(401, ['error' => 'Verification code is invalid or expired. Please request a new code.']);
    }

    $expectedHash = hash_otp($otp, $email, $challenge['exp'], $secret);
    $storedHash = (string) ($challenge['otpHash'] ?? '');

    if ($storedHash === '' || !hash_equals($expectedHash, $storedHash)) {
        send_json(401, ['error' => 'Incorrect verification code. Please try again.']);
    }

    $sessionExp = (int) round((microtime(true) * 1000) + (12 * 60 * 60 * 1000));
    $sessionToken = sign_payload([
        'type' => 'session',
        'email' => $email,
        'exp' => $sessionExp
    ], $secret);

    set_admin_session_cookie($sessionToken, 43200);
    send_json(200, ['ok' => true, 'email' => $email]);
} catch (Exception $e) {
    send_json(500, ['error' => $e->getMessage() ?: 'Verification failed.']);
}
