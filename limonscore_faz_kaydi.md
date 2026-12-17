# LimonScore — Faz ve AdSense Hazırlık Kılavuzu

## Güncel Durum
- **Yığın:** Next.js 14, Tailwind CSS, Supabase, Cloudflare Pages (`main` dalı otomatik dağıtım)
- **Durum:** Faz 1–8 tamamlandı; `npm run build` ve canlı doğrulama sonrası AdSense yeniden başvurusu hazır.

## Faz Takibi
- [x] **Faz 1 — Dil (TR/EN/RU), UTF-8 ve Yasal/Alt Bilgi Altyapısı**
- [x] **Faz 2 — Dinamik Sayfalarda `EmptyDetailState` ve `DetailContextSummary`**
- [x] **Faz 3 — `robots.ts`, `sitemap.ts`, `public/ads.txt` ve yinelenen AdSense script temizliği**
- [x] **Faz 4 — Canlı uç nokta doğrulaması**
- [x] **Faz 5 — `SiteFooter.tsx` ve TR/EN/RU `/about` sayfası**
- [x] **Faz 6 — `layout.tsx` (`google-adsense-account` + fallback `adsbygoogle.js` + `cyrillic`), 6 özgün `/rehber` makalesi (`generateStaticParams` + `Article` JSON-LD), dürüst `mailto:` tabanlı `/contact` ve yasal `layout.tsx` metadatası**
- [x] **Faz 7 — `lig/[id]` Supabase fallback (boş 200 URL onarımı), aktif maç tabanlı temiz `sitemap.ts` ve `takim/[id]` SSR maç listesi**
- [x] **Faz 8 — `oyuncu/[id]` ve `antrenor/[id]` için `cache()`, dinamik `generateMetadata`, boş durum `noindex`, benzersiz özet ve `SiteFooter`**