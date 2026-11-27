export const CONTACT_INFO = {
  brandName: 'Sezer Ünlü Medya',
  phoneDisplay: '0536 310 51 34',
  phoneHref: 'tel:+905363105134',
  whatsappNumber: '905363105134',
  whatsappDefaultMessage:
    'Merhaba Sezer Ünlü Medya, düğün çekimi ve paketleriniz hakkında bilgi almak istiyorum.',
  instagramHandle: '@sezerunlumedya',
  instagramUrl:
    'https://www.instagram.com/sezerunlumedya?igsh=ajdzaXluZzE0MmR3',
  instagramDmUrl: 'https://ig.me/m/sezerunlumedya',
  addressLines: [
    'Yeni Mahalle, Adnan Menderes Bulvarı',
    'Ana İş Merkezi Kat: 1 No: 31',
    'Safranbolu / Karabük',
  ],
  addressFull:
    'Yeni Mahalle, Adnan Menderes Bulvarı, Ana İş Merkezi Kat: 1 No: 31, Safranbolu / Karabük',
  mapsQuery:
    'Yeni Mahalle Adnan Menderes Bulvarı Ana İş Merkezi Kat 1 No 31 Safranbolu Karabük',
  logoWhite: '/assets/sezer-unlu-logo-white.png',
  logoGold: '/assets/sezer-unlu-logo-gold.png',
  logoDark: '/assets/sezer-unlu-logo-dark.png',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || CONTACT_INFO.whatsappDefaultMessage;
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getGoogleMapsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONTACT_INFO.mapsQuery)}`;
}

export function getAppleMapsUrl(): string {
  return `https://maps.apple.com/?daddr=${encodeURIComponent(CONTACT_INFO.mapsQuery)}&dirflg=d`;
}

export function getYandexMapsUrl(): string {
  return `https://yandex.com.tr/harita/?text=${encodeURIComponent(CONTACT_INFO.mapsQuery)}`;
}

export function getGoogleMapsEmbedUrl(): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(CONTACT_INFO.mapsQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
}
