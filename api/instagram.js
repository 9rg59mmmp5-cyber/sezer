import { fetchInstagram } from './_instagram.js';

/**
 * GET /api/instagram → { ok, items: [...] }
 * Sonuç Vercel CDN'inde 15 dk önbelleğe alınır; Instagram'a çok az istek gider,
 * yeni paylaşımlar en geç ~15 dakika içinde sitede görünür.
 */
export default async function handler(req, res) {
  const limit = Math.min(Number(process.env.INSTAGRAM_LIMIT) || 12, 25);
  try {
    const data = await fetchInstagram(process.env, { limit });
    if (!data.ok) console.warn('[instagram]', data.reason);
    res.setHeader(
      'Cache-Control',
      data.ok ? 'public, s-maxage=900, stale-while-revalidate=86400' : 'public, s-maxage=120',
    );
    // Token veya hata ayrıntısı dışarı sızdırılmaz
    res.status(200).json({ ok: data.ok, items: data.items });
  } catch (err) {
    console.error('[instagram]', err);
    res.setHeader('Cache-Control', 'public, s-maxage=60');
    res.status(200).json({ ok: false, items: [] });
  }
}
