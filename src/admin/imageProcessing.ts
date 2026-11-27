/**
 * Yüklenen fotoğrafı tarayıcıda, kaliteyi koruyarak web boyutlarına hazırlar.
 * - EXIF yönü uygulanır, kademeli (yarıya yarıya) küçültme ile keskinlik korunur
 * - Her boyut WebP (destek yoksa JPEG) %92 kalitede kodlanır
 */
export const TARGET_WIDTHS = [640, 1080, 1600, 2400];
const MAX_BYTES = 2_600_000; // tek dosya üst sınırı (sunucu limiti için)

export interface Variant {
  width: number;
  blob: Blob;
}

export interface ProcessedPhoto {
  slug: string;
  w: number;
  h: number;
  color: string;
  ext: 'webp' | 'jpg';
  widths: number[];
  variants: Variant[];
  preview: string; // object URL (en küçük boyut)
}

async function loadImage(file: File) {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
  try {
    await img.decode();
  } catch {
    URL.revokeObjectURL(url);
    throw new Error(`${file.name} açılamadı. JPG, PNG, WebP veya HEIC (iPhone) dosyası seçin.`);
  }
  return { img, url };
}

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { alpha: false })!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  return { c, ctx };
}

/** Yarıya yarıya küçülterek hedef boyuta indirir (tek adımda küçültmeye göre çok daha keskin). */
function resize(source: CanvasImageSource, sw: number, sh: number, tw: number, th: number) {
  let src = source;
  let w = sw;
  let h = sh;
  while (w / 2 >= tw) {
    const nw = Math.round(w / 2);
    const nh = Math.round(h / 2);
    const { c, ctx } = canvas(nw, nh);
    ctx.drawImage(src, 0, 0, w, h, 0, 0, nw, nh);
    src = c;
    w = nw;
    h = nh;
  }
  const { c, ctx } = canvas(tw, th);
  ctx.drawImage(src, 0, 0, w, h, 0, 0, tw, th);
  return c;
}

const toBlob = (c: HTMLCanvasElement, type: string, q: number) =>
  new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('Kodlama başarısız.'))), type, q));

async function encode(c: HTMLCanvasElement): Promise<{ blob: Blob; ext: 'webp' | 'jpg' }> {
  let q = 0.92;
  let blob = await toBlob(c, 'image/webp', q);
  const ext: 'webp' | 'jpg' = blob.type === 'image/webp' ? 'webp' : 'jpg';
  const type = ext === 'webp' ? 'image/webp' : 'image/jpeg';
  if (ext === 'jpg') blob = await toBlob(c, type, q);
  while (blob.size > MAX_BYTES && q > 0.72) {
    q -= 0.05;
    blob = await toBlob(c, type, q);
  }
  return { blob, ext };
}

function slugify(name: string) {
  const d = new Date();
  const date = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 6);
  void name;
  return `sezer-unlu-medya-${date}-${rand}`;
}

export async function processImage(file: File, onStep?: (msg: string) => void): Promise<ProcessedPhoto> {
  onStep?.('Açılıyor…');
  const { img, url } = await loadImage(file);
  try {
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    if (w < 600 || h < 600) throw new Error(`${file.name} çok küçük (${w}×${h}). En az 1200 px genişlik önerilir.`);

    const widths = [...new Set([...TARGET_WIDTHS.filter((x) => x < w), Math.min(w, 2400)])].sort((a, b) => a - b);

    // Baskın renk (yüklenirken arka plan)
    const { c: one, ctx } = canvas(1, 1);
    ctx.drawImage(img, 0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    const color = `#${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}`;
    void one;

    const variants: Variant[] = [];
    let ext: 'webp' | 'jpg' = 'webp';
    // Büyükten küçüğe: her adım bir öncekinden küçültülür (hız + kalite)
    let src: CanvasImageSource = img;
    let sw = w;
    let sh = h;
    for (const tw of [...widths].reverse()) {
      onStep?.(`${tw}px hazırlanıyor…`);
      const th = Math.round((h * tw) / w);
      const c = resize(src, sw, sh, tw, th);
      const out = await encode(c);
      ext = out.ext;
      variants.unshift({ width: tw, blob: out.blob });
      src = c;
      sw = tw;
      sh = th;
      await new Promise((r) => setTimeout(r, 0)); // arayüz donmasın
    }

    return {
      slug: slugify(file.name),
      w,
      h,
      color,
      ext,
      widths,
      variants,
      preview: URL.createObjectURL(variants[0].blob),
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export const blobToBase64 = (blob: Blob) =>
  new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result).split(',')[1] ?? '');
    r.onerror = () => rej(r.error);
    r.readAsDataURL(blob);
  });
