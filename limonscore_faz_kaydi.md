# LimonScore — Faz ve AdSense Hazırlık Kılavuzu

## Güncel Durum
- **Yığın:** Next.js 14, Tailwind CSS, Supabase, Cloudflare Pages (`main` dalı otomatik dağıtım)
- **Son Commit:** `1b6b07f` (`chore(adsense): deduplicate adsbygoogle script in layout and update phase log`)
- **Aktif Faz:** Faz 4 — Son Kalite Kontrolü ve AdSense Yeniden Başvurusu

## Faz Takibi
- [x] **Faz 1 — Dil (TR/EN/RU), UTF-8 ve Yasal/Alt Bilgi Altyapısı:** `/privacy`, `/terms`, `/contact` ve ana sayfa alt bilgisi `useLanguage()` ve temiz UTF-8 ile güncellendi; `npm run build` ve `main` push doğrulandı.
- [~] **Faz 2 — Dinamik Sayfalarda İçerik Derinliği ve Boş Durum Onarımı:** `EmptyDetailState` bileşeni eklendi, 5 dinamik sayfanın (`lig`, `takim`, `oyuncu`, `antrenor`, `mac`) boş durumları TR/EN/RU uyumlu hale getirildi, `npm run build` geçti ve `718ad99` commit'i ile `main` dalına push edildi; veri varken sayfa içi özet/bağlam zenginleştirme isteğe bağlı ek iyileştirme olarak açıkta.
- [x] **Faz 3 — Arama Görünürlüğü, Reklam Yerleşimi ve `ads.txt`:** `robots.ts`, `sitemap.ts` (`l-` ve `t-` ID normalizasyonu dahil) ve `public/ads.txt` (`pub-7870310846929838`) düzenlendi/doğrulandı; `AdBanner.tsx` kontrol edildi, `layout.tsx` içindeki yinelenen `adsbygoogle.js` script'i kaldırıldı ve `npm run build` geçti.
- [~] **Faz 4 — Son Kalite Kontrolü ve AdSense Yeniden Başvurusu:** Canlı dağıtımda `/sitemap.xml`, `/ads.txt`, `/robots.txt` ve `TR / EN / RU` akışı kontrol edilerek AdSense inceleme talebi hazırlanıyor.