<?php
require_once __DIR__ . '/_lib/auth.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$dataDir = __DIR__ . '/data';
$dataFile = $dataDir . '/siteData.json';

if ($method === 'GET') {
    if (!is_file($dataFile)) {
        send_json(404, ['error' => 'Live siteData.json not found on server']);
    }
    $raw = file_get_contents($dataFile);
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        send_json(500, ['error' => 'Corrupted siteData.json on server']);
    }
    header('Cache-Control: no-cache, must-revalidate');
    send_json(200, ['ok' => true, 'data' => $decoded]);
}

if ($method === 'POST') {
    $admin = get_authenticated_admin();
    if (!$admin) {
        send_json(401, ['error' => 'Authentication required. Please sign in with admin OTP.']);
    }

    try {
        $body = read_json_body();
        $nextData = $body['data'] ?? null;
        if (!is_array($nextData) || empty($nextData['name']) || empty($nextData['contact'])) {
            send_json(400, ['error' => 'Invalid website configuration payload.']);
        }

        if (!is_dir($dataDir)) {
            if (!mkdir($dataDir, 0755, true)) {
                throw new Exception('Unable to create api/data directory on Hostinger.');
            }
        }

        $formattedJson = json_encode($nextData, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . "\n";
        $bytes = file_put_contents($dataFile, $formattedJson, LOCK_EX);
        if ($bytes === false) {
            throw new Exception('Failed to write api/data/siteData.json. Check folder permissions (755/644).');
        }

        send_json(200, [
            'ok' => true,
            'savedBy' => $admin['email'],
            'storage' => 'hostinger'
        ]);
    } catch (Exception $e) {
        send_json(500, ['error' => $e->getMessage() ?: 'Publish failed']);
    }
}

send_json(405, ['error' => 'Method not allowed']);
