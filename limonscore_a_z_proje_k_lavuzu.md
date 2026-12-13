# LimonScore (`limonscore.com`) — A'dan Z'ye Proje Kılavuzu

## 1. Genel Mimari ve Çalışma Akışı
**limonscore.com** (yerelde `goalpulse-adim3`), **Next.js 14.2.25**, **React 18.3.1** ve **Tailwind CSS** ile geliştirilmiş, **Cloudflare Pages** üzerinde **`@cloudflare/next-on-pages` (^1.13.16)** aracılığıyla Edge çalışma zamanında (`export const runtime = 'edge'`) çalışan bir canlı futbol skor ve maç merkezi uygulamasıdır.

* **Canlı yayın hattı:** `wrangler.toml` dosyasında `name = "limonscore"`, `compatibility_date = "2024-11-11"`, `compatibility_flags = ["nodejs_compat"]` ve `pages_build_output_dir = ".vercel/output/static"` tanımlıdır. `@cloudflare/next-on-pages`, Next.js build çıktısını işleyerek statik varlıklar üzerinde Edge worker çıktısı üretir.
* **Ana sayfa akışı (`src/app/page.tsx`):** İstemci tarafında çalışır; seçili güne göre **Supabase** `matches` tablosundan fikstürleri okur, `public:matches-limonscore` kanalından `postgres_changes` ile gerçek zamanlı değişiklikleri dinler ve `/api/sync-matches` üzerinden senkronizasyonu tetikler.
* **Detay ve alt sayfalar:** Sağ/mobil maç paneli (`MatchDetailPanel`) `/api/match-details` üzerinden veri çekerken, `/mac/[id]` sayfası sunucu tarafında doğrudan `supabaseAdmin` ile `matches` ve `match_details_cache` verilerini okur. `/takim/[id]`, `/lig/[id]`, `/oyuncu/[id]`, `/antrenor/[id]` ve `/api/search` ise **API-Football** verilerini kullanır.

---

## 2. Klasör ve Dosya Haritası

| Dosya / Klasör | Rolü ve Düzenleme Notu |
| :--- | :--- |
| `wrangler.toml` & `next.config.mjs` | Cloudflare Pages çıkış dizini (`.vercel/output/static`), `nodejs_compat` bayrağı ve `images: { unoptimized: true }` ayarı buradadır. |
| `src/app/layout.tsx` | Kök layout; `Inter` fontu, `limonscore.com` metadata'sı, `LanguageProvider` ve Google AdSense scriptleri buradadır. |
| `src/app/globals.css` | Tailwind katmanları, kaydırma çubuğu stilleri ve `html.light-theme` açık tema kurallarını içerir. |
| `src/app/page.tsx` | Ana maç merkezi; tarih/lig/durum filtreleri, favoriler, sesli/görsel gol uyarıları, Supabase auth ve senkronizasyon döngüsü buradadır. |
| `src/app/mac/[id]/page.tsx` | Tekil maç sayfası; dinamik `generateMetadata`, maç skoru, olaylar, istatistikler, puan durumu ve `PitchView` içerir. |
| `src/app/takim/[id]/page.tsx` & `src/components/TeamHubClient.tsx` | Takım sayfası; kulüp bilgileri, son/sonraki maç, puan durumu ve kadro/teknik direktör sekmelerini yönetir. |
| `src/app/lig/[id]/page.tsx` | Lig puan durumu sayfasıdır. |
| `src/app/oyuncu/[id]/page.tsx` & `src/app/antrenor/[id]/page.tsx` | Oyuncu profil/sezon istatistikleri ve teknik direktör kariyer geçmişi sayfalarıdır. |
| `src/app/privacy/page.tsx`, `terms/page.tsx`, `contact/page.tsx` | Yasal sayfalar ve iletişim formu sayfasıdır. |
| `src/app/api/sync-matches/route.ts` | API-Football'dan canlı (`live=all`) veya tarih bazlı (`date`) maçları çekip `sync_logs` kontrolüyle `leagues`, `teams` ve `matches` tablolarını günceller. |
| `src/app/api/match-details/route.ts` | Maç olayları, istatistikler, kadrolar, oyuncular, puan durumu ve H2H verilerini `match_details_cache` önbelleğiyle sunar. |
| `src/app/api/team-hub/route.ts` & `src/app/api/search/route.ts` | Takım sekmeleri (`squad`, `standings`, `fixtures`) ve kulüp/oyuncu arama uç noktalarıdır. |
| `src/app/sitemap.ts` & `src/app/robots.ts` | Dinamik XML sitemap ve `robots.txt` üretir. |
| `src/components/MatchDetailPanel.tsx`, `PitchView.tsx`, `GlobalSearchResults.tsx`, `AdBanner.tsx` | Detay paneli, tıklanabilir oyuncu kartlı/reytingli 2D saha dizilimi, arama sonuçları ve AdSense banner bileşenleridir. |
| `src/context/LanguageContext.tsx` | `tr`, `en`, `ru` ve `auto` dil desteği ile `localStorage` (`limonscore_lang`) yönetimini sağlar. |
| `src/lib/apiFootball.ts`, `sound.ts`, `supabase/admin.ts`, `supabase/client.ts` & `src/types/football.ts` | API fetch yardımcısı, Web Audio API gol sesi, tarayıcı/admin Supabase istemcileri ve TypeScript veri tipleridir. |

---

## 3. API ve Veritabanı Bağlantıları

### API-Football / API-Sports
* **Kimlik doğrulama:** `API_FOOTBALL_HOST` değerinde `rapidapi` varsa `x-rapidapi-host` ve `x-rapidapi-key`; aksi halde `x-apisports-key` başlığı gönderilir.
* **Uç noktalar ve önbellek:** `/fixtures?live=all` ve `/fixtures?date=...` ile `sync_logs` üzerinden canlı modda **120 sn**, tarih modunda **1800 sn** aralığı uygulanır; `/api/match-details` ise bitmiş maçlarda veya **90 sn** içindeki taleplerde `match_details_cache` verisini kullanır.

### Supabase
* **İstemci ayrımı:** İstemci tarafında `supabase` (`NEXT_PUBLIC_SUPABASE_URL` ve `NEXT_PUBLIC_SUPABASE_ANON_KEY`), sunucu/Edge tarafında ise `supabaseAdmin` (`SUPABASE_SERVICE_ROLE_KEY`) kullanılır.
* **Kullanılan tablolar ve auth:** `matches`, `teams`, `leagues`, `match_details_cache`, `sync_logs` tabloları ve `src/app/page.tsx` içindeki `supabase.auth` oturum/kayıt/Google OAuth/şifre sıfırlama akışı yer alır.

---

## 4. Ortam Değişkenleri (`ENV`) ve Güvenlik Kuralları
`.env.local` dosyasında aşağıdaki değişken isimleri tanımlıdır; gerçek değerleri asla repoya veya paylaşımlara ekleme:

| Değişken Adı | Kullanım Yeri ve Rolü |
| :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | İstemci ve sunucu Supabase bağlantı adresi. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Tarayıcı tarafı Supabase anon anahtarı. |
| `SUPABASE_SERVICE_ROLE_KEY` | Yalnızca sunucu/Edge tarafında (`sync-matches`, `match-details`, `sitemap.ts`, SSR sayfalar) kullanılan gizli anahtar. |
| `API_FOOTBALL_KEY` | API-Football sunucu anahtarı. |
| `API_FOOTBALL_HOST` | API-Football host adresi (varsayılan `v3.football.api-sports.io`). |
| `CRON_SECRET` | Dış tetikleme / cron güvenliği için tanımlı gizli anahtar. |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | `layout.tsx` içinde opsiyonel AdSense istemci kimliği (ayrıca sabit `ca-pub-7870310846929838` etiketi de bulunuyor). |

---

## 5. Bakım ve Düzenleme Kuralları
1. **Next.js 14 ve Edge uyumu:** Sunucu rotalarında `export const runtime = 'edge'` kuralını ve Node.js API kısıtlarını göz önünde bulundur; Next.js 15+ veya Edge'de çalışmayan paket/API eklemekten kaçın.
2. **UTF-8 kodlama:** Önceki dökümde bazı Türkçe karakterlerin (`ı, İ, ğ, ü, ş, ö, ç`) bozuk göründüğü yerler oldu; düzenleme yaparken dosyaları UTF-8 olarak koru ve metinleri kontrol et.
3. **Saat dilimi ve tarih mantığı:** `src/app/api/sync-matches/route.ts` içindeki `UTC+3` (`+3 * 3600 * 1000`) ve `Europe/Istanbul` hesaplamaları ile `date_category` (`yesterday` / `today` / `tomorrow`) mantığı tarih/saat kaymalarında ilk kontrol edilecek alandır.
4. **Güvenli dağıtım:** Değişiklikleri önce yerelde veya ayrı bir dalda test edip Cloudflare Pages build'inin başarıyla geçtiğini doğruladıktan sonra canlıya al.