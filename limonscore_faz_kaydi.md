# LimonScore — Faz ve AdSense Hazırlık Kılavuzu

## Güncel Durum
- **Yığın:** Next.js 14, Tailwind CSS, Supabase, Cloudflare Pages (`main` dalı otomatik dağıtım)
- **Son Commit:** `f001dad` (`feat(i18n): localize privacy, terms, contact and footer for TR/EN/RU`)
- **Aktif Faz:** Faz 2 — Dinamik Sayfalarda İçerik Derinliği ve Boş Durum Onarımı

## Faz Takibi
- [x] **Faz 1 — Dil (TR/EN/RU), UTF-8 ve Yasal/Alt Bilgi Altyapısı:** `/privacy`, `/terms`, `/contact` ve ana sayfa alt bilgisi `useLanguage()` ve temiz UTF-8 ile güncellendi; `npm run build` ve `main` push doğrulandı.
- [~] **Faz 2 — Dinamik Sayfalarda İçerik Derinliği ve Boş Durum Onarımı:** `EmptyDetailState` bileşeni eklendi, 5 dinamik sayfanın (`lig`, `takim`, `oyuncu`, `antrenor`, `mac`) boş durumları TR/EN/RU uyumlu hale getirildi ve `npm run build` geçti; sayfa içi özet/bağlam zenginleştirme ve commit/push sırada.
- [ ] **Faz 3 — Arama Görünürlüğü, Reklam Yerleşimi ve `ads.txt`:** `robots.ts`, `sitemap.ts`, `AdBanner` yerleşimi, `public/ads.txt` ve AdSense doğrulama kodu kontrolü.
- [ ] **Faz 4 — Son Kalite Kontrolü ve AdSense Yeniden Başvurusu:** Canlı sitede çok dilli ve hatasız akışı doğrulayıp AdSense inceleme talebi gönderme.