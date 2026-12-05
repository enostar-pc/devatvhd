<?php
require_once __DIR__ . '/_lib/auth.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    send_json(405, ['error' => 'Method not allowed']);
}

$defaultChannelId = 'UCtqDOPTpuo7Yoi2sGiqGxqQ';
$rawId = trim((string) ($_GET['channelId'] ?? $defaultChannelId));
$channelId = preg_match('/^UC[a-zA-Z0-9_-]{10,40}$/', $rawId) ? $rawId : $defaultChannelId;
$feedUrl = 'https://www.youtube.com/feeds/videos.xml?channel_id=' . rawurlencode($channelId);

$ch = curl_init($feedUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 10);
curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0 (compatible; DevaTV/1.0)');
$xmlString = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlErr = curl_error($ch);
curl_close($ch);

if ($xmlString === false || $status < 200 || $status >= 300) {
    send_json(502, ['error' => $curlErr ?: "YouTube RSS returned HTTP $status"]);
}

libxml_use_internal_errors(true);
$xml = simplexml_load_string($xmlString);
if ($xml === false) {
    send_json(502, ['error' => 'Failed to parse YouTube RSS XML']);
}

$namespaces = $xml->getNamespaces(true);
$videos = [];

foreach ($xml->entry as $entry) {
    $yt = isset($namespaces['yt']) ? $entry->children($namespaces['yt']) : null;
    $media = isset($namespaces['media']) ? $entry->children($namespaces['media']) : null;

    $vidId = $yt && isset($yt->videoId) ? trim((string) $yt->videoId) : '';
    $title = trim((string) $entry->title);
    $published = trim((string) $entry->published);
    $desc = '';

    if ($media && isset($media->group) && isset($media->group->description)) {
        $desc = trim(preg_replace('/\s+/', ' ', (string) $media->group->description));
    }

    if ($vidId !== '' && $title !== '') {
        $shortDesc = mb_strlen($desc) > 160 ? mb_substr($desc, 0, 160) . '...' : $desc;
        $videos[] = [
            'id' => $vidId,
            'title' => $title,
            'url' => "https://www.youtube.com/watch?v=$vidId",
            'embedUrl' => "https://www.youtube-nocookie.com/embed/$vidId",
            'thumbnail' => "https://i.ytimg.com/vi/$vidId/hqdefault.jpg",
            'published' => $published,
            'description' => $shortDesc
        ];
    }
}

if (count($videos) === 0) {
    send_json(502, ['error' => 'No videos found in YouTube RSS feed']);
}

header('Cache-Control: public, max-age=120');
send_json(200, ['ok' => true, 'channelId' => $channelId, 'videos' => $videos]);
