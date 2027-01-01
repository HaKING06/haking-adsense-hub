import { SITE } from '../data/site.mjs';
import { PROJECTS, LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { renderLayout, renderBreadcrumbs, renderHoloPass, esc } from './layout.mjs';
import {
  iconGitHub,
  iconLinkedIn,
  iconBionluk,
  iconYouTube,
  iconSteam,
  iconDiscord,
  iconCoffee,
  iconVCard,
  iconGoogleDev,
} from './icons.mjs';

export function renderAboutPage() {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: 'Halit Güneş Kimdir? (Hakkımda)' },
  ];

  const skillMatrix = [
    { area: 'Native Masaüstü & Sistem Yazılımı', tech: 'C++20, Win32 API, GDI+, Static-CRT Windows x64, Compiler Hardening, GitHub Provenance, SHA-256, Python 3.13 + Qt', level: 'İleri Seviye', projects: 'Ritavo v1.4.0 (473 KB EXE), HaKING AI Desktop v0.4.0' },
    { area: 'Frontend, Görsel Motor & Hareket', tech: 'HTML5, Modern CSS (OKLCH, View Transitions API), ES2024 JS, TypeScript, React 19 + Vite 7, Astro 5, GSAP 3 + ScrollTrigger + Lenis, Web Animations API', level: 'İleri Seviye', projects: 'TUVAL v21.0 (102 Blok · 21 Düzenleyici), Ritavo Web v1.6.0, CS2 Studio v0.20.0, TO v0.6.1, CopyHex, UTRZONE v0.11.7' },
    { area: 'Yapay Zekâ, ONNX & LLM Yönlendirme', tech: 'ONNX WebAssembly (MODNet FP16, U²-Net Lite) Web Worker, Gemini 3.8 Flash, Groq GPT-OSS-120B / Qwen 3.8, Prompt Engineering & Cihaz İçi Çeviri', level: 'İleri Seviye', projects: 'TO Arka Plan Kaldır, HaKING AI v1.23.2, HaKING Forum v0.17.2, AI Desktop v0.4.0' },
    { area: 'Nicel Algoritmalar, Edge & Veritabanı', tech: 'Cloudflare Workers, D1 SQLite, KV & Durable Objects, Knapsack DP Optimizasyonu, Student-t Monte Carlo, Walk-Forward Backtest, Neon PostgreSQL, Per-Response CSP Nonce', level: 'İleri Seviye', projects: 'SPREAD v14.3.1 (/cashout + D1 Backtest), Ritavo D1/CSP, TUVAL Çok Sayfalı /s/, VECTRA Sunum, TO Proxy' },
    { area: 'Backend, API & Gerçek Zamanlı', tech: 'Python (FastAPI, Uvicorn, LibreOffice/FFmpeg Worker), Node.js 22 (Express, Socket.IO, NodeBB), WebRTC, SSE, Laravel 12', level: 'İleri Seviye', projects: 'HaKING AI Backend, HaKING Forum v0.17.2, Haking Chat v2.0.2, TO Worker, UTRZONE API' },
    { area: '3D WebGL, Oyun Motoru & Ses', tech: 'Three.js (PBR, GLB, InstancedMesh, Procedural Sky Shaders, RoomEnvironment, Reflector), Web Audio DynamicsCompressorNode, HTML5 Canvas', level: 'İleri Seviye', projects: 'CS2 Studio 3D Spray Arena v3.0, VECTRA Gen-2 v2.1, HaKING 3D Vault v2.6.2, COSMIC v12, haking.tr 3D Harita' },
    { area: 'Tarayıcı Eklentileri & Küresel SEO', tech: 'Manifest V3 (Chrome/Edge/Firefox/Safari), 25 Dilli Statik MPA (15.496 Sayfa · 29 Sitemap · 2.195 Yerel Poster), Schema.org JSON-LD, Core Web Vitals, C#', level: 'İleri Seviye', projects: 'CS2 Studio v0.20.0 (25 Dil), TUVAL v21.0 (4 Sitemap), VOD Studio v2.0.7, ÇevirmenX v1.4.0, QR Scanner v1.1.4' },
  ];

  const timeline = [
    {
      date: 'Lise Dönemi (Mezun)',
      title: 'Şehit Büyükelçi İsmail Erez MTAL — Bilişim Teknolojileri',
      desc: 'C# programlama, temel Android uygulama geliştirme, algoritma mantığı ve Adobe Photoshop üzerine sağlam bir teknik temel oluşturarak yazılım üretimine başladım.',
    },
    {
      date: '2025 · Üniversite Başlangıcı',
      title: 'İstanbul Kültür Üniversitesi Bilgisayar Programcılığı & NotMatik',
      desc: 'İstanbul Kültür Üniversitesi Bilgisayar Programcılığı bölümüne başladım. Üniversite derslerindeki not hesaplama ihtiyacından doğan NotMatik ve ilk kişisel portfolyo sürümleriyle modern web geliştirme ve SQL temellerini üretim projelerine taşıdım.',
    },
    {
      date: '2026 İlkbahar – Kasım',
      title: 'Tarayıcı Eklentileri, 3D WebGL, AI ve İlk Büyük Ürün Ağı',
      desc: 'QR Scanner, ÇevirmenX, 6.000+ renkli CopyHex, 60 oyunlu COSMIC v12.0, Socket.IO + WebRTC tabanlı Haking Chat v2.0.2, React/Neon UTRZONE, CSELL, TradeCalc, CSNAME ve 20 dilli 3D Müze vitrini HaKING Vault yayımlandı.',
    },
    {
      date: '2026 Aralık',
      title: 'TO by HaKING v0.6.1, HaKING AI v1.23.2, HaKING Forum v0.17.2, VECTRA v2.1 & Google Dev Premium (24 Rozet)',
      desc: 'Web Worker MODNet FP16 ONNX yapay zekâ kesimli 74 araçlı TO by HaKING (to.haking.tr), cihaz içi haber çevirili HaKING Forum v0.17.2, Durable Object mobil kumandalı VECTRA v2.1, VOD Studio v2.0.7 ve GDG Istanbul / Google Developer Program Premium (24 doğrulanmış rozet) dönemi.',
    },
    {
      date: '2027 Ocak (Güncel)',
      title: 'Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 Dil · 15.496 Sayfa), TUVAL v21.0 (102 Blok) & SPREAD v14.3.1',
      desc: '473 KB saf C++20/Win32 taşınabilir Windows otomatik tıklayıcı ve fare makro kaydedici Ritavo (v1.4.0 + Cloudflare D1/3D mekanik tuşlu Web v1.6.0) ile sistem yazılımı katmanı açıldı; CS2 Studio v0.20.0 25 dile ve 15.496 sayfaya (3D Spray Arena v3.0, Premier Map Veto 2027, 35 Utility Lineup, 149+ CVar, 2.195 yerel poster), TUVAL v21.0 102 bloğa ve 21 özel bileşen düzenleyicisine, SPREAD v14.3.1 ise 12 strateji profili, özel /cashout sayfası ve Cloudflare D1 walk-forward backtest motoruna yükseldi.',
    },
  ];

  const aboutFaqs = [
    {
      q: 'Halit Güneş kimdir ve ne iş yapar?',
      a: 'Halit Güneş (HaKING06 / halitguns06), İstanbul’da yaşayan bağımsız full-stack yazılım geliştirici, açık kaynak üreticisi ve haking.tr teknoloji yayınının kurucusudur. Web uygulamaları, yapay zekâ arayüzleri, 3D WebGL vitrinleri, tarayıcı eklentileri ve teknik SEO projeleri geliştirir.',
    },
    {
      q: 'Halit Güneş hangi liseden mezun ve hangi üniversitede okuyor?',
      a: 'Lise eğitimini Şehit Büyükelçi İsmail Erez Mesleki ve Teknik Anadolu Lisesi Bilişim Teknolojileri alanında tamamlamıştır. Şu anda İstanbul Kültür Üniversitesi Bilgisayar Programcılığı bölümünde eğitimine devam etmektedir.',
    },
    {
      q: 'Halit Güneş’e freelance proje veya iş teklifi nasıl iletilir?',
      a: 'Güvenli freelance sipariş için bionluk.com/halitguns06 profilini kullanabilir, profesyonel ağ için linkedin.com/in/halitgüneş06 üzerinden bağlantı kurabilir veya haking.tr/proje-yaptir.html ile doğrudan merhaba@haking.tr adresine proje brief’i gönderebilirsiniz.',
    },
    {
      q: 'Halit Güneş’in açık kaynak projelerine nereden ulaşabilirim?',
      a: `Tüm ${PROJECTS.length} büyük açık kaynak ürünün kaynak kodlarına github.com/HaKING06 üzerinden, çalışan canlı sürümlerine ise haking.tr/projects.html sayfasından tek tıkla ulaşabilirsiniz.`,
    },
  ];

  const bodyHtml = `
    <header class="page-intro about-hero-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="about-hero-grid">
          <div class="about-hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> HALİT GÜNEŞ KİMDİR? · FULL-STACK YAZILIM GELİŞTİRİCİ</div>
            <h1>Merhaba, ben <span class="hero-title-accent">Halit Güneş</span>.</h1>
            <p class="lead"><strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> öğrencisi, <strong>Şehit Büyükelçi İsmail Erez MTAL</strong> mezunu, <strong>${PROJECTS.length} açık kaynak ürünün</strong> geliştiricisi ve <strong>haking.tr</strong> kurucusu.</p>
            <div class="spec-pills-row" style="margin-top:16px;">
              <span class="spec-pill mono">@HaKING06 · @halitguns06</span>
              <span class="spec-pill mono">Google Dev Premium · ${SITE.googleDevBadges.length} Rozet</span>
              <span class="spec-pill mono">GDG Istanbul Member</span>
              <span class="spec-pill mono">${PROJECTS.length} Açık Kaynak Proje</span>
            </div>
            <div class="actions" style="margin-top:22px;">
              <a class="btn btn-accent btn-magnetic btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>Bionluk’ta İş Ver ↗</span></a>
              <a class="btn btn-forest btn-magnetic btn-icon" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(16)}<span>LinkedIn Profilim ↗</span></a>
              <a class="btn btn-secondary btn-icon social-btn-gdev" href="${SITE.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(16)}<span>Google Dev (g.dev) ↗</span></a>
              <a class="btn btn-secondary btn-icon social-btn-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(16)}<span>GitHub ↗</span></a>
            </div>
          </div>

          <div class="about-holo-col">
            ${renderHoloPass({ eager: true })}
          </div>
        </div>
      </div>
    </header>

    <section class="section wrap">
      <div class="grid-2" style="align-items:start;">
        <div class="prose">
          <h2>Ben kimim? Öğrenmeyi çalışan ürüne dönüştürmek</h2>
          <p>Ben <strong>Halit Güneş</strong> (GitHub’da <code>HaKING06</code>, Bionluk’ta <code>halitguns06</code>). İstanbul’da yaşıyorum. Yazılım dünyasına lise yıllarımda <strong>Şehit Büyükelçi İsmail Erez MTAL Bilişim Teknolojileri</strong> bölümünde C#, Android uygulama geliştirme ve tasarım temelleriyle adım attım. Bugün <strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> bölümünde akademik eğitimimi sürdürürken, öğrendiğim her mühendislik kavramını insanların gerçek hayatta açıp kullanabileceği canlı web ürünlerine dönüştürüyorum.</p>
          <p><strong>HaKING (haking.tr)</strong> çatısı altında geliştirdiğim her projede üç temel disipline bağlı kalıyorum: <strong>gereksiz karmaşıklıktan kaçınan yüksek performans</strong>, <strong>kullanıcı verisini mümkün olduğunca cihazda tutan yerel öncelikli gizlilik (Local-First)</strong> ve <strong>mimari kararları açık kaynak kod + dürüst teknik dokümantasyonla paylaşmak</strong>.</p>

          <h2>Ne iş yaparım? Hangi alanlarda ürün üretiyorum?</h2>
          <p>Portfolyomda 473 KB saf C++20/Win32 taşınabilir Windows otomatik tıklayıcı ve fare makro kaydedici (<a href="proje-ritavo.html">Ritavo v1.4.0 · Web v1.6.0</a>), 25 dilde 15.496 sayfalık 3D Spray Arena v3.0 &amp; Map Veto 2027 destekli rekabetçi CS2 paketi (<a href="proje-cs2studio.html">CS2 Studio v0.20.0</a>), 102 bloklu ve 21 özel düzenleyicili sıfır bulut görsel web stüdyosu (<a href="proje-tuval.html">TUVAL v21.0</a>), 12 stratejili Knapsack DP &amp; Cloudflare D1 backtestli nicel arbitraj platformu (<a href="proje-spread.html">SPREAD v14.3.1</a>), 74 araçlı evrensel dosya dönüştürücü + MODNet FP16 ONNX AI arka plan silici (<a href="proje-to.html">TO by HaKING v0.6.1</a>), Gemini 3.8 Flash / Groq yazılım asistanı (<a href="proje-haking-ai.html">HaKING AI v1.23.2</a>), NodeBB + cihaz içi haber çevirili topluluk forumu (<a href="proje-haking-forum.html">HaKING Forum v0.17.2</a>), mobil kumandalı 3D otonom şehir lansmanı (<a href="proje-vectra.html">VECTRA Gen-2 v2.1</a>), Kick VOD eklentisi (<a href="proje-vod-studio.html">VOD Studio v2.0.7</a>), 60 oyunlu arcade portalı (<a href="proje-cosmic.html">COSMIC v12.0</a>), OKLCH renk stüdyosu (<a href="proje-copyhex.html">CopyHex</a>) ve çevrimdışı öğrenci/verimlilik araçları yer alır.</p>
          <p>Bireysel açık kaynak çalışmalarımın yanı sıra <a href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk</a> ve <a href="proje-yaptir.html">haking.tr/proje-yaptir.html</a> üzerinden modern kurumsal/portfolyo web siteleri, özel SaaS/hesaplayıcı web uygulamaları, AI entegrasyonları, Chrome/Edge/Firefox uzantıları ve teknik SEO/hız dönüşümü hizmetleri sunuyorum.</p>

          <h2>Yayın sorumluluğu ve şeffaflık</h2>
          <p><strong>haking.tr</strong> üzerindeki tüm proje incelemeleri, mimari notlar ve rehberler birinci el üretim deneyimine dayanır. Ölçülmemiş performans rakamları, abartılı vaatler veya doğrulanmamış iddialar kullanmamaya özen gösteririm. Ayrıntıları <a href="yayin-ilkeleri.html">Yayın İlkeleri</a> sayfasında okuyabilirsiniz.</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="panel" data-spotlight>
            <div class="eyebrow">HALİT GÜNEŞ · RESMÎ KİMLİK KARTI</div>
            <div class="table-scroll" style="margin:0;">
              <table>
                <tbody>
                  <tr><th>Ad Soyad</th><td><strong>${esc(SITE.author.name)}</strong></td></tr>
                  <tr><th>Kullanıcı Adları</th><td class="mono">HaKING06 · halitguns06</td></tr>
                  <tr><th>Ünvan</th><td>${esc(SITE.author.role)}</td></tr>
                  <tr><th>Üniversite</th><td>${esc(SITE.author.education)}</td></tr>
                  <tr><th>Lise (Mezun)</th><td>${esc(SITE.author.highSchool)}</td></tr>
                  <tr><th>Konum</th><td>${esc(SITE.author.city)}</td></tr>
                  <tr><th>E-posta</th><td><a href="mailto:${SITE.author.email}">${SITE.author.email}</a></td></tr>
                  <tr><th>LinkedIn</th><td><a href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${SITE.author.linkedinDisplay} ↗</a></td></tr>
                  <tr><th>Google Dev</th><td><a href="${SITE.author.googleDev}" target="_blank" rel="noopener noreferrer me">${SITE.author.googleDevDisplay} (${SITE.googleDevBadges.length} Rozet) ↗</a></td></tr>
                  <tr><th>Bionluk</th><td><a href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${SITE.author.bionlukDisplay} ↗</a></td></tr>
                  <tr><th>GitHub</th><td><a href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">github.com/HaKING06 ↗</a></td></tr>
                  <tr><th>Canlı Ekosistem</th><td>${PROJECTS.length} ürün · ${LIVE_SERVICES_COUNT} aktif <code>*.haking.tr</code> servisi</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="panel" data-spotlight>
            <div class="eyebrow">EĞİTİM GEÇMİŞİ</div>
            <div class="edu-stack">
              <div class="edu-row">
                <span class="tag tag-forest">2025 – GÜNÜMÜZ · ÖĞRENCİ</span>
                <h3 style="margin:8px 0 4px;">İstanbul Kültür Üniversitesi</h3>
                <p style="font-size:0.9rem;margin:0 0 6px;"><strong>Bilgisayar Programcılığı</strong> — Web teknolojileri, veritabanı yönetimi (SQL/PostgreSQL), nesne tabanlı programlama ve yazılım mimarisi.</p>
                <a class="text-link" href="https://www.iku.edu.tr/" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;">iku.edu.tr ↗</a>
              </div>
              <div class="edu-row" style="padding-top:14px;border-top:1px solid var(--border);">
                <span class="tag">LİSE · MEZUN</span>
                <h3 style="margin:8px 0 4px;">Şehit Büyükelçi İsmail Erez MTAL</h3>
                <p style="font-size:0.9rem;margin:0 0 6px;"><strong>Bilişim Teknolojileri Alanı</strong> — C# programlama, temel Android uygulama geliştirme, web temelleri ve Adobe Photoshop.</p>
                <a class="text-link" href="https://ismailerez.meb.k12.tr/" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;">ismailerez.meb.k12.tr ↗</a>
              </div>
            </div>
          </div>

          <div class="panel">
            <div class="eyebrow">DOĞRULANMIŞ PROFİLLER &amp; İŞ KANALLARI</div>
            <div class="social-pills">
              <a class="social-pill social-gdev" href="${SITE.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(15)}<span>Google Dev (g.dev)</span></a>
              <a class="social-pill social-bionluk" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk</span></a>
              <a class="social-pill social-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn</span></a>
              <a class="social-pill social-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub</span></a>
              <a class="social-pill social-youtube" href="${SITE.author.youtube}" target="_blank" rel="noopener noreferrer">${iconYouTube(15)}<span>YouTube</span></a>
              <a class="social-pill social-steam" href="${SITE.author.steam}" target="_blank" rel="noopener noreferrer">${iconSteam(15)}<span>Steam</span></a>
              <a class="social-pill social-discord" href="${SITE.author.discord}" target="_blank" rel="noopener noreferrer">${iconDiscord(15)}<span>Discord</span></a>
              <a class="social-pill social-coffee" href="${SITE.author.support}" target="_blank" rel="noopener noreferrer">${iconCoffee(15)}<span>Buy Me a Coffee</span></a>
              <a class="social-pill" href="${SITE.author.vcard}" download="Halit-Gunes-HaKING.vcf">${iconVCard(15)}<span>vCard (.vcf)</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Verified Google Developer Program Profile & 24 Badges Showcase (g.dev/halitgunes) -->
    <section class="section wrap" id="google-developer" aria-labelledby="gdev-heading">
      <div class="gdev-showcase" data-gdev-showcase data-reveal>
        <div class="gdev-banner" data-spotlight>
          <div class="gdev-banner-copy">
            <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> GOOGLE DEVELOPER PROGRAM · G.DEV/HALITGUNES</div>
            <h2 id="gdev-heading">Google Developer Profili &amp; ${SITE.googleDevBadges.length} Doğrulanmış Rozet</h2>
            <p><strong>Google Developer Program Premium Tier</strong> üyesi, <strong>GDG Istanbul</strong> ve <strong>Google Cloud &amp; NVIDIA</strong> topluluğu geliştiricisi olarak; Gemini AI ajanları, NVIDIA NIM / GPU çıkarımı, TensorFlow, Core Web Vitals ve Firebase öğrenme yolları kapsamında kazanılan resmî Google rozetleri.</p>
            <div class="gdev-tier-pills">
              <span class="gdev-tier-chip"><span class="gdev-dot gdev-dot-blue"></span>Google Developer Program Premium</span>
              <span class="gdev-tier-chip"><span class="gdev-dot gdev-dot-green"></span>GDG Istanbul Member</span>
              <span class="gdev-tier-chip"><span class="gdev-dot gdev-dot-yellow"></span>Google Cloud &amp; NVIDIA Community</span>
            </div>
          </div>
          <div class="gdev-banner-side">
            <div class="gdev-stat-box">
              <strong class="mono">${SITE.googleDevBadges.length}</strong>
              <span>Doğrulanmış Google Rozeti</span>
              <small class="mono">Üyelik: 4 Ekim 2026’dan beri</small>
            </div>
            <a class="btn btn-accent btn-icon" href="${SITE.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(16)}<span>g.dev/halitgunes ↗</span></a>
          </div>
        </div>

        <div class="gdev-controls">
          <div class="filter-pills mobile-pill-scroll" role="tablist" aria-label="Google Developer rozet kategorileri">
            <button type="button" class="filter-pill is-active" data-gdev-filter="featured" aria-selected="true">Öne Çıkanlar (8)</button>
            <button type="button" class="filter-pill" data-gdev-filter="all" aria-selected="false">Tüm Rozetler (${SITE.googleDevBadges.length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="ai" aria-selected="false">Yapay Zekâ &amp; GPU (${SITE.googleDevBadges.filter((b) => b.category === 'ai').length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="web" aria-selected="false">Web &amp; Firebase (${SITE.googleDevBadges.filter((b) => b.category === 'web').length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="program" aria-selected="false">Program &amp; Topluluk (${SITE.googleDevBadges.filter((b) => b.category === 'program').length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="learning" aria-selected="false">Eğitim (${SITE.googleDevBadges.filter((b) => b.category === 'learning').length})</button>
          </div>
          <span class="mono gdev-count" data-gdev-count>8 / ${SITE.googleDevBadges.length} rozet gösteriliyor</span>
        </div>

        <div class="gdev-badge-grid" data-gdev-grid>
          ${SITE.googleDevBadges
            .map(
              (b) => `<a class="gdev-badge-card" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer" data-gdev-card data-gdev-cat="${esc(b.category)}" data-gdev-featured="${b.featured ? 'true' : 'false'}"${b.featured ? '' : ' hidden'}>
                <div class="gdev-badge-head">
                  <div class="gdev-badge-icon-wrap">
                    <img src="${b.image}?v=${SITE.assetVersion}" alt="${esc(b.title)} — Halit Güneş Google Developer Rozeti" width="56" height="56" loading="lazy">
                  </div>
                  <div class="gdev-badge-meta">
                    <span class="tag">${esc(b.categoryLabel)}</span>
                    <span class="mono gdev-badge-date">${esc(b.date)}</span>
                  </div>
                </div>
                <h3>${esc(b.title)}</h3>
                <p>${esc(b.desc)}</p>
              </a>`
            )
            .join('')}
        </div>

        <div class="gdev-foot-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-gdev-toggle-all>Tüm ${SITE.googleDevBadges.length} Rozeti Göster ↓</button>
          <a class="text-link" href="${SITE.author.googleDev}" target="_blank" rel="noopener noreferrer me" style="font-size:0.86rem;">Resmî Google Developer Profilinde Doğrula (g.dev/halitgunes) ↗</a>
        </div>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">HALİT GÜNEŞ · ÖNE ÇIKAN ÜRÜN AFİŞLERİ &amp; GÖRSEL PORTFOLYO</div>
            <h2>Yayındaki amiral ürünlerin tanıtım afişleri</h2>
            <p><strong>Halit Güneş (HaKING)</strong> imzalı en yeni açık kaynak projelerin resmî tanıtım afişleri ve canlı servis bağlantıları.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="projects.html">Tüm ${PROJECTS.length} Proje →</a>
        </div>
        <div class="poster-gallery-grid mobile-snap-row">
          ${SITE.posters
            .slice(0, 6)
            .map(
              (poster) => `<article class="poster-card poster-tone-${esc(poster.tone)}" data-spotlight data-reveal>
                <a class="poster-media" href="${poster.href}" aria-label="${esc(poster.title)}">
                  <img src="${poster.image}?v=${SITE.assetVersion}" alt="${esc(poster.alt)}" width="1200" height="675" loading="lazy">
                </a>
                <div class="poster-body">
                  <span class="tag tag-${esc(poster.tone)} poster-meta-tag">${esc(poster.badge)}</span>
                  <h3><a href="${poster.href}">${esc(poster.title)}</a></h3>
                  <p>${esc(poster.subtitle)}</p>
                  <div class="poster-actions">
                    <a class="btn btn-sm ${poster.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(poster.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı Aç ↗</a>
                    <a class="text-link" href="${poster.href}" style="font-size:0.83rem;margin-left:auto;">İncele →</a>
                  </div>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section wrap">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">TEKNİK YETKİNLİK VE SEVİYE MATRİSİ</div>
            <h2>Kullandığım teknolojiler, yetkinlik seviyeleri ve kanıt projeler</h2>
          </div>
        </div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Uzmanlık Katmanı</th>
                <th>Teknolojiler &amp; Araçlar</th>
                <th>Seviye</th>
                <th>Canlı Referans Projeler</th>
              </tr>
            </thead>
            <tbody>
              ${skillMatrix
                .map(
                  (s) => `<tr>
                    <td><strong>${esc(s.area)}</strong></td>
                    <td style="font-size:0.89rem;">${esc(s.tech)}</td>
                    <td><span class="tag tag-forest">${esc(s.level)}</span></td>
                    <td style="font-size:0.87rem;color:var(--ink-muted);">${esc(s.projects)}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section wrap">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">EĞİTİM &amp; ÜRETİM KRONOLOJİSİ</div>
          <h2>Liseden ${PROJECTS.length} projelik açık kaynak ekosistemine yolculuk</h2>
        </div>
      </div>
      <div class="timeline">
        ${timeline
          .map(
            (t) => `<div class="timeline-item" data-reveal>
              <div class="timeline-date">${esc(t.date)}</div>
              <h3 style="margin:4px 0 6px;">${esc(t.title)}</h3>
              <p style="font-size:0.94rem;max-width:70ch;">${esc(t.desc)}</p>
            </div>`
          )
          .join('')}
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap prose prose-wide">
        <h2>Halit Güneş Hakkında Sıkça Sorulan Sorular</h2>
        <div class="faq-list">
          ${aboutFaqs
            .map((f, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
            .join('')}
        </div>
      </div>
    </section>

    <section class="section-tight wrap">
      <div class="cta-band">
        <div>
          <div class="eyebrow">BİRLİKTE ÇALIŞALIM</div>
          <h2>Özel bir web uygulaması, AI aracı veya freelance iş birliği mi planlıyorsun?</h2>
          <p>Proje brief’ini doğrudan oluşturabilir veya Bionluk üzerinden güvenli sipariş başlatabilirsin.</p>
        </div>
        <div class="actions">
          <a class="btn" href="proje-yaptir.html">Proje Brief'i Oluştur →</a>
          <a class="btn btn-forest btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">${iconBionluk(16)}<span>Bionluk Profili ↗</span></a>
          <a class="btn btn-secondary btn-icon social-btn-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer">${iconLinkedIn(16)}<span>LinkedIn ↗</span></a>
          <a class="btn btn-secondary btn-icon social-btn-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(16)}<span>GitHub ↗</span></a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Halit Güneş Kimdir? | Yazılım Geliştirici & HaKING06 Özgeçmişi',
    description:
      `Halit Güneş (HaKING / HaKING06 / halitguns06) kimdir? İstanbul Kültür Üniversitesi Bilgisayar Programcılığı öğrencisi, Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok), SPREAD v14.3.1, TO v0.6.1 ve HaKING AI dahil ${PROJECTS.length} açık kaynak projenin geliştiricisi. Özgeçmiş, Google Dev 24 rozet, LinkedIn, Bionluk ve GitHub.`,
    keywords:
      'Halit Güneş, Halit Gunes, Halit, HaKING, haking, HAKING, Halit Güneş kimdir, HaKING kimdir, Halit Güneş özgeçmiş, Halit Güneş yazılım geliştirici, Halit Güneş İstanbul Kültür Üniversitesi, Halit Güneş LinkedIn, Halit Güneş Google Developer, g.dev/halitgunes, GDG Istanbul, Halit Güneş Bionluk, halitguns06, HaKING06, Ritavo, C++20 Win32, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO by HaKING, haking.tr',
    canonicalPath: 'hakkimda.html',
    activeNav: 'about',
    ogType: 'profile',
    ogImage: SITE.author.photoOg,
    secondaryOgImage: SITE.author.photoJpg,
    ogImageAlt: SITE.author.photoAlt,
    extraHead: `<link rel="image_src" href="${SITE.domain}/${SITE.author.photoJpg}">
  <meta property="profile:first_name" content="Halit">
  <meta property="profile:last_name" content="Güneş">
  <meta property="profile:username" content="HaKING06">`,
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': `${SITE.domain}/hakkimda.html#profile`,
        isPartOf: { '@id': `${SITE.domain}/#website` },
        name: 'Halit Güneş Kimdir? — Yazılım Geliştirici & HaKING Kurucusu',
        url: `${SITE.domain}/hakkimda.html`,
        dateModified: SITE.buildDate,
        inLanguage: 'tr-TR',
        primaryImageOfPage: { '@id': `${SITE.domain}/#halit-gunes-photo` },
        mainEntity: { '@id': `${SITE.domain}/#person` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: aboutFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });
}

export function renderGitHubPage() {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: `GitHub Sayfam (HaKING06 · ${PROJECTS.length} Ürün)` },
  ];

  const langCounts = {};
  PROJECTS.forEach((p) => {
    const mainLang = p.language.split('/')[0].trim();
    langCounts[mainLang] = (langCounts[mainLang] || 0) + 1;
  });

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> AÇIK KAYNAK EKOSİSTEMİ · GITHUB.COM/HAKING06</div>
        <h1>Halit Güneş GitHub Profili ve ${PROJECTS.length} Açık Kaynak Ürün.</h1>
        <p class="lead">HaKING projelerinin kaynak kodları <strong>github.com/HaKING06</strong> altında açık kaynak olarak yayımlanır. Aşağıda tüm <strong>${PROJECTS.length} büyük ürün deposunu</strong>, eşlik eden backend repolarını, güncel sürümlerini ve canlı dağıtım adreslerini inceleyebilirsiniz.</p>
        <div class="actions" style="margin-top:20px;">
          <a class="btn btn-accent btn-magnetic btn-icon" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(16)}<span>github.com/HaKING06 Profilini Aç ↗</span></a>
          <button type="button" class="btn btn-secondary" id="gh-live-refresh">GitHub API ile Canlı Doğrula</button>
          <a class="btn btn-secondary" href="projects.html">Görsel Proje Kataloğu →</a>
        </div>
        <p id="gh-live-status" class="mono" style="margin-top:12px;font-size:0.8rem;color:var(--forest);" role="status" aria-live="polite">Gömülü doğrulanmış depo verileri gösteriliyor (${SITE.buildDateDisplay}). Üstteki düğmeyle canlı GitHub API verisini çekebilirsiniz.</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="grid-4" style="margin-bottom:32px;">
        <div class="panel" data-spotlight>
          <span class="tag tag-accent">PUBLIC ÜRÜN</span>
          <div class="metric-val" style="margin-top:8px;">${PROJECTS.length}</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">Büyük açık kaynak uygulama &amp; platform</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag tag-forest">CANLI SERVİS</span>
          <div class="metric-val" style="margin-top:8px;">${LIVE_SERVICES_COUNT}</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">Aktif *.haking.tr alt alan adı</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag tag-ochre">BACKEND + CI/CD</span>
          <div class="metric-val" style="margin-top:8px;">4 API</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">FastAPI, NodeBB, Socket.IO, Express + Actions</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag">LİSANS</span>
          <div class="metric-val" style="margin-top:8px;">MIT / GPL</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">İncelenebilir, şeffaf ve topluluğa açık</p>
        </div>
      </div>

      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">PUBLIC DEPO TABLOSU</div>
          <h2>${PROJECTS.length} Büyük Public GitHub Ürünü (+ Backend Depoları)</h2>
          <p>Belgelenmiş, sürümlenmiş ve gerçek kullanım senaryosu sunan tüm aktif depolar son güncelleme tarihleriyle listelenmiştir.</p>
        </div>
      </div>

      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Depo / Ürün</th>
              <th>Sürüm</th>
              <th>Seviye &amp; Dil</th>
              <th>Son Güncelleme</th>
              <th>Yıldız</th>
              <th>Bağlantılar</th>
            </tr>
          </thead>
          <tbody>
            ${PROJECTS.map(
              (p) => `<tr data-gh-repo="${esc(p.repoName)}">
                <td>
                  <strong><a href="${p.page}">${esc(p.name)}</a></strong><br>
                  <small class="mono" style="color:var(--ink-muted);">HaKING06/${esc(p.repoName)}${p.backendRepoName ? ` + ${esc(p.backendRepoName)}` : ''}</small>
                </td>
                <td class="mono">${esc(p.version)}</td>
                <td>
                  <span>${esc(p.language)}</span><br>
                  <small style="color:var(--ink-muted);">${esc(p.level)}</small>
                </td>
                <td class="mono" data-gh-updated>${esc(p.updated)}</td>
                <td class="mono" data-gh-stars>${p.repoName === 'HaKING' ? '1' : '0'}</td>
                <td style="white-space:nowrap;">
                  <a class="text-link" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
                  ${p.backendRepoUrl ? ` · <a class="text-link" href="${esc(p.backendRepoUrl)}" target="_blank" rel="noopener noreferrer">API ↗</a>` : ''}
                  ${p.liveUrl ? ` · <a class="text-link" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı ↗</a>` : ''}
                </td>
              </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap grid-2">
        <div class="panel">
          <div class="eyebrow">DİL VE TEKNOLOJİ DAĞILIMI</div>
          <h3>Öne çıkan teknolojiler ve yardımcı depolar</h3>
          <div class="chips" style="margin-top:12px;">
            ${Object.entries(langCounts)
              .map(([k, v]) => `<span class="tag">${esc(k)} (${v})</span>`)
              .join('')}
          </div>
          <p style="margin-top:14px;font-size:0.92rem;">Ana ürünlerin yanında <code>haking-asistan-backend</code> (FastAPI), <code>forum-backend</code> (NodeBB), <code>chat-backend</code> (Socket.IO), <code>UnlockTR-Backend</code> (Express/Neon), akademik <code>Laravel 12</code> tasarım desenleri ve <code>ZenMode</code> gibi yardımcı depolar da GitHub profilinde açık olarak yer alır.</p>
        </div>
        <div class="panel">
          <div class="eyebrow">KATKI &amp; GÜVENLİK BİLDİRİMİ</div>
          <h3>Hata bildirimi ve Pull Request ilkeleri</h3>
          <p style="font-size:0.92rem;">Büyük depolarda <code>README.md</code>, <code>CHANGELOG.md</code> ve <code>SECURITY.md</code> belgeleri bulunur. Hata bildirimi için ilgili depoda Issue açabilir, güvenlik bildirimi için doğrudan <a href="mailto:${SITE.author.email}">${SITE.author.email}</a> adresine yazabilirsiniz.</p>
          <div class="actions" style="margin-top:14px;">
            <a class="btn btn-sm btn-icon" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(15)}<span>GitHub'da Takip Et ↗</span></a>
            <a class="btn btn-forest btn-sm btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">${iconBionluk(15)}<span>Bionluk ↗</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer">${iconLinkedIn(15)}<span>LinkedIn ↗</span></a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `GitHub Sayfam (HaKING06) — ${PROJECTS.length} Public Açık Kaynak Proje | Halit Güneş`,
    description:
      `Halit Güneş (github.com/HaKING06) açık kaynak yazılım profili: ${PROJECTS.length} büyük public GitHub deposu, son sürümleri, canlı haking.tr adresleri ve canlı GitHub API doğrulaması.`,
    canonicalPath: 'github.html',
    activeNav: 'github',
    breadcrumbs,
    bodyHtml,
  });
}

export function renderHirePage() {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: 'Web Sitesi & Proje Yaptır (İş Ver)' },
  ];

  const packages = [
    {
      id: 'kurumsal',
      badge: 'EN ÇOK TERCİH EDİLEN',
      tone: 'accent',
      title: 'Kurumsal, Kişisel & Portfolyo Web Sitesi',
      subtitle: 'Hızlı açılan, Google’da üst sıralar için teknik SEO’lu ve mobilde kusursuz modern web sitesi yaptırmak isteyenler için.',
      duration: '5 – 10 Gün',
      proofLabel: 'Canlı Kanıt: haking.tr & cs2studio.haking.tr',
      proofHref: 'index.html',
      items: [
        'Özgün UI/UX tasarım, koyu/açık tema & akıcı kaydırma',
        'Tam mobil uyumluluk (360px’den 4K’ya 0 taşma)',
        'Teknik SEO, Schema.org JSON-LD, Sitemap & Core Web Vitals',
        'Özel alan adı (domain) + Cloudflare Pages ücretsiz hızlı yayın',
        '%100 temiz kaynak kodu ve Git deposu teslimi',
      ],
    },
    {
      id: 'webapp',
      badge: 'TAM KAPSAMLI ÜRÜN',
      tone: 'forest',
      title: 'Özel Web Uygulaması, SaaS & Hesaplayıcı',
      subtitle: 'Sadece tanıtım değil; kullanıcıların içinde işlem yaptığı modern araçlar, paneller, hesaplayıcılar ve veritabanlı sistemler.',
      duration: '2 – 4 Hafta',
      proofLabel: 'Canlı Kanıt: TUVAL v21.0 & TO v0.6.1',
      proofHref: 'proje-to.html',
      items: [
        'React / Astro / ES2024 modern etkileşimli arayüz',
        'FastAPI, Node.js veya Cloudflare Workers & PostgreSQL API',
        'Kullanıcı hesabı, veri kaydetme, arama ve canlı filtreleme',
        'Çevrimdışı PWA desteği & yerel öncelikli yüksek hız',
        'Otomatik CI/CD kurulumu, test ve teknik dokümantasyon',
      ],
    },
    {
      id: 'ai3d',
      badge: 'ÖZEL MÜHENDİSLİK',
      tone: 'ochre',
      title: 'Yapay Zekâ (AI), 3D WebGL & Tarayıcı Eklentisi',
      subtitle: 'Rakiplerden ayrışan AI sohbet asistanları, cihaz içi ONNX araçları, Three.js 3D ürün vitrinleri ve Chrome/Edge uzantıları.',
      duration: '1 – 3 Hafta',
      proofLabel: 'Canlı Kanıt: HaKING AI & VECTRA 3D',
      proofHref: 'proje-haking-ai.html',
      items: [
        'Gemini / Groq / OpenAI akışlı (SSE) özel AI arayüzü & Prompt mimarisi',
        'Three.js 3D etkileşimli sahne, ürün vitrini & Scroll Cinema',
        'Chrome, Edge ve Firefox için Manifest V3 tarayıcı eklentisi',
        'Mevcut yavaş web sitelerinin sıfırdan modernleştirilmesi & hızlandırma',
        'Güvenli API kota, gizlilik ve performans doğrulaması',
      ],
    },
  ];

  const services = [
    { tag: 'WEB SİTESİ YAPTIR', title: 'Kurumsal, Portfolyo & Ürün Lansman Siteleri', desc: 'Markanıza özel tasarım dili, 95+ Lighthouse hız puanı, Google/Yandex/Bing teknik SEO ve mobilde uygulama hissi veren modern siteler.' },
    { tag: 'ÖZEL WEB & SAAS', title: 'Etkileşimli Web Uygulamaları & Veri Panelleri', desc: 'Hesaplayıcılar, dönüştürücüler, müşteri panelleri, çevrimdışı PWA uygulamaları ve sıfırdan özel iş akışı araçları.' },
    { tag: 'YAPAY ZEKÂ', title: 'AI Sohbet Arayüzleri & API Entegrasyonu', desc: 'FastAPI/Node.js backend, SSE akışlı yanıt, prompt mühendisliği, cihaz içi ONNX modelleri ve güvenli Gemini/Groq entegrasyonu.' },
    { tag: 'TARAYICI UZANTILARI', title: 'Chrome, Edge & Firefox Eklentileri (MV3)', desc: 'VOD Studio, ÇevirmenX ve QR Scanner tecrübesiyle minimum izinli, hızlı ve güvenli tarayıcı uzantıları.' },
    { tag: '3D & ETKİLEŞİM', title: 'Three.js 3D Vitrin & Scroll Animasyonları', desc: 'GSAP ScrollTrigger, Lenis ve Three.js ile kaydırdıkça canlanan, ziyaretçide iz bırakan interaktif lansman deneyimleri.' },
    { tag: 'SEO & YENİLEME', title: 'Mevcut Site Yenileme, Hız & Teknik SEO', desc: 'Eski veya yavaş sitenizi modernize etme, mobil hataları sıfırlama, JSON-LD yapılandırılmış veri ve AdSense/Core Web Vitals uyumu.' },
  ];

  const faqs = [
    {
      q: 'Web sitesi yaptırmak ne kadar sürer?',
      a: 'Kapsama göre değişmekle birlikte modern bir kurumsal, portfolyo veya ürün tanıtım web sitesi ortalama 5 – 10 gün içinde tasarlanıp yayına alınır. Veritabanlı özel web uygulamaları, AI entegrasyonları veya çok sayfalı platformlar genellikle 2 – 4 hafta sürer.',
    },
    {
      q: 'Bionluk üzerinden güvenli ödeme ile web sitesi yaptırabilir miyim?',
      a: 'Evet. Platform güvencesi ve kredi kartı / havuz ödemesi için doğrudan bionluk.com/halitguns06 profilim üzerinden sipariş oluşturabilir; kurumsal veya özel kapsamlı işlerde ise bu sayfadaki brief oluşturucuyla merhaba@haking.tr üzerinden doğrudan teklif alabilirsiniz.',
    },
    {
      q: 'Site yaptırdıktan sonra kaynak kodları ve alan adı bana mı ait olur?',
      a: 'Evet, %100 size ait olur. Üretilen tüm HTML/CSS/JS veya tam yığın kaynak kodlar, dağıtım ayarları ve kullanım kılavuzu temiz bir Git deposu olarak teslim edilir; alan adı ve barındırma hesapları kendi üzerinize kurulur.',
    },
    {
      q: 'Yaptığınız siteler Google SEO ve mobil cihazlara tam uyumlu mu?',
      a: 'Evet. Her projede mobil öncelikli responsive yerleşim (360px–4K sıfır taşma), hızlı sayfa açılışı, canonical, OpenGraph, Schema.org JSON-LD, XML sitemap, görsel optimizasyonu (WebP) ve robots.txt standart olarak teslim edilir.',
    },
    {
      q: 'Mevcut web sitemi modernleştirebilir veya hızlandırabilir misiniz?',
      a: 'Evet. Halihazırda yayında olan sitenizin arayüzünü modernleştirme, mobil sorunlarını giderme, etkileşimli JavaScript modülleri ekleme, teknik SEO eksiklerini kapatma ve Cloudflare Pages/Workers üzerine taşıma hizmeti veriyorum.',
    },
  ];

  const bodyHtml = `
    <header class="page-intro hire-hero-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="hire-hero-shell">
          <div class="hire-hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> WEB SİTESİ YAPTIR · ÖZEL YAZILIM · FREELANCE (BIONLUK)</div>
            <h1>Modern bir <span class="hero-title-accent">web sitesi yaptır</span>, özel yazılım veya AI projeni hemen başlat.</h1>
            <p class="lead"><strong>Halit Güneş (HaKING)</strong> ile hızlı açılan, mobil uyumlu, teknik SEO’su eksiksiz kurumsal web siteleri, özel web uygulamaları, yapay zekâ arayüzleri, 3D WebGL vitrinleri ve tarayıcı eklentileri geliştirin. Aşağıdaki etkileşimli hesaplayıcıyla kapsamı 30 saniyede çıkarın veya doğrudan <strong>Bionluk</strong> üzerinden sipariş verin.</p>
            <div class="actions" style="margin-top:24px;">
              <a class="btn btn-accent btn-magnetic" href="#kapsam-hesapla">Kapsam &amp; Süre Hesapla ↓</a>
              <a class="btn btn-forest btn-magnetic btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>Bionluk’ta Sipariş Ver ↗</span></a>
              <a class="btn btn-secondary" href="iletisim.html">Doğrudan İletişime Geç →</a>
            </div>
          </div>

          <div class="hire-hero-card" data-spotlight>
            <div class="hire-card-top">
              <span class="live-pill">Yeni Proje Alımı Açık</span>
              <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">İstanbul · Uzaktan TR/Global</span>
            </div>
            <div class="hire-trust-grid">
              <div class="hire-trust-stat"><strong class="mono">${PROJECTS.length}+</strong><span>Yayında Canlı Ürün Kanıtı</span></div>
              <div class="hire-trust-stat"><strong class="mono">&lt; 24s</strong><span>Ortalama Geri Dönüş Süresi</span></div>
              <div class="hire-trust-stat"><strong class="mono">%100</strong><span>Kaynak Kodu &amp; Git Teslimi</span></div>
              <div class="hire-trust-stat"><strong class="mono">SEO</strong><span>Google, Mobil &amp; Hız Garantisi</span></div>
            </div>
            <div class="hire-card-channels">
              <a class="social-pill social-bionluk" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>bionluk.com/halitguns06</span></a>
              <a class="social-pill social-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn</span></a>
              <a class="social-pill social-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub</span></a>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Interactive Live Scope, Stack & Timeline Configurator -->
    <section class="section wrap" id="kapsam-hesapla" aria-labelledby="kapsam-hesapla-baslik">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">01 / ETKİLEŞİMLİ KAPSAM &amp; SÜRE HESAPLAYICI</div>
          <h2 id="kapsam-hesapla-baslik">Nasıl bir web sitesi veya yazılım yaptırmak istiyorsun?</h2>
          <p>Proje türünü ve istediğin özellikleri seç; tahmini teslim süresi, önerilen teknoloji mimarisi ve teslimat listen anında oluşsun.</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="projects.html">${PROJECTS.length} Canlı Referansı Gör →</a>
      </div>

      <div class="hire-config-shell" data-hire-configurator>
        <div class="hire-config-left">
          <div class="hire-config-block">
            <span class="hire-step-label mono">1. PROJE TÜRÜNÜ SEÇ</span>
            <div class="hire-type-grid" role="radiogroup" aria-label="Proje türü seçimi">
              <button type="button" class="hire-type-btn is-active" data-hc-type="kurumsal" aria-pressed="true">
                <strong>Kurumsal / Portfolyo Web Sitesi</strong>
                <span>Şirket, marka, kişisel site &amp; ürün tanıtımı</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="webapp" aria-pressed="false">
                <strong>Özel Web Uygulaması / SaaS</strong>
                <span>Hesaplayıcı, panel, araç veya veritabanlı sistem</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="ai" aria-pressed="false">
                <strong>Yapay Zekâ &amp; Chatbot Aracı</strong>
                <span>Gemini/Groq/OpenAI akışlı asistan &amp; otomasyon</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="extension" aria-pressed="false">
                <strong>Tarayıcı Eklentisi (Chrome / Edge)</strong>
                <span>Manifest V3 verimlilik veya otomasyon eklentisi</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="3d" aria-pressed="false">
                <strong>3D WebGL &amp; İnteraktif Lansman</strong>
                <span>Three.js 3D ürün vitrini &amp; Scroll Cinema akışı</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="revamp" aria-pressed="false">
                <strong>Mevcut Site Yenileme &amp; SEO</strong>
                <span>Tasarım modernizasyonu, mobil onarım &amp; hız artışı</span>
              </button>
            </div>
          </div>

          <div class="hire-config-block">
            <span class="hire-step-label mono">2. EK ÖZELLİKLERİ AÇ / KAPAT</span>
            <div class="hire-addon-grid">
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="design" checked><span>Özgün UI + Koyu/Açık Tema</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="seo" checked><span>Tam Teknik SEO + Google Kayıt</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="motion" checked><span>Modern Scroll Animasyonları</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="api"><span>Backend API &amp; Veritabanı</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="i18n"><span>Çok Dilli Destek (TR / EN+)</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="deploy" checked><span>Alan Adı &amp; Cloudflare Yayın</span></label>
            </div>
          </div>
        </div>

        <aside class="hire-config-summary" data-spotlight>
          <div class="hire-summary-head">
            <span class="tag tag-accent">CANLI PLAN ÖZETİ</span>
            <span class="live-pill mono" style="font-size:0.7rem;">Ücretsiz Ön Değerlendirme</span>
          </div>
          <h3 data-hc-title>Kurumsal / Portfolyo Web Sitesi</h3>
          <div class="hire-summary-metrics">
            <div class="hire-metric-pill">
              <span class="mono">TAHMİNİ TESLİM</span>
              <strong data-hc-eta>5 – 10 Gün</strong>
            </div>
            <div class="hire-metric-pill">
              <span class="mono">ÖNERİLEN YIĞIN</span>
              <strong data-hc-stack>HTML5 · Modern CSS · ES2024 · Cloudflare</strong>
            </div>
          </div>
          <div class="hire-summary-list-wrap">
            <span class="mono hire-step-label">TESLİMAT KAPSAMINA DAHİL</span>
            <ul class="hire-summary-list" data-hc-deliverables></ul>
          </div>
          <div class="hire-summary-actions">
            <button type="button" class="btn btn-accent" style="width:100%;" data-hc-apply>Bu Planı Brief’e Aktar &amp; Teklif Al ↓</button>
            <div class="hire-summary-row2">
              <a class="btn btn-forest btn-sm btn-icon" style="flex:1;" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk ↗</span></a>
              <a class="btn btn-secondary btn-sm" style="flex:1;" href="iletisim.html">İletişim →</a>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- 3 Modern Flagship Service Package Tiers -->
    <section class="section section-band" id="paketler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">02 / HİZMET PAKETLERİ · ŞEFFAF TESLİMAT</div>
            <h2>İhtiyacına göre 3 net mühendislik paketi</h2>
            <p>Gizli maliyet veya hazır şablon karmaşası yok. Her paket temiz kod, mobil doğrulama ve canlı yayın desteğiyle teslim edilir.</p>
          </div>
        </div>

        <div class="hire-packages-grid">
          ${packages
            .map(
              (pkg) => `<article class="hire-pkg-card hire-pkg-${esc(pkg.tone)}" data-spotlight data-reveal>
                <div class="hire-pkg-top">
                  <span class="tag tag-${esc(pkg.tone)}">${esc(pkg.badge)}</span>
                  <span class="mono hire-pkg-eta">${esc(pkg.duration)}</span>
                </div>
                <h3>${esc(pkg.title)}</h3>
                <p class="hire-pkg-sub">${esc(pkg.subtitle)}</p>
                <ul class="hire-pkg-list">
                  ${pkg.items.map((it) => `<li>${esc(it)}</li>`).join('')}
                </ul>
                <div class="hire-pkg-foot">
                  <a class="text-link mono" href="${pkg.proofHref}" style="font-size:0.76rem;">${esc(pkg.proofLabel)} →</a>
                  <button type="button" class="btn ${pkg.tone === 'forest' ? 'btn-forest' : 'btn-accent'} btn-sm" style="width:100%;" data-pick-package="${esc(pkg.id)}">Bu Paketi Seç &amp; Brief Hazırla ↓</button>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 6 Engineering Capabilities + 5-Step Process -->
    <section class="section wrap">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">03 / UZMANLIK ALANLARI &amp; SÜREÇ</div>
          <h2>Hangi tür web ve yazılım projelerini geliştiriyorum?</h2>
          <p>Portfolyomdaki ${PROJECTS.length} canlı açık kaynak üründe kanıtlanmış mimari deneyimle odaklandığım 6 temel alan.</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="projects.html">Canlı Referansları Gör →</a>
      </div>
      <div class="grid-3">
        ${services
          .map(
            (s) => `<div class="panel" data-spotlight data-reveal>
              <span class="tag">${esc(s.tag)}</span>
              <h3 style="margin:12px 0 8px;">${esc(s.title)}</h3>
              <p style="font-size:0.91rem;">${esc(s.desc)}</p>
            </div>`
          )
          .join('')}
      </div>

      <div class="hire-process-strip" style="margin-top:28px;" data-reveal>
        <div class="hire-process-step"><span class="mono">01</span><strong>Keşif &amp; Brief</strong><small>Hedef, kapsam ve teslim takvimi netleşir.</small></div>
        <div class="hire-process-step"><span class="mono">02</span><strong>Tasarım &amp; Mimari</strong><small>Modern UI akışı ve hız mimarisi kurulur.</small></div>
        <div class="hire-process-step"><span class="mono">03</span><strong>Geliştirme</strong><small>Canlı ara önizlemelerle şeffaf kodlama.</small></div>
        <div class="hire-process-step"><span class="mono">04</span><strong>Mobil &amp; SEO QA</strong><small>360px–4K mobil test, hız ve JSON-LD kontrolü.</small></div>
        <div class="hire-process-step"><span class="mono">05</span><strong>Yayın &amp; Kod Teslimi</strong><small>Alan adı yayını ve %100 kaynak kod devri.</small></div>
      </div>
    </section>

    <!-- Interactive Brief Builder -->
    <section class="section section-band" id="brief-olustur">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">04 / ETKİLEŞİMLİ PROJE KAPSAM OLUŞTURUCU</div>
            <h2>2 dakikada yapılandırılmış proje brief’i hazırla</h2>
            <p>Seçimlerinize göre sağdaki teknik özet anlık güncellenir. Hazırlanan brief’i tek tıkla kopyalayıp <strong>Bionluk</strong> mesajına yapıştırabilir veya doğrudan <strong>${SITE.author.email}</strong> adresine gönderebilirsiniz.</p>
          </div>
        </div>

        <div class="grid-2" style="align-items:start;">
          <form class="panel form-grid" id="brief-builder-form">
            <div class="grid-2">
              <div class="form-row">
                <label for="brief-name">Adınız / Marka</label>
                <input id="brief-name" type="text" placeholder="Örn. Ahmet Yılmaz / Firma Adı" maxlength="100">
              </div>
              <div class="form-row">
                <label for="brief-email">E-posta Adresiniz</label>
                <input id="brief-email" type="email" placeholder="ornek@alanadi.com" maxlength="150">
              </div>
            </div>

            <div class="grid-2">
              <div class="form-row">
                <label for="brief-type">Proje Türü</label>
                <select id="brief-type">
                  <option selected>Kurumsal / Portfolyo Web Sitesi &amp; SEO</option>
                  <option>Özel Web Uygulaması / SaaS Aracı</option>
                  <option>Yapay Zekâ Sohbet / API Entegrasyonu</option>
                  <option>Tarayıcı Eklentisi (Chrome / Edge / Firefox)</option>
                  <option>3D WebGL / Three.js Ürün Vitrini</option>
                  <option>Mevcut Site Yenileme &amp; Hız Optimizasyonu</option>
                </select>
              </div>
              <div class="form-row">
                <label for="brief-timeline">Hedef Zaman Çizelgesi</label>
                <select id="brief-timeline">
                  <option selected>5 – 10 Gün (Kurumsal / Portfolyo Site)</option>
                  <option>1 – 2 Hafta (Hızlı MVP / Araç / Eklenti)</option>
                  <option>2 – 4 Hafta (Özel Web Uygulaması / AI)</option>
                  <option>Esnek / Görüşmede Netleşecek</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <label>İhtiyaç Duyulan Özellikler</label>
              <div class="checkbox-grid">
                <label class="check-card"><input type="checkbox" name="feature" value="Özgün UI/UX tasarım, etkileşimli JS &amp; koyu/açık tema" checked><span>Özgün tasarım &amp; tema</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="Tam mobil uyumluluk (Responsive / PWA)" checked><span>Mobil &amp; PWA uyumu</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="Teknik SEO, JSON-LD, sitemap &amp; hız optimizasyonu" checked><span>Teknik SEO &amp; Hız</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="Backend API &amp; Veritabanı (FastAPI / Node / PostgreSQL)"><span>Backend API &amp; DB</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="Yapay Zekâ / LLM akışlı entegrasyon"><span>AI / LLM Entegrasyonu</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="Çok dilli arayüz (TR/EN+)"><span>Çok Dilli Destek</span></label>
              </div>
            </div>

            <div class="form-row">
              <label for="brief-notes">Proje Özeti &amp; Hedefler</label>
              <textarea id="brief-notes" placeholder="Nasıl bir web sitesi veya yazılım yaptırmak istiyorsunuz? Varsa beğendiğiniz örnek siteleri veya mevcut alan adınızı ekleyin..."></textarea>
            </div>

            <div class="actions">
              <button type="submit" class="btn btn-accent">E-posta ile Gönder ↗</button>
              <button type="button" class="btn btn-secondary" id="brief-copy" data-copy-text="">Özeti Kopyala</button>
              <a class="btn btn-forest btn-sm btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk’ta Paylaş ↗</span></a>
            </div>
            <p id="brief-status" class="form-status" role="status" aria-live="polite"></p>
          </form>

          <div class="panel sticky-desktop-panel">
            <div class="eyebrow">CANLI BRIEF ÖNİZLEMESİ</div>
            <p style="font-size:0.88rem;margin-bottom:14px;">Bu statik sitede form bilgileri hiçbir üçüncü taraf sunucuya kaydedilmez; doğrudan sizin e-posta taslağınıza aktarılır veya Bionluk mesajına yapıştırmak için kopyalanır.</p>
            <div class="code-block" style="margin:0 0 16px;">
              <div class="code-head"><span>proje-brief.txt</span><span>Otomatik Güncellenir</span></div>
              <pre id="brief-preview" style="white-space:pre-wrap;"></pre>
            </div>
            <div style="display:grid;gap:10px;">
              <a id="brief-mailto" class="btn btn-accent" style="width:100%;" href="mailto:${SITE.author.email}">E-posta Uygulamasında Aç ↗</a>
              <a class="btn btn-forest btn-icon" style="width:100%;" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>Bionluk Üzerinden Sipariş Başlat ↗</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section wrap">
      <div class="prose prose-wide">
        <div class="eyebrow">WEB SİTESİ &amp; YAZILIM YAPTIRMA REHBERİ · SSS</div>
        <h2 style="margin-top:0;border:0;padding:0;">Site yaptırırken en sık sorulan sorular</h2>
        <div class="faq-list">
          ${faqs.map((f, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Web Sitesi Yaptır & Özel Yazılım (Site Yaptır / İş Ver) — Halit Güneş | HaKING',
    description:
      'Profesyonel, hızlı, mobil ve Google SEO uyumlu web sitesi yaptır! Halit Güneş (HaKING) ile kurumsal web sitesi, özel web uygulaması, yapay zekâ aracı, 3D WebGL vitrin veya tarayıcı eklentisi yaptırın. Bionluk (halitguns06) veya canlı brief aracıyla hemen teklif alın.',
    keywords:
      'web sitesi yaptır, site yaptır, site yaptırt, web sitesi yaptırmak istiyorum, kurumsal web sitesi yaptır, profesyonel web sitesi, özel yazılım yaptır, freelance web geliştirici, freelance yazılımcı, bionluk web sitesi, halitguns06, Halit Güneş site yaptır, HaKING proje yaptır, SEO uyumlu web sitesi',
    canonicalPath: 'proje-yaptir.html',
    activeNav: 'hire',
    ogImage: SITE.author.studioOg,
    secondaryOgImage: SITE.author.photoOg,
    ogImageAlt: 'Web Sitesi Yaptır & Özel Yazılım — Halit Güneş (HaKING) Freelance Geliştirme Stüdyosu',
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE.domain}/proje-yaptir.html#service`,
        name: 'Web Sitesi Yaptırma, Özel Web Uygulaması, Yapay Zekâ ve Tarayıcı Eklentisi Geliştirme',
        alternateName: ['Site Yaptır', 'Web Sitesi Yaptır', 'Özel Yazılım Geliştirme', 'Freelance Web Tasarım & Yazılım'],
        serviceType: 'Web Sitesi Tasarımı, Full-Stack Yazılım Geliştirme, Teknik SEO ve Yapay Zekâ Entegrasyonu',
        description:
          'Halit Güneş (HaKING) tarafından sunulan mobil uyumlu, yüksek hızlı, teknik SEO’lu kurumsal web sitesi, özel SaaS uygulaması, yapay zekâ arayüzü, Three.js 3D vitrin ve tarayıcı eklentisi geliştirme hizmetleri.',
        provider: { '@id': `${SITE.domain}/#person` },
        brand: { '@id': `${SITE.domain}/#organization` },
        areaServed: [
          { '@type': 'Country', name: 'Türkiye' },
          { '@type': 'City', name: 'İstanbul' },
        ],
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: `${SITE.domain}/proje-yaptir.html`,
          availableLanguage: ['Turkish', 'English'],
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'HaKING Web Sitesi ve Özel Yazılım Paketleri',
          itemListElement: packages.map((pkg, idx) => ({
            '@type': 'Offer',
            position: idx + 1,
            itemOffered: {
              '@type': 'Service',
              name: pkg.title,
              description: pkg.subtitle,
            },
          })),
        },
        url: `${SITE.domain}/proje-yaptir.html`,
        sameAs: SITE.author.bionluk,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });
}

export function renderContactPage() {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: 'İletişime Geç' },
  ];

  const channels = [
    { cls: 'social-github', icon: iconGitHub(20), name: 'GitHub', handle: 'github.com/HaKING06', desc: `${PROJECTS.length} açık kaynak depo & Issue`, href: SITE.author.github, me: true },
    { cls: 'social-gdev', icon: iconGoogleDev(20), name: 'Google Developer', handle: 'g.dev/halitgunes', desc: `${SITE.googleDevBadges.length} rozet · Premium & GDG Istanbul`, href: SITE.author.googleDev, me: true },
    { cls: 'social-youtube', icon: iconYouTube(20), name: 'YouTube', handle: 'youtube.com/@gunshalit', desc: 'Video ve geliştirme paylaşımları', href: SITE.author.youtube, me: false },
    { cls: 'social-discord', icon: iconDiscord(20), name: 'Discord', handle: 'Halit Güneş · HaKING', desc: 'Topluluk & hızlı geliştirici sohbeti', href: SITE.author.discord, me: false },
    { cls: 'social-steam', icon: iconSteam(20), name: 'Steam', handle: 'Steam Topluluk Profili', desc: 'CS2 & oyun ekosistemi profili', href: SITE.author.steam, me: false },
    { cls: 'social-vcard', icon: iconVCard(20), name: 'Dijital Kartvizit', handle: 'halit-gunes.vcf', desc: 'Tek tıkla telefon rehberine kaydet', href: SITE.author.vcard, download: 'Halit-Gunes-HaKING.vcf' },
  ];

  const bodyHtml = `
    <header class="page-intro contact-hero-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> İLETİŞİME GEÇ · ${esc(SITE.author.name)} (${esc(SITE.author.handle)})</div>
        <h1>Doğrudan ulaşın, <span class="hero-title-accent">fikrinizi konuşalım</span>.</h1>
        <p class="lead">Yeni bir web sitesi veya yazılım projesi yaptırmak, açık kaynak ürünler hakkında geri bildirim paylaşmak ya da profesyonel iş birliği kurmak için en uygun kanalı seçin. Tüm mesajlara doğrudan <strong>Halit Güneş</strong> yanıt verir.</p>
      </div>
    </header>

    <!-- Top 3 Flagship Direct Contact Action Cards -->
    <section class="section-tight wrap" aria-label="Öncelikli iletişim kanalları">
      <div class="contact-hub-grid">
        <article class="contact-hub-card contact-hub-email" data-spotlight data-reveal>
          <div class="contact-hub-top">
            <span class="tag tag-accent">DOĞRUDAN E-POSTA</span>
            <span class="live-pill mono" style="font-size:0.7rem;">Yanıt &lt; 24 Saat</span>
          </div>
          <h2>${SITE.author.email}</h2>
          <p>Proje teklifleri, kurumsal iş birlikleri, güvenlik bildirimleri ve teknik yazılar için birincil iletişim adresi.</p>
          <div class="actions" style="margin-top:auto;">
            <a class="btn btn-accent btn-sm" href="mailto:${SITE.author.email}">E-posta Gönder ↗</a>
            <button type="button" class="btn btn-secondary btn-sm" data-copy-text="${SITE.author.email}">Adresi Kopyala</button>
          </div>
        </article>

        <article class="contact-hub-card contact-hub-bionluk" data-spotlight data-reveal>
          <div class="contact-hub-top">
            <span class="tag tag-forest">FREELANCE &amp; SİPARİŞ</span>
            <span class="mono" style="font-size:0.72rem;color:var(--forest);">Güvenli Ödeme</span>
          </div>
          <h2 class="brand-heading">${iconBionluk(24)}<span>Bionluk</span></h2>
          <p>Web sitesi yaptırmak, mevcut sitenizi yeniletmek veya özel araç siparişi vermek için <strong>${SITE.author.bionlukDisplay}</strong>.</p>
          <div class="actions" style="margin-top:auto;">
            <a class="btn btn-forest btn-sm btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk’tan Yaz ↗</span></a>
            <a class="text-link" href="proje-yaptir.html" style="font-size:0.82rem;margin-left:auto;">Kapsam Hesapla →</a>
          </div>
        </article>

        <article class="contact-hub-card contact-hub-linkedin" data-spotlight data-reveal>
          <div class="contact-hub-top">
            <span class="tag">PROFESYONEL AĞ</span>
            <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">İstanbul, TR</span>
          </div>
          <h2 class="brand-heading social-linkedin">${iconLinkedIn(24)}<span>LinkedIn</span></h2>
          <p>Kariyer bağlantıları, staj / ekip iş birlikleri ve güncel mühendislik paylaşımları için <strong>${SITE.author.linkedinDisplay}</strong>.</p>
          <div class="actions" style="margin-top:auto;">
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>Bağlantı Kur ↗</span></a>
            <a class="text-link" href="hakkimda.html" style="font-size:0.82rem;margin-left:auto;">Özgeçmiş →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- Smart Interactive Contact Composer + Social Channel Bento -->
    <section class="section wrap">
      <div class="contact-main-split">
        <form class="panel contact-composer" id="contact-form" data-spotlight>
          <div class="eyebrow">AKILLI MESAJ OLUŞTURUCU · SIFIR İZLEYİCİ</div>
          <h2>Hızlıca Mesaj Hazırla</h2>
          <p style="font-size:0.89rem;margin-bottom:4px;">Konunu tek tıkla seç; mesajın cihazındaki e-posta uygulamasına hazır taslak olarak açılsın ya da panoya kopyalansın.</p>

          <div class="contact-topic-pills" role="group" aria-label="Hızlı konu seçimi">
            <button type="button" class="topic-pill is-active" data-contact-topic="Web Sitesi / Proje Yaptırma" data-contact-subj="Web Sitesi / Özel Yazılım Talebi">Web Sitesi Yaptır</button>
            <button type="button" class="topic-pill" data-contact-topic="Yapay Zekâ & Özel Yazılım" data-contact-subj="Yapay Zekâ / Özel Yazılım İş Birliği">AI &amp; Özel Yazılım</button>
            <button type="button" class="topic-pill" data-contact-topic="Açık Kaynak Geri Bildirimi" data-contact-subj="HaKING Açık Kaynak Geri Bildirimi">Açık Kaynak / Hata</button>
            <button type="button" class="topic-pill" data-contact-topic="Genel İletişim & İş Birliği" data-contact-subj="İletişim & İş Birliği">İş Birliği / Genel</button>
          </div>
          <input type="hidden" id="c-topic" name="topic" value="Web Sitesi / Proje Yaptırma">

          <div class="grid-2">
            <div class="form-row">
              <label for="c-name">Ad Soyad</label>
              <input id="c-name" name="name" type="text" autocomplete="name" placeholder="Adınız Soyadınız" required maxlength="100">
            </div>
            <div class="form-row">
              <label for="c-email">E-posta Adresi</label>
              <input id="c-email" name="email" type="email" autocomplete="email" placeholder="ornek@alanadi.com" required maxlength="180">
            </div>
          </div>

          <div class="form-row">
            <label for="c-subject">Konu Başlığı</label>
            <input id="c-subject" name="subject" type="text" value="Web Sitesi / Özel Yazılım Talebi" required maxlength="140">
          </div>

          <div class="form-row">
            <label for="c-message">Mesajınız</label>
            <textarea id="c-message" name="message" placeholder="Kısaca projenizden, hedeflerinizden veya iletmek istediğiniz konudan bahsedin..." required minlength="10" maxlength="4000"></textarea>
          </div>

          <div class="actions">
            <button type="submit" class="btn btn-accent">E-posta Taslağını Aç ↗</button>
            <button type="button" class="btn btn-secondary" id="contact-copy-btn">Mesajı Kopyala</button>
          </div>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
          <p style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;">Bu statik form sunucuya veri kaydetmez. Parola veya hassas anahtar paylaşmayın (<a href="gizlilik-politikasi.html">Gizlilik Politikası</a>).</p>
        </form>

        <div class="contact-side-col">
          <div class="panel">
            <div class="eyebrow">DİĞER RESMÎ KANALLAR &amp; KARTVİZİT</div>
            <h3 style="margin-bottom:14px;">Tüm doğrulanmış HaKING profilleri</h3>
            <div class="contact-channels-grid">
              ${channels
                .map(
                  (c) => `<a class="channel-card ${esc(c.cls)}" href="${esc(c.href)}"${c.download ? ` download="${esc(c.download)}"` : ` target="_blank" rel="noopener noreferrer${c.me ? ' me' : ''}"`}>
                    <span class="channel-icon">${c.icon}</span>
                    <span class="channel-copy">
                      <strong>${esc(c.name)}</strong>
                      <small class="mono">${esc(c.handle)}</small>
                      <span class="channel-desc">${esc(c.desc)}</span>
                    </span>
                  </a>`
                )
                .join('')}
            </div>
          </div>

          <div class="panel contact-hire-callout" data-spotlight>
            <div>
              <span class="tag tag-forest">WEB SİTESİ Mİ YAPTIRACAKSIN?</span>
              <h3 style="margin:10px 0 6px;font-size:1.2rem;">Önce 30 saniyede kapsam ve süre planla</h3>
              <p style="font-size:0.88rem;margin:0;color:var(--ink-muted);">Proje türünü ve istediğin özellikleri seçip otomatik brief çıkaran etkileşimli aracı kullan.</p>
            </div>
            <a class="btn btn-accent btn-sm" href="proje-yaptir.html#kapsam-hesapla" style="white-space:nowrap;">Kapsam Hesapla →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap grid-3">
        <div class="panel">
          <span class="tag tag-accent">HATA &amp; DÜZELTME</span>
          <h3 style="margin:10px 0 8px;">Açık Kaynak Hata Bildirimi</h3>
          <p style="font-size:0.9rem;">HaKING ürünlerinden birinde beklenmedik bir davranış görürseniz ilgili <a href="github.html">GitHub deposunda</a> Issue açmanız çözümün topluluğa da yansımasını sağlar.</p>
        </div>
        <div class="panel">
          <span class="tag tag-forest">GÜVENLİK</span>
          <h3 style="margin:10px 0 8px;">Sorumlu Güvenlik Bildirimi</h3>
          <p style="font-size:0.9rem;">Herhangi bir <code>*.haking.tr</code> servisinde güvenlik açığı bulursanız lütfen doğrudan <strong>${SITE.author.email}</strong> adresine veya <code>/.well-known/security.txt</code> kaydına yazın.</p>
        </div>
        <div class="panel">
          <span class="tag tag-ochre">YANIT &amp; GİZLİLİK</span>
          <h3 style="margin:10px 0 8px;">Doğrudan &amp; Şeffaf İletişim</h3>
          <p style="font-size:0.9rem;">Aracı ajans veya bot yok; tüm iletiler doğrudan Halit Güneş tarafından incelenir, üçüncü taraflarla paylaşılmaz ve genellikle 24 saat içinde yanıtlanır.</p>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'İletişime Geç — Halit Güneş | Web Sitesi, Bionluk, LinkedIn & E-posta | HaKING',
    description:
      'Halit Güneş (merhaba@haking.tr, bionluk.com/halitguns06, linkedin.com/in/halitgüneş06) ile web sitesi yaptırma, özel yazılım iş birliği, freelance projeler ve açık kaynak geri bildirimleri için doğrudan iletişime geçin.',
    keywords:
      'Halit Güneş iletişim, HaKING iletişim, merhaba@haking.tr, web sitesi yaptır iletişim, Bionluk halitguns06, LinkedIn halitgüneş06, yazılımcı iletişim',
    canonicalPath: 'iletisim.html',
    activeNav: 'contact',
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Halit Güneş — HaKING İletişim',
        url: `${SITE.domain}/iletisim.html`,
        inLanguage: 'tr-TR',
        mainEntity: { '@id': `${SITE.domain}/#person` },
      },
    ],
  });
}
