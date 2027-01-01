import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects } from '../data/en.mjs';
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

export function renderAboutPage(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const base = isEn ? '../' : '';

  const breadcrumbs = [
    { name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' },
    { name: isEn ? 'About Halit Gunes' : 'Halit Güneş Kimdir? (Hakkımda)' },
  ];

  const skillMatrix = isEn
    ? [
        { area: 'Native Desktop & Systems Engineering', tech: 'C++20, Win32 API, GDI+, Static-CRT Windows x64, Compiler Hardening, GitHub Provenance, SHA-256, Python 3.13 + Qt', level: 'Advanced', projects: 'Ritavo v1.4.0 (473 KB EXE), HaKING AI Desktop v0.4.0' },
        { area: 'Frontend, Visual Engine & Motion', tech: 'HTML5, Modern CSS (OKLCH, View Transitions API), ES2024 JS, TypeScript, React 19 + Vite 7, Astro 5, GSAP 3 + ScrollTrigger + Lenis, Web Animations API', level: 'Advanced', projects: 'TUVAL v21.0 (102 Blocks · 21 Inspectors), Ritavo Web v1.6.0, CS2 Studio v0.20.0, TO v0.6.1, CopyHex, UTRZONE v0.11.7' },
        { area: 'AI, On-Device ONNX & LLM Routing', tech: 'ONNX WebAssembly (MODNet FP16, U²-Net Lite) Web Worker, Gemini 3.8 Flash, Groq GPT-OSS-120B / Qwen 3.8, Prompt Engineering', level: 'Advanced', projects: 'TO Background Remover, HaKING AI v1.23.2, AI Desktop v0.4.0' },
        { area: 'Quantitative Algorithms, Edge & Databases', tech: 'Cloudflare Workers, D1 SQLite, KV & Durable Objects, Knapsack DP Optimization, Student-t Monte Carlo, Walk-Forward Backtesting, Neon PostgreSQL, Per-Response CSP Nonce', level: 'Advanced', projects: 'SPREAD v14.3.1 (/cashout + D1 Backtest), Ritavo D1/CSP, TUVAL Multi-Page /s/, VECTRA Keynote, TO Proxy' },
        { area: 'Backend, APIs & Real-Time Systems', tech: 'Python (FastAPI, Uvicorn, LibreOffice/FFmpeg Worker), Node.js 22 (Express, Socket.IO), WebRTC, SSE, Laravel 12', level: 'Advanced', projects: 'HaKING AI Backend, Haking Chat v2.0.2, TO Worker, UTRZONE API' },
        { area: '3D WebGL, Game Loops & Web Audio', tech: 'Three.js (PBR, GLB, InstancedMesh, Procedural Sky Shaders, RoomEnvironment, Reflector), Web Audio DynamicsCompressorNode, HTML5 Canvas', level: 'Advanced', projects: 'CS2 Studio 3D Spray Arena v3.0, VECTRA Gen-2 v2.1, HaKING 3D Vault v2.6.2, COSMIC v12, haking.tr 3D Map' },
        { area: 'Browser Extensions & Global SEO', tech: 'Manifest V3 (Chrome/Edge/Firefox/Safari), 25-Lang Static MPA (15,496 Pages · 29 Sitemaps · 2,195 Posters), Schema.org JSON-LD, Core Web Vitals, C#', level: 'Advanced', projects: 'CS2 Studio v0.20.0 (25 Langs), TUVAL v21.0 (4 Sitemaps), VOD Studio v2.0.7, CevirmenX v1.4.0, QR Scanner v1.1.4' },
      ]
    : [
        { area: 'Native Masaüstü & Sistem Yazılımı', tech: 'C++20, Win32 API, GDI+, Static-CRT Windows x64, Compiler Hardening, GitHub Provenance, SHA-256, Python 3.13 + Qt', level: 'İleri Seviye', projects: 'Ritavo v1.4.0 (473 KB EXE), HaKING AI Desktop v0.4.0' },
        { area: 'Frontend, Görsel Motor & Hareket', tech: 'HTML5, Modern CSS (OKLCH, View Transitions API), ES2024 JS, TypeScript, React 19 + Vite 7, Astro 5, GSAP 3 + ScrollTrigger + Lenis, Web Animations API', level: 'İleri Seviye', projects: 'TUVAL v21.0 (102 Blok · 21 Düzenleyici), Ritavo Web v1.6.0, CS2 Studio v0.20.0, TO v0.6.1, CopyHex, UTRZONE v0.11.7' },
        { area: 'Yapay Zekâ, ONNX & LLM Yönlendirme', tech: 'ONNX WebAssembly (MODNet FP16, U²-Net Lite) Web Worker, Gemini 3.8 Flash, Groq GPT-OSS-120B / Qwen 3.8, Prompt Engineering', level: 'İleri Seviye', projects: 'TO Arka Plan Kaldır, HaKING AI v1.23.2, AI Desktop v0.4.0' },
        { area: 'Nicel Algoritmalar, Edge & Veritabanı', tech: 'Cloudflare Workers, D1 SQLite, KV & Durable Objects, Knapsack DP Optimizasyonu, Student-t Monte Carlo, Walk-Forward Backtest, Neon PostgreSQL, Per-Response CSP Nonce', level: 'İleri Seviye', projects: 'SPREAD v14.3.1 (/cashout + D1 Backtest), Ritavo D1/CSP, TUVAL Çok Sayfalı /s/, VECTRA Sunum, TO Proxy' },
        { area: 'Backend, API & Gerçek Zamanlı', tech: 'Python (FastAPI, Uvicorn, LibreOffice/FFmpeg Worker), Node.js 22 (Express, Socket.IO), WebRTC, SSE, Laravel 12', level: 'İleri Seviye', projects: 'HaKING AI Backend, Haking Chat v2.0.2, TO Worker, UTRZONE API' },
        { area: '3D WebGL, Oyun Motoru & Ses', tech: 'Three.js (PBR, GLB, InstancedMesh, Procedural Sky Shaders, RoomEnvironment, Reflector), Web Audio DynamicsCompressorNode, HTML5 Canvas', level: 'İleri Seviye', projects: 'CS2 Studio 3D Spray Arena v3.0, VECTRA Gen-2 v2.1, HaKING 3D Vault v2.6.2, COSMIC v12, haking.tr 3D Harita' },
        { area: 'Tarayıcı Eklentileri & Küresel SEO', tech: 'Manifest V3 (Chrome/Edge/Firefox/Safari), 25 Dilli Statik MPA (15.496 Sayfa · 29 Sitemap · 2.195 Yerel Poster), Schema.org JSON-LD, Core Web Vitals, C#', level: 'İleri Seviye', projects: 'CS2 Studio v0.20.0 (25 Dil), TUVAL v21.0 (4 Sitemap), VOD Studio v2.0.7, ÇevirmenX v1.4.0, QR Scanner v1.1.4' },
      ];

  const timeline = isEn
    ? [
        { date: 'High School (Graduate)', title: 'Sehit Buyukelci Ismail Erez Vocational Technical High School — IT', desc: 'Built my software engineering foundation in C#, introductory Android development, algorithmic thinking, and graphic design.' },
        { date: '2025 · University Start', title: 'Istanbul Kultur University — Computer Programming & NotMatik', desc: 'Started Computer Programming at Istanbul Kultur University and shipped NotMatik and early web architectures.' },
        { date: 'Spring – Nov 2026', title: 'Browser Extensions, 3D WebGL, AI & Multi-Subdomain Ecosystem', desc: 'Shipped QR Scanner, CevirmenX, CopyHex (6,000+ colors), COSMIC v12.0 (60 space games), Haking Chat (Socket.IO + WebRTC), UTRZONE (React 19 + Neon), CSELL, TradeCalc, CSNAME, and HaKING 3D Vault.' },
        { date: 'December 2026', title: 'TO by HaKING v0.6.1, HaKING AI v1.23.2, VECTRA v2.1 & Google Dev Premium (24 Badges)', desc: 'Shipped 74-tool TO by HaKING with Web Worker MODNet FP16 ONNX AI, Durable Object mobile keynote control in VECTRA v2.1, VOD Studio v2.0.7, and earned 24 verified Google Developer badges & GDG Istanbul membership.' },
        { date: 'January 2027 (Current)', title: 'Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 Langs · 15,496 Pages), TUVAL v21.0 & SPREAD v14.3.1', desc: 'Expanded into native Windows systems programming with Ritavo (473 KB C++20/Win32 binary + Cloudflare D1 v1.6.0 web), scaled CS2 Studio to 25 languages & 3D Spray Arena v3.0, upgraded TUVAL to 102 blocks & 21 bespoke inspectors, and launched SPREAD V14 Knapsack DP + /cashout + D1 backtesting.' },
      ]
    : [
        { date: 'Lise Dönemi (Mezun)', title: 'Şehit Büyükelçi İsmail Erez MTAL — Bilişim Teknolojileri', desc: 'C# programlama, temel Android uygulama geliştirme, algoritma mantığı ve Adobe Photoshop üzerine sağlam bir teknik temel oluşturarak yazılım üretimine başladım.' },
        { date: '2025 · Üniversite Başlangıcı', title: 'İstanbul Kültür Üniversitesi Bilgisayar Programcılığı & NotMatik', desc: 'İstanbul Kültür Üniversitesi Bilgisayar Programcılığı bölümüne başladım. Üniversite derslerindeki not hesaplama ihtiyacından doğan NotMatik ve ilk kişisel portfolyo sürümleriyle modern web geliştirme ve SQL temellerini üretim projelerine taşıdım.' },
        { date: '2026 İlkbahar – Kasım', title: 'Tarayıcı Eklentileri, 3D WebGL, AI ve İlk Büyük Ürün Ağı', desc: 'QR Scanner, ÇevirmenX, 6.000+ renkli CopyHex, 60 oyunlu COSMIC v12.0, Socket.IO + WebRTC tabanlı Haking Chat v2.0.2, React/Neon UTRZONE, CSELL, TradeCalc, CSNAME ve 20 dilli 3D Müze vitrini HaKING Vault yayımlandı.' },
        { date: '2026 Aralık', title: 'TO by HaKING v0.6.1, HaKING AI v1.23.2, VECTRA v2.1 & Google Dev Premium (24 Rozet)', desc: 'Web Worker MODNet FP16 ONNX yapay zekâ kesimli 74 araçlı TO by HaKING (to.haking.tr), Durable Object mobil kumandalı VECTRA v2.1, VOD Studio v2.0.7 ve GDG Istanbul / Google Developer Program Premium (24 doğrulanmış rozet) dönemi.' },
        { date: '2027 Ocak (Güncel)', title: 'Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 Dil · 15.496 Sayfa), TUVAL v21.0 (102 Blok) & SPREAD v14.3.1', desc: '473 KB saf C++20/Win32 taşınabilir Windows otomatik tıklayıcı ve fare makro kaydedici Ritavo (v1.4.0 + Cloudflare D1/3D mekanik tuşlu Web v1.6.0) ile sistem yazılımı katmanı açıldı; CS2 Studio v0.20.0 25 dile ve 15.496 sayfaya (3D Spray Arena v3.0, Premier Map Veto 2027, 35 Utility Lineup, 149+ CVar, 2.195 yerel poster), TUVAL v21.0 102 bloğa ve 21 özel bileşen düzenleyicisine, SPREAD v14.3.1 ise 12 strateji profili, özel /cashout sayfası ve Cloudflare D1 walk-forward backtest motoruna yükseldi.' },
      ];

  const aboutFaqs = isEn
    ? [
        { q: 'Who is Halit Gunes and what does he build?', a: 'Halit Gunes (HaKING06 / halitguns06) is an Istanbul-based independent full-stack & systems software engineer and founder of haking.tr. He builds native C++20/Win32 desktop apps, zero-cloud web studios, on-device ONNX AI tools, 3D WebGL experiences, quantitative engines, and browser extensions.' },
        { q: 'What is Halit Gunes’s education background?', a: 'Graduate of Sehit Buyukelci Ismail Erez Vocational Technical High School (Information Technologies) and currently studying Computer Programming at Istanbul Kultur University.' },
        { q: 'How can I hire or collaborate with Halit Gunes?', a: 'Order securely via bionluk.com/halitguns06, connect on linkedin.com/in/halitgüneş06, configure scope on haking.tr/en/proje-yaptir.html, or email merhaba@haking.tr.' },
        { q: 'Where can I inspect Halit Gunes’s open-source code?', a: `All ${projects.length} major open-source products live at github.com/HaKING06 with live deployments indexed on haking.tr/en/projects.html.` },
      ]
    : [
        { q: 'Halit Güneş kimdir ve ne iş yapar?', a: 'Halit Güneş (HaKING06 / halitguns06), İstanbul’da yaşayan bağımsız full-stack ve sistem yazılım geliştiricisi, açık kaynak üreticisi ve haking.tr teknoloji yayınının kurucusudur. Native C++20/Win32 Windows araçları, web uygulamaları, yapay zekâ arayüzleri, 3D WebGL vitrinleri, tarayıcı eklentileri ve teknik SEO projeleri geliştirir.' },
        { q: 'Halit Güneş hangi liseden mezun ve hangi üniversitede okuyor?', a: 'Lise eğitimini Şehit Büyükelçi İsmail Erez Mesleki ve Teknik Anadolu Lisesi Bilişim Teknolojileri alanında tamamlamıştır. Şu anda İstanbul Kültür Üniversitesi Bilgisayar Programcılığı bölümünde eğitimine devam etmektedir.' },
        { q: 'Halit Güneş’e freelance proje veya iş teklifi nasıl iletilir?', a: 'Güvenli freelance sipariş için bionluk.com/halitguns06 profilini kullanabilir, profesyonel ağ için linkedin.com/in/halitgüneş06 üzerinden bağlantı kurabilir veya haking.tr/proje-yaptir.html ile doğrudan merhaba@haking.tr adresine proje brief’i gönderebilirsiniz.' },
        { q: 'Halit Güneş’in açık kaynak projelerine nereden ulaşabilirim?', a: `Tüm ${projects.length} büyük açık kaynak ürünün kaynak kodlarına github.com/HaKING06 üzerinden, çalışan canlı sürümlerine ise haking.tr/projects.html sayfasından tek tıkla ulaşabilirsiniz.` },
      ];

  const bodyHtml = `
    <header class="page-intro about-hero-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="about-hero-grid">
          <div class="about-hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${isEn ? 'ABOUT HALIT GUNES · FULL-STACK & SYSTEMS ENGINEER' : 'HALİT GÜNEŞ KİMDİR? · FULL-STACK & SİSTEM GELİŞTİRİCİ'}</div>
            <h1>${isEn ? 'Hi, I’m <span class="hero-title-accent">Halit Gunes</span>.' : 'Merhaba, ben <span class="hero-title-accent">Halit Güneş</span>.'}</h1>
            <p class="lead">${
              isEn
                ? `<strong>Istanbul Kultur University Computer Programming</strong> student, <strong>Google Developer Program Premium</strong> member, creator of <strong>${projects.length} open-source products</strong>, and founder of <strong>haking.tr</strong>.`
                : `<strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> öğrencisi, <strong>Şehit Büyükelçi İsmail Erez MTAL</strong> mezunu, <strong>${projects.length} açık kaynak ürünün</strong> geliştiricisi ve <strong>haking.tr</strong> kurucusu.`
            }</p>
            <div class="spec-pills-row" style="margin-top:16px;">
              <span class="spec-pill mono">@HaKING06 · @halitguns06</span>
              <span class="spec-pill mono">Google Dev Premium · ${site.googleDevBadges.length} ${isEn ? 'Badges' : 'Rozet'}</span>
              <span class="spec-pill mono">GDG Istanbul Member</span>
              <span class="spec-pill mono">${projects.length} ${isEn ? 'Open-Source Projects' : 'Açık Kaynak Proje'}</span>
            </div>
            <div class="actions" style="margin-top:22px;">
              <a class="btn btn-accent btn-magnetic btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${isEn ? 'Hire on Bionluk ↗' : 'Bionluk’ta İş Ver ↗'}</span></a>
              <a class="btn btn-forest btn-magnetic btn-icon" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(16)}<span>${isEn ? 'LinkedIn Profile ↗' : 'LinkedIn Profilim ↗'}</span></a>
              <a class="btn btn-secondary btn-icon social-btn-gdev" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(16)}<span>Google Dev (g.dev) ↗</span></a>
              <a class="btn btn-secondary btn-icon social-btn-github" href="${site.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(16)}<span>GitHub ↗</span></a>
            </div>
          </div>

          <div class="about-holo-col">
            ${renderHoloPass({ eager: true, lang })}
          </div>
        </div>
      </div>
    </header>

    <section class="section wrap">
      <div class="grid-2" style="align-items:start;">
        <div class="prose">
          <h2>${isEn ? 'Who I am — turning engineering depth into shipped products' : 'Ben kimim? Öğrenmeyi çalışan ürüne dönüştürmek'}</h2>
          <p>${
            isEn
              ? 'I’m <strong>Halit Gunes</strong> (<code>HaKING06</code> on GitHub, <code>halitguns06</code> on Bionluk), based in Istanbul. I started building software in vocational IT high school with C# and Android fundamentals, and while pursuing my Computer Programming degree at <strong>Istanbul Kultur University</strong> I ship real, zero-bloat products people use every day.'
              : 'Ben <strong>Halit Güneş</strong> (GitHub’da <code>HaKING06</code>, Bionluk’ta <code>halitguns06</code>). İstanbul’da yaşıyorum. Yazılım dünyasına lise yıllarımda <strong>Şehit Büyükelçi İsmail Erez MTAL Bilişim Teknolojileri</strong> bölümünde C#, Android uygulama geliştirme ve tasarım temelleriyle adım attım. Bugün <strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> bölümünde akademik eğitimimi sürdürürken, öğrendiğim her mühendislik kavramını insanların gerçek hayatta açıp kullanabileceği canlı web ve masaüstü ürünlerine dönüştürüyorum.'
          }</p>
          <p>${
            isEn
              ? 'Every product under <strong>HaKING (haking.tr)</strong> follows three core principles: <strong>high execution speed without bloat</strong>, <strong>local-first privacy whenever possible</strong>, and <strong>transparent open-source architecture</strong>.'
              : '<strong>HaKING (haking.tr)</strong> çatısı altında geliştirdiğim her projede üç temel disipline bağlı kalıyorum: <strong>gereksiz karmaşıklıktan kaçınan yüksek performans</strong>, <strong>kullanıcı verisini mümkün olduğunca cihazda tutan yerel öncelikli gizlilik (Local-First)</strong> ve <strong>mimari kararları açık kaynak kod + dürüst teknik dokümantasyonla paylaşmak</strong>.'
          }</p>

          <h2>${isEn ? 'What I build across desktop, web, AI & 3D' : 'Ne iş yaparım? Hangi alanlarda ürün üretiyorum?'}</h2>
          <p>${
            isEn
              ? 'My portfolio spans a 473 KB native C++20/Win32 Windows auto clicker & mouse macro recorder (<a href="proje-ritavo.html">Ritavo v1.4.0 · Web v1.6.0</a>), a 25-language 15,496-page CS2 competitive suite with 3D Spray Arena v3.0 &amp; Map Veto 2027 (<a href="proje-cs2studio.html">CS2 Studio v0.20.0</a>), a 102-block zero-cloud visual web studio with 21 bespoke inspectors (<a href="proje-tuval.html">TUVAL v21.0</a>), a 12-strategy quantitative CS2 arbitrage &amp; D1 backtesting terminal (<a href="proje-spread.html">SPREAD v14.3.1</a>), a 74-tool converter with on-device MODNet FP16 ONNX AI (<a href="proje-to.html">TO by HaKING v0.6.1</a>), a multi-LLM coding assistant (<a href="proje-haking-ai.html">HaKING AI v1.23.2</a>), a phone-controlled 3D autonomous city keynote (<a href="proje-vectra.html">VECTRA Gen-2 v2.1</a>), Kick VOD browser extension (<a href="proje-vod-studio.html">VOD Studio v2.0.7</a>), 60-game arcade portal (<a href="proje-cosmic.html">COSMIC v12.0</a>), and OKLCH color studio (<a href="proje-copyhex.html">CopyHex</a>).'
              : 'Portfolyomda 473 KB saf C++20/Win32 taşınabilir Windows otomatik tıklayıcı ve fare makro kaydedici (<a href="proje-ritavo.html">Ritavo v1.4.0 · Web v1.6.0</a>), 25 dilde 15.496 sayfalık 3D Spray Arena v3.0 &amp; Map Veto 2027 destekli rekabetçi CS2 paketi (<a href="proje-cs2studio.html">CS2 Studio v0.20.0</a>), 102 bloklu ve 21 özel düzenleyicili sıfır bulut görsel web stüdyosu (<a href="proje-tuval.html">TUVAL v21.0</a>), 12 stratejili Knapsack DP &amp; Cloudflare D1 backtestli nicel arbitraj platformu (<a href="proje-spread.html">SPREAD v14.3.1</a>), 74 araçlı evrensel dosya dönüştürücü + MODNet FP16 ONNX AI arka plan silici (<a href="proje-to.html">TO by HaKING v0.6.1</a>), Gemini 3.8 Flash / Groq yazılım asistanı (<a href="proje-haking-ai.html">HaKING AI v1.23.2</a>), mobil kumandalı 3D otonom şehir lansmanı (<a href="proje-vectra.html">VECTRA Gen-2 v2.1</a>), Kick VOD eklentisi (<a href="proje-vod-studio.html">VOD Studio v2.0.7</a>), 60 oyunlu arcade portalı (<a href="proje-cosmic.html">COSMIC v12.0</a>), OKLCH renk stüdyosu (<a href="proje-copyhex.html">CopyHex</a>) ve çevrimdışı öğrenci/verimlilik araçları yer alır.'
          }</p>
          <p>${
            isEn
              ? `Alongside open-source releases, I build bespoke corporate/portfolio websites, custom SaaS tools, AI integrations, browser extensions, and technical SEO upgrades via <a href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk</a> and <a href="proje-yaptir.html">haking.tr/en/proje-yaptir.html</a>.`
              : `Bireysel açık kaynak çalışmalarımın yanı sıra <a href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk</a> ve <a href="proje-yaptir.html">haking.tr/proje-yaptir.html</a> üzerinden modern kurumsal/portfolyo web siteleri, özel SaaS/hesaplayıcı web uygulamaları, AI entegrasyonları, Chrome/Edge/Firefox uzantıları ve teknik SEO/hız dönüşümü hizmetleri sunuyorum.`
          }</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="panel" data-spotlight>
            <div class="eyebrow">${isEn ? 'HALIT GUNES · OFFICIAL PROFILE CARD' : 'HALİT GÜNEŞ · RESMÎ KİMLİK KARTI'}</div>
            <div class="table-scroll" style="margin:0;">
              <table>
                <tbody>
                  <tr><th>${isEn ? 'Full Name' : 'Ad Soyad'}</th><td><strong>${esc(site.author.name)}</strong></td></tr>
                  <tr><th>${isEn ? 'Handles' : 'Kullanıcı Adları'}</th><td class="mono">HaKING06 · halitguns06</td></tr>
                  <tr><th>${isEn ? 'Role' : 'Ünvan'}</th><td>${esc(site.author.role)}</td></tr>
                  <tr><th>${isEn ? 'University' : 'Üniversite'}</th><td>${esc(site.author.education)}</td></tr>
                  <tr><th>${isEn ? 'High School' : 'Lise (Mezun)'}</th><td>${esc(site.author.highSchool)}</td></tr>
                  <tr><th>${isEn ? 'Location' : 'Konum'}</th><td>${esc(site.author.city)}</td></tr>
                  <tr><th>${isEn ? 'Email' : 'E-posta'}</th><td><a href="mailto:${site.author.email}">${site.author.email}</a></td></tr>
                  <tr><th>LinkedIn</th><td><a href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${site.author.linkedinDisplay} ↗</a></td></tr>
                  <tr><th>Google Dev</th><td><a href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${site.author.googleDevDisplay} (${site.googleDevBadges.length} ${isEn ? 'Badges' : 'Rozet'}) ↗</a></td></tr>
                  <tr><th>Bionluk</th><td><a href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${site.author.bionlukDisplay} ↗</a></td></tr>
                  <tr><th>GitHub</th><td><a href="${site.author.github}" target="_blank" rel="noopener noreferrer me">github.com/HaKING06 ↗</a></td></tr>
                  <tr><th>${isEn ? 'Live Ecosystem' : 'Canlı Ekosistem'}</th><td>${projects.length} ${isEn ? 'products' : 'ürün'} · ${LIVE_SERVICES_COUNT} ${isEn ? 'live' : 'aktif'} <code>*.haking.tr</code></td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="panel">
            <div class="eyebrow">${isEn ? 'VERIFIED PROFILES & CHANNELS' : 'DOĞRULANMIŞ PROFİLLER & İŞ KANALLARI'}</div>
            <div class="social-pills">
              <a class="social-pill social-gdev" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(15)}<span>Google Dev (g.dev)</span></a>
              <a class="social-pill social-bionluk" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk</span></a>
              <a class="social-pill social-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn</span></a>
              <a class="social-pill social-github" href="${site.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub</span></a>
              <a class="social-pill social-youtube" href="${site.author.youtube}" target="_blank" rel="noopener noreferrer">${iconYouTube(15)}<span>YouTube</span></a>
              <a class="social-pill social-steam" href="${site.author.steam}" target="_blank" rel="noopener noreferrer">${iconSteam(15)}<span>Steam</span></a>
              <a class="social-pill social-discord" href="${site.author.discord}" target="_blank" rel="noopener noreferrer">${iconDiscord(15)}<span>Discord</span></a>
              <a class="social-pill social-coffee" href="${site.author.support}" target="_blank" rel="noopener noreferrer">${iconCoffee(15)}<span>Buy Me a Coffee</span></a>
              <a class="social-pill" href="${base}${site.author.vcard}" download="Halit-Gunes-HaKING.vcf">${iconVCard(15)}<span>vCard (.vcf)</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Verified Google Developer Program Profile & 24 Badges Showcase -->
    <section class="section wrap" id="google-developer" aria-labelledby="gdev-heading">
      <div class="gdev-showcase" data-gdev-showcase data-reveal>
        <div class="gdev-banner" data-spotlight>
          <div class="gdev-banner-copy">
            <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> GOOGLE DEVELOPER PROGRAM · G.DEV/HALITGUNES</div>
            <h2 id="gdev-heading">${isEn ? `Google Developer Profile &amp; ${site.googleDevBadges.length} Verified Badges` : `Google Developer Profili &amp; ${site.googleDevBadges.length} Doğrulanmış Rozet`}</h2>
            <p>${
              isEn
                ? 'Official Google badges earned as a <strong>Google Developer Program Premium Tier</strong>, <strong>GDG Istanbul</strong>, and <strong>Google Cloud &amp; NVIDIA Community</strong> member across Gemini AI Agents, NVIDIA NIM / GPU inference, TensorFlow, Core Web Vitals, and Firebase.'
                : '<strong>Google Developer Program Premium Tier</strong> üyesi, <strong>GDG Istanbul</strong> ve <strong>Google Cloud &amp; NVIDIA</strong> topluluğu geliştiricisi olarak; Gemini AI ajanları, NVIDIA NIM / GPU çıkarımı, TensorFlow, Core Web Vitals ve Firebase öğrenme yolları kapsamında kazanılan resmî Google rozetleri.'
            }</p>
            <div class="gdev-tier-pills">
              <span class="gdev-tier-chip"><span class="gdev-dot gdev-dot-blue"></span>Google Developer Program Premium</span>
              <span class="gdev-tier-chip"><span class="gdev-dot gdev-dot-green"></span>GDG Istanbul Member</span>
              <span class="gdev-tier-chip"><span class="gdev-dot gdev-dot-yellow"></span>Google Cloud &amp; NVIDIA Community</span>
            </div>
          </div>
          <div class="gdev-banner-side">
            <div class="gdev-stat-box">
              <strong class="mono">${site.googleDevBadges.length}</strong>
              <span>${isEn ? 'Verified Google Badges' : 'Doğrulanmış Google Rozeti'}</span>
              <small class="mono">${isEn ? 'Member since Oct 4, 2026' : 'Üyelik: 4 Ekim 2026’dan beri'}</small>
            </div>
            <a class="btn btn-accent btn-icon" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(16)}<span>g.dev/halitgunes ↗</span></a>
          </div>
        </div>

        <div class="gdev-controls">
          <div class="filter-pills mobile-pill-scroll" role="tablist" aria-label="${isEn ? 'Google Developer badge categories' : 'Google Developer rozet kategorileri'}">
            <button type="button" class="filter-pill is-active" data-gdev-filter="featured" aria-selected="true">${isEn ? 'Featured (8)' : 'Öne Çıkanlar (8)'}</button>
            <button type="button" class="filter-pill" data-gdev-filter="all" aria-selected="false">${isEn ? `All Badges (${site.googleDevBadges.length})` : `Tüm Rozetler (${site.googleDevBadges.length})`}</button>
            <button type="button" class="filter-pill" data-gdev-filter="ai" aria-selected="false">${isEn ? 'AI & GPU' : 'Yapay Zekâ & GPU'} (${site.googleDevBadges.filter((b) => b.category === 'ai').length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="web" aria-selected="false">Web &amp; Firebase (${site.googleDevBadges.filter((b) => b.category === 'web').length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="program" aria-selected="false">${isEn ? 'Program & Community' : 'Program & Topluluk'} (${site.googleDevBadges.filter((b) => b.category === 'program').length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="learning" aria-selected="false">${isEn ? 'Learning' : 'Eğitim'} (${site.googleDevBadges.filter((b) => b.category === 'learning').length})</button>
          </div>
          <span class="mono gdev-count" data-gdev-count>${isEn ? `Showing 8 / ${site.googleDevBadges.length} badges` : `8 / ${site.googleDevBadges.length} rozet gösteriliyor`}</span>
        </div>

        <div class="gdev-badge-grid" data-gdev-grid>
          ${site.googleDevBadges
            .map(
              (b) => `<a class="gdev-badge-card" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer" data-gdev-card data-gdev-cat="${esc(b.category)}" data-gdev-featured="${b.featured ? 'true' : 'false'}"${b.featured ? '' : ' hidden'}>
                <div class="gdev-badge-head">
                  <div class="gdev-badge-icon-wrap">
                    <img src="${base}${b.image}?v=${site.assetVersion}" alt="${esc(b.title)} — Halit Gunes Google Developer Badge" width="56" height="56" loading="lazy">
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
          <button type="button" class="btn btn-secondary btn-sm" data-gdev-toggle-all>${isEn ? `Show All ${site.googleDevBadges.length} Badges ↓` : `Tüm ${site.googleDevBadges.length} Rozeti Göster ↓`}</button>
          <a class="text-link" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me" style="font-size:0.86rem;">${isEn ? 'Verify on Official Google Developer Profile (g.dev/halitgunes) ↗' : 'Resmî Google Developer Profilinde Doğrula (g.dev/halitgunes) ↗'}</a>
        </div>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${isEn ? 'HALIT GUNES · FEATURED PRODUCT POSTERS' : 'HALİT GÜNEŞ · ÖNE ÇIKAN ÜRÜN AFİŞLERİ & GÖRSEL PORTFOLYO'}</div>
            <h2>${isEn ? 'Flagship product visual portfolio' : 'Yayındaki amiral ürünlerin tanıtım afişleri'}</h2>
            <p>${isEn ? 'Official showcase posters and live deployment links from the HaKING ecosystem.' : '<strong>Halit Güneş (HaKING)</strong> imzalı en yeni açık kaynak projelerin resmî tanıtım afişleri ve canlı servis bağlantıları.'}</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="projects.html">${isEn ? `All ${projects.length} Projects →` : `Tüm ${projects.length} Proje →`}</a>
        </div>
        <div class="poster-gallery-grid mobile-snap-row">
          ${site.posters
            .slice(0, 6)
            .map(
              (poster) => `<article class="poster-card poster-tone-${esc(poster.tone)}" data-spotlight data-reveal>
                <a class="poster-media" href="${poster.href}" aria-label="${esc(poster.title)}">
                  <img src="${base}${poster.image}?v=${site.assetVersion}" alt="${esc(poster.alt)}" width="1200" height="675" loading="lazy">
                </a>
                <div class="poster-body">
                  <span class="tag tag-${esc(poster.tone)} poster-meta-tag">${esc(poster.badge)}</span>
                  <h3><a href="${poster.href}">${esc(poster.title)}</a></h3>
                  <p>${esc(poster.subtitle)}</p>
                  <div class="poster-actions">
                    <a class="btn btn-sm ${poster.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(poster.liveUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Open Live ↗' : 'Canlı Aç ↗'}</a>
                    <a class="text-link" href="${poster.href}" style="font-size:0.83rem;margin-left:auto;">${isEn ? 'Inspect →' : 'İncele →'}</a>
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
          <div class="eyebrow">${isEn ? 'TECHNICAL COMPETENCY & PROOF MATRIX' : 'TEKNİK YETKİNLİK VE SEVİYE MATRİSİ'}</div>
          <h2>${isEn ? 'Technologies, proficiency tiers & live proof projects' : 'Kullandığım teknolojiler, yetkinlik seviyeleri ve kanıt projeler'}</h2>
        </div>
      </div>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>${isEn ? 'Engineering Layer' : 'Uzmanlık Katmanı'}</th>
              <th>${isEn ? 'Technologies & Tooling' : 'Teknolojiler & Araçlar'}</th>
              <th>${isEn ? 'Level' : 'Seviye'}</th>
              <th>${isEn ? 'Live Proof Projects' : 'Canlı Referans Projeler'}</th>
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
    </section>

    <section class="section wrap">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${isEn ? 'EDUCATION & SHIPPING TIMELINE' : 'EĞİTİM & ÜRETİM KRONOLOJİSİ'}</div>
          <h2>${isEn ? `Journey to a ${projects.length}-product open-source ecosystem` : `Liseden ${projects.length} projelik açık kaynak ekosistemine yolculuk`}</h2>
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
        <h2>${isEn ? 'Frequently Asked Questions About Halit Gunes' : 'Halit Güneş Hakkında Sıkça Sorulan Sorular'}</h2>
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
          <div class="eyebrow">${isEn ? 'LET’S BUILD TOGETHER' : 'BİRLİKTE ÇALIŞALIM'}</div>
          <h2>${isEn ? 'Planning a custom web app, AI tool, or freelance build?' : 'Özel bir web uygulaması, AI aracı veya freelance iş birliği mi planlıyorsun?'}</h2>
          <p>${isEn ? 'Draft your project scope directly or launch a protected order on Bionluk.' : 'Proje brief’ini doğrudan oluşturabilir veya Bionluk üzerinden güvenli sipariş başlatabilirsin.'}</p>
        </div>
        <div class="actions">
          <a class="btn" href="proje-yaptir.html">${isEn ? 'Build Project Brief →' : "Proje Brief'i Oluştur →"}</a>
          <a class="btn btn-forest btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">${iconBionluk(16)}<span>${isEn ? 'Bionluk Profile ↗' : 'Bionluk Profili ↗'}</span></a>
          <a class="btn btn-secondary btn-icon social-btn-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer">${iconLinkedIn(16)}<span>LinkedIn ↗</span></a>
          <a class="btn btn-secondary btn-icon social-btn-github" href="${site.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(16)}<span>GitHub ↗</span></a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: isEn
      ? 'About Halit Gunes | Software Engineer, Google Dev (24 Badges) & HaKING06'
      : 'Halit Güneş Kimdir? | Yazılım Geliştirici & HaKING06 Özgeçmişi',
    description: isEn
      ? `About Halit Gunes (HaKING / HaKING06 / halitguns06): Istanbul Kultur University Computer Programming student, Google Developer Program Premium (24 badges), creator of Ritavo (C++20), CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1 & ${projects.length} open-source products.`
      : `Halit Güneş (HaKING / HaKING06 / halitguns06) kimdir? İstanbul Kültür Üniversitesi Bilgisayar Programcılığı öğrencisi, Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok), SPREAD v14.3.1, TO v0.6.1 ve HaKING AI dahil ${projects.length} açık kaynak projenin geliştiricisi. Özgeçmiş, Google Dev 24 rozet, LinkedIn, Bionluk ve GitHub.`,
    canonicalPath: isEn ? 'en/hakkimda.html' : 'hakkimda.html',
    trPath: 'hakkimda.html',
    enPath: 'en/hakkimda.html',
    activeNav: 'about',
    ogType: 'profile',
    ogImage: site.author.photoOg,
    secondaryOgImage: site.author.photoJpg,
    ogImageAlt: site.author.photoAlt,
    extraHead: `<link rel="image_src" href="${site.domain}/${site.author.photoJpg}">
  <meta property="profile:first_name" content="Halit">
  <meta property="profile:last_name" content="Güneş">
  <meta property="profile:username" content="HaKING06">`,
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': `${site.domain}/${isEn ? 'en/' : ''}hakkimda.html#profile`,
        isPartOf: { '@id': `${site.domain}/#website` },
        name: isEn ? 'Halit Gunes — Software Engineer & Founder of HaKING' : 'Halit Güneş Kimdir? — Yazılım Geliştirici & HaKING Kurucusu',
        url: `${site.domain}/${isEn ? 'en/' : ''}hakkimda.html`,
        dateModified: site.buildDate,
        inLanguage: isEn ? 'en-US' : 'tr-TR',
        primaryImageOfPage: { '@id': `${site.domain}/#halit-gunes-photo` },
        mainEntity: { '@id': `${site.domain}/#person` },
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

export function renderGitHubPage(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const projects = getProjects(lang);

  const breadcrumbs = [
    { name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' },
    { name: isEn ? `GitHub Portfolio (HaKING06 · ${projects.length} Products)` : `GitHub Sayfam (HaKING06 · ${projects.length} Ürün)` },
  ];

  const langCounts = {};
  projects.forEach((p) => {
    const mainLang = p.language.split('/')[0].trim();
    langCounts[mainLang] = (langCounts[mainLang] || 0) + 1;
  });

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${isEn ? 'OPEN-SOURCE ECOSYSTEM · GITHUB.COM/HAKING06' : 'AÇIK KAYNAK EKOSİSTEMİ · GITHUB.COM/HAKING06'}</div>
        <h1>${isEn ? `Halit Gunes GitHub Profile &amp; ${projects.length} Open-Source Products.` : `Halit Güneş GitHub Profili ve ${projects.length} Açık Kaynak Ürün.`}</h1>
        <p class="lead">${
          isEn
            ? `Every flagship HaKING product is published transparently under <strong>github.com/HaKING06</strong>. Explore all <strong>${projects.length} repositories</strong>, paired backend repos, latest versions, and live deployments below.`
            : `HaKING projelerinin kaynak kodları <strong>github.com/HaKING06</strong> altında açık kaynak olarak yayımlanır. Aşağıda tüm <strong>${projects.length} büyük ürün deposunu</strong>, eşlik eden backend repolarını, güncel sürümlerini ve canlı dağıtım adreslerini inceleyebilirsiniz.`
        }</p>
        <div class="actions" style="margin-top:20px;">
          <a class="btn btn-accent btn-magnetic btn-icon" href="${site.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(16)}<span>${isEn ? 'Open github.com/HaKING06 ↗' : 'github.com/HaKING06 Profilini Aç ↗'}</span></a>
          <button type="button" class="btn btn-secondary" id="gh-live-refresh">${isEn ? 'Verify Live via GitHub API' : 'GitHub API ile Canlı Doğrula'}</button>
          <a class="btn btn-secondary" href="projects.html">${isEn ? 'Visual Project Catalog →' : 'Görsel Proje Kataloğu →'}</a>
        </div>
        <p id="gh-live-status" class="mono" style="margin-top:12px;font-size:0.8rem;color:var(--forest);" role="status" aria-live="polite">${
          isEn
            ? `Showing verified bundled repository data (${site.buildDateDisplay}). Click above to fetch live GitHub API stats.`
            : `Gömülü doğrulanmış depo verileri gösteriliyor (${site.buildDateDisplay}). Üstteki düğmeyle canlı GitHub API verisini çekebilirsiniz.`
        }</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="grid-4" style="margin-bottom:32px;">
        <div class="panel" data-spotlight>
          <span class="tag tag-accent">${isEn ? 'PUBLIC PRODUCTS' : 'PUBLIC ÜRÜN'}</span>
          <div class="metric-val" style="margin-top:8px;">${projects.length}</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">${isEn ? 'Flagship open-source apps & tools' : 'Büyük açık kaynak uygulama & platform'}</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag tag-forest">${isEn ? 'LIVE SERVICES' : 'CANLI SERVİS'}</span>
          <div class="metric-val" style="margin-top:8px;">${LIVE_SERVICES_COUNT}</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">${isEn ? 'Active *.haking.tr subdomains' : 'Aktif *.haking.tr alt alan adı'}</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag tag-ochre">BACKEND + CI/CD</span>
          <div class="metric-val" style="margin-top:8px;">3 API</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">FastAPI, Socket.IO, Express + Actions</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag">${isEn ? 'LICENSE' : 'LİSANS'}</span>
          <div class="metric-val" style="margin-top:8px;">MIT</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">${isEn ? 'Auditable, transparent & permissive' : 'İncelenebilir, şeffaf ve topluluğa açık'}</p>
        </div>
      </div>

      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${isEn ? 'PUBLIC REPOSITORY MATRIX' : 'PUBLIC DEPO TABLOSU'}</div>
          <h2>${isEn ? `${projects.length} Active Open-Source Repositories (+ Backend Repos)` : `${projects.length} Büyük Public GitHub Ürünü (+ Backend Depoları)`}</h2>
        </div>
      </div>

      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>${isEn ? 'Repository / Product' : 'Depo / Ürün'}</th>
              <th>${isEn ? 'Version' : 'Sürüm'}</th>
              <th>${isEn ? 'Tier & Language' : 'Seviye & Dil'}</th>
              <th>${isEn ? 'Updated' : 'Son Güncelleme'}</th>
              <th>${isEn ? 'Stars' : 'Yıldız'}</th>
              <th>${isEn ? 'Links' : 'Bağlantılar'}</th>
            </tr>
          </thead>
          <tbody>
            ${projects
              .map(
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
                  ${p.liveUrl ? ` · <a class="text-link" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Live ↗' : 'Canlı ↗'}</a>` : ''}
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap grid-2">
        <div class="panel">
          <div class="eyebrow">${isEn ? 'LANGUAGE & TECH BREAKDOWN' : 'DİL VE TEKNOLOJİ DAĞILIMI'}</div>
          <h3>${isEn ? 'Primary languages & companion repositories' : 'Öne çıkan teknolojiler ve yardımcı depolar'}</h3>
          <div class="chips" style="margin-top:12px;">
            ${Object.entries(langCounts)
              .map(([k, v]) => `<span class="tag">${esc(k)} (${v})</span>`)
              .join('')}
          </div>
          <p style="margin-top:14px;font-size:0.92rem;">${
            isEn
              ? 'Alongside flagship apps, companion repos such as <code>haking-asistan-backend</code> (FastAPI), <code>chat-backend</code> (Socket.IO), <code>UnlockTR-Backend</code> (Express/Neon), academic <code>Laravel 12</code> patterns, and <code>ZenMode</code> are openly maintained.'
              : 'Ana ürünlerin yanında <code>haking-asistan-backend</code> (FastAPI), <code>chat-backend</code> (Socket.IO), <code>UnlockTR-Backend</code> (Express/Neon), akademik <code>Laravel 12</code> tasarım desenleri ve <code>ZenMode</code> gibi yardımcı depolar da GitHub profilinde açık olarak yer alır.'
          }</p>
        </div>
        <div class="panel">
          <div class="eyebrow">${isEn ? 'CONTRIBUTION & SECURITY' : 'KATKI & GÜVENLİK BİLDİRİMİ'}</div>
          <h3>${isEn ? 'Issue reporting & responsible disclosure' : 'Hata bildirimi ve Pull Request ilkeleri'}</h3>
          <p style="font-size:0.92rem;">${
            isEn
              ? `Flagship repositories ship with <code>README.md</code>, <code>CHANGELOG.md</code>, and <code>SECURITY.md</code>. Open a GitHub Issue for bugs or email <a href="mailto:${site.author.email}">${site.author.email}</a> directly for security disclosures.`
              : `Büyük depolarda <code>README.md</code>, <code>CHANGELOG.md</code> ve <code>SECURITY.md</code> belgeleri bulunur. Hata bildirimi için ilgili depoda Issue açabilir, güvenlik bildirimi için doğrudan <a href="mailto:${site.author.email}">${site.author.email}</a> adresine yazabilirsiniz.`
          }</p>
          <div class="actions" style="margin-top:14px;">
            <a class="btn btn-sm btn-icon" href="${site.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(15)}<span>${isEn ? 'Follow on GitHub ↗' : "GitHub'da Takip Et ↗"}</span></a>
            <a class="btn btn-forest btn-sm btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">${iconBionluk(15)}<span>Bionluk ↗</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer">${iconLinkedIn(15)}<span>LinkedIn ↗</span></a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: isEn
      ? `GitHub Portfolio (HaKING06) — ${projects.length} Open-Source Projects | Halit Gunes`
      : `GitHub Sayfam (HaKING06) — ${projects.length} Public Açık Kaynak Proje | Halit Güneş`,
    description: isEn
      ? `Halit Gunes (github.com/HaKING06) open-source profile: ${projects.length} active repositories, live haking.tr deployments, and GitHub API verification.`
      : `Halit Güneş (github.com/HaKING06) açık kaynak yazılım profili: ${projects.length} büyük public GitHub deposu, son sürümleri, canlı haking.tr adresleri ve canlı GitHub API doğrulaması.`,
    canonicalPath: isEn ? 'en/github.html' : 'github.html',
    trPath: 'github.html',
    enPath: 'en/github.html',
    activeNav: 'github',
    breadcrumbs,
    bodyHtml,
  });
}

export function renderHirePage(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const projects = getProjects(lang);

  const breadcrumbs = [
    { name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' },
    { name: isEn ? 'Hire Me / Build a Project' : 'Web Sitesi & Proje Yaptır (İş Ver)' },
  ];

  const packages = isEn
    ? [
        {
          id: 'kurumsal',
          badge: 'MOST POPULAR',
          tone: 'accent',
          title: 'Corporate, Personal & Portfolio Website',
          subtitle: 'Blazing-fast, Google SEO-engineered, mobile-flawless modern website built from scratch.',
          duration: '5 – 10 Days',
          proofLabel: 'Live Proof: haking.tr & ritavo.haking.tr',
          proofHref: 'index.html',
          items: [
            'Bespoke UI/UX design, dark/light themes & smooth motion',
            'Pixel-clean mobile layout (0px overflow from 360px to 4K)',
            'Technical SEO, Schema.org JSON-LD, XML Sitemap & Core Web Vitals',
            'Custom domain setup + fast Cloudflare Pages edge hosting',
            '100% clean source code & Git repository handover',
          ],
        },
        {
          id: 'webapp',
          badge: 'FULL PRODUCT',
          tone: 'forest',
          title: 'Custom Web Application, SaaS & Interactive Tool',
          subtitle: 'Beyond brochures — real interactive tools, dashboards, calculators, and full-stack web apps.',
          duration: '2 – 4 Weeks',
          proofLabel: 'Live Proof: TUVAL v21.0 & TO v0.6.1',
          proofHref: 'proje-tuval.html',
          items: [
            'Modern React 19 / Astro 5 / ES2024 interactive frontend',
            'FastAPI, Node.js, or Cloudflare Workers + D1 / PostgreSQL API',
            'User auth, live filtering, search, and clean data workflows',
            'Offline-ready PWA & local-first zero-latency performance',
            'Automated CI/CD, QA testing, and technical handoff docs',
          ],
        },
        {
          id: 'ai3d',
          badge: 'SPECIALIST ENGINEERING',
          tone: 'ochre',
          title: 'AI Tools, Native Desktop, 3D WebGL & Extensions',
          subtitle: 'Differentiate with SSE AI chat apps, on-device ONNX tools, Three.js 3D launches, C++20 utilities, or Chrome/Edge extensions.',
          duration: '1 – 3 Weeks',
          proofLabel: 'Live Proof: Ritavo, HaKING AI & VECTRA 3D',
          proofHref: 'proje-ritavo.html',
          items: [
            'Gemini / Groq / OpenAI SSE streaming UI & audited Prompt flows',
            'Three.js 3D interactive product stages & scroll choreography',
            'Manifest V3 Chrome, Edge & Firefox extensions or C++20 tools',
            'Full modernization & Core Web Vitals overhaul of legacy sites',
            'Hardened CSP, quota guards, and desktop/mobile QA',
          ],
        },
      ]
    : [
        {
          id: 'kurumsal',
          badge: 'EN ÇOK TERCİH EDİLEN',
          tone: 'accent',
          title: 'Kurumsal, Kişisel & Portfolyo Web Sitesi',
          subtitle: 'Hızlı açılan, Google’da üst sıralar için teknik SEO’lu ve mobilde kusursuz modern web sitesi yaptırmak isteyenler için.',
          duration: '5 – 10 Gün',
          proofLabel: 'Canlı Kanıt: haking.tr & ritavo.haking.tr',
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
          proofHref: 'proje-tuval.html',
          items: [
            'React / Astro / ES2024 modern etkileşimli arayüz',
            'FastAPI, Node.js veya Cloudflare Workers & D1 / PostgreSQL API',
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
          proofLabel: 'Canlı Kanıt: Ritavo, HaKING AI & VECTRA 3D',
          proofHref: 'proje-ritavo.html',
          items: [
            'Gemini / Groq / OpenAI akışlı (SSE) özel AI arayüzü & Prompt mimarisi',
            'Three.js 3D etkileşimli sahne, ürün vitrini & Scroll Cinema',
            'Chrome, Edge ve Firefox için Manifest V3 tarayıcı eklentisi',
            'Mevcut yavaş web sitelerinin sıfırdan modernleştirilmesi & hızlandırma',
            'Güvenli API kota, gizlilik ve performans doğrulaması',
          ],
        },
      ];

  const services = isEn
    ? [
        { tag: 'WEBSITES', title: 'Corporate, Portfolio & Launch Sites', desc: 'Custom visual language, 95+ Lighthouse performance, multi-engine technical SEO, and app-like mobile polish.' },
        { tag: 'WEB APPS & SAAS', title: 'Interactive Web Apps & Data Dashboards', desc: 'Calculators, converters, client portals, offline-first PWAs, and bespoke productivity tools.' },
        { tag: 'AI ENGINEERING', title: 'AI Assistants & On-Device ONNX Tools', desc: 'FastAPI/Node.js SSE backends, prompt engineering workflows, browser ONNX models, and safe Gemini/Groq routing.' },
        { tag: 'EXTENSIONS & DESKTOP', title: 'Browser Extensions (MV3) & Native Tools', desc: 'Minimal-permission Chrome/Edge/Firefox add-ons and lightweight portable C++20/Python utilities.' },
        { tag: '3D & MOTION', title: 'Three.js 3D Stages & Scroll Choreography', desc: 'GSAP ScrollTrigger, Lenis, and Three.js product launches that leave an unforgettable impression.' },
        { tag: 'REVAMP & SEO', title: 'Legacy Modernization, Speed & SEO', desc: 'Redesign slow sites, eliminate mobile bugs, add JSON-LD structured data, and migrate to Cloudflare Edge.' },
      ]
    : [
        { tag: 'WEB SİTESİ YAPTIR', title: 'Kurumsal, Portfolyo & Ürün Lansman Siteleri', desc: 'Markanıza özel tasarım dili, 95+ Lighthouse hız puanı, Google/Yandex/Bing teknik SEO ve mobilde uygulama hissi veren modern siteler.' },
        { tag: 'ÖZEL WEB & SAAS', title: 'Etkileşimli Web Uygulamaları & Veri Panelleri', desc: 'Hesaplayıcılar, dönüştürücüler, müşteri panelleri, çevrimdışı PWA uygulamaları ve sıfırdan özel iş akışı araçları.' },
        { tag: 'YAPAY ZEKÂ', title: 'AI Sohbet Arayüzleri & API Entegrasyonu', desc: 'FastAPI/Node.js backend, SSE akışlı yanıt, prompt mühendisliği, cihaz içi ONNX modelleri ve güvenli Gemini/Groq entegrasyonu.' },
        { tag: 'UZANTI & MASAÜSTÜ', title: 'Chrome/Edge Eklentileri & Masaüstü Araçları', desc: 'Ritavo, VOD Studio, ÇevirmenX ve QR Scanner tecrübesiyle hızlı, minimum izinli ve güvenli araçlar.' },
        { tag: '3D & ETKİLEŞİM', title: 'Three.js 3D Vitrin & Scroll Animasyonları', desc: 'GSAP ScrollTrigger, Lenis ve Three.js ile kaydırdıkça canlanan, ziyaretçide iz bırakan interaktif lansman deneyimleri.' },
        { tag: 'SEO & YENİLEME', title: 'Mevcut Site Yenileme, Hız & Teknik SEO', desc: 'Eski veya yavaş sitenizi modernize etme, mobil hataları sıfırlama, JSON-LD yapılandırılmış veri ve AdSense/Core Web Vitals uyumu.' },
      ];

  const faqs = isEn
    ? [
        { q: 'How long does it take to build a custom website?', a: 'A modern corporate, portfolio, or product launch site typically ships in 5–10 days. Database-backed web apps, AI tools, or multi-language platforms take 2–4 weeks.' },
        { q: 'Do I own 100% of the source code and domain?', a: 'Yes — 100%. Every build is delivered as a clean Git repository with deployment instructions, and domains/hosting live directly under your own accounts.' },
        { q: 'Are projects verified for mobile and Google SEO?', a: 'Yes. Every delivery includes 360px–4K responsive QA (0px horizontal overflow), WebP media optimization, canonical/hreflang, OpenGraph, Schema.org JSON-LD, and XML sitemaps.' },
      ]
    : [
        { q: 'Web sitesi yaptırmak ne kadar sürer?', a: 'Kapsama göre değişmekle birlikte modern bir kurumsal, portfolyo veya ürün tanıtım web sitesi ortalama 5 – 10 gün içinde tasarlanıp yayına alınır. Veritabanlı özel web uygulamaları, AI entegrasyonları veya çok sayfalı platformlar genellikle 2 – 4 hafta sürer.' },
        { q: 'Bionluk üzerinden güvenli ödeme ile web sitesi yaptırabilir miyim?', a: 'Evet. Platform güvencesi ve kredi kartı / havuz ödemesi için doğrudan bionluk.com/halitguns06 profilim üzerinden sipariş oluşturabilir; kurumsal veya özel kapsamlı işlerde ise bu sayfadaki brief oluşturucuyla merhaba@haking.tr üzerinden doğrudan teklif alabilirsiniz.' },
        { q: 'Site yaptırdıktan sonra kaynak kodları ve alan adı bana mı ait olur?', a: 'Evet, %100 size ait olur. Üretilen tüm HTML/CSS/JS veya tam yığın kaynak kodlar, dağıtım ayarları ve kullanım kılavuzu temiz bir Git deposu olarak teslim edilir; alan adı ve barındırma hesapları kendi üzerinize kurulur.' },
        { q: 'Yaptığınız siteler Google SEO ve mobil cihazlara tam uyumlu mu?', a: 'Evet. Her projede mobil öncelikli responsive yerleşim (360px–4K sıfır taşma), hızlı sayfa açılışı, canonical, OpenGraph, Schema.org JSON-LD, XML sitemap, görsel optimizasyonu (WebP) ve robots.txt standart olarak teslim edilir.' },
      ];

  const bodyHtml = `
    <header class="page-intro hire-hero-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="hire-hero-shell">
          <div class="hire-hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${isEn ? 'HIRE ME · CUSTOM WEBSITES, AI & SOFTWARE' : 'WEB SİTESİ YAPTIR · ÖZEL YAZILIM · FREELANCE (BIONLUK)'}</div>
            <h1>${isEn ? 'Commission a modern <span class="hero-title-accent">website</span>, AI tool, or custom software product.' : 'Modern bir <span class="hero-title-accent">web sitesi yaptır</span>, özel yazılım veya AI projeni hemen başlat.'}</h1>
            <p class="lead">${
              isEn
                ? 'Work directly with <strong>Halit Gunes (HaKING)</strong> to build blazing-fast, SEO-engineered corporate websites, interactive web apps, AI interfaces, 3D WebGL stages, and browser extensions. Estimate your scope in 30 seconds below or order safely via <strong>Bionluk</strong>.'
                : '<strong>Halit Güneş (HaKING)</strong> ile hızlı açılan, mobil uyumlu, teknik SEO’su eksiksiz kurumsal web siteleri, özel web uygulamaları, yapay zekâ arayüzleri, 3D WebGL vitrinleri ve tarayıcı eklentileri geliştirin. Aşağıdaki etkileşimli hesaplayıcıyla kapsamı 30 saniyede çıkarın veya doğrudan <strong>Bionluk</strong> üzerinden sipariş verin.'
            }</p>
            <div class="actions" style="margin-top:24px;">
              <a class="btn btn-accent btn-magnetic" href="#kapsam-hesapla">${isEn ? 'Configure Scope & Timeline ↓' : 'Kapsam & Süre Hesapla ↓'}</a>
              <a class="btn btn-forest btn-magnetic btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${isEn ? 'Order on Bionluk ↗' : 'Bionluk’ta Sipariş Ver ↗'}</span></a>
              <a class="btn btn-secondary" href="iletisim.html">${isEn ? 'Contact Directly →' : 'Doğrudan İletişime Geç →'}</a>
            </div>
          </div>

          <div class="hire-hero-card" data-spotlight>
            <div class="hire-card-top">
              <span class="live-pill">${isEn ? 'Available for New Projects' : 'Yeni Proje Alımı Açık'}</span>
              <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${isEn ? 'Istanbul · Remote Worldwide' : 'İstanbul · Uzaktan TR/Global'}</span>
            </div>
            <div class="hire-trust-grid">
              <div class="hire-trust-stat"><strong class="mono">${projects.length}+</strong><span>${isEn ? 'Live Open-Source Proofs' : 'Yayında Canlı Ürün Kanıtı'}</span></div>
              <div class="hire-trust-stat"><strong class="mono">&lt; 24h</strong><span>${isEn ? 'Avg. Response Time' : 'Ortalama Geri Dönüş Süresi'}</span></div>
              <div class="hire-trust-stat"><strong class="mono">100%</strong><span>${isEn ? 'Source Code & Git Handover' : 'Kaynak Kodu & Git Teslimi'}</span></div>
              <div class="hire-trust-stat"><strong class="mono">SEO</strong><span>${isEn ? 'Mobile, Speed & Schema' : 'Google, Mobil & Hız Garantisi'}</span></div>
            </div>
            <div class="hire-card-channels">
              <a class="social-pill social-bionluk" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>bionluk.com/halitguns06</span></a>
              <a class="social-pill social-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn</span></a>
              <a class="social-pill social-github" href="${site.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub</span></a>
            </div>
          </div>
        </div>
      </div>
    </header>

    <section class="section wrap" id="kapsam-hesapla" aria-labelledby="kapsam-hesapla-baslik">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${isEn ? '01 / INTERACTIVE SCOPE & TIMELINE CONFIGURATOR' : '01 / ETKİLEŞİMLİ KAPSAM & SÜRE HESAPLAYICI'}</div>
          <h2 id="kapsam-hesapla-baslik">${isEn ? 'What would you like to build?' : 'Nasıl bir web sitesi veya yazılım yaptırmak istiyorsun?'}</h2>
          <p>${isEn ? 'Select a project category and toggle add-ons to preview estimated timeline, stack, and deliverables instantly.' : 'Proje türünü ve istediğin özellikleri seç; tahmini teslim süresi, önerilen teknoloji mimarisi ve teslimat listen anında oluşsun.'}</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="projects.html">${isEn ? `View ${projects.length} Live Proofs →` : `${projects.length} Canlı Referansı Gör →`}</a>
      </div>

      <div class="hire-config-shell" data-hire-configurator>
        <div class="hire-config-left">
          <div class="hire-config-block">
            <span class="hire-step-label mono">${isEn ? '1. CHOOSE PROJECT TYPE' : '1. PROJE TÜRÜNÜ SEÇ'}</span>
            <div class="hire-type-grid" role="radiogroup" aria-label="${isEn ? 'Project type' : 'Proje türü seçimi'}">
              <button type="button" class="hire-type-btn is-active" data-hc-type="kurumsal" aria-pressed="true">
                <strong>${isEn ? 'Corporate / Portfolio Website' : 'Kurumsal / Portfolyo Web Sitesi'}</strong>
                <span>${isEn ? 'Company, personal brand & product launch' : 'Şirket, marka, kişisel site & ürün tanıtımı'}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="webapp" aria-pressed="false">
                <strong>${isEn ? 'Custom Web App / SaaS Tool' : 'Özel Web Uygulaması / SaaS'}</strong>
                <span>${isEn ? 'Calculator, dashboard, converter or full-stack app' : 'Hesaplayıcı, panel, araç veya veritabanlı sistem'}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="ai" aria-pressed="false">
                <strong>${isEn ? 'AI Assistant & Automation' : 'Yapay Zekâ & Chatbot Aracı'}</strong>
                <span>${isEn ? 'Gemini/Groq/OpenAI SSE app & workflows' : 'Gemini/Groq/OpenAI akışlı asistan & otomasyon'}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="extension" aria-pressed="false">
                <strong>${isEn ? 'Browser Extension (MV3)' : 'Tarayıcı Eklentisi (Chrome / Edge)'}</strong>
                <span>${isEn ? 'Cross-browser productivity or utility extension' : 'Manifest V3 verimlilik veya otomasyon eklentisi'}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="3d" aria-pressed="false">
                <strong>${isEn ? '3D WebGL & Interactive Launch' : '3D WebGL & İnteraktif Lansman'}</strong>
                <span>${isEn ? 'Three.js 3D showcase & Scroll Cinema' : 'Three.js 3D ürün vitrini & Scroll Cinema akışı'}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="revamp" aria-pressed="false">
                <strong>${isEn ? 'Site Modernization & SEO' : 'Mevcut Site Yenileme & SEO'}</strong>
                <span>${isEn ? 'UI overhaul, mobile fixes & Lighthouse speed' : 'Tasarım modernizasyonu, mobil onarım & hız artışı'}</span>
              </button>
            </div>
          </div>

          <div class="hire-config-block">
            <span class="hire-step-label mono">${isEn ? '2. TOGGLE ADD-ONS' : '2. EK ÖZELLİKLERİ AÇ / KAPAT'}</span>
            <div class="hire-addon-grid">
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="design" checked><span>${isEn ? 'Custom UI + Dark/Light Theme' : 'Özgün UI + Koyu/Açık Tema'}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="seo" checked><span>${isEn ? 'Full Technical SEO + Schema' : 'Tam Teknik SEO + Google Kayıt'}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="motion" checked><span>${isEn ? 'Modern Scroll Motion' : 'Modern Scroll Animasyonları'}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="api"><span>${isEn ? 'Backend API & Database' : 'Backend API & Veritabanı'}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="i18n"><span>${isEn ? 'Multi-Language (EN / TR+)' : 'Çok Dilli Destek (TR / EN+)'}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="deploy" checked><span>${isEn ? 'Domain & Cloudflare Deploy' : 'Alan Adı & Cloudflare Yayın'}</span></label>
            </div>
          </div>
        </div>

        <aside class="hire-config-summary" data-spotlight>
          <div class="hire-summary-head">
            <span class="tag tag-accent">${isEn ? 'LIVE PLAN SUMMARY' : 'CANLI PLAN ÖZETİ'}</span>
            <span class="live-pill mono" style="font-size:0.7rem;">${isEn ? 'Free Discovery Call' : 'Ücretsiz Ön Değerlendirme'}</span>
          </div>
          <h3 data-hc-title>${isEn ? 'Corporate / Portfolio Website' : 'Kurumsal / Portfolyo Web Sitesi'}</h3>
          <div class="hire-summary-metrics">
            <div class="hire-metric-pill">
              <span class="mono">${isEn ? 'EST. DELIVERY' : 'TAHMİNİ TESLİM'}</span>
              <strong data-hc-eta>${isEn ? '5 – 10 Days' : '5 – 10 Gün'}</strong>
            </div>
            <div class="hire-metric-pill">
              <span class="mono">${isEn ? 'RECOMMENDED STACK' : 'ÖNERİLEN YIĞIN'}</span>
              <strong data-hc-stack>HTML5 · Modern CSS · ES2024 · Cloudflare</strong>
            </div>
          </div>
          <div class="hire-summary-list-wrap">
            <span class="mono hire-step-label">${isEn ? 'INCLUDED IN DELIVERY' : 'TESLİMAT KAPSAMINA DAHİL'}</span>
            <ul class="hire-summary-list" data-hc-deliverables></ul>
          </div>
          <div class="hire-summary-actions">
            <button type="button" class="btn btn-accent" style="width:100%;" data-hc-apply>${isEn ? 'Send Plan to Brief Builder ↓' : 'Bu Planı Brief’e Aktar & Teklif Al ↓'}</button>
            <div class="hire-summary-row2">
              <a class="btn btn-forest btn-sm btn-icon" style="flex:1;" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk ↗</span></a>
              <a class="btn btn-secondary btn-sm" style="flex:1;" href="iletisim.html">${isEn ? 'Contact →' : 'İletişim →'}</a>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="section section-band" id="paketler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${isEn ? '02 / SERVICE PACKAGES · TRANSPARENT DELIVERY' : '02 / HİZMET PAKETLERİ · ŞEFFAF TESLİMAT'}</div>
            <h2>${isEn ? '3 focused engineering tiers' : 'İhtiyacına göre 3 net mühendislik paketi'}</h2>
            <p>${isEn ? 'No bloated templates or hidden fees — every tier ships with clean code, mobile QA, and live deployment.' : 'Gizli maliyet veya hazır şablon karmaşası yok. Her paket temiz kod, mobil doğrulama ve canlı yayın desteğiyle teslim edilir.'}</p>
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
                  <button type="button" class="btn ${pkg.tone === 'forest' ? 'btn-forest' : 'btn-accent'} btn-sm" style="width:100%;" data-pick-package="${esc(pkg.id)}">${isEn ? 'Select Tier & Draft Brief ↓' : 'Bu Paketi Seç & Brief Hazırla ↓'}</button>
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
          <div class="eyebrow">${isEn ? '03 / CAPABILITIES & PROCESS' : '03 / UZMANLIK ALANLARI & SÜREÇ'}</div>
          <h2>${isEn ? '6 core areas backed by live production code' : 'Hangi tür web ve yazılım projelerini geliştiriyorum?'}</h2>
        </div>
        <a class="btn btn-secondary btn-sm" href="projects.html">${isEn ? 'Live Proofs →' : 'Canlı Referansları Gör →'}</a>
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
        <div class="hire-process-step"><span class="mono">01</span><strong>${isEn ? 'Discovery' : 'Keşif & Brief'}</strong><small>${isEn ? 'Goals, scope & milestones locked.' : 'Hedef, kapsam ve teslim takvimi netleşir.'}</small></div>
        <div class="hire-process-step"><span class="mono">02</span><strong>${isEn ? 'Architecture' : 'Tasarım & Mimari'}</strong><small>${isEn ? 'UI flow & performance blueprint.' : 'Modern UI akışı ve hız mimarisi kurulur.'}</small></div>
        <div class="hire-process-step"><span class="mono">03</span><strong>${isEn ? 'Engineering' : 'Geliştirme'}</strong><small>${isEn ? 'Transparent builds & live previews.' : 'Canlı ara önizlemelerle şeffaf kodlama.'}</small></div>
        <div class="hire-process-step"><span class="mono">04</span><strong>${isEn ? 'Mobile & SEO QA' : 'Mobil & SEO QA'}</strong><small>${isEn ? '360px–4K audit, speed & JSON-LD.' : '360px–4K mobil test, hız ve JSON-LD kontrolü.'}</small></div>
        <div class="hire-process-step"><span class="mono">05</span><strong>${isEn ? 'Launch & Handover' : 'Yayın & Kod Teslimi'}</strong><small>${isEn ? 'Custom domain & 100% Git transfer.' : 'Alan adı yayını ve %100 kaynak kod devri.'}</small></div>
      </div>
    </section>

    <section class="section section-band" id="brief-olustur">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${isEn ? '04 / INTERACTIVE PROJECT BRIEF BUILDER' : '04 / ETKİLEŞİMLİ PROJE KAPSAM OLUŞTURUCU'}</div>
            <h2>${isEn ? 'Generate a structured project brief in 2 minutes' : '2 dakikada yapılandırılmış proje brief’i hazırla'}</h2>
            <p>${isEn ? `The live preview updates as you type. Copy it directly into a <strong>Bionluk</strong> message or open a ready email draft to <strong>${site.author.email}</strong>.` : `Seçimlerinize göre sağdaki teknik özet anlık güncellenir. Hazırlanan brief’i tek tıkla kopyalayıp <strong>Bionluk</strong> mesajına yapıştırabilir veya doğrudan <strong>${site.author.email}</strong> adresine gönderebilirsiniz.`}</p>
          </div>
        </div>

        <div class="grid-2" style="align-items:start;">
          <form class="panel form-grid" id="brief-builder-form">
            <div class="grid-2">
              <div class="form-row">
                <label for="brief-name">${isEn ? 'Your Name / Brand' : 'Adınız / Marka'}</label>
                <input id="brief-name" type="text" placeholder="${isEn ? 'e.g. Alex Rivera / Company' : 'Örn. Ahmet Yılmaz / Firma Adı'}" maxlength="100">
              </div>
              <div class="form-row">
                <label for="brief-email">${isEn ? 'Your Email' : 'E-posta Adresiniz'}</label>
                <input id="brief-email" type="email" placeholder="${isEn ? 'you@company.com' : 'ornek@alanadi.com'}" maxlength="150">
              </div>
            </div>

            <div class="grid-2">
              <div class="form-row">
                <label for="brief-type">${isEn ? 'Project Type' : 'Proje Türü'}</label>
                <select id="brief-type">
                  <option selected>${isEn ? 'Corporate / Portfolio Website & SEO' : 'Kurumsal / Portfolyo Web Sitesi & SEO'}</option>
                  <option>${isEn ? 'Custom Web Application / SaaS Tool' : 'Özel Web Uygulaması / SaaS Aracı'}</option>
                  <option>${isEn ? 'AI Chat / LLM API Integration' : 'Yapay Zekâ Sohbet / API Entegrasyonu'}</option>
                  <option>${isEn ? 'Browser Extension (Chrome / Edge / Firefox)' : 'Tarayıcı Eklentisi (Chrome / Edge / Firefox)'}</option>
                  <option>${isEn ? '3D WebGL / Three.js Product Stage' : '3D WebGL / Three.js Ürün Vitrini'}</option>
                  <option>${isEn ? 'Site Modernization & Speed Optimization' : 'Mevcut Site Yenileme & Hız Optimizasyonu'}</option>
                </select>
              </div>
              <div class="form-row">
                <label for="brief-timeline">${isEn ? 'Target Timeline' : 'Hedef Zaman Çizelgesi'}</label>
                <select id="brief-timeline">
                  <option selected>${isEn ? '5 – 10 Days (Corporate / Portfolio)' : '5 – 10 Gün (Kurumsal / Portfolyo Site)'}</option>
                  <option>${isEn ? '1 – 2 Weeks (Fast MVP / Tool / Extension)' : '1 – 2 Hafta (Hızlı MVP / Araç / Eklenti)'}</option>
                  <option>${isEn ? '2 – 4 Weeks (Full-Stack Web App / AI)' : '2 – 4 Hafta (Özel Web Uygulaması / AI)'}</option>
                  <option>${isEn ? 'Flexible / Discuss Together' : 'Esnek / Görüşmede Netleşecek'}</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <label>${isEn ? 'Required Features' : 'İhtiyaç Duyulan Özellikler'}</label>
              <div class="checkbox-grid">
                <label class="check-card"><input type="checkbox" name="feature" value="${isEn ? 'Custom UI/UX design & dark/light themes' : 'Özgün UI/UX tasarım, etkileşimli JS & koyu/açık tema'}" checked><span>${isEn ? 'Custom UI & theme' : 'Özgün tasarım & tema'}</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${isEn ? 'Full mobile responsiveness (PWA)' : 'Tam mobil uyumluluk (Responsive / PWA)'}" checked><span>${isEn ? 'Mobile & PWA' : 'Mobil & PWA uyumu'}</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${isEn ? 'Technical SEO, JSON-LD & Core Web Vitals' : 'Teknik SEO, JSON-LD, sitemap & hız optimizasyonu'}" checked><span>${isEn ? 'Technical SEO & Speed' : 'Teknik SEO & Hız'}</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${isEn ? 'Backend API & Database (FastAPI / Node / D1 / Postgres)' : 'Backend API & Veritabanı (FastAPI / Node / PostgreSQL)'}"><span>Backend API &amp; DB</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${isEn ? 'AI / LLM Streaming Integration' : 'Yapay Zekâ / LLM akışlı entegrasyon'}"><span>${isEn ? 'AI / LLM Integration' : 'AI / LLM Entegrasyonu'}</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${isEn ? 'Multi-language support (EN / TR+)' : 'Çok dilli arayüz (TR/EN+)'}"><span>${isEn ? 'Multi-Language' : 'Çok Dilli Destek'}</span></label>
              </div>
            </div>

            <div class="form-row">
              <label for="brief-notes">${isEn ? 'Project Summary & Goals' : 'Proje Özeti & Hedefler'}</label>
              <textarea id="brief-notes" placeholder="${isEn ? 'Briefly describe what you want to build, reference sites, or your existing domain...' : 'Nasıl bir web sitesi veya yazılım yaptırmak istiyorsunuz? Varsa beğendiğiniz örnek siteleri veya mevcut alan adınızı ekleyin...'}"></textarea>
            </div>

            <div class="actions">
              <button type="submit" class="btn btn-accent">${isEn ? 'Open Email Draft ↗' : 'E-posta ile Gönder ↗'}</button>
              <button type="button" class="btn btn-secondary" id="brief-copy" data-copy-text="">${isEn ? 'Copy Brief' : 'Özeti Kopyala'}</button>
              <a class="btn btn-forest btn-sm btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>${isEn ? 'Share on Bionluk ↗' : 'Bionluk’ta Paylaş ↗'}</span></a>
            </div>
            <p id="brief-status" class="form-status" role="status" aria-live="polite"></p>
          </form>

          <div class="panel sticky-desktop-panel">
            <div class="eyebrow">${isEn ? 'LIVE BRIEF PREVIEW' : 'CANLI BRIEF ÖNİZLEMESİ'}</div>
            <p style="font-size:0.88rem;margin-bottom:14px;">${isEn ? 'Zero third-party form tracking — your brief stays strictly in your browser until you copy or send it.' : 'Bu statik sitede form bilgileri hiçbir üçüncü taraf sunucuya kaydedilmez; doğrudan sizin e-posta taslağınıza aktarılır veya Bionluk mesajına yapıştırmak için kopyalanır.'}</p>
            <div class="code-block" style="margin:0 0 16px;">
              <div class="code-head"><span>project-brief.txt</span><span>${isEn ? 'Live Sync' : 'Otomatik Güncellenir'}</span></div>
              <pre id="brief-preview" style="white-space:pre-wrap;"></pre>
            </div>
            <div style="display:grid;gap:10px;">
              <a id="brief-mailto" class="btn btn-accent" style="width:100%;" href="mailto:${site.author.email}">${isEn ? 'Open in Mail App ↗' : 'E-posta Uygulamasında Aç ↗'}</a>
              <a class="btn btn-forest btn-icon" style="width:100%;" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${isEn ? 'Start Order on Bionluk ↗' : 'Bionluk Üzerinden Sipariş Başlat ↗'}</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section wrap">
      <div class="prose prose-wide">
        <div class="eyebrow">${isEn ? 'FREELANCE & CUSTOM BUILD FAQ' : 'WEB SİTESİ & YAZILIM YAPTIRMA REHBERİ · SSS'}</div>
        <h2 style="margin-top:0;border:0;padding:0;">${isEn ? 'Frequently asked questions' : 'Site yaptırırken en sık sorulan sorular'}</h2>
        <div class="faq-list">
          ${faqs.map((f, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: isEn
      ? 'Hire Halit Gunes — Custom Websites, Web Apps, AI & 3D Engineering | HaKING'
      : 'Web Sitesi Yaptır & Özel Yazılım (Site Yaptır / İş Ver) — Halit Güneş | HaKING',
    description: isEn
      ? 'Commission a high-speed, mobile-flawless, SEO-engineered website, custom SaaS app, AI assistant, 3D WebGL stage, or browser extension from Halit Gunes (HaKING).'
      : 'Profesyonel, hızlı, mobil ve Google SEO uyumlu web sitesi yaptır! Halit Güneş (HaKING) ile kurumsal web sitesi, özel web uygulaması, yapay zekâ aracı, 3D WebGL vitrin veya tarayıcı eklentisi yaptırın. Bionluk (halitguns06) veya canlı brief aracıyla hemen teklif alın.',
    canonicalPath: isEn ? 'en/proje-yaptir.html' : 'proje-yaptir.html',
    trPath: 'proje-yaptir.html',
    enPath: 'en/proje-yaptir.html',
    activeNav: 'hire',
    ogImage: site.author.studioOg,
    secondaryOgImage: site.author.photoOg,
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${site.domain}/${isEn ? 'en/' : ''}proje-yaptir.html#service`,
        name: isEn
          ? 'Custom Website, Full-Stack Web App, AI & Browser Extension Engineering'
          : 'Web Sitesi Yaptırma, Özel Web Uygulaması, Yapay Zekâ ve Tarayıcı Eklentisi Geliştirme',
        provider: { '@id': `${site.domain}/#person` },
        brand: { '@id': `${site.domain}/#organization` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: isEn ? 'HaKING Engineering Packages' : 'HaKING Web Sitesi ve Özel Yazılım Paketleri',
          itemListElement: packages.map((pkg, idx) => ({
            '@type': 'Offer',
            position: idx + 1,
            itemOffered: { '@type': 'Service', name: pkg.title, description: pkg.subtitle },
          })),
        },
        url: `${site.domain}/${isEn ? 'en/' : ''}proje-yaptir.html`,
        sameAs: site.author.bionluk,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  });
}

export function renderContactPage(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const base = isEn ? '../' : '';

  const breadcrumbs = [
    { name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' },
    { name: isEn ? 'Contact' : 'İletişime Geç' },
  ];

  const channels = [
    { cls: 'social-github', icon: iconGitHub(20), name: 'GitHub', handle: 'github.com/HaKING06', desc: isEn ? `${projects.length} open-source repos & Issues` : `${projects.length} açık kaynak depo & Issue`, href: site.author.github, me: true },
    { cls: 'social-gdev', icon: iconGoogleDev(20), name: 'Google Developer', handle: 'g.dev/halitgunes', desc: isEn ? `${site.googleDevBadges.length} badges · Premium & GDG Istanbul` : `${site.googleDevBadges.length} rozet · Premium & GDG Istanbul`, href: site.author.googleDev, me: true },
    { cls: 'social-youtube', icon: iconYouTube(20), name: 'YouTube', handle: 'youtube.com/@gunshalit', desc: isEn ? 'Videos & developer updates' : 'Video ve geliştirme paylaşımları', href: site.author.youtube, me: false },
    { cls: 'social-discord', icon: iconDiscord(20), name: 'Discord', handle: isEn ? 'Halit Gunes · HaKING' : 'Halit Güneş · HaKING', desc: isEn ? 'Direct developer chat' : 'Topluluk & hızlı geliştirici sohbeti', href: site.author.discord, me: false },
    { cls: 'social-steam', icon: iconSteam(20), name: 'Steam', handle: isEn ? 'Steam Community Profile' : 'Steam Topluluk Profili', desc: isEn ? 'CS2 & gaming ecosystem' : 'CS2 & oyun ekosistemi profili', href: site.author.steam, me: false },
    { cls: 'social-vcard', icon: iconVCard(20), name: isEn ? 'Digital vCard' : 'Dijital Kartvizit', handle: 'halit-gunes.vcf', desc: isEn ? 'Save directly to phone contacts' : 'Tek tıkla telefon rehberine kaydet', href: `${base}${site.author.vcard}`, download: 'Halit-Gunes-HaKING.vcf' },
  ];

  const bodyHtml = `
    <header class="page-intro contact-hero-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${isEn ? 'CONTACT' : 'İLETİŞİME GEÇ'} · ${esc(site.author.name)} (${esc(site.author.handle)})</div>
        <h1>${isEn ? 'Reach out directly, <span class="hero-title-accent">let’s talk</span>.' : 'Doğrudan ulaşın, <span class="hero-title-accent">fikrinizi konuşalım</span>.'}</h1>
        <p class="lead">${
          isEn
            ? 'Whether you want to commission a website or software build, share open-source feedback, or explore collaboration, choose your preferred channel below. <strong>Halit Gunes</strong> replies directly.'
            : 'Yeni bir web sitesi veya yazılım projesi yaptırmak, açık kaynak ürünler hakkında geri bildirim paylaşmak ya da profesyonel iş birliği kurmak için en uygun kanalı seçin. Tüm mesajlara doğrudan <strong>Halit Güneş</strong> yanıt verir.'
        }</p>
      </div>
    </header>

    <section class="section-tight wrap" aria-label="${isEn ? 'Priority contact channels' : 'Öncelikli iletişim kanalları'}">
      <div class="contact-hub-grid">
        <article class="contact-hub-card contact-hub-email" data-spotlight data-reveal>
          <div class="contact-hub-top">
            <span class="tag tag-accent">${isEn ? 'DIRECT EMAIL' : 'DOĞRUDAN E-POSTA'}</span>
            <span class="live-pill mono" style="font-size:0.7rem;">${isEn ? 'Reply < 24h' : 'Yanıt < 24 Saat'}</span>
          </div>
          <h2>${site.author.email}</h2>
          <p>${isEn ? 'Primary inbox for project inquiries, engineering collaborations, security disclosures, and editorial notes.' : 'Proje teklifleri, kurumsal iş birlikleri, güvenlik bildirimleri ve teknik yazılar için birincil iletişim adresi.'}</p>
          <div class="actions" style="margin-top:auto;">
            <a class="btn btn-accent btn-sm" href="mailto:${site.author.email}">${isEn ? 'Send Email ↗' : 'E-posta Gönder ↗'}</a>
            <button type="button" class="btn btn-secondary btn-sm" data-copy-text="${site.author.email}">${isEn ? 'Copy Email' : 'Adresi Kopyala'}</button>
          </div>
        </article>

        <article class="contact-hub-card contact-hub-bionluk" data-spotlight data-reveal>
          <div class="contact-hub-top">
            <span class="tag tag-forest">${isEn ? 'FREELANCE ORDERS' : 'FREELANCE & SİPARİŞ'}</span>
            <span class="mono" style="font-size:0.72rem;color:var(--forest);">${isEn ? 'Escrow Protected' : 'Güvenli Ödeme'}</span>
          </div>
          <h2 class="brand-heading">${iconBionluk(24)}<span>Bionluk</span></h2>
          <p>${isEn ? `Commission websites, UI revamps, or custom tools securely via <strong>${site.author.bionlukDisplay}</strong>.` : `Web sitesi yaptırmak, mevcut sitenizi yeniletmek veya özel araç siparişi vermek için <strong>${site.author.bionlukDisplay}</strong>.`}</p>
          <div class="actions" style="margin-top:auto;">
            <a class="btn btn-forest btn-sm btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>${isEn ? 'Message on Bionluk ↗' : 'Bionluk’tan Yaz ↗'}</span></a>
            <a class="text-link" href="proje-yaptir.html" style="font-size:0.82rem;margin-left:auto;">${isEn ? 'Estimate Scope →' : 'Kapsam Hesapla →'}</a>
          </div>
        </article>

        <article class="contact-hub-card contact-hub-linkedin" data-spotlight data-reveal>
          <div class="contact-hub-top">
            <span class="tag">${isEn ? 'PROFESSIONAL NETWORK' : 'PROFESYONEL AĞ'}</span>
            <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${isEn ? 'Istanbul, TR' : 'İstanbul, TR'}</span>
          </div>
          <h2 class="brand-heading social-linkedin">${iconLinkedIn(24)}<span>LinkedIn</span></h2>
          <p>${isEn ? `Connect for engineering roles, partnerships, and updates at <strong>${site.author.linkedinDisplay}</strong>.` : `Kariyer bağlantıları, staj / ekip iş birlikleri ve güncel mühendislik paylaşımları için <strong>${site.author.linkedinDisplay}</strong>.`}</p>
          <div class="actions" style="margin-top:auto;">
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>${isEn ? 'Connect ↗' : 'Bağlantı Kur ↗'}</span></a>
            <a class="text-link" href="hakkimda.html" style="font-size:0.82rem;margin-left:auto;">${isEn ? 'Resume →' : 'Özgeçmiş →'}</a>
          </div>
        </article>
      </div>
    </section>

    <section class="section wrap">
      <div class="contact-main-split">
        <form class="panel contact-composer" id="contact-form" data-spotlight>
          <div class="eyebrow">${isEn ? 'SMART MESSAGE COMPOSER · ZERO TRACKERS' : 'AKILLI MESAJ OLUŞTURUCU · SIFIR İZLEYİCİ'}</div>
          <h2>${isEn ? 'Compose a Quick Message' : 'Hızlıca Mesaj Hazırla'}</h2>
          <p style="font-size:0.89rem;margin-bottom:4px;">${isEn ? 'Pick a topic to open a ready draft in your mail app or copy straight to clipboard.' : 'Konunu tek tıkla seç; mesajın cihazındaki e-posta uygulamasına hazır taslak olarak açılsın ya da panoya kopyalansın.'}</p>

          <div class="contact-topic-pills" role="group" aria-label="${isEn ? 'Quick topic' : 'Hızlı konu seçimi'}">
            <button type="button" class="topic-pill is-active" data-contact-topic="${isEn ? 'Website / Project Commission' : 'Web Sitesi / Proje Yaptırma'}" data-contact-subj="${isEn ? 'Website / Custom Software Inquiry' : 'Web Sitesi / Özel Yazılım Talebi'}">${isEn ? 'Build a Website' : 'Web Sitesi Yaptır'}</button>
            <button type="button" class="topic-pill" data-contact-topic="${isEn ? 'AI & Custom Software' : 'Yapay Zekâ & Özel Yazılım'}" data-contact-subj="${isEn ? 'AI / Custom Software Collaboration' : 'Yapay Zekâ / Özel Yazılım İş Birliği'}">${isEn ? 'AI & Software' : 'AI & Özel Yazılım'}</button>
            <button type="button" class="topic-pill" data-contact-topic="${isEn ? 'Open-Source Feedback' : 'Açık Kaynak Geri Bildirimi'}" data-contact-subj="${isEn ? 'HaKING Open-Source Feedback' : 'HaKING Açık Kaynak Geri Bildirimi'}">${isEn ? 'Open-Source / Bug' : 'Açık Kaynak / Hata'}</button>
            <button type="button" class="topic-pill" data-contact-topic="${isEn ? 'General Collaboration' : 'Genel İletişim & İş Birliği'}" data-contact-subj="${isEn ? 'Collaboration & Contact' : 'İletişim & İş Birliği'}">${isEn ? 'Collaboration' : 'İş Birliği / Genel'}</button>
          </div>
          <input type="hidden" id="c-topic" name="topic" value="${isEn ? 'Website / Project Commission' : 'Web Sitesi / Proje Yaptırma'}">

          <div class="grid-2">
            <div class="form-row">
              <label for="c-name">${isEn ? 'Full Name' : 'Ad Soyad'}</label>
              <input id="c-name" name="name" type="text" autocomplete="name" placeholder="${isEn ? 'Your Name' : 'Adınız Soyadınız'}" required maxlength="100">
            </div>
            <div class="form-row">
              <label for="c-email">${isEn ? 'Email Address' : 'E-posta Adresi'}</label>
              <input id="c-email" name="email" type="email" autocomplete="email" placeholder="${isEn ? 'you@domain.com' : 'ornek@alanadi.com'}" required maxlength="180">
            </div>
          </div>

          <div class="form-row">
            <label for="c-subject">${isEn ? 'Subject' : 'Konu Başlığı'}</label>
            <input id="c-subject" name="subject" type="text" value="${isEn ? 'Website / Custom Software Inquiry' : 'Web Sitesi / Özel Yazılım Talebi'}" required maxlength="140">
          </div>

          <div class="form-row">
            <label for="c-message">${isEn ? 'Your Message' : 'Mesajınız'}</label>
            <textarea id="c-message" name="message" placeholder="${isEn ? 'Briefly share your project goals, timeline, or question...' : 'Kısaca projenizden, hedeflerinizden veya iletmek istediğiniz konudan bahsedin...'}" required minlength="10" maxlength="4000"></textarea>
          </div>

          <div class="actions">
            <button type="submit" class="btn btn-accent">${isEn ? 'Open Email Draft ↗' : 'E-posta Taslağını Aç ↗'}</button>
            <button type="button" class="btn btn-secondary" id="contact-copy-btn">${isEn ? 'Copy Message' : 'Mesajı Kopyala'}</button>
          </div>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
        </form>

        <div class="contact-side-col">
          <div class="panel">
            <div class="eyebrow">${isEn ? 'OFFICIAL PROFILES & VCARD' : 'DİĞER RESMÎ KANALLAR & KARTVİZİT'}</div>
            <h3 style="margin-bottom:14px;">${isEn ? 'All verified HaKING channels' : 'Tüm doğrulanmış HaKING profilleri'}</h3>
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
              <span class="tag tag-forest">${isEn ? 'BUILDING A WEBSITE?' : 'WEB SİTESİ Mİ YAPTIRACAKSIN?'}</span>
              <h3 style="margin:10px 0 6px;font-size:1.2rem;">${isEn ? 'Estimate scope & timeline in 30 seconds' : 'Önce 30 saniyede kapsam ve süre planla'}</h3>
              <p style="font-size:0.88rem;margin:0;color:var(--ink-muted);">${isEn ? 'Pick features to generate an instant structured project brief.' : 'Proje türünü ve istediğin özellikleri seçip otomatik brief çıkaran etkileşimli aracı kullan.'}</p>
            </div>
            <a class="btn btn-accent btn-sm" href="proje-yaptir.html#kapsam-hesapla" style="white-space:nowrap;">${isEn ? 'Configure Scope →' : 'Kapsam Hesapla →'}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap grid-3">
        <div class="panel">
          <span class="tag tag-accent">${isEn ? 'BUGS & PRs' : 'HATA & DÜZELTME'}</span>
          <h3 style="margin:10px 0 8px;">${isEn ? 'Open-Source Bug Reports' : 'Açık Kaynak Hata Bildirimi'}</h3>
          <p style="font-size:0.9rem;">${isEn ? 'Spot a bug in any HaKING product? Open an Issue in the matching <a href="github.html">GitHub repository</a> so fixes benefit everyone.' : 'HaKING ürünlerinden birinde beklenmedik bir davranış görürseniz ilgili <a href="github.html">GitHub deposunda</a> Issue açmanız çözümün topluluğa da yansımasını sağlar.'}</p>
        </div>
        <div class="panel">
          <span class="tag tag-forest">${isEn ? 'SECURITY' : 'GÜVENLİK'}</span>
          <h3 style="margin:10px 0 8px;">${isEn ? 'Responsible Disclosure' : 'Sorumlu Güvenlik Bildirimi'}</h3>
          <p style="font-size:0.9rem;">${isEn ? `Found a security issue on any <code>*.haking.tr</code> service? Email <strong>${site.author.email}</strong> directly or see <code>/.well-known/security.txt</code>.` : `Herhangi bir <code>*.haking.tr</code> servisinde güvenlik açığı bulursanız lütfen doğrudan <strong>${site.author.email}</strong> adresine veya <code>/.well-known/security.txt</code> kaydına yazın.`}</p>
        </div>
        <div class="panel">
          <span class="tag tag-ochre">${isEn ? 'DIRECT REPLY' : 'YANIT & GİZLİLİK'}</span>
          <h3 style="margin:10px 0 8px;">${isEn ? 'Zero Middlemen' : 'Doğrudan & Şeffaf İletişim'}</h3>
          <p style="font-size:0.9rem;">${isEn ? 'No agency middlemen or bots — every message is read and answered directly by Halit Gunes.' : 'Aracı ajans veya bot yok; tüm iletiler doğrudan Halit Güneş tarafından incelenir ve yanıtlanır.'}</p>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: isEn ? 'Contact Halit Gunes (HaKING) — Email, Bionluk, LinkedIn & GitHub' : 'İletişime Geç — Halit Güneş (HaKING) | E-posta, Bionluk & LinkedIn',
    description: isEn
      ? 'Reach Halit Gunes (HaKING) directly via merhaba@haking.tr, Bionluk, LinkedIn, Google Developer, or GitHub.'
      : 'Halit Güneş (HaKING) resmi iletişim sayfası: merhaba@haking.tr, Bionluk, LinkedIn, Google Developer, GitHub ve hızlı mesaj oluşturucu.',
    canonicalPath: isEn ? 'en/iletisim.html' : 'iletisim.html',
    trPath: 'iletisim.html',
    enPath: 'en/iletisim.html',
    activeNav: 'contact',
    ogImage: site.author.photoJpg,
    ogImageAlt: site.author.photoAlt,
    breadcrumbs,
    bodyHtml,
  });
}
