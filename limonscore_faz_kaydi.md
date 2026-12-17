# LimonScore — Faz ve AdSense Hazırlık Kılavuzu

## Güncel Durum
- **Yığın:** Next.js 14, Tailwind CSS, Supabase, Cloudflare Pages (`main` dalı otomatik dağıtım)
- **Önceki Referans Commit:** `9096e8d` (`fix(seo): normalize league and team id prefixes in sitemap`)
- **Aktif Faz:** Faz 4 — Son Kalite Kontrolü ve AdSense Yeniden Başvurusu

## Faz Takibi
- [x] **Faz 1 — Dil (TR/EN/RU), UTF-8 ve Yasal/Alt Bilgi Altyapısı:** `/privacy`, `/terms`, `/contact` ve ana sayfa alt bilgisi `useLanguage()` ve temiz UTF-8 ile güncellendi; `npm run build` ve `main` push doğrulandı.
- [x] **Faz 2 — Dinamik Sayfalarda İçerik Derinliği ve Boş Durum Onarımı:** `EmptyDetailState` ve `DetailContextSummary` eklendi; 5 dinamik sayfanın (`lig`, `takim`, `oyuncu`, `antrenor`, `mac`) boş durumları ve bağlam özeti TR/EN/RU uyumlu hale getirildi.
- [x] **Faz 3 — Arama Görünürlüğü, Reklam Yerleşimi ve `ads.txt`:** `robots.ts`, `sitemap.ts` (`l-` ve `t-` ID normalizasyonu dahil) ve `public/ads.txt` (`pub-7870310846929838`) doğrulandı; `AdBanner.tsx` kontrol edildi ve `layout.tsx` içindeki yinelenen `adsbygoogle.js` script'i kaldırıldı.
- [~] **Faz 4 — Son Kalite Kontrolü ve AdSense Yeniden Başvurusu:** Değişikliklerin build/push sonrası canlı dağıtımda `/ads.txt`, `/robots.txt`, `/sitemap.xml` ve `TR / EN / RU` akışının doğrulanıp AdSense inceleme talebinin gönderilmesi.