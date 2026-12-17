# LimonScore — Faz ve Geliştirme Kayıt Kılavuzu

## Güncel Durum
- **Yığın:** Next.js 14 (Edge Runtime), Tailwind CSS, Supabase, Cloudflare Pages (`main` dalı otomatik dağıtım)
- **Son Üretim Commit'i:** `bb4efb3` (`feat(adsense): add guides, about, league fallback, metadata and site footer`)
- **Tamamlanan Bölüm:** Faz 1–8 (AdSense ve Teknik SEO Hazırlığı — canlıda doğrulandı)
- **Aktif Bölüm:** Faz 9–13 (Arayüz, Tasarım Sistemi ve Mimari Güçlendirme)
- **Çalışma Kuralı:** Her faz sonunda `npm run build` doğrulanır, bu dosya `[x]` ve commit hash ile güncellenir, ardından `main` dalına push edilir.

---

## Tamamlanan Fazlar (Faz 1–8)
- [x] **Faz 1 — Dil (TR/EN/RU), UTF-8 ve Yasal/Alt Bilgi Altyapısı**
- [x] **Faz 2 — Dinamik Sayfalarda `EmptyDetailState` ve `DetailContextSummary`** (`6b144e6`)
- [x] **Faz 3 — `robots.ts`, `sitemap.ts`, `public/ads.txt` ve Yinelenen AdSense Script Temizliği** (`9096e8d`)
- [x] **Faz 4 — Canlı Uç Nokta Doğrulaması** (`09f5727`)
- [x] **Faz 5 — `SiteFooter.tsx` ve TR/EN/RU `/about` Sayfası** (`bb4efb3`)
- [x] **Faz 6 — `layout.tsx` (`google-adsense-account`, fallback `adsbygoogle.js`, `cyrillic`), 6 `/rehber` Makalesi (SSG + JSON-LD), Gerçek `mailto:` `/contact` ve Yasal `layout.tsx` Metadatası** (`bb4efb3`)
- [x] **Faz 7 — `lig/[id]` Supabase Fallback, Aktif Maç Tabanlı Temiz `sitemap.ts` (574 URL) ve `takim/[id]` SSR Maç Listesi** (`bb4efb3`)
- [x] **Faz 8 — `oyuncu/[id]` ve `antrenor/[id]` için `cache()`, `generateMetadata`, Boş Durum `noindex`, Benzersiz Özet ve `SiteFooter`** (`bb4efb3`)

---

## Yeni Yol Haritası: Arayüz, Tasarım Sistemi ve Mimari (Faz 9–13)

### Faz 9 — Mevcut Arayüz ve Bileşen Envanteri (Salt Okunur)
- [x] **9.1** `package.json`, `tailwind.config.*`, `globals.css`, `src/components/` ve `src/app/` yapısının çıkarılması
- [x] **9.2** `src/app/page.tsx`, `LanguageContext.tsx`, `/api/search/route.ts`, `TeamHubClient.tsx` ve `mac/[id]/page.tsx` bileşen sınırlarının incelenmesi
- [x] **9.3** Korunacak, bölünecek ve yeni oluşturulacak dosyaların kesinleştirilmesi
- *Doğrulama Kapısı:* Envanter özeti eksiksiz okunur; mevcut kodda hiçbir dosya değiştirilmez.

### Faz 10 — Tasarım Sistemi ve Ortak Uygulama Kabuğu (App Shell)
- [x] **10.1** `src/app/globals.css` (`tabular-nums`, koyu stüdyo yüzey/kenarlık ve animasyon yardımcıları), `src/lib/types.ts` ve `src/lib/formatters.ts`
- [x] **10.2** Ortak UI primitifleri: `src/components/ui/` (`EntityLogo`, `StatusPill`, `Skeleton`, `Card`, `Badge`, `Tabs`)
- [x] **10.3** `SiteHeader.tsx` (sticky cam efektli üst bar) ve `MobileBottomNav.tsx` (375px–768px alt sekme çubuğu)
- [x] **10.4** `CommandSearch.tsx` (`Ctrl+K`, `/api/search` + `/rehber` + `localStorage` son aramalar)
- [x] **10.5** Özel `src/app/loading.tsx`, `src/app/error.tsx` ve `src/app/not-found.tsx` sayfaları
- *Doğrulama Kapısı:* `npm run build` hatasız geçer; üst bar, mobil alt menü, `Ctrl+K` arama ve özel 404 çalışır.

### Faz 11 — Ana Sayfa Skor Merkezi Yenilemesi
- [x] **11.1** `src/app/page.tsx` dosyasının modüler bileşenlere bölünmesi (tarih şeridi, filtre çipleri, lig akordeonu, maç satırı)
- [x] **11.2** `Tümü / Canlı (sayaçlı) / Favorilerim / Bitenler / Yaklaşanlar` filtreleri ve popüler lig sabitleme
- [x] **11.3** Favori takım/lig yıldızlama, kompakt/rahat görünüm geçişi ve `next/link` geçişleri
- [x] **11.4** `AdBanner` CLS yüksekliği koruması ve ana sayfa paket boyutu (`First Load JS`) kontrolü
- *Doğrulama Kapısı:* `npm run build` sonrası ana sayfa istemci yükü dengelenir; filtreler, favoriler ve mobil görünüm taşmaz.

### Faz 12 — Detay Merkezleri ve Tam Çok Dilli (TR / EN / RU) Uyum
- [x] **12.1** `src/app/mac/[id]/page.tsx` sticky skor başlığı, sekmeli görünüm, karşılaştırmalı istatistik barları ve bağlamsal `/rehber` kartı
- [x] **12.2** `src/app/lig/[id]/page.tsx` renk şeritli sıra çizgileri, son 5 maç form rozetleri (`G/B/M`), `EntityLogo` ve TR/EN/RU desteği
- [x] **12.3** `src/app/takim/[id]/page.tsx` ve `TeamHubClient.tsx` tek birleşik düzen, boş durum `noindex` ve tam TR/EN/RU senkronu
- [x] **12.4** `oyuncu/[id]`, `antrenor/[id]` görsel tutarlılığı + `mac/[id]` boş durum `noindex` tamamlaması + ortak `SiteHeader` bağlantısı
- *Doğrulama Kapısı:* Tüm detay rotalarında `SiteHeader` + `SiteFooter` + `EntityLogo` ve temiz `TR/EN/RU` çalışır; boş durumlar `noindex` verir.

### Faz 13 — `/rehber` Geliştirmesi, Kalite Kapısı ve Canlı Yayın
- [x] **13.1** `/rehber` kategori filtreleme (`Tümü`, `İstatistik`, `Taktik`, `Kurallar`, `Lig Sistemi`, `Analiz`)
- [x] **13.2** `/rehber/[slug]` okuma ilerleme çubuğu, İçindekiler bağlantıları ve ilgili lig/maç yönlendirmeleri
- [x] **13.3** `375px` mobil, masaüstü, Kiril (RU) taşma, klavye/ARIA erişilebilirliği ve son `npm run build` doğrulaması
- [x] **13.4** `git push origin main`, canlı uç nokta doğrulaması ve `limonscore_faz_kaydi.md` kapanış kaydı
- *Doğrulama Kapısı:* Canlı sitede tüm ana, detay, rehber ve yasal rotalar `HTTP 200` + `AdSense=True` + temiz konsol ile doğrulanır.

---

## İşlem Günlüğü (Log)
| Tarih | Faz / Aşama | Commit | Özet |
| :--- | :--- | :--- | :--- |
| Önceki | Faz 1–8 | `bb4efb3` | AdSense uyumu, `/about`, 6 `/rehber` makalesi, `lig/[id]` Supabase yedeği, temiz `sitemap.xml` (574 URL) canlıda doğrulandı. |
| 2026-12-17 | Faz 9 (Başladı) | - | Faz 9–13 aşamalı yol haritası kaydedildi; salt okunur envanter taraması başlatıldı. |
| 2026-12-17 | Faz 9 & 10A | `81646c7` | Envanter kapatıldı (light-theme ve football.ts korundu); globals.css, formatters.ts, ui/* primitifleri ve loading/error/not-found eklendi. |
| 2026-12-17 | Faz 10B (Tamamlandı) | `81646c7` | SiteHeader, MobileBottomNav, Ctrl+K CommandSearch (rehber + Supabase + opsiyonel API) ve SiteFooter mobil boşluğu bağlandı. |
| 2026-12-17 | Faz 11A (Bileşenler Hazır) | `9742166` | src/components/home/ modülleri (types, DayFilterStrip, StatusFilterBar, MatchRow, LeagueGroupCard) oluşturuldu. |
| 2026-12-17 | Faz 11 (Tamamlandı) | `9742166` | Ana sayfa DayFilterStrip, StatusFilterBar (FAV+yogunluk+akordeon), LeagueGroupCard/MatchRow ve footer next/link ile yenilendi. |
| 2026-12-17 | Faz 12A (Hazır) | `b363b88` | takim/[id] getTeamRecord(cache)+noindex+canonical ve mac/[id] noindex+çift sticky header temizliği tamamlandı. |
| 2026-12-17 | Faz 12B (Hazır) | `b363b88` | FormBadges, LeagueStandingsTable (renk şerit+form+TR/EN/RU), MatchStatsCard ve ContextualGuideCard bağlandı. |
| 2026-12-17 | Faz 12C (Parça 1) | `9255b4d` | EntityLogo genişletildi; oyuncu/antrenor/mac EntityLogo geçişi push edildi (build şimdi doğrulanıyor). |
| 2026-12-17 | Faz 12C (Parça 2) | `357677d` | TeamHubClient TR/EN/RU + 11 EntityLogo tamamlandı ve Faz 12 kapatıldı. |
| 2026-12-17 | Faz 13 (Tamamlandı) | `19f7ca9` | /rehber kategori filtresi ve arama, /rehber/[slug] okuma ilerleme çubuğu, içindekiler ve bağlantı kopyalama eklendi; ESLint kurulu değil, next build ve tip kontrolü geçti. |
| 2026-12-17 | Lig Düzeltme | `d7ac9ae` | lig/[id] TR/EN/RU özet ve başlıklar, açık logo rozeti ve bölge şeritlerinin resmi tabloyla sınırlandırılması tamamlandı. |
| 2026-12-17 | Cilalama (Paket 1) | `ce8947b` | lig/[id] maç tarihleri TR/EN/RU + artan saat sıralaması, RU footer tek satır düzeni (AdBanner Paket 2 kapsamına alındı). |
| 2026-12-17 | Teknik Borç / Paket 2A | `3820bed` | ESLint 8 (.eslintrc.json), EntityLogo fallback/reset, page.tsx (5 img + AdBanner) ve GlobalSearchResults.tsx (2 img) tamamlandı. |
| 2026-12-17 | Teknik Borç / Paket 2B | `720f21e` | MatchDetailPanel.tsx (6 img), PitchView.tsx (6 img) EntityLogo geçişi ve 2 react-hooks/exhaustive-deps uyarısı temizlendi. |
| 2026-12-17 | Faz 14 (AdSense İçerik & Sitemap) | (commit bekliyor) | /rehber 6 -> 15 ozgun TR/EN/RU makaleye cikarildi; sitemap.ts ince takim/mac rotalarindan arindirilarak en aktif max 25 lige odaklandi. |
