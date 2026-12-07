# HaKING (`haking.tr`) — Halit Güneş | Bağımsız Yazılım Stüdyosu & Teknoloji Yayını

**Halit Güneş (`HaKING06` / `halitguns06`)** tarafından geliştirilen **19 aktif açık kaynak ürünü**, **18 canlı `*.haking.tr` servisini**, kişisel biyografi/özgeçmiş profilini ve özgün Türkçe mühendislik yazılarını tek çatı altında toplayan statik editoryal web sitesi (`v5.0`).

## Mimari & Özellikler
- **Sıfır Çalışma Zamanı Bağımlılığı:** Modüler Node.js statik site üreticisi (`scripts/build.mjs`), kök dizine **69 adet** saf, SEO-hazır HTML sayfası + makine okunabilir dizinler üretir.
- **Kinetik Modern Arayüz (`v5.0`):** Etkileşimli hero konstellasyon kanvası, otomatik ilerleyen canlı ürün tarayıcı vitrini, 3D perspective tilt, imleç takipli radyal spotlight, manyetik CTA'lar, canlı `*.haking.tr` kayan şerit, animasyonlu metrik sayaçları ve proje **Hızlı Bakış (Quick-Inspect)** penceresi.
- **Kişisel Marka & Çoklu Arama Motoru / Tarayıcı SEO:** `Halit Güneş` portresi (`halit-gunes.jpg` / `.webp` / OG kart) için görsel etiketli `sitemap.xml`, zengin JSON-LD (`Person`, `Organization`, `WebSite`, `ProfilePage`, `SoftwareApplication`, `SoftwareSourceCode`, `TechArticle`, `FAQPage`, `BreadcrumbList`), `rss.xml`, `llms.txt`, `llms-full.txt`, `opensearch.xml`, `manifest.webmanifest`, `browserconfig.xml`, `humans.txt`, `robots.txt` ve `rel="me"` kimlik bağlantıları (GitHub, LinkedIn, Bionluk).
- **Etkileşimli Araçlar:** Global `Ctrl+K` arama paleti (`search-index.json`), yerel okuma listesi, 5 tarayıcı içi mühendislik aracı (`araclar.html`), canlı servis RTT ping monitörü (`durum.html`), HaKING AI Prompt Modu karşılaştırıcısı, Proje Yaptır brief oluşturucu ve canlı GitHub API doğrulaması.

## Komutlar

```bash
node scripts/build.mjs    # Tüm 69 HTML sayfası + sitemap/RSS/llms/quickview/search-index derler
node scripts/verify.mjs   # Kırık link, eksik görsel, JSON-LD, canonical, AdSense ve kelime denetimi yapar
```
