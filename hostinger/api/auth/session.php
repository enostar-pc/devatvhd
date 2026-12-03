<?php
require_once __DIR__ . '/../_lib/auth.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $admin = get_authenticated_admin();
    $dataFile = dirname(__DIR__) . '/data/siteData.json';
    $dataDir = dirname($dataFile);

    $serverStatus = [
        'platform' => 'hostinger',
        'hasSessionSecret' => get_session_secret() !== '',
        'hasEmailProvider' => has_email_provider(),
        'hasGitHubToken' => is_writable($dataFile) || is_writable($dataDir)
    ];

    if (!$admin) {
        send_json(200, [
            'authenticated' => false,
            'serverStatus' => $serverStatus
        ]);
    }

    send_json(200, [
        'authenticated' => true,
        'email' => $admin['email'],
        'serverStatus' => $serverStatus
    ]);
}

if ($method === 'POST' || $method === 'DELETE') {
    clear_admin_session_cookie();
    send_json(200, [
        'ok' => true,
        'authenticated' => false
    ]);
}

send_json(405, ['error' => 'Method not allowed']);
