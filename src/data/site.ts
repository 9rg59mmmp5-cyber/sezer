import type { Photo, PhotoCategory } from './types';
import { PHOTOS } from './photos';

/* ------------------------------------------------------------------ */
/*  İletişim bilgileri — tek yerden güncellenir                         */
/* ------------------------------------------------------------------ */
export const CONTACT = {
  brand: 'Sezer Ünlü Medya',
  phoneDisplay: '0536 310 51 34',
  phoneHref: 'tel:+905363105134',
  whatsappNumber: '905363105134',
  whatsappDefault:
    'Merhaba Sezer Ünlü Medya, çekim tarihleri ve fiyatlar hakkında bilgi almak istiyorum.',
  instagramHandle: '@sezerunlumedya',
  instagramUrl: 'https://www.instagram.com/sezerunlumedya/',
  instagramDmUrl: 'https://ig.me/m/sezerunlumedya',
  addressLines: ['Yeni Mahalle, Adnan Menderes Bulvarı', 'Ana İş Merkezi Kat: 1 No: 31', 'Safranbolu / Karabük'],
  addressFull:
    'Yeni Mahalle, Adnan Menderes Bulvarı, Ana İş Merkezi Kat: 1 No: 31, Safranbolu / Karabük',
  mapsQuery: 'Yeni Mahalle Adnan Menderes Bulvarı Ana İş Merkezi No 31 Safranbolu Karabük',
  city: 'Safranbolu / Karabük',
};

export const whatsappUrl = (msg?: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(msg?.trim() || CONTACT.whatsappDefault)}`;

const q = encodeURIComponent(CONTACT.mapsQuery);
export const MAPS = {
  google: `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=driving`,
  apple: `https://maps.apple.com/?daddr=${q}&dirflg=d`,
  yandex: `https://yandex.com.tr/harita/?text=${q}`,
  waze: `https://waze.com/ul?q=${q}&navigate=yes`,
  embed: `https://maps.google.com/maps?q=${q}&z=16&output=embed`,
};

/** Yol tarifi düğmeleri — sırayla gösterilir */
export const NAV_APPS = [
  { id: 'google', name: 'Google Haritalar', href: MAPS.google, hint: 'Android & iPhone' },
  { id: 'apple', name: 'Apple Haritalar', href: MAPS.apple, hint: 'iPhone' },
  { id: 'yandex', name: 'Yandex Navigasyon', href: MAPS.yandex, hint: 'Türkiye’de yaygın' },
  { id: 'waze', name: 'Waze', href: MAPS.waze, hint: 'Sesli navigasyon' },
] as const;

/* ------------------------------------------------------------------ */
/*  Fotoğraflar                                                         */
/* ------------------------------------------------------------------ */
export const photoBySlug = (slug: string): Photo => {
  const p = PHOTOS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Fotoğraf bulunamadı: ${slug}`);
  return p;
};

export const CATEGORY_LABELS: Record<'all' | PhotoCategory, string> = {
  all: 'Tümü',
  plato: 'Plato & Konsept',
  dis: 'Dış Çekim',
  portre: 'Gelin Portreleri',
};

/** Portfolyo sırası: güçlü kareler önde, kategoriler karışık */
export const PORTFOLIO_ORDER = [
  'plato-ruzgar-degirmeni',
  'jeep-gun-batimi',
  'vitray-kutuphane',
  'sahil-gun-batimi',
  'gelin-sutun-buket',
  'gol-kayik',
  'kirmizi-perde-tac',
  'sapkali-buket',
  'sutunlar-gozluklu',
  'plato-antik-salon',
  'sapkali-gelin-kosk',
  'palmiye-yolu',
  'kirmizi-perde-buket',
  'melek-cesme',
  'kapak-sera-piyano',
  'jeep-tarla',
  'ayna-yansima',
  'sutunlu-kosk',
  'gelin-tac-sutun',
  'kirmizi-perde-oturan',
  'sapkali-kucak',
  'yesil-studyo',
  'kirmizi-perde-avize',
  'eldiven-detay',
];

export const PORTFOLIO: Photo[] = PORTFOLIO_ORDER.map(photoBySlug);

/* ------------------------------------------------------------------ */
/*  Hizmetler                                                           */
/* ------------------------------------------------------------------ */
export const SERVICES = [
  {
    title: 'Düğün Çekimi',
    text: 'Hazırlıktan son dansa kadar gününüzün duygusunu doğal ve zamansız karelerle anlatıyoruz.',
    photo: 'kirmizi-perde-buket',
  },
  {
    title: 'Nişan & Söz',
    text: 'Aileyle, dostlarla paylaşılan o ilk heyecanı samimi ve sıcak bir dille kayda geçiriyoruz.',
    photo: 'jeep-tarla',
  },
  {
    title: 'Plato & Dış Çekim',
    text: 'Konsept platolarda ve doğada; ışığı, mekânı ve pozu sizin hikâyenize göre kurguluyoruz.',
    photo: 'gol-kayik',
  },
];

export const STEPS = [
  { n: '01', title: 'Tanışalım', text: 'WhatsApp veya telefonla tarihinizi ve hayalinizdeki çekimi konuşalım.' },
  { n: '02', title: 'Planlayalım', text: 'Mekân, konsept ve saat planını birlikte netleştirip tarihinizi ayıralım.' },
  { n: '03', title: 'Çekim günü', text: 'Rahat, yönlendirmeli ve keyifli bir çekimle anları doğal hâliyle yakalayalım.' },
  { n: '04', title: 'Teslim', text: 'Tek tek seçilip renk düzenlemesi yapılmış fotoğraflarınızı teslim edelim.' },
];

export const FAQ = [
  {
    q: 'Fiyatlarınızı nasıl öğrenebilirim?',
    a: 'Fiyatlar çekim türüne, süreye ve tarihe göre değişiyor. WhatsApp’tan tarihinizi ve çekim türünü yazmanız yeterli; size özel bilgiyi hızlıca iletiyoruz.',
  },
  {
    q: 'Randevu nasıl alınır?',
    a: 'Sayfadaki “Bilgi Al” formunu doldurabilir, WhatsApp’tan yazabilir ya da doğrudan arayabilirsiniz. Tarih ve detaylar netleşince gününüz sizin adınıza ayrılır.',
  },
  {
    q: 'Hangi mekânlarda çekim yapıyorsunuz?',
    a: 'Safranbolu ve Karabük çevresindeki konsept platolarda, doğal dış mekânlarda ve düğün/nişan mekânınızda çekim yapıyoruz. Size en uygun mekânı birlikte seçiyoruz.',
  },
  {
    q: 'Ofisinize gelerek görüşebilir miyiz?',
    a: 'Elbette. Gelmeden önce kısa bir arama veya mesajla haber vermeniz yeterli; örnek albümleri birlikte inceleyebiliriz.',
  },
];
