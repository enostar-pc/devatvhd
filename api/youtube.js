const DEFAULT_CHANNEL_ID = 'UCtqDOPTpuo7Yoi2sGiqGxqQ';

const decodeXmlEntities = (str) =>
  String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");

const extractTag = (block, tagName) => {
  const escaped = tagName.replace(':', '\\:');
  const re = new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const match = block.match(re);
  return match ? decodeXmlEntities(match[1].trim()) : '';
};

const parseYouTubeAtomFeed = (xml) => {
  const entries = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/gi;
  let match;

  while ((match = entryRegex.exec(xml)) !== null) {
    const block = match[1];
    const vidId = extractTag(block, 'yt:videoId');
    const title = extractTag(block, 'title');
    const published = extractTag(block, 'published');
    const rawDesc = extractTag(block, 'media:description').replace(/\s+/g, ' ').trim();

    if (vidId && title) {
      entries.push({
        id: vidId,
        title,
        url: `https://www.youtube.com/watch?v=${vidId}`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${vidId}`,
        thumbnail: `https://i.ytimg.com/vi/${vidId}/hqdefault.jpg`,
        published,
        description: rawDesc.length > 160 ? `${rawDesc.slice(0, 160)}...` : rawDesc
      });
    }
  }
  return entries;
};

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawId = String(req.query?.channelId || DEFAULT_CHANNEL_ID).trim();
  const channelId = /^UC[a-zA-Z0-9_-]{10,40}$/.test(rawId) ? rawId : DEFAULT_CHANNEL_ID;
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;

  try {
    const response = await fetch(feedUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; DevaTV/1.0)' },
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      throw new Error(`YouTube RSS returned HTTP ${response.status}`);
    }

    const xml = await response.text();
    const videos = parseYouTubeAtomFeed(xml);

    if (videos.length === 0) {
      throw new Error('No videos parsed from YouTube RSS feed');
    }

    res.setHeader('Cache-Control', 'public, s-maxage=120, stale-while-revalidate=300');
    return res.status(200).json({ ok: true, channelId, videos });
  } catch (err) {
    return res.status(502).json({ error: err.message || 'Unable to fetch YouTube RSS feed' });
  }
}
