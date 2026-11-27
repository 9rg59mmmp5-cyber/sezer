/**
 * Yönetim paneli çekirdeği (Vercel fonksiyonu tarafından kullanılır; "_" ile başladığı için
 * kendisi bir uç nokta değildir).
 *
 * Panelden yapılan değişiklikler doğrudan GitHub deposuna TEK commit olarak yazılır;
 * Vercel commit'i görüp siteyi otomatik yeniden yayınlar (~1 dk). Böylece her değişiklik
 * geri alınabilir bir geçmişe sahip olur ve ek bir veritabanı gerekmez.
 *
 * Gerekli ortam değişkenleri:
 *   ADMIN_PASSWORD  panel şifresi
 *   GITHUB_TOKEN    yalnızca bu depoya "Contents: Read and write" yetkili token
 *   GITHUB_REPO     (isteğe bağlı) varsayılan 9rg59mmmp5-cyber/sezer
 *   GITHUB_BRANCH   (isteğe bağlı) varsayılan main
 */
import { createHash, timingSafeEqual } from 'node:crypto';

export const PHOTOS_PATH = 'src/data/photos.json';
export const CONTENT_PATH = 'src/data/content.json';
const FILE_RE = /^public\/photos\/([a-z0-9-]+)-(\d{2,4})\.(webp|jpg)$/;
const SLUG_RE = /^[a-z0-9-]{2,80}$/;
const MAX_BLOB_BYTES = 3_100_000; // base64 çözüldükten sonra (Vercel istek sınırı 4,5 MB)

/* ------------------------------------------------------------------ */
/*  Kimlik doğrulama                                                    */
/* ------------------------------------------------------------------ */
const digest = (s) => createHash('sha256').update(String(s)).digest();
export function checkPassword(given, expected) {
  if (!expected || typeof given !== 'string' || !given) return false;
  return timingSafeEqual(digest(given), digest(expected));
}

/* ------------------------------------------------------------------ */
/*  GitHub API                                                          */
/* ------------------------------------------------------------------ */
export function github(env, fetchImpl = fetch) {
  const repo = env.GITHUB_REPO || '9rg59mmmp5-cyber/sezer';
  const branch = env.GITHUB_BRANCH || 'main';
  const call = async (path, init = {}) => {
    const res = await fetchImpl(`https://api.github.com/repos/${repo}${path}`, {
      ...init,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
        'User-Agent': 'sezerunlumedya-admin',
      },
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`GitHub ${res.status}: ${json.message || 'hata'}`);
    return json;
  };

  return {
    branch,
    async head() {
      const ref = await call(`/git/ref/heads/${branch}`);
      const commit = await call(`/git/commits/${ref.object.sha}`);
      return { sha: ref.object.sha, tree: commit.tree.sha };
    },
    async readJson(path, ref) {
      const f = await call(`/contents/${path}?ref=${ref}`);
      return JSON.parse(Buffer.from(f.content, 'base64').toString('utf8'));
    },
    async blob(base64) {
      const b = await call('/git/blobs', { method: 'POST', body: JSON.stringify({ content: base64, encoding: 'base64' }) });
      return b.sha;
    },
    async commit({ baseSha, baseTree, entries, message }) {
      const tree = await call('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: baseTree, tree: entries }) });
      const commit = await call('/git/commits', {
        method: 'POST',
        body: JSON.stringify({ message, tree: tree.sha, parents: [baseSha] }),
      });
      await call(`/git/refs/heads/${branch}`, { method: 'PATCH', body: JSON.stringify({ sha: commit.sha }) });
      return commit.sha;
    },
  };
}

/* ------------------------------------------------------------------ */
/*  Doğrulama — bozuk veri asla siteye yazılmaz                         */
/* ------------------------------------------------------------------ */
export function validatePhotos(list) {
  if (!Array.isArray(list) || list.length < 1 || list.length > 400) throw new Error('Fotoğraf listesi geçersiz.');
  const seen = new Set();
  return list.map((p) => {
    if (!p || !SLUG_RE.test(p.slug) || seen.has(p.slug)) throw new Error(`Geçersiz fotoğraf adı: ${p?.slug}`);
    seen.add(p.slug);
    const widths = Array.isArray(p.widths) ? p.widths.map(Number) : [];
    if (!widths.length || widths.some((w) => !Number.isInteger(w) || w < 100 || w > 4000)) throw new Error('Geçersiz boyut listesi.');
    const w = Number(p.w);
    const h = Number(p.h);
    if (!(w > 0 && h > 0)) throw new Error('Geçersiz en/boy.');
    const ext = p.ext === 'jpg' ? 'jpg' : 'webp';
    const color = /^#[0-9a-f]{6}$/i.test(p.color) ? p.color : '#cccccc';
    const alt = String(p.alt || '').slice(0, 200);
    return { slug: p.slug, alt, w, h, widths: [...new Set(widths)].sort((a, b) => a - b), color, ext };
  });
}

/** Yeni içerik, mevcut içerikle aynı yapıda olmalı (alan silinemez/tipi değişemez; listeler uzayıp kısalabilir). */
export function sameShape(base, next, path = 'içerik') {
  if (Array.isArray(base)) {
    if (!Array.isArray(next)) throw new Error(`${path} bir liste olmalı.`);
    if (next.length > 50) throw new Error(`${path} çok uzun.`);
    if (base.length) next.forEach((item, i) => sameShape(base[0], item, `${path}[${i + 1}]`));
    return;
  }
  if (base && typeof base === 'object') {
    if (!next || typeof next !== 'object' || Array.isArray(next)) throw new Error(`${path} geçersiz.`);
    for (const k of Object.keys(base)) sameShape(base[k], next[k], `${path}.${k}`);
    for (const k of Object.keys(next)) if (!(k in base)) throw new Error(`${path}.${k} tanımsız alan.`);
    return;
  }
  if (typeof next !== 'string' || next.length > 2000) throw new Error(`${path} metin olmalı.`);
}

export const filesForPhoto = (p) => p.widths.map((w) => `public/photos/${p.slug}-${w}.${p.ext || 'webp'}`);

/* ------------------------------------------------------------------ */
/*  İşlemler                                                            */
/* ------------------------------------------------------------------ */
export async function runAction(body, env, fetchImpl = fetch) {
  const gh = github(env, fetchImpl);

  switch (body.action) {
    case 'login':
      return { ok: true };

    case 'state': {
      const { sha } = await gh.head();
      const [photos, content] = await Promise.all([gh.readJson(PHOTOS_PATH, sha), gh.readJson(CONTENT_PATH, sha)]);
      return { ok: true, photos, content, head: sha };
    }

    case 'blob': {
      if (typeof body.data !== 'string') throw new Error('Dosya verisi yok.');
      const bytes = Buffer.byteLength(body.data, 'base64');
      if (bytes > MAX_BLOB_BYTES) throw new Error('Dosya çok büyük.');
      return { ok: true, sha: await gh.blob(body.data) };
    }

    case 'commit': {
      const head = await gh.head();
      const [oldPhotos, oldContent] = await Promise.all([gh.readJson(PHOTOS_PATH, head.sha), gh.readJson(CONTENT_PATH, head.sha)]);

      const photos = validatePhotos(body.photos);
      const content = body.content ?? oldContent;
      sameShape(oldContent, content);

      const files = Array.isArray(body.files) ? body.files : [];
      const entries = [];
      for (const f of files) {
        if (!FILE_RE.test(f?.path) || !/^[0-9a-f]{40}$/.test(f?.sha)) throw new Error(`Geçersiz dosya: ${f?.path}`);
        entries.push({ path: f.path, mode: '100644', type: 'blob', sha: f.sha });
      }

      // Yeni eklenen her fotoğrafın tüm dosyaları gönderilmiş olmalı
      const oldSlugs = new Set(oldPhotos.map((p) => p.slug));
      const sent = new Set(files.map((f) => f.path));
      for (const p of photos) {
        if (!oldSlugs.has(p.slug) && filesForPhoto(p).some((path) => !sent.has(path))) {
          throw new Error(`"${p.slug}" fotoğrafının dosyaları eksik.`);
        }
      }

      // Listeden çıkarılan fotoğrafların dosyalarını depodan sil
      const keep = new Set(photos.map((p) => p.slug));
      const removed = oldPhotos.filter((p) => !keep.has(p.slug));
      for (const p of removed) for (const path of filesForPhoto(p)) entries.push({ path, mode: '100644', type: 'blob', sha: null });

      entries.push({ path: PHOTOS_PATH, mode: '100644', type: 'blob', content: JSON.stringify(photos, null, 1) + '\n' });
      entries.push({ path: CONTENT_PATH, mode: '100644', type: 'blob', content: JSON.stringify(content, null, 2) + '\n' });

      const added = photos.filter((p) => !oldSlugs.has(p.slug)).length;
      const parts = [];
      if (added) parts.push(`${added} fotoğraf eklendi`);
      if (removed.length) parts.push(`${removed.length} fotoğraf silindi`);
      if (JSON.stringify(content) !== JSON.stringify(oldContent)) parts.push('yazılar güncellendi');
      const message = `Yönetim paneli: ${parts.join(', ') || 'sıralama güncellendi'}`;

      const sha = await gh.commit({ baseSha: head.sha, baseTree: head.tree, entries, message });
      return { ok: true, commit: sha, message };
    }

    default:
      throw new Error('Bilinmeyen işlem.');
  }
}
