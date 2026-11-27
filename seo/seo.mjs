/**
 * Derleme sırasında (vite build) çalışan SEO üreticisi.
 * Yönetim panelinde değiştirilen yazılar/fotoğraflar bir sonraki yayında otomatik olarak
 * meta etiketlerine, Google yapılandırılmış verisine ve site haritasına yansır.
 */
export const SITE_URL = 'https://sezerunlumedya.com';
const BRAND = 'Sezer Ünlü Medya';

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
const plain = (s) => String(s ?? '').replace(/\*/g, '');
const digits = (s) => String(s).replace(/\D/g, '').replace(/^90(?=\d{10}$)/, '').replace(/^0/, '');
const intlPhone = (s) => `+90${digits(s)}`;
const photoUrl = (p, w) => `${SITE_URL}/photos/${p.slug}-${w}.${p.ext || 'webp'}`;
const largestUrl = (p) => photoUrl(p, p.widths[p.widths.length - 1]);
const pick = (p, target) => p.widths.find((w) => w >= target) ?? p.widths[p.widths.length - 1];
const bySlug = (photos, slug) => photos.find((p) => p.slug === slug) ?? photos[0];

export function structuredData(content, photos) {
  const c = content.contact;
  const ig = `https://www.instagram.com/${c.instagram.replace(/^@/, '')}/`;
  const hasGeo = c.mapLat && c.mapLng;
  const business = {
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE_URL}/#isletme`,
    name: BRAND,
    alternateName: ['Sezer Ünlü', 'Sezer Ünlü Fotoğrafçılık'],
    slogan: content.hero.slogan,
    description: content.seo.description,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`,
    image: [`${SITE_URL}/og-image.jpg`, ...photos.slice(0, 8).map(largestUrl)],
    telephone: intlPhone(c.phone),
    address: {
      '@type': 'PostalAddress',
      streetAddress: [c.addressLine1, c.addressLine2].filter(Boolean).join(', '),
      addressLocality: (c.city.split('/')[0] || 'Safranbolu').trim(),
      addressRegion: (c.city.split('/')[1] || 'Karabük').trim(),
      addressCountry: 'TR',
    },
    areaServed: [
      { '@type': 'City', name: 'Safranbolu' },
      { '@type': 'City', name: 'Karabük' },
      { '@type': 'Country', name: 'Türkiye' },
    ],
    contactPoint: [
      { '@type': 'ContactPoint', telephone: intlPhone(c.phone), contactType: 'customer service', availableLanguage: 'Turkish' },
      { '@type': 'ContactPoint', telephone: intlPhone(c.whatsapp), contactType: 'reservations', availableLanguage: 'Turkish', description: 'WhatsApp' },
    ],
    sameAs: [ig],
    knowsAbout: ['Düğün fotoğrafçılığı', 'Nişan fotoğrafçılığı', 'Dış çekim', 'Plato çekimi', 'Gelin damat fotoğrafı'],
    makesOffer: content.services.items.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: plain(s.text) },
    })),
  };
  if (hasGeo) {
    business.geo = { '@type': 'GeoCoordinates', latitude: Number(c.mapLat), longitude: Number(c.mapLng) };
    business.hasMap = `https://www.google.com/maps?q=${c.mapLat},${c.mapLng}`;
  }
  if (c.email) business.email = c.email;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#site`,
        url: `${SITE_URL}/`,
        name: BRAND,
        inLanguage: 'tr-TR',
        publisher: { '@id': `${SITE_URL}/#isletme` },
      },
      {
        '@type': 'ImageGallery',
        name: `${BRAND} — Portfolyo`,
        url: `${SITE_URL}/#portfolyo`,
        image: photos.slice(0, 30).map((p) => ({
          '@type': 'ImageObject',
          contentUrl: largestUrl(p),
          thumbnailUrl: photoUrl(p, p.widths[0]),
          width: p.widths[p.widths.length - 1],
          height: Math.round((p.h * p.widths[p.widths.length - 1]) / p.w),
          caption: p.alt || `${BRAND} düğün fotoğrafı`,
          creator: { '@id': `${SITE_URL}/#isletme` },
          copyrightNotice: `© ${BRAND}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faq.items.map((f) => ({
          '@type': 'Question',
          name: plain(f.q),
          acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
        })),
      },
    ],
  };
}

export function headTags(content, photos) {
  const s = content.seo;
  const c = content.contact;
  const desk = bySlug(photos, content.hero.desktopPhoto);
  const mob = bySlug(photos, content.hero.mobilePhoto);
  const srcset = (p) => p.widths.map((w) => `/photos/${p.slug}-${w}.${p.ext || 'webp'} ${w}w`).join(', ');
  const json = JSON.stringify(structuredData(content, photos)).replace(/</g, '\\u003c');
  const lines = [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    s.keywords ? `<meta name="keywords" content="${esc(s.keywords)}" />` : '',
    `<link rel="canonical" href="${SITE_URL}/" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<meta name="author" content="${BRAND}" />`,
    `<meta name="geo.region" content="TR-78" />`,
    `<meta name="geo.placename" content="Safranbolu, Karabük" />`,
    c.mapLat && c.mapLng ? `<meta name="geo.position" content="${esc(c.mapLat)};${esc(c.mapLng)}" />` : '',
    c.mapLat && c.mapLng ? `<meta name="ICBM" content="${esc(c.mapLat)}, ${esc(c.mapLng)}" />` : '',
    s.googleVerification ? `<meta name="google-site-verification" content="${esc(s.googleVerification)}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="tr_TR" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:url" content="${SITE_URL}/" />`,
    `<meta property="og:title" content="${esc(s.title)}" />`,
    `<meta property="og:description" content="${esc(s.description)}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${BRAND} — ${esc(content.hero.slogan)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(s.title)}" />`,
    `<meta name="twitter:description" content="${esc(s.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}/og-image.jpg" />`,
    `<link rel="preload" as="image" media="(orientation: landscape)" imagesrcset="${srcset(desk)}" imagesizes="100vw" fetchpriority="high" />`,
    `<link rel="preload" as="image" media="(orientation: portrait)" imagesrcset="${srcset(mob)}" imagesizes="100vw" fetchpriority="high" />`,
    `<script type="application/ld+json">${json}</script>`,
  ];
  return lines.filter(Boolean).join('\n    ');
}

/** JavaScript çalışmadan önce görünen (ve arama motorlarının okuduğu) sade içerik. React yüklenince yerini alır. */
export function staticBody(content) {
  const c = content.contact;
  const li = (items) => items.map((x) => `<li>${x}</li>`).join('');
  return `<div class="seo-static">
      <img src="/assets/sezer-unlu-logo-white.png" alt="${BRAND}" width="1000" height="294" />
      <h1>${esc(content.hero.slogan)} — ${BRAND}</h1>
      <p>${esc(plain(content.hero.title))}</p>
      <p>${esc(content.hero.text)}</p>
      <h2>${esc(plain(content.services.title))}</h2>
      <ul>${li(content.services.items.map((s) => `<strong>${esc(s.title)}</strong> — ${esc(plain(s.text))}`))}</ul>
      <h2>${esc(plain(content.contactSection.eyebrow))}</h2>
      <p>Telefon: <a href="tel:${intlPhone(c.phone)}">${esc(c.phone)}</a> · WhatsApp: <a href="https://wa.me/90${digits(c.whatsapp)}">${esc(c.whatsapp)}</a> · Instagram: <a href="https://www.instagram.com/${esc(c.instagram)}/">@${esc(c.instagram)}</a></p>
      <address>${esc([c.addressLine1, c.addressLine2, c.city].filter(Boolean).join(', '))}</address>
      <h2>${esc(plain(content.faq.title))}</h2>
      <dl>${content.faq.items.map((f) => `<dt>${esc(plain(f.q))}</dt><dd>${esc(plain(f.a))}</dd>`).join('')}</dl>
    </div>`;
}

export function sitemap(photos, date = new Date()) {
  const day = date.toISOString().slice(0, 10);
  const images = photos
    .map((p) => `    <image:image><image:loc>${photoUrl(p, pick(p, 1600))}</image:loc></image:image>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${day}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${images}
  </url>
</urlset>
`;
}

export function transformHtml(html, content, photos) {
  return html.replace('<!--seo-head-->', headTags(content, photos)).replace('<!--seo-body-->', staticBody(content));
}
