/**
 * Instagram yardımcıları (Vercel fonksiyonları tarafından kullanılır).
 * Alt çizgiyle başlayan dosyalar Vercel'de ayrı bir uç nokta olarak yayınlanmaz.
 *
 * İki bağlantı yöntemi desteklenir:
 *  1) Instagram API with Instagram Login (önerilen, en kolay):
 *       INSTAGRAM_ACCESS_TOKEN = Meta App Dashboard'dan üretilen uzun ömürlü token
 *  2) Facebook sayfasına bağlı işletme hesabı (Graph API):
 *       INSTAGRAM_ACCESS_TOKEN = sistem kullanıcısı / sayfa token'ı
 *       INSTAGRAM_USER_ID      = Instagram işletme hesabı kimliği
 */

const FIELDS =
  'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url,thumbnail_url}';

export function buildMediaUrl(env, limit) {
  const token = env.INSTAGRAM_ACCESS_TOKEN;
  const userId = env.INSTAGRAM_USER_ID;
  const qs = `fields=${encodeURIComponent(FIELDS)}&limit=${limit}&access_token=${encodeURIComponent(token)}`;
  return userId
    ? `https://graph.facebook.com/v21.0/${encodeURIComponent(userId)}/media?${qs}`
    : `https://graph.instagram.com/me/media?${qs}`;
}

const trim = (text, max) => {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
};

/** Instagram cevabını sitenin kullandığı sade biçime çevirir. */
export function normalize(raw) {
  const out = [];
  for (const m of raw || []) {
    let type = m.media_type;
    let media = m.media_url;
    let thumb = m.thumbnail_url;

    // Albümlerde ilk öğeyi göster
    if (type === 'CAROUSEL_ALBUM') {
      const first = m.children?.data?.[0];
      if (first) {
        type = first.media_type;
        media = first.media_url;
        thumb = first.thumbnail_url;
      } else {
        type = 'IMAGE';
      }
    }

    const isVideo = type === 'VIDEO';
    const image = isVideo ? thumb : media;
    if (!image) continue; // telif nedeniyle medyası gizlenmiş gönderiler

    out.push({
      id: m.id,
      type: isVideo ? 'video' : 'image',
      album: m.media_type === 'CAROUSEL_ALBUM',
      image,
      video: isVideo ? media || null : null,
      permalink: m.permalink,
      caption: trim(m.caption, 160),
      timestamp: m.timestamp,
    });
  }
  return out;
}

export async function fetchInstagram(env, { limit = 12, fetchImpl = fetch } = {}) {
  if (!env.INSTAGRAM_ACCESS_TOKEN) return { ok: false, reason: 'not-configured', items: [] };
  const res = await fetchImpl(buildMediaUrl(env, limit));
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) {
    return { ok: false, reason: json.error?.message || `HTTP ${res.status}`, items: [] };
  }
  return { ok: true, items: normalize(json.data) };
}
