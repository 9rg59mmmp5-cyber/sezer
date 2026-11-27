export interface HeroSlide {
  id: number;
  image: string;
  sceneName: string;
  caption: string;
}

export type SceneCategory =
  | 'Tümü'
  | 'Açık Alan'
  | 'Kapalı Salon'
  | 'Doğal & Göl'
  | 'Gece & Mum Işığı';

export interface GalleryScene {
  id: number;
  title: string;
  category: Exclude<SceneCategory, 'Tümü'>;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
}

export interface StudioPackage {
  id: 'standart' | 'premium' | 'vip';
  name: string;
  subtitle: string;
  originalPrice: number;
  discountedPrice?: number;
  discountLabel?: string;
  duration: string;
  features: string[];
  highlighted?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const STUDIO_BRAND = {
  nameFirst: 'SEZER ÜNLÜ',
  nameSecond: 'Medya',
  fullName: 'Sezer Ünlü Medya',
  city: 'Safranbolu / Karabük',
  tagline: 'Safranbolu / Karabük · Dış & İç Çekim Platosu',
  campaignText: 'Premium pakete özel %10 indirim',
  campaignSubtext: 'yalnızca web sitesinden alınan randevularda',
  hours: 'Haftanın her günü · 09:00 – 21:00',
  email: 'info@sezerunlumedya.com',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85',
    sceneName: 'Altın Saat Terası',
    caption: 'Gün batımı ışığında doğal portre sahnesi',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1511285560982-1351cdeb9821?auto=format&fit=crop&w=1800&q=85',
    sceneName: 'Botanik Bahçe & Kemer',
    caption: 'Yeşil dokuyla bütünleşen açık hava çekim koridoru',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1800&q=85',
    sceneName: 'Klasik Taş Avlu',
    caption: 'Tarihi dokulu mimari detaylar ve yumuşak gölgeler',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1520854221256-17451cc330e7?auto=format&fit=crop&w=1800&q=85',
    sceneName: 'Göl Kenarı İskelesi',
    caption: 'Su yansımaları eşliğinde sinematik yürüyüş hattı',
  },
  {
    id: 5,
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1800&q=85',
    sceneName: 'Cam Sera Salonu',
    caption: 'Dört mevsim doğal ışık alan kapalı botanik stüdyo',
  },
  {
    id: 6,
    image:
      'https://images.unsplash.com/photo-1522673607200-1645062cd958?auto=format&fit=crop&w=1800&q=85',
    sceneName: 'Gece & Mum Işığı Galerisi',
    caption: 'Sıcak ambiyanslı akşam ve şamdan konsepti',
  },
];

export const WALL_ROW_1 = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1511285560982-1351cdeb9821?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1520854221256-17451cc330e7?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1522673607200-1645062cd958?auto=format&fit=crop&w=640&q=80',
];

export const WALL_ROW_2 = [
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1525772764200-be829a350797?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=640&q=80',
];

export const WALL_ROW_3 = [
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1513278974582-3e1b4a4fa21e?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=640&q=80',
];

export const COUPLE_AVATARS = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=160&q=80',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=160&q=80',
  'https://images.unsplash.com/photo-1520854221256-17451cc330e7?auto=format&fit=crop&w=160&q=80',
  'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=160&q=80',
  'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=160&q=80',
  'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=160&q=80',
];

export const GALLERY_CATEGORIES: SceneCategory[] = [
  'Tümü',
  'Açık Alan',
  'Kapalı Salon',
  'Doğal & Göl',
  'Gece & Mum Işığı',
];

export const GALLERY_SCENES: GalleryScene[] = [
  {
    id: 1,
    title: 'Akdeniz Taş Kemeri',
    category: 'Açık Alan',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
    aspect: 'tall',
  },
  {
    id: 2,
    title: 'Kış Bahçesi Cam Sera',
    category: 'Kapalı Salon',
    image:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85',
    aspect: 'square',
  },
  {
    id: 3,
    title: 'Göl İskelesi Gün Batımı',
    category: 'Doğal & Göl',
    image:
      'https://images.unsplash.com/photo-1520854221256-17451cc330e7?auto=format&fit=crop&w=1000&q=85',
    aspect: 'tall',
  },
  {
    id: 4,
    title: 'Şamdan & Avize Galerisi',
    category: 'Gece & Mum Işığı',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85',
    aspect: 'square',
  },
  {
    id: 5,
    title: 'Zeytinlik & Kır Yolu',
    category: 'Açık Alan',
    image:
      'https://images.unsplash.com/photo-1511285560982-1351cdeb9821?auto=format&fit=crop&w=1000&q=85',
    aspect: 'square',
  },
  {
    id: 6,
    title: 'Klasik Kütüphane Salonu',
    category: 'Kapalı Salon',
    image:
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=85',
    aspect: 'tall',
  },
  {
    id: 7,
    title: 'Sazlık & Su Aynası',
    category: 'Doğal & Göl',
    image:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85',
    aspect: 'square',
  },
  {
    id: 8,
    title: 'Işık Perdesi Terası',
    category: 'Gece & Mum Işığı',
    image:
      'https://images.unsplash.com/photo-1522673607200-1645062cd958?auto=format&fit=crop&w=1000&q=85',
    aspect: 'tall',
  },
  {
    id: 9,
    title: 'Toskana Avlusu',
    category: 'Açık Alan',
    image:
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85',
    aspect: 'square',
  },
  {
    id: 10,
    title: 'Minimalist Alabaster Salon',
    category: 'Kapalı Salon',
    image:
      'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1000&q=85',
    aspect: 'square',
  },
  {
    id: 11,
    title: 'Orman Patikası',
    category: 'Doğal & Göl',
    image:
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=85',
    aspect: 'square',
  },
  {
    id: 12,
    title: 'Gece Keman & Fener Köşesi',
    category: 'Gece & Mum Işığı',
    image:
      'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=85',
    aspect: 'square',
  },
];

export const STUDIO_PACKAGES: StudioPackage[] = [
  {
    id: 'standart',
    name: 'Standart Plato Paketi',
    subtitle: 'Seçili açık & kapalı sahneler',
    originalPrice: 16500,
    duration: '2,5 saat çekim',
    features: [
      '15+ seçili plato sahnesinde çekim',
      '400+ yüksek çözünürlüklü dijital teslim',
      '30 adet profesyonel renk & retouch',
      '1 adet 30×60 panoramik keten albüm + 2 aile albümü',
      'Özel hazırlık odası ve ücretsiz otopark',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Paket (Full Çekim)',
    subtitle: 'Web sitesine özel %10 indirimli',
    originalPrice: 24000,
    discountedPrice: 21600,
    discountLabel: 'Web’e Özel %10 İndirim',
    duration: '4 saat + Altın Saat',
    highlighted: true,
    features: [
      '40+ açık, kapalı, göl ve gece sahnesinin tamamı',
      'Tüm ham ve renk düzenlemeli fotoğraflar dijital teslim',
      '1,5 dakikalık sinematik 4K Reels / düğün klibi',
      'Premium keten ana albüm + 2 aile albümü + 50×70 kanvas',
      'Ücretsiz tarih değişikliği ve yağışta kapalı salon garantisi',
    ],
  },
  {
    id: 'vip',
    name: 'VIP Sinematik Hikâye',
    subtitle: 'Tüm gün plato + drone & film ekibi',
    originalPrice: 34000,
    duration: 'Tam gün prodüksiyon',
    features: [
      'Tüm plato sahneleri + gece mum ışığı özel çekimi',
      'Çift kamera & 4K drone ile 3-4 dk sinematik düğün filmi',
      'Platoda profesyonel gelin saç & makyaj paketi dahil',
      'El yapımı İtalyan kutulu albüm seti + poster',
      '7 iş gününde öncelikli ekspres teslimat',
    ],
  },
];

export const SHOOTING_DAY_STEPS = [
  {
    number: '01',
    title: 'Geliş',
    description:
      'Çekim saatinizden 20 dakika önce platomuza ulaştığınızda ekibimiz sizi karşılar, özel otoparkımız ve ikramlarımızla rahatça yerleşirsiniz.',
  },
  {
    number: '02',
    title: 'Hazırlık',
    description:
      'Klimalı kişisel giyinme odanızda son dokunuşlar yapılır. Fotoğrafçınızla kıyafetinize ve ruh halinize en uygun sahne rotası netleştirilir.',
  },
  {
    number: '03',
    title: 'Çekim',
    description:
      'Güneşin açısına göre planlanan rotada kasılmadan, doğal yönlendirmelerle ilerleriz. Açık alan, kapalı salon ve altın saat tek akışta tamamlanır.',
  },
  {
    number: '04',
    title: 'Teslim',
    description:
      'Seçtiğiniz tüm kareler editoryal renk düzenlemesinden geçer; dijital galeriniz ve el işçiliği albümünüz söz verilen tarihte teslim edilir.',
  },
];

export const BOOKING_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Ad soyad ve telefon',
    description: 'Karmaşık formlar yok; yalnızca temel iletişim bilginizle başlarsınız.',
  },
  {
    number: '02',
    title: 'Gün ve saat',
    description: 'Takvimden uygun günü ve altın saat önerisine göre çekim aralığını seçersiniz.',
  },
  {
    number: '03',
    title: 'Paketiniz',
    description: 'İhtiyacınıza uygun paketi belirlersiniz; Premium pakette %10 indirim otomatik uygulanır.',
  },
  {
    number: '04',
    title: 'Kapora',
    description: 'Ön ödeme onayıyla gününüz ve sahne önceliğiniz kesinleşir.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Randevuyu nasıl alabilirim?',
    answer:
      'Web sitemizdeki “Randevu al” butonundan 3 adımda ön kaydınızı oluşturabilir ya da 0536 310 51 34 numaralı WhatsApp hattımızdan doğrudan ekibimize yazabilirsiniz. Ad soyad ve telefon bilginiz başlangıç için yeterlidir.',
  },
  {
    question: 'Randevum ne zaman kesinleşir?',
    answer:
      'Tarih, saat ve paket seçiminizin ardından belirlenen kapora ödemesi tamamlandığında randevunuz takvimimizde adınıza kesin olarak ayrılır ve onay mesajınız WhatsApp üzerinden paylaşılır.',
  },
  {
    question: 'Kapora tutarı ne kadar ve nasıl ödenir?',
    answer:
      'Randevu kesinleştirme için paket tutarının %25’i oranında kapora alınır. Havale/EFT veya stüdyomuzda kart ile güvenle ödeyebilir, kalan tutarı çekim günü tamamlayabilirsiniz.',
  },
  {
    question: 'Dönemsel fiyatlar ve Premium %10 web indirimi nasıl işler?',
    answer:
      'Sezon yoğunluğuna göre fiyatlar güncellenebilir; ancak kaporanızı yatırdığınız günkü paket fiyatı sabitlenir. Web sitesi üzerinden yapılan Premium (Full Çekim) paketi rezervasyonlarında %10 indirim anında uygulanır.',
  },
  {
    question: 'Ücretsiz tarih değişikliği yapabilir miyiz?',
    answer:
      'Evet. Çekim tarihinizden en geç 5 gün önce haber vermeniz koşuluyla, takvim müsaitliğine bağlı olarak hiçbir ek ücret ödemeden tarihinizi güncelleyebilirsiniz.',
  },
  {
    question: 'Çekim günü yağmur veya kötü hava olursa ne olur?',
    answer:
      'Platomuzda cam sera, klasik salon ve şamdan galerisi dahil çok sayıda yüksek tavanlı kapalı sahne bulunur. Dilerseniz çekimi kapalı alanlarımızda kesintisiz sürdürebilir, dilerseniz ücretsiz olarak başka bir güne erteleyebilirsiniz.',
  },
];
