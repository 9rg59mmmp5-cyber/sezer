# Sezer Ünlü Medya — sezerunlumedya.com

Düğün, nişan ve plato fotoğrafçılığı için fotoğraf odaklı site (React + Vite, Vercel).

## Gizli yönetim paneli

**Açmak için:** sitenin en altındaki **logoya art arda 3 kez dokunun** (veya adresin sonuna `#yonetim` yazın) → şifreyi girin.

Panelden yapılabilenler:

- **Fotoğraf ekleme** — orijinal (yüksek kaliteli) dosyayı seçin. Telefon/bilgisayar fotoğrafı
  640 / 1080 / 1600 / 2400 px boyutlarında %92 kaliteyle otomatik hazırlar. Yeni fotoğraflar en başa eklenir.
- **Sıralama, silme**, bilgisayar ve telefon **kapak fotoğrafı** seçme
- **Tüm site yazıları**: slogan, başlıklar, hizmetler, süreç, sık sorulanlar, iletişim bilgileri,
  harita konumu, SEO başlık/açıklama… Başlıklarda `*yıldız*` arası altın italik görünür.
- **Kaydet → Onayla ve kaydet**: değişiklikler tek seferde kaydedilir, site **1–2 dakika** içinde güncellenir.

Her kayıt GitHub geçmişinde tutulur; yanlışlıkla silinen bir şey olursa geri alınabilir.

### Panel kurulumu (bir kez)

1. **GitHub token:** github.com → Settings → Developer settings → **Fine-grained tokens** → *Generate new token*
   - Repository access: **Only select repositories → `sezer`**
   - Permissions → Repository permissions → **Contents: Read and write**
   - Süre: en uzun seçenek (süre dolunca yenisini üretip aşağıdaki değeri değiştirin)
2. **Vercel** → proje → Settings → **Environment Variables**:
   - `ADMIN_PASSWORD` = panel şifresi (uzun ve tahmin edilmesi zor olsun)
   - `GITHUB_TOKEN` = 1. adımdaki token
3. Deployments → **Redeploy**.

## Harita konumu

Panel → Yazılar & Ayarlar → İletişim bilgileri → **Harita enlemi / boylamı**.
Google Haritalar'da ofisin üzerine basılı tutun, çıkan iki sayıyı (ör. `41.2508, 32.6917`) bu kutulara yazın.
Harita yakın yakınlaştırmayla tam o noktayı gösterir; haritaya dokunan ziyaretçi iPhone'da Apple Haritalar,
Android'de Google Haritalar navigasyonuyla yönlendirilir.

## Yazı tipi (Denora)

Başlıklar **Denora** (Slide Shoot Type) ile gösterilir. Lisanslı font dosyasını
`public/fonts/denora.woff2` (veya `public/fonts/denora.otf`) olarak ekleyin. Dosya yokken site otomatik olarak
Bodoni Moda'ya geçer.

## SEO

Derleme sırasında `seo/seo.mjs` panelde girilen yazılardan şunları üretir:
başlık/açıklama, kanonik adres, Open Graph (WhatsApp/Instagram önizlemesi), Google yapılandırılmış verisi
(İşletme, Portfolyo, Sık Sorulanlar), **görsel site haritası** (`/sitemap.xml`) ve JavaScript'siz okunabilen içerik.

Yayından sonra: [Google Search Console](https://search.google.com/search-console)'a `sezerunlumedya.com` ekleyin,
doğrulama kodunu panelde **SEO → Google Search Console doğrulama kodu** alanına yazın ve
`https://sezerunlumedya.com/sitemap.xml` adresini site haritası olarak gönderin.
Google İşletme Profili açmak yerel aramalarda en büyük etkiyi yapar.

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # dist/
```

| Ne?                    | Nerede?                                   |
| ---------------------- | ----------------------------------------- |
| Yazılar & iletişim     | `src/data/content.json` (panelden)        |
| Fotoğraf listesi/sıra  | `src/data/photos.json` (panelden)         |
| Fotoğraf dosyaları     | `public/photos/`                          |
| Panel API'si           | `api/admin.js`, `api/_admin-core.js`      |
| Renkler, yazı tipleri  | `src/styles.css` → `:root`                |
| İletişim ekranı süresi | `src/components/Engage.tsx` → `DWELL_MS`  |
