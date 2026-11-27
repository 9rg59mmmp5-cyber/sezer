# Sezer Ünlü Medya — Web Sitesi

Düğün, nişan ve plato fotoğrafçılığı için fotoğraf odaklı tanıtım sitesi (React + Vite, Vercel).

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # dist/ klasörüne üretir
```

## Sık yapılan güncellemeler

| Ne?                         | Nerede?                                  |
| --------------------------- | ---------------------------------------- |
| Telefon, adres, Instagram   | `src/data/site.ts` → `CONTACT`           |
| Hizmetler, süreç, SSS       | `src/data/site.ts`                        |
| Portfolyo sırası            | `src/data/site.ts` → `PORTFOLIO_ORDER`   |
| Fotoğraf listesi / açıklama | `src/data/photos.ts`                      |
| Renkler, yazı tipleri       | `src/styles.css` → `:root`               |
| İletişim ekranı süresi      | `src/components/Engage.tsx` → `DWELL_MS` |

## Yeni fotoğraf ekleme

Her fotoğraf `public/photos/` altında birkaç genişlikte WebP olarak durur
(`<ad>-640.webp`, `-1080`, `-1600`, `-2400`). Tarayıcı ekrana uygun olanı yükler,
büyük görüntüleyicide en yüksek çözünürlük açılır. Yeni fotoğrafı aynı adlandırmayla
ekleyip `src/data/photos.ts` listesine bir satır eklemek yeterli.

## Instagram canlı akışı (bir kez kurulur)

Sitedeki "En yeni hikâyeler" bölümü @sezerunlumedya hesabındaki son fotoğraf ve videoları
otomatik çeker. Yeni paylaşımlar en geç ~15 dakikada sitede görünür. Kurulana kadar
(veya Instagram'a ulaşılamazsa) bölüm yerel fotoğrafları gösterir; site bozulmaz.

1. Instagram hesabının **Profesyonel (İşletme veya İçerik Üreticisi)** olduğundan emin olun
   (Instagram > Ayarlar > Hesap türü).
2. https://developers.facebook.com → **Uygulamalarım → Uygulama Oluştur** → kullanım durumu
   olarak **Instagram API (Instagram ile giriş)**'i seçin.
3. Uygulama panelinde **Instagram → API setup with Instagram login** bölümüne gidin,
   **Add account** ile @sezerunlumedya hesabını bağlayın ve **Generate token** düğmesine basın.
   Çıkan uzun metni kopyalayın (60 gün geçerli uzun ömürlü token).
4. Vercel → proje → **Settings → Environment Variables**:
   - `INSTAGRAM_ACCESS_TOKEN` = kopyaladığınız token
   - `CRON_SECRET` = rastgele uzun bir metin
5. **Deployments → Redeploy** ile yeniden yayınlayın. Kontrol: `https://SITE/api/instagram`
   adresi `"ok": true` döndürmeli.

**Token yenileme:** `vercel.json` içindeki haftalık zamanlayıcı (`/api/instagram-refresh`)
token süresini her hafta 60 gün daha uzatır. Vercel → **Logs**'ta "Yeni token döndü"
uyarısı görürseniz `INSTAGRAM_ACCESS_TOKEN` değerini yenisiyle değiştirin.

## Yol tarifi

Adres ve harita bağlantıları `src/data/site.ts` içindeki `CONTACT.mapsQuery` ile oluşur.
Daha kesin konum için Google Haritalar'daki enlem/boylam (ör. `41.2546,32.6853`)
`mapsQuery` değerine yazılabilir.
