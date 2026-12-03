<?php
define('SESSION_COOKIE_NAME', 'devatv_admin_session');

function get_admin_secrets() {
    static $cached = null;
    if ($cached !== null) {
        return $cached;
    }

    $secrets = [];
    $abovePublic = dirname(__DIR__, 3) . '/devatv-secrets.php';
    $insideApi = dirname(__DIR__) . '/secrets.php';

    if (@is_file($abovePublic)) {
        $loaded = require $abovePublic;
        if (is_array($loaded)) {
            $secrets = $loaded;
        }
    } elseif (@is_file($insideApi)) {
        $loaded = require $insideApi;
        if (is_array($loaded)) {
            $secrets = $loaded;
        }
    }

    $keys = [
        'ADMIN_SESSION_SECRET',
        'ADMIN_EMAILS',
        'OTP_WEBHOOK_URL',
        'RESEND_API_KEY',
        'BREVO_API_KEY',
        'OTP_FROM_EMAIL',
        'USE_PHP_MAIL'
    ];

    foreach ($keys as $k) {
        $envVal = getenv($k);
        if ($envVal !== false && $envVal !== '') {
            $secrets[$k] = $envVal;
        }
    }

    $cached = $secrets;
    return $cached;
}

function get_secret_value($key, $default = '') {
    $secrets = get_admin_secrets();
    return isset($secrets[$key]) ? $secrets[$key] : $default;
}

function get_session_secret() {
    $val = trim((string) get_secret_value('ADMIN_SESSION_SECRET', ''));
    if ($val === '' || $val === 'REPLACE_WITH_64_CHAR_RANDOM_SECRET') {
        return '';
    }
    return $val;
}

function get_allowed_admin_emails() {
    $raw = (string) get_secret_value('ADMIN_EMAILS', 'devatvin@gmail.com,enostarhermas@gmail.com');
    $parts = array_filter(array_map(function ($item) {
        return strtolower(trim($item));
    }, explode(',', $raw)));
    return array_values($parts);
}

function base64url_encode($data) {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function base64url_decode($data) {
    $pad = strlen($data) % 4;
    if ($pad > 0) {
        $data .= str_repeat('=', 4 - $pad);
    }
    return base64_decode(strtr($data, '-_', '+/'));
}

function sign_payload($payload, $secret) {
    $body = base64url_encode(json_encode($payload, JSON_UNESCAPED_SLASHES));
    $sig = base64url_encode(hash_hmac('sha256', $body, $secret, true));
    return $body . '.' . $sig;
}

function verify_payload($token, $secret) {
    if (!$token || !$secret || !is_string($token)) {
        return null;
    }
    $parts = explode('.', $token);
    if (count($parts) !== 2) {
        return null;
    }
    [$body, $sig] = $parts;
    $expectedSig = base64url_encode(hash_hmac('sha256', $body, $secret, true));

    if (!hash_equals($expectedSig, $sig)) {
        return null;
    }

    $decoded = base64url_decode($body);
    if ($decoded === false) {
        return null;
    }

    $parsed = json_decode($decoded, true);
    if (!is_array($parsed) || !isset($parsed['exp'])) {
        return null;
    }

    // Compare against millisecond timestamps matching Node implementation
    if ((microtime(true) * 1000) > (float) $parsed['exp']) {
        return null;
    }

    return $parsed;
}

function hash_otp($otp, $email, $expMs, $secret) {
    return hash_hmac('sha256', trim((string) $otp) . ':' . strtolower($email) . ':' . $expMs, $secret);
}

function is_https_request() {
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
        return true;
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower($_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https') {
        return true;
    }
    return false;
}

function set_admin_session_cookie($token, $maxAgeSeconds = 43200) {
    setcookie(SESSION_COOKIE_NAME, $token, [
        'expires' => time() + $maxAgeSeconds,
        'path' => '/',
        'secure' => is_https_request(),
        'httponly' => true,
        'samesite' => 'Strict'
    ]);
}

function clear_admin_session_cookie() {
    setcookie(SESSION_COOKIE_NAME, '', [
        'expires' => time() - 3600,
        'path' => '/',
        'secure' => is_https_request(),
        'httponly' => true,
        'samesite' => 'Strict'
    ]);
}

function get_authenticated_admin() {
    $secret = get_session_secret();
    if ($secret === '') {
        return null;
    }
    $token = isset($_COOKIE[SESSION_COOKIE_NAME]) ? $_COOKIE[SESSION_COOKIE_NAME] : '';
    $payload = verify_payload($token, $secret);
    if (!$payload || ($payload['type'] ?? '') !== 'session' || empty($payload['email'])) {
        return null;
    }
    $allowed = get_allowed_admin_emails();
    if (!in_array(strtolower($payload['email']), $allowed, true)) {
        return null;
    }
    return $payload;
}

function read_json_body() {
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function send_json($status, $data) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function has_email_provider() {
    $usePhpMail = get_secret_value('USE_PHP_MAIL', false);
    if ($usePhpMail === true || $usePhpMail === 'true' || $usePhpMail === '1') {
        return true;
    }
    return trim((string) get_secret_value('OTP_WEBHOOK_URL', '')) !== ''
        || trim((string) get_secret_value('BREVO_API_KEY', '')) !== ''
        || trim((string) get_secret_value('RESEND_API_KEY', '')) !== '';
}
