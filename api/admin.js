import { checkPassword, runAction } from './_admin-core.js';

/**
 * POST /api/admin  { action: 'login' | 'state' | 'blob' | 'commit', ... }
 * Başlık: x-admin-password
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'POST gerekli.' });

  const env = process.env;
  if (!env.ADMIN_PASSWORD || !env.GITHUB_TOKEN) {
    return res.status(503).json({ ok: false, error: 'Panel henüz kurulmamış (ADMIN_PASSWORD / GITHUB_TOKEN eksik).' });
  }

  if (!checkPassword(req.headers['x-admin-password'], env.ADMIN_PASSWORD)) {
    await new Promise((r) => setTimeout(r, 900)); // tahmin denemelerini yavaşlat
    return res.status(401).json({ ok: false, error: 'Şifre hatalı.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    return res.status(200).json(await runAction(body, env));
  } catch (err) {
    console.error('[admin]', err);
    return res.status(400).json({ ok: false, error: err instanceof Error ? err.message : 'İşlem başarısız.' });
  }
}
