import { getAuthenticatedAdmin, readJsonBody } from './_lib/auth.js';

const getRepoTarget = () => ({
  owner: process.env.GITHUB_OWNER || 'enostar-pc',
  repo: process.env.GITHUB_REPO || 'devatvhd',
  branch: process.env.GITHUB_BRANCH || 'main',
  filePath: 'src/config/siteData.json'
});

const fetchLiveSiteDataFromGitHub = async () => {
  const { owner, repo, branch, filePath } = getRepoTarget();
  const token = process.env.GITHUB_TOKEN;

  if (token) {
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}?ref=${branch}`;
    const res = await fetch(apiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'DevaTV-CMS'
      }
    });
    if (!res.ok) throw new Error(`GitHub read error: ${res.status}`);
    const data = await res.json();
    const decoded = Buffer.from(data.content, 'base64').toString('utf8');
    return { siteData: JSON.parse(decoded), sha: data.sha };
  }

  const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;
  const res = await fetch(rawUrl);
  if (!res.ok) throw new Error(`GitHub raw read error: ${res.status}`);
  return { siteData: await res.json(), sha: null };
};

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const { siteData } = await fetchLiveSiteDataFromGitHub();
      res.setHeader('Cache-Control', 'public, s-maxage=20, stale-while-revalidate=60');
      return res.status(200).json({ ok: true, data: siteData });
    } catch (err) {
      return res.status(502).json({ error: err.message || 'Unable to load remote config' });
    }
  }

  if (req.method === 'POST') {
    const admin = getAuthenticatedAdmin(req);
    if (!admin) {
      return res.status(401).json({ error: 'Authentication required. Please sign in with admin OTP.' });
    }

    const token = process.env.GITHUB_TOKEN;
    if (!token) {
      return res.status(503).json({
        error: 'GitHub publishing is not configured yet. Please add GITHUB_TOKEN in Vercel Environment Variables.'
      });
    }

    try {
      const body = await readJsonBody(req);
      const nextData = body?.data;
      if (!nextData || typeof nextData !== 'object' || !nextData.name || !nextData.contact) {
        return res.status(400).json({ error: 'Invalid website configuration payload.' });
      }

      const { owner, repo, branch, filePath } = getRepoTarget();
      const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`;

      // Fetch latest SHA to prevent conflicts
      const getRes = await fetch(`${apiUrl}?ref=${branch}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'DevaTV-CMS'
        }
      });

      if (!getRes.ok) {
        const errText = await getRes.text();
        throw new Error(`Failed to fetch existing file SHA (${getRes.status}): ${errText}`);
      }

      const currentFile = await getRes.json();
      const formattedJson = JSON.stringify(nextData, null, 2) + '\n';

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
          'User-Agent': 'DevaTV-CMS'
        },
        body: JSON.stringify({
          message: `Admin CMS update by ${admin.email}`,
          content: Buffer.from(formattedJson, 'utf8').toString('base64'),
          sha: currentFile.sha,
          branch
        })
      });

      if (!putRes.ok) {
        const errText = await putRes.text();
        throw new Error(`Failed to publish to GitHub (${putRes.status}): ${errText}`);
      }

      const result = await putRes.json();
      return res.status(200).json({
        ok: true,
        committedBy: admin.email,
        commitSha: result?.commit?.sha || ''
      });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Publish failed' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
