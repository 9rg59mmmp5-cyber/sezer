/**
 * Haftalık Vercel Cron görevi: uzun ömürlü Instagram token'ının süresini 60 gün daha uzatır.
 * (Yalnızca "Instagram API with Instagram Login" token'ları için gerekir; Graph API
 *  sistem kullanıcısı token'ları süresizdir ve bu adım atlanır.)
 *
 * Güvenlik: Vercel'de CRON_SECRET ortam değişkeni tanımlıysa, Vercel bunu
 * "Authorization: Bearer <CRON_SECRET>" olarak gönderir; başka istekler reddedilir.
 */
export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ ok: false });
  }

  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token || process.env.INSTAGRAM_USER_ID) {
    return res.status(200).json({ ok: true, skipped: true });
  }

  try {
    const r = await fetch(
      `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`,
    );
    const json = await r.json();
    if (!r.ok || json.error) {
      console.error('[instagram-refresh]', json.error?.message || r.status);
      return res.status(200).json({ ok: false });
    }
    const days = Math.round((json.expires_in || 0) / 86400);
    const changed = json.access_token && json.access_token !== token;
    if (changed) {
      // Meta yeni bir token döndürdüyse Vercel'deki INSTAGRAM_ACCESS_TOKEN güncellenmelidir.
      console.warn('[instagram-refresh] Yeni token döndü; ortam değişkenini güncelleyin.');
    }
    console.log(`[instagram-refresh] Token ${days} gün geçerli.`);
    return res.status(200).json({ ok: true, validDays: days, tokenChanged: Boolean(changed) });
  } catch (err) {
    console.error('[instagram-refresh]', err);
    return res.status(200).json({ ok: false });
  }
}
