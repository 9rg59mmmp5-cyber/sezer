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
