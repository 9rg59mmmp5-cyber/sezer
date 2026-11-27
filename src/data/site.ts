import type { Photo } from './types';
import contentJson from './content.json';
import photosJson from './photos.json';

/** Yönetim panelinden düzenlenen tüm yazılar (src/data/content.json) */
export type Content = typeof contentJson;
export const CONTENT: Content = contentJson;

/** Yönetim panelinden yüklenen/sıralanan fotoğraflar (src/data/photos.json) — sıra = portfolyo sırası */
export const PHOTOS: Photo[] = photosJson as Photo[];

export const SITE_URL = 'https://sezerunlumedya.com';

/* ------------------------------------------------------------------ */
/*  İletişim                                                            */
/* ------------------------------------------------------------------ */
const digits = (s: string) => s.replace(/\D/g, '').replace(/^90(?=\d{10}$)/, '').replace(/^0/, '');
const c = CONTENT.contact;
const ig = c.instagram.replace(/^@/, '').trim();

export const CONTACT = {
  brand: 'Sezer Ünlü Medya',
  /** Aranabilir numara */
  phoneDisplay: c.phone,
  phoneHref: `tel:+90${digits(c.phone)}`,
  /** WhatsApp numarası */
  whatsappDisplay: c.whatsapp,
  whatsappNumber: `90${digits(c.whatsapp)}`,
  whatsappDefault: c.whatsappMessage,
  instagramHandle: `@${ig}`,
  instagramUrl: `https://www.instagram.com/${ig}/`,
  instagramDmUrl: `https://ig.me/m/${ig}`,
  email: c.email,
  addressLines: [c.addressLine1, c.addressLine2, c.city].filter(Boolean),
  addressFull: [c.addressLine1, c.addressLine2, c.city].filter(Boolean).join(', '),
  city: c.city,
};

export const whatsappUrl = (msg?: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(msg?.trim() || CONTACT.whatsappDefault)}`;

/* ------------------------------------------------------------------ */
/*  Harita & navigasyon                                                 */
/* ------------------------------------------------------------------ */
const hasCoords = Boolean(c.mapLat && c.mapLng);
const coords = `${String(c.mapLat).trim()},${String(c.mapLng).trim()}`;
const dest = encodeURIComponent(hasCoords ? coords : `Sezer Ünlü Medya, ${CONTACT.addressFull}`);
const label = encodeURIComponent('Sezer Ünlü Medya');

export const MAPS = {
  google: `https://www.google.com/maps/dir/?api=1&destination=${dest}&travelmode=driving`,
  apple: `https://maps.apple.com/?daddr=${dest}&q=${label}&dirflg=d`,
  yandex: hasCoords
    ? `https://yandex.com.tr/harita/?rtext=~${coords}&rtt=auto`
    : `https://yandex.com.tr/harita/?text=${dest}`,
  waze: hasCoords ? `https://waze.com/ul?ll=${coords}&navigate=yes` : `https://waze.com/ul?q=${dest}&navigate=yes`,
  embed: hasCoords
    ? `https://maps.google.com/maps?q=${encodeURIComponent(`${coords} (Sezer Ünlü Medya)`)}&z=18&output=embed`
    : `https://maps.google.com/maps?q=${dest}&z=18&output=embed`,
};

/** Cihaza göre navigasyon: iPhone/iPad → Apple Haritalar, diğerleri → Google Haritalar (uygulama yüklüyse uygulamada açılır) */
export function nativeNavUrl() {
  if (typeof navigator === 'undefined') return MAPS.google;
  const ua = navigator.userAgent;
  const iOS = /iPhone|iPad|iPod/.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1);
  return iOS ? MAPS.apple : MAPS.google;
}

export const NAV_APPS = [
  { id: 'google', name: 'Google Haritalar', href: MAPS.google },
  { id: 'apple', name: 'Apple Haritalar', href: MAPS.apple },
  { id: 'yandex', name: 'Yandex', href: MAPS.yandex },
  { id: 'waze', name: 'Waze', href: MAPS.waze },
] as const;

/* ------------------------------------------------------------------ */
/*  Fotoğraflar                                                         */
/* ------------------------------------------------------------------ */
/** Bulunamazsa (ör. panelden silindiyse) yedek fotoğrafa düşer; site asla bozulmaz. */
export const photoBySlug = (slug: string | undefined, fallbackIndex = 0): Photo =>
  PHOTOS.find((x) => x.slug === slug) ?? PHOTOS[Math.min(fallbackIndex, PHOTOS.length - 1)];
