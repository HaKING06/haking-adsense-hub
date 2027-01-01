import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects, t3 } from '../data/en.mjs';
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
  const isAr = lang === 'ar';
  const isSub = isEn || isAr;
  const site = getSite(lang);
  const projects = getProjects(lang);
  const base = isSub ? '../' : '';
  const prefix = isEn ? 'en/' : isAr ? 'ar/' : '';

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, 'Halit Güneş Kimdir? (Hakkımda)', 'About Halit Gunes', 'عن خالط غونيش') },
  ];

  const skillMatrix = isAr
    ? [
        { area: 'تطبيقات سطح المكتب والأنظمة الأصلية', tech: 'C++20, Win32 API, GDI+, Static-CRT Windows x64, Compiler Hardening, GitHub Provenance, SHA-256, Python 3.13 + Qt', level: 'متقدم', projects: 'Ritavo v1.4.0 (473 KB EXE), HaKING AI Desktop v0.4.0' },
        { area: 'الواجهات الأمامية، المحرك البصري والحركة', tech: 'HTML5, Modern CSS (OKLCH, View Transitions API), ES2024 JS, TypeScript, React 19 + Vite 7, Astro 5, GSAP 3 + ScrollTrigger + Lenis', level: 'متقدم', projects: 'TUVAL v21.0 (102 كتلة · 21 محرراً), Ritavo Web v1.6.0, CS2 Studio v0.20.0, TO v0.6.1, CopyHex, UTRZONE v0.11.7' },
        { area: 'الذكاء الاصطناعي وONNX وتوجيه نماذج LLM', tech: 'ONNX WebAssembly (MODNet FP16, U²-Net Lite) Web Worker, Gemini 3.8 Flash, Groq GPT-OSS-120B / Qwen 3.8, Prompt Engineering', level: 'متقدم', projects: 'TO إزالة الخلفية, HaKING AI v1.23.2, AI Desktop v0.4.0' },
        { area: 'الخوارزميات الكمية، الحافة وقواعد البيانات', tech: 'Cloudflare Workers, D1 SQLite, KV & Durable Objects, Knapsack DP, Student-t Monte Carlo, Walk-Forward Backtesting, Neon PostgreSQL, Per-Response CSP Nonce', level: 'متقدم', projects: 'SPREAD v14.3.1 (/cashout + D1 Backtest), Ritavo D1/CSP, TUVAL /s/, VECTRA Keynote, TO Proxy' },
        { area: 'الأنظمة الخلفية، APIs والزمن الحقيقي', tech: 'Python (FastAPI, Uvicorn, LibreOffice/FFmpeg Worker), Node.js 22 (Express, Socket.IO), WebRTC, SSE, Laravel 12', level: 'متقدم', projects: 'HaKING AI Backend, Haking Chat v2.0.2, TO Worker, UTRZONE API' },
        { area: 'الرسوميات ثلاثية الأبعاد WebGL والصوت', tech: 'Three.js (PBR, GLB, InstancedMesh, Procedural Sky Shaders, RoomEnvironment, Reflector), Web Audio DynamicsCompressorNode, HTML5 Canvas', level: 'متقدم', projects: 'CS2 Studio 3D Spray Arena v3.0, VECTRA Gen-2 v2.1, HaKING 3D Vault v2.6.2, COSMIC v12, خريطة haking.tr 3D' },
        { area: 'إضافات المتصفح وSEO العالمي', tech: 'Manifest V3 (Chrome/Edge/Firefox/Safari), 25-Lang Static MPA (15,496 صفحة · 29 خريطة موقع · 2,195 ملصقاً), Schema.org JSON-LD, Core Web Vitals, C#', level: 'متقدم', projects: 'CS2 Studio v0.20.0 (25 لغة), TUVAL v21.0, VOD Studio v2.0.7, CevirmenX v1.4.0, QR Scanner v1.1.4' },
      ]
    : isEn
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

  const timeline = isAr
    ? [
        { date: 'المرحلة الثانوية (خريج)', title: 'ثانوية الشهيد السفير إسماعيل إيريز التقنية — تكنولوجيا المعلومات', desc: 'بنيت أساسي الهندسي في البرمجة بلغة C# ومبادئ تطوير أندرويد والخوارزميات والتصميم الجرافيكي.' },
        { date: '2025 · بداية الجامعة', title: 'جامعة إسطنبول كولتور — برمجة الحاسوب وNotMatik', desc: 'بدأت دراسة برمجة الحاسوب في جامعة إسطنبول كولتور وأطلقت NotMatik وأولى معماريات الويب.' },
        { date: 'ربيع – نوفمبر 2026', title: 'إضافات المتصفح، WebGL 3D، الذكاء الاصطناعي ومنظومة haking.tr', desc: 'إطلاق QR Scanner وCevirmenX وCopyHex (أكثر من 6,000 لون) وCOSMIC v12.0 (60 لعبة) وHaking Chat (Socket.IO + WebRTC) وUTRZONE وCSELL وTradeCalc وCSNAME وHaKING 3D Vault.' },
        { date: 'ديسمبر 2026', title: 'TO by HaKING v0.6.1 وHaKING AI v1.23.2 وVECTRA v2.1 وGoogle Dev Premium (24 شارة)', desc: 'إطلاق TO بـ 74 أداة مع ذكاء اصطناعي MODNet FP16 ONNX داخل المتصفح، والتحكم بالجوال عبر Durable Object في VECTRA v2.1، والحصول على 24 شارة رسمية من Google Developer وعضوية GDG Istanbul.' },
        { date: 'يناير 2027 (الحالي)', title: 'Ritavo (C++20 / Win32) وCS2 Studio v0.20.0 (25 لغة · 15,496 صفحة) وTUVAL v21.0 وSPREAD v14.3.1', desc: 'التوسع نحو برمجة أنظمة ويندوز الأصلية مع Ritavo (473 KB بـ C++20/Win32 + موقع D1 v1.6.0)، وتوسيع CS2 Studio إلى 25 لغة وساحة Spray 3D v3.0، وترقية TUVAL إلى 102 كتلة و21 محرراً مخصصاً، وإطلاق SPREAD V14 مع Knapsack DP و/cashout وD1 backtest.' },
      ]
    : isEn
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

  const aboutFaqs = isAr
    ? [
        { q: 'من هو خالط غونيش (Halit Güneş) وماذا يطوّر؟', a: 'خالط غونيش (HaKING06 / halitguns06) مهندس برمجيات مستقل (Full-Stack والأنظمة) في إسطنبول ومؤسس haking.tr. يبني تطبيقات ويندوز أصلية بـ C++20/Win32 واستوديوهات ويب وأدوات ذكاء اصطناعي ONNX وتجارب WebGL 3D ومنصات تحليل كمي وإضافات متصفح.' },
        { q: 'ما هي الخلفية الأكاديمية لخالط غونيش؟', a: 'خريج ثانوية الشهيد السفير إسماعيل إيريز التقنية (تكنولوجيا المعلومات)، ويدرس حالياً برمجة الحاسوب في جامعة إسطنبول كولتور.' },
        { q: 'كيف أطلب مشروعاً أو أتواصل مباشرة مع خالط غونيش؟', a: 'يمكنك إنشاء بطاقة طلب فورية من زر «اطلب مشروعك» في أي صفحة، أو الطلب بأمان عبر bionluk.com/halitguns06، أو التواصل عبر linkedin.com/in/halitgüneş06 أو البريد merhaba@haking.tr.' },
        { q: 'أين يمكنني الاطلاع على الكود مفتوح المصدر؟', a: `تتوفر جميع المنتجات المفتوحة (${projects.length} مشروعاً) على github.com/HaKING06 ومعايناتها الحية مفهرسة في haking.tr/ar/projects.html.` },
      ]
    : isEn
      ? [
          { q: 'Who is Halit Gunes and what does he build?', a: 'Halit Gunes (HaKING06 / halitguns06) is an Istanbul-based independent full-stack & systems software engineer and founder of haking.tr. He builds native C++20/Win32 desktop apps, zero-cloud web studios, on-device ONNX AI tools, 3D WebGL experiences, quantitative engines, and browser extensions.' },
          { q: 'What is Halit Gunes’s education background?', a: 'Graduate of Sehit Buyukelci Ismail Erez Vocational Technical High School (Information Technologies) and currently studying Computer Programming at Istanbul Kultur University.' },
          { q: 'How can I hire or collaborate with Halit Gunes?', a: 'Start a 20-second Quick Order right from this site, order securely via bionluk.com/halitguns06, connect on linkedin.com/in/halitgüneş06, or email merhaba@haking.tr.' },
          { q: 'Where can I inspect Halit Gunes’s open-source code?', a: `All ${projects.length} major open-source products live at github.com/HaKING06 with live deployments indexed on haking.tr/en/projects.html.` },
        ]
      : [
          { q: 'Halit Güneş kimdir ve ne iş yapar?', a: 'Halit Güneş (HaKING06 / halitguns06), İstanbul’da yaşayan bağımsız full-stack ve sistem yazılım geliştiricisi, açık kaynak üreticisi ve haking.tr teknoloji yayınının kurucusudur. Native C++20/Win32 Windows araçları, web uygulamaları, yapay zekâ arayüzleri, 3D WebGL vitrinleri, tarayıcı eklentileri ve teknik SEO projeleri geliştirir.' },
          { q: 'Halit Güneş hangi liseden mezun ve hangi üniversitede okuyor?', a: 'Lise eğitimini Şehit Büyükelçi İsmail Erez Mesleki ve Teknik Anadolu Lisesi Bilişim Teknolojileri alanında tamamlamıştır. Şu anda İstanbul Kültür Üniversitesi Bilgisayar Programcılığı bölümünde eğitimine devam etmektedir.' },
          { q: 'Halit Güneş’e freelance proje veya iş teklifi nasıl iletilir?', a: 'Bu sitedeki Hızlı Sipariş penceresinden 20 saniyede sipariş kartı oluşturabilir, güvenli ödeme için bionluk.com/halitguns06 profilini kullanabilir veya linkedin.com/in/halitgüneş06 ile merhaba@haking.tr üzerinden doğrudan ulaşabilirsiniz.' },
          { q: 'Halit Güneş’in açık kaynak projelerine nereden ulaşabilirim?', a: `Tüm ${projects.length} büyük açık kaynak ürünün kaynak kodlarına github.com/HaKING06 üzerinden, çalışan canlı sürümlerine ise haking.tr/projects.html sayfasından tek tıkla ulaşabilirsiniz.` },
        ];

  const bodyHtml = `
    <header class="page-intro about-hero-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="about-hero-grid">
          <div class="about-hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'HALİT GÜNEŞ KİMDİR? · FULL-STACK & SİSTEM GELİŞTİRİCİ', 'ABOUT HALIT GUNES · FULL-STACK & SYSTEMS ENGINEER', 'عن خالط غونيش · مهندس برمجيات FULL-STACK والأنظمة')}</div>
            <h1>${t3(lang, 'Merhaba, ben <span class="hero-title-accent">Halit Güneş</span>.', 'Hi, I’m <span class="hero-title-accent">Halit Gunes</span>.', 'مرحباً، أنا <span class="hero-title-accent">خالط غونيش</span>.')}</h1>
            <p class="lead">${t3(
              lang,
              `<strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> öğrencisi, <strong>Şehit Büyükelçi İsmail Erez MTAL</strong> mezunu, <strong>${projects.length} açık kaynak ürünün</strong> geliştiricisi ve <strong>haking.tr</strong> kurucusu.`,
              `<strong>Istanbul Kultur University Computer Programming</strong> student, <strong>Google Developer Program Premium</strong> member, creator of <strong>${projects.length} open-source products</strong>, and founder of <strong>haking.tr</strong>.`,
              `طالب <strong>برمجة الحاسوب في جامعة إسطنبول كولتور</strong>، عضو <strong>Google Developer Program Premium</strong>، مطوّر <strong>${projects.length} منتجاً مفتوح المصدر</strong> ومؤسس استوديو <strong>haking.tr</strong>.`
            )}</p>
            <div class="spec-pills-row" style="margin-top:16px;">
              <span class="spec-pill mono" dir="ltr">@HaKING06 · @halitguns06</span>
              <span class="spec-pill mono">Google Dev Premium · ${site.googleDevBadges.length} ${t3(lang, 'Rozet', 'Badges', 'شارة')}</span>
              <span class="spec-pill mono">GDG Istanbul Member</span>
              <span class="spec-pill mono">${projects.length} ${t3(lang, 'Açık Kaynak Proje', 'Open-Source Projects', 'مشروعاً مفتوحاً')}</span>
            </div>
            <div class="actions" style="margin-top:22px;">
              <button type="button" class="btn btn-accent btn-magnetic" data-open-order>${t3(lang, '⚡ Hızlı Sipariş / İletişim', '⚡ Quick Order / Hire', '⚡ اطلب مشروعك الآن')}</button>
              <a class="btn btn-forest btn-magnetic btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${t3(lang, 'Bionluk’ta İş Ver ↗', 'Hire on Bionluk ↗', 'اطلب عبر Bionluk ↗')}</span></a>
              <a class="btn btn-secondary btn-icon social-btn-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(16)}<span>${t3(lang, 'LinkedIn ↗', 'LinkedIn ↗', 'LinkedIn ↗')}</span></a>
              <a class="btn btn-secondary btn-icon social-btn-gdev" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(16)}<span>g.dev ↗</span></a>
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
          <h2>${t3(lang, 'Ben kimim? Öğrenmeyi çalışan ürüne dönüştürmek', 'Who I am — turning engineering depth into shipped products', 'من أنا؟ تحويل العمق الهندسي إلى منتجات حقيقية')}</h2>
          <p>${t3(
            lang,
            'Ben <strong>Halit Güneş</strong> (GitHub’da <code>HaKING06</code>, Bionluk’ta <code>halitguns06</code>). İstanbul’da yaşıyorum. Yazılım dünyasına lise yıllarımda <strong>Şehit Büyükelçi İsmail Erez MTAL Bilişim Teknolojileri</strong> bölümünde C#, Android uygulama geliştirme ve tasarım temelleriyle adım attım. Bugün <strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> bölümünde akademik eğitimimi sürdürürken, öğrendiğim her mühendislik kavramını insanların gerçek hayatta açıp kullanabileceği canlı web ve masaüstü ürünlerine dönüştürüyorum.',
            'I’m <strong>Halit Gunes</strong> (<code>HaKING06</code> on GitHub, <code>halitguns06</code> on Bionluk), based in Istanbul. I started building software in vocational IT high school with C# and Android fundamentals, and while pursuing my Computer Programming degree at <strong>Istanbul Kultur University</strong> I ship real, zero-bloat products people use every day.',
            'أنا <strong>خالط غونيش</strong> (<code>HaKING06</code> على GitHub و<code>halitguns06</code> على Bionluk)، مقيم في إسطنبول. بدأت مسيرتي البرمجية في ثانوية تكنولوجيا المعلومات بلغة C# وأساسيات أندرويد، واليوم أثناء دراستي لبرمجة الحاسوب في <strong>جامعة إسطنبول كولتور</strong> أبني منتجات ويب وسطح مكتب حقيقية عالية السرعة يستخدمها الناس يومياً.'
          )}</p>
          <p>${t3(
            lang,
            '<strong>HaKING (haking.tr)</strong> çatısı altında geliştirdiğim her projede üç temel disipline bağlı kalıyorum: <strong>gereksiz karmaşıklıktan kaçınan yüksek performans</strong>, <strong>kullanıcı verisini mümkün olduğunca cihazda tutan yerel öncelikli gizlilik (Local-First)</strong> ve <strong>mimari kararları açık kaynak kod + dürüst teknik dokümantasyonla paylaşmak</strong>.',
            'Every product under <strong>HaKING (haking.tr)</strong> follows three core principles: <strong>high execution speed without bloat</strong>, <strong>local-first privacy whenever possible</strong>, and <strong>transparent open-source architecture</strong>.',
            'يلتزم كل منتج تحت مظلة <strong>HaKING (haking.tr)</strong> بثلاثة مبادئ راسخة: <strong>أداء فائق بدون تضخم</strong>، <strong>خصوصية محلية أولاً (Local-First)</strong> حيثما أمكن، و<strong>معمارية شفافة مفتوحة المصدر</strong>.'
          )}</p>

          <h2>${t3(lang, 'Ne iş yaparım? Hangi alanlarda ürün üretiyorum?', 'What I build across desktop, web, AI & 3D', 'ماذا أبني عبر سطح المكتب والويب والذكاء الاصطناعي و3D؟')}</h2>
          <p>${t3(
            lang,
            'Portfolyomda 473 KB saf C++20/Win32 taşınabilir Windows otomatik tıklayıcı ve fare makro kaydedici (<a href="proje-ritavo.html">Ritavo v1.4.0 · Web v1.6.0</a>), 25 dilde 15.496 sayfalık 3D Spray Arena v3.0 &amp; Map Veto 2027 destekli rekabetçi CS2 paketi (<a href="proje-cs2studio.html">CS2 Studio v0.20.0</a>), 102 bloklu ve 21 özel düzenleyicili sıfır bulut görsel web stüdyosu (<a href="proje-tuval.html">TUVAL v21.0</a>), 12 stratejili Knapsack DP &amp; Cloudflare D1 backtestli nicel arbitraj platformu (<a href="proje-spread.html">SPREAD v14.3.1</a>), 74 araçlı evrensel dosya dönüştürücü + MODNet FP16 ONNX AI arka plan silici (<a href="proje-to.html">TO by HaKING v0.6.1</a>), Gemini 3.8 Flash / Groq yazılım asistanı (<a href="proje-haking-ai.html">HaKING AI v1.23.2</a>), mobil kumandalı 3D otonom şehir lansmanı (<a href="proje-vectra.html">VECTRA Gen-2 v2.1</a>), Kick VOD eklentisi (<a href="proje-vod-studio.html">VOD Studio v2.0.7</a>), 60 oyunlu arcade portalı (<a href="proje-cosmic.html">COSMIC v12.0</a>) ve OKLCH renk stüdyosu (<a href="proje-copyhex.html">CopyHex</a>) yer alır.',
            'My portfolio spans a 473 KB native C++20/Win32 Windows auto clicker & mouse macro recorder (<a href="proje-ritavo.html">Ritavo v1.4.0 · Web v1.6.0</a>), a 25-language 15,496-page CS2 competitive suite with 3D Spray Arena v3.0 &amp; Map Veto 2027 (<a href="proje-cs2studio.html">CS2 Studio v0.20.0</a>), a 102-block zero-cloud visual web studio with 21 bespoke inspectors (<a href="proje-tuval.html">TUVAL v21.0</a>), a 12-strategy quantitative CS2 arbitrage &amp; D1 backtesting terminal (<a href="proje-spread.html">SPREAD v14.3.1</a>), a 74-tool converter with on-device MODNet FP16 ONNX AI (<a href="proje-to.html">TO by HaKING v0.6.1</a>), a multi-LLM coding assistant (<a href="proje-haking-ai.html">HaKING AI v1.23.2</a>), a phone-controlled 3D autonomous city keynote (<a href="proje-vectra.html">VECTRA Gen-2 v2.1</a>), Kick VOD browser extension (<a href="proje-vod-studio.html">VOD Studio v2.0.7</a>), 60-game arcade portal (<a href="proje-cosmic.html">COSMIC v12.0</a>), and OKLCH color studio (<a href="proje-copyhex.html">CopyHex</a>).',
            'تضم محفظة أعمالي تطبيق نقر وماكرو أصلي لنظام ويندوز بحجم 473 KB بلغة C++20/Win32 (<a href="proje-ritavo.html">Ritavo v1.4.0</a>)، وحزمة CS2 التنافسية بـ 25 لغة و15,496 صفحة (<a href="proje-cs2studio.html">CS2 Studio v0.20.0</a>)، واستوديو بناء المواقع المرئي بـ 102 كتلة و21 محرراً (<a href="proje-tuval.html">TUVAL v21.0</a>)، ومنصة التحليل الكمي والاختبار الخلفي عبر Cloudflare D1 (<a href="proje-spread.html">SPREAD v14.3.1</a>)، ومحول 74 أداة مع ذكاء اصطناعي MODNet FP16 ONNX (<a href="proje-to.html">TO by HaKING v0.6.1</a>)، ومساعد البرمجة (<a href="proje-haking-ai.html">HaKING AI v1.23.2</a>)، وعرض المدينة ثلاثية الأبعاد (<a href="proje-vectra.html">VECTRA Gen-2 v2.1</a>)، وإضافة Kick (<a href="proje-vod-studio.html">VOD Studio v2.0.7</a>)، وبوابة 60 لعبة (<a href="proje-cosmic.html">COSMIC v12.0</a>) واستوديو الألوان (<a href="proje-copyhex.html">CopyHex</a>).'
          )}</p>
          <p>${t3(
            lang,
            `Bireysel açık kaynak çalışmalarımın yanı sıra <a href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk</a> ve <a href="proje-yaptir.html">haking.tr/proje-yaptir.html</a> üzerinden modern kurumsal/portfolyo web siteleri, özel SaaS/hesaplayıcı web uygulamaları, AI entegrasyonları, Chrome/Edge/Firefox uzantıları ve teknik SEO/hız dönüşümü hizmetleri sunuyorum.`,
            `Alongside open-source releases, I build bespoke corporate/portfolio websites, custom SaaS tools, AI integrations, browser extensions, and technical SEO upgrades via <a href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk</a> and <a href="proje-yaptir.html">haking.tr/en/proje-yaptir.html</a>.`,
            `إلى جانب المشاريع مفتوحة المصدر، أقدم خدمات تطوير المواقع التعريفية والتجارية وتطبيقات الويب وSaaS والذكاء الاصطناعي وإضافات المتصفح وتحسين محركات البحث عبر <a href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk</a> وصفحة <a href="proje-yaptir.html">طلب مشروع</a>.`
          )}</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="panel" data-spotlight>
            <div class="eyebrow">${t3(lang, 'HALİT GÜNEŞ · RESMÎ KİMLİK KARTI', 'HALIT GUNES · OFFICIAL PROFILE CARD', 'خالط غونيش · البطاقة الرسمية')}</div>
            <div class="table-scroll" style="margin:0;">
              <table>
                <tbody>
                  <tr><th>${t3(lang, 'Ad Soyad', 'Full Name', 'الاسم الكامل')}</th><td><strong>${esc(site.author.name)}</strong></td></tr>
                  <tr><th>${t3(lang, 'Kullanıcı Adları', 'Handles', 'المعرّفات')}</th><td class="mono" dir="ltr">HaKING06 · halitguns06</td></tr>
                  <tr><th>${t3(lang, 'Ünvan', 'Role', 'المسمى')}</th><td>${esc(site.author.role)}</td></tr>
                  <tr><th>${t3(lang, 'Üniversite', 'University', 'الجامعة')}</th><td>${esc(site.author.education)}</td></tr>
                  <tr><th>${t3(lang, 'Lise (Mezun)', 'High School', 'الثانوية')}</th><td>${esc(site.author.highSchool)}</td></tr>
                  <tr><th>${t3(lang, 'Konum', 'Location', 'الموقع')}</th><td>${esc(site.author.city)}</td></tr>
                  <tr><th>${t3(lang, 'E-posta', 'Email', 'البريد الإلكتروني')}</th><td dir="ltr"><a href="mailto:${site.author.email}">${site.author.email}</a></td></tr>
                  <tr><th>LinkedIn</th><td dir="ltr"><a href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${site.author.linkedinDisplay} ↗</a></td></tr>
                  <tr><th>Google Dev</th><td dir="ltr"><a href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${site.author.googleDevDisplay} (${site.googleDevBadges.length}) ↗</a></td></tr>
                  <tr><th>Bionluk</th><td dir="ltr"><a href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${site.author.bionlukDisplay} ↗</a></td></tr>
                  <tr><th>GitHub</th><td dir="ltr"><a href="${site.author.github}" target="_blank" rel="noopener noreferrer me">github.com/HaKING06 ↗</a></td></tr>
                  <tr><th>${t3(lang, 'Canlı Ekosistem', 'Live Ecosystem', 'المنظومة الحية')}</th><td>${projects.length} ${t3(lang, 'ürün', 'products', 'منتجاً')} · ${LIVE_SERVICES_COUNT} ${t3(lang, 'aktif', 'live', 'حية')} <code dir="ltr">*.haking.tr</code></td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="panel">
            <div class="eyebrow">${t3(lang, 'DOĞRULANMIŞ PROFİLLER & İŞ KANALLARI', 'VERIFIED PROFILES & CHANNELS', 'الحسابات الموثّقة وقنوات الطلب')}</div>
            <div class="social-pills">
              <button type="button" class="social-pill social-order-pill" data-open-order><span>${t3(lang, '⚡ Hızlı Sipariş', '⚡ Quick Order', '⚡ طلب سريع')}</span></button>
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
            <h2 id="gdev-heading">${t3(lang, `Google Developer Profili &amp; ${site.googleDevBadges.length} Doğrulanmış Rozet`, `Google Developer Profile &amp; ${site.googleDevBadges.length} Verified Badges`, `ملف Google Developer و${site.googleDevBadges.length} شارة موثّقة`)}</h2>
            <p>${t3(
              lang,
              '<strong>Google Developer Program Premium Tier</strong> üyesi, <strong>GDG Istanbul</strong> ve <strong>Google Cloud &amp; NVIDIA</strong> topluluğu geliştiricisi olarak; Gemini AI ajanları, NVIDIA NIM / GPU çıkarımı, TensorFlow, Core Web Vitals ve Firebase öğrenme yolları kapsamında kazanılan resmî Google rozetleri.',
              'Official Google badges earned as a <strong>Google Developer Program Premium Tier</strong>, <strong>GDG Istanbul</strong>, and <strong>Google Cloud &amp; NVIDIA Community</strong> member across Gemini AI Agents, NVIDIA NIM / GPU inference, TensorFlow, Core Web Vitals, and Firebase.',
              'شارات Google الرسمية المكتسبة كعضو في <strong>Google Developer Program Premium</strong> و<strong>GDG Istanbul</strong> ومجتمع <strong>Google Cloud &amp; NVIDIA</strong> عبر مسارات وكلاء Gemini AI وNVIDIA NIM / GPU وTensorFlow وCore Web Vitals وFirebase.'
            )}</p>
            <div class="gdev-tier-pills">
              <span class="gdev-tier-chip"><span class="gdev-dot gdev-dot-blue"></span>Google Developer Program Premium</span>
              <span class="gdev-tier-chip"><span class="gdev-dot gdev-dot-green"></span>GDG Istanbul Member</span>
              <span class="gdev-tier-chip"><span class="gdev-dot gdev-dot-yellow"></span>Google Cloud &amp; NVIDIA Community</span>
            </div>
          </div>
          <div class="gdev-banner-side">
            <div class="gdev-stat-box">
              <strong class="mono">${site.googleDevBadges.length}</strong>
              <span>${t3(lang, 'Doğrulanmış Google Rozeti', 'Verified Google Badges', 'شارة Google موثّقة')}</span>
              <small class="mono">${t3(lang, 'Üyelik: 4 Ekim 2026’dan beri', 'Member since Oct 4, 2026', 'عضو منذ 4 أكتوبر 2026')}</small>
            </div>
            <a class="btn btn-accent btn-icon" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(16)}<span dir="ltr">g.dev/halitgunes ↗</span></a>
          </div>
        </div>

        <div class="gdev-controls">
          <div class="filter-pills mobile-pill-scroll" role="tablist" aria-label="${t3(lang, 'Google Developer rozet kategorileri', 'Google Developer badge categories', 'تصنيفات شارات Google Developer')}">
            <button type="button" class="filter-pill is-active" data-gdev-filter="featured" aria-selected="true">${t3(lang, 'Öne Çıkanlar (8)', 'Featured (8)', 'المميزة (8)')}</button>
            <button type="button" class="filter-pill" data-gdev-filter="all" aria-selected="false">${t3(lang, `Tüm Rozetler (${site.googleDevBadges.length})`, `All Badges (${site.googleDevBadges.length})`, `جميع الشارات (${site.googleDevBadges.length})`)}</button>
            <button type="button" class="filter-pill" data-gdev-filter="ai" aria-selected="false">${t3(lang, 'Yapay Zekâ & GPU', 'AI & GPU', 'الذكاء الاصطناعي وGPU')} (${site.googleDevBadges.filter((b) => b.category === 'ai').length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="web" aria-selected="false">Web &amp; Firebase (${site.googleDevBadges.filter((b) => b.category === 'web').length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="program" aria-selected="false">${t3(lang, 'Program & Topluluk', 'Program & Community', 'البرنامج والمجتمع')} (${site.googleDevBadges.filter((b) => b.category === 'program').length})</button>
            <button type="button" class="filter-pill" data-gdev-filter="learning" aria-selected="false">${t3(lang, 'Eğitim', 'Learning', 'التعلم')} (${site.googleDevBadges.filter((b) => b.category === 'learning').length})</button>
          </div>
          <span class="mono gdev-count" data-gdev-count>${t3(lang, `8 / ${site.googleDevBadges.length} rozet gösteriliyor`, `Showing 8 / ${site.googleDevBadges.length} badges`, `عرض 8 / ${site.googleDevBadges.length} شارة`)}</span>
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
          <button type="button" class="btn btn-secondary btn-sm" data-gdev-toggle-all>${t3(lang, `Tüm ${site.googleDevBadges.length} Rozeti Göster ↓`, `Show All ${site.googleDevBadges.length} Badges ↓`, `عرض جميع الشارات (${site.googleDevBadges.length}) ↓`)}</button>
          <a class="text-link" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me" style="font-size:0.86rem;">${t3(lang, 'Resmî Google Developer Profilinde Doğrula (g.dev/halitgunes) ↗', 'Verify on Official Google Developer Profile (g.dev/halitgunes) ↗', 'التحقق في ملف Google Developer الرسمي (g.dev/halitgunes) ↗')}</a>
        </div>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${t3(lang, 'HALİT GÜNEŞ · ÖNE ÇIKAN ÜRÜN AFİŞLERİ & GÖRSEL PORTFOLYO', 'HALIT GUNES · FEATURED PRODUCT POSTERS', 'خالط غونيش · ملصقات المنتجات الرائدة')}</div>
            <h2>${t3(lang, 'Yayındaki amiral ürünlerin tanıtım afişleri', 'Flagship product visual portfolio', 'معرض ملصقات المنتجات الحية')}</h2>
            <p>${t3(lang, '<strong>Halit Güneş (HaKING)</strong> imzalı en yeni açık kaynak projelerin resmî tanıtım afişleri ve canlı servis bağlantıları.', 'Official showcase posters and live deployment links from the HaKING ecosystem.', 'الملصقات الرسمية وروابط التشغيل المباشر لأحدث مشاريع منظومة HaKING.')}</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="projects.html">${t3(lang, `Tüm ${projects.length} Proje →`, `All ${projects.length} Projects →`, `جميع المشاريع (${projects.length}) →`)}</a>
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
                    <a class="btn btn-sm ${poster.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(poster.liveUrl)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Canlı Aç ↗', 'Open Live ↗', 'فتح مباشر ↗')}</a>
                    <a class="text-link" href="${poster.href}" style="font-size:0.83rem;margin-inline-start:auto;">${t3(lang, 'İncele →', 'Inspect →', 'معاينة →')}</a>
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
          <div class="eyebrow">${t3(lang, 'TEKNİK YETKİNLİK VE SEVİYE MATRİSİ', 'TECHNICAL COMPETENCY & PROOF MATRIX', 'مصفوفة المهارات الهندسية والمشاريع المرجعية')}</div>
          <h2>${t3(lang, 'Kullandığım teknolojiler, yetkinlik seviyeleri ve kanıt projeler', 'Technologies, proficiency tiers & live proof projects', 'التقنيات ومستويات الإتقان والمشاريع الحية')}</h2>
        </div>
      </div>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>${t3(lang, 'Uzmanlık Katmanı', 'Engineering Layer', 'مجال التخصص')}</th>
              <th>${t3(lang, 'Teknolojiler & Araçlar', 'Technologies & Tooling', 'التقنيات والأدوات')}</th>
              <th>${t3(lang, 'Seviye', 'Level', 'المستوى')}</th>
              <th>${t3(lang, 'Canlı Referans Projeler', 'Live Proof Projects', 'المشاريع الحية')}</th>
            </tr>
          </thead>
          <tbody>
            ${skillMatrix
              .map(
                (s) => `<tr>
                  <td><strong>${esc(s.area)}</strong></td>
                  <td style="font-size:0.89rem;" dir="ltr">${esc(s.tech)}</td>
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
          <div class="eyebrow">${t3(lang, 'EĞİTİM & ÜRETİM KRONOLOJİSİ', 'EDUCATION & SHIPPING TIMELINE', 'المسار الأكاديمي والزمني للمنتجات')}</div>
          <h2>${t3(lang, `Liseden ${projects.length} projelik açık kaynak ekosistemine yolculuk`, `Journey to a ${projects.length}-product open-source ecosystem`, `رحلة البناء نحو منظومة من ${projects.length} منتجاً مفتوح المصدر`)}</h2>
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
        <h2>${t3(lang, 'Halit Güneş Hakkında Sıkça Sorulan Sorular', 'Frequently Asked Questions About Halit Gunes', 'الأسئلة الشائعة حول خالط غونيش')}</h2>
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
          <div class="eyebrow">${t3(lang, 'BİRLİKTE ÇALIŞALIM', 'LET’S BUILD TOGETHER', 'لنعمل معاً')}</div>
          <h2>${t3(lang, 'Özel bir web uygulaması, AI aracı veya freelance iş birliği mi planlıyorsun?', 'Planning a custom web app, AI tool, or freelance build?', 'هل تخطط لتطبيق ويب مخصص أو موقع سريع أو أداة ذكاء اصطناعي؟')}</h2>
          <p>${t3(lang, 'Hızlı sipariş kartını 20 saniyede oluşturabilir veya Bionluk üzerinden güvenli sipariş başlatabilirsin.', 'Start a 20-second quick order right here or book protected escrow via Bionluk.', 'أنشئ بطاقة طلبك في 20 ثانية هنا أو ابدأ طلباً محمياً عبر Bionluk.')}</p>
        </div>
        <div class="actions">
          <button type="button" class="btn btn-accent" data-open-order>${t3(lang, '⚡ Hızlı Sipariş Başlat', '⚡ Start Quick Order', '⚡ ابدأ طلبك الآن')}</button>
          <a class="btn btn-secondary" href="proje-yaptir.html">${t3(lang, "Proje Brief'i Oluştur →", 'Build Project Brief →', 'إنشاء ملخص مشروع →')}</a>
          <a class="btn btn-forest btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">${iconBionluk(16)}<span>${t3(lang, 'Bionluk Profili ↗', 'Bionluk Profile ↗', 'حساب Bionluk ↗')}</span></a>
          <a class="btn btn-secondary btn-icon social-btn-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer">${iconLinkedIn(16)}<span>LinkedIn ↗</span></a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: t3(
      lang,
      'Halit Güneş Kimdir? | Yazılım Geliştirici & HaKING06 Özgeçmişi',
      'About Halit Gunes | Software Engineer, Google Dev (24 Badges) & HaKING06',
      'عن خالط غونيش (Halit Güneş) | مهندس برمجيات و24 شارة Google Developer'
    ),
    description: t3(
      lang,
      `Halit Güneş (HaKING / HaKING06 / halitguns06) kimdir? İstanbul Kültür Üniversitesi Bilgisayar Programcılığı öğrencisi, Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok), SPREAD v14.3.1, TO v0.6.1 ve HaKING AI dahil ${projects.length} açık kaynak projenin geliştiricisi. Özgeçmiş, Google Dev 24 rozet, LinkedIn, Bionluk ve GitHub.`,
      `About Halit Gunes (HaKING / HaKING06 / halitguns06): Istanbul Kultur University Computer Programming student, Google Developer Program Premium (24 badges), creator of Ritavo (C++20), CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1 & ${projects.length} open-source products.`,
      `تعرف على خالط غونيش (Halit Güneş / HaKING06): مهندس برمجيات Full-Stack والأنظمة في إسطنبول، عضو Google Developer Premium بـ 24 شارة، ومطوّر Ritavo وCS2 Studio وTUVAL وSPREAD و${projects.length} منتجاً مفتوح المصدر.`
    ),
    canonicalPath: `${prefix}hakkimda.html`,
    trPath: 'hakkimda.html',
    enPath: 'en/hakkimda.html',
    arPath: 'ar/hakkimda.html',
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
        '@id': `${site.domain}/${prefix}hakkimda.html#profile`,
        isPartOf: { '@id': `${site.domain}/#website` },
        name: t3(lang, 'Halit Güneş Kimdir? — Yazılım Geliştirici & HaKING Kurucusu', 'Halit Gunes — Software Engineer & Founder of HaKING', 'خالط غونيش — مهندس برمجيات ومؤسس HaKING'),
        url: `${site.domain}/${prefix}hakkimda.html`,
        dateModified: site.buildDate,
        inLanguage: isAr ? 'ar-SA' : isEn ? 'en-US' : 'tr-TR',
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
  const isAr = lang === 'ar';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const prefix = isEn ? 'en/' : isAr ? 'ar/' : '';

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, `GitHub Sayfam (HaKING06 · ${projects.length} Ürün)`, `GitHub Portfolio (HaKING06 · ${projects.length} Products)`, `مستودعات GitHub (HaKING06 · ${projects.length} منتجاً)`) },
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
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'AÇIK KAYNAK EKOSİSTEMİ · GITHUB.COM/HAKING06', 'OPEN-SOURCE ECOSYSTEM · GITHUB.COM/HAKING06', 'منظومة المصادر المفتوحة · GITHUB.COM/HAKING06')}</div>
        <h1>${t3(lang, `Halit Güneş GitHub Profili ve ${projects.length} Açık Kaynak Ürün.`, `Halit Gunes GitHub Profile &amp; ${projects.length} Open-Source Products.`, `ملف خالط غونيش على GitHub و${projects.length} منتجاً مفتوح المصدر.`)}</h1>
        <p class="lead">${t3(
          lang,
          `HaKING projelerinin kaynak kodları <strong dir="ltr">github.com/HaKING06</strong> altında açık kaynak olarak yayımlanır. Aşağıda tüm <strong>${projects.length} büyük ürün deposunu</strong>, eşlik eden backend repolarını, güncel sürümlerini ve canlı dağıtım adreslerini inceleyebilirsiniz.`,
          `Every flagship HaKING product is published transparently under <strong>github.com/HaKING06</strong>. Explore all <strong>${projects.length} repositories</strong>, paired backend repos, latest versions, and live deployments below.`,
          `تُنشر جميع الشيفرات المصدرية لمنتجات HaKING بشفافية تحت <strong dir="ltr">github.com/HaKING06</strong>. استعرض أدناه جميع <strong>المستودعات الـ ${projects.length}</strong> والإصدارات والروابط المباشرة.`
        )}</p>
        <div class="actions" style="margin-top:20px;">
          <a class="btn btn-accent btn-magnetic btn-icon" href="${site.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(16)}<span>${t3(lang, 'github.com/HaKING06 Profilini Aç ↗', 'Open github.com/HaKING06 ↗', 'فتح github.com/HaKING06 ↗')}</span></a>
          <button type="button" class="btn btn-secondary" id="gh-live-refresh">${t3(lang, 'GitHub API ile Canlı Doğrula', 'Verify Live via GitHub API', 'تحقق حي عبر GitHub API')}</button>
          <a class="btn btn-secondary" href="projects.html">${t3(lang, 'Görsel Proje Kataloğu →', 'Visual Project Catalog →', 'كتالوج المشاريع →')}</a>
          <button type="button" class="btn btn-forest" data-open-order>${t3(lang, '⚡ Özel Proje Siparişi', '⚡ Commission Custom Build', '⚡ اطلب مشروعاً مخصصاً')}</button>
        </div>
        <p id="gh-live-status" class="mono" style="margin-top:12px;font-size:0.8rem;color:var(--forest);" role="status" aria-live="polite">${t3(
          lang,
          `Gömülü doğrulanmış depo verileri gösteriliyor (${site.buildDateDisplay}). Üstteki düğmeyle canlı GitHub API verisini çekebilirsiniz.`,
          `Showing verified bundled repository data (${site.buildDateDisplay}). Click above to fetch live GitHub API stats.`,
          `يتم عرض بيانات المستودعات الموثّقة (${site.buildDateDisplay}). انقر أعلاه لجلب أحدث الإحصاءات من GitHub API.`
        )}</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="grid-4" style="margin-bottom:32px;">
        <div class="panel" data-spotlight>
          <span class="tag tag-accent">${t3(lang, 'PUBLIC ÜRÜN', 'PUBLIC PRODUCTS', 'منتجات مفتوحة')}</span>
          <div class="metric-val" style="margin-top:8px;">${projects.length}</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">${t3(lang, 'Büyük açık kaynak uygulama & platform', 'Flagship open-source apps & tools', 'تطبيقات ومنصات مفتوحة المصدر')}</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag tag-forest">${t3(lang, 'CANLI SERVİS', 'LIVE SERVICES', 'خدمات حية')}</span>
          <div class="metric-val" style="margin-top:8px;">${LIVE_SERVICES_COUNT}</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">${t3(lang, 'Aktif *.haking.tr alt alan adı', 'Active *.haking.tr subdomains', 'نطاقات *.haking.tr نشطة')}</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag tag-ochre">BACKEND + CI/CD</span>
          <div class="metric-val" style="margin-top:8px;" dir="ltr">3 API</div>
          <p style="font-size:0.84rem;margin:4px 0 0;" dir="ltr">FastAPI, Socket.IO, Express + Actions</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag">${t3(lang, 'LİSANS', 'LICENSE', 'الترخيص')}</span>
          <div class="metric-val" style="margin-top:8px;" dir="ltr">MIT</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">${t3(lang, 'İncelenebilir, şeffaf ve topluluğa açık', 'Auditable, transparent & permissive', 'شفاف وقابل للمراجعة ومفتوح للجميع')}</p>
        </div>
      </div>

      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${t3(lang, 'PUBLIC DEPO TABLOSU', 'PUBLIC REPOSITORY MATRIX', 'جدول المستودعات العامة')}</div>
          <h2>${t3(lang, `${projects.length} Büyük Public GitHub Ürünü (+ Backend Depoları)`, `${projects.length} Active Open-Source Repositories (+ Backend Repos)`, `${projects.length} مستودعاً مفتوح المصدر (+ مستودعات الخلفية)`)}</h2>
        </div>
      </div>

      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>${t3(lang, 'Depo / Ürün', 'Repository / Product', 'المستودع / المنتج')}</th>
              <th>${t3(lang, 'Sürüm', 'Version', 'الإصدار')}</th>
              <th>${t3(lang, 'Seviye & Dil', 'Tier & Language', 'المستوى واللغة')}</th>
              <th>${t3(lang, 'Son Güncelleme', 'Updated', 'آخر تحديث')}</th>
              <th>${t3(lang, 'Yıldız', 'Stars', 'النجوم')}</th>
              <th>${t3(lang, 'Bağlantılar', 'Links', 'الروابط')}</th>
            </tr>
          </thead>
          <tbody>
            ${projects
              .map(
                (p) => `<tr data-gh-repo="${esc(p.repoName)}">
                <td>
                  <strong><a href="${p.page}">${esc(p.name)}</a></strong><br>
                  <small class="mono" dir="ltr" style="color:var(--ink-muted);">HaKING06/${esc(p.repoName)}${p.backendRepoName ? ` + ${esc(p.backendRepoName)}` : ''}</small>
                </td>
                <td class="mono" dir="ltr">${esc(p.version)}</td>
                <td>
                  <span>${esc(p.language)}</span><br>
                  <small style="color:var(--ink-muted);">${esc(p.level)}</small>
                </td>
                <td class="mono" dir="ltr" data-gh-updated>${esc(p.updated)}</td>
                <td class="mono" data-gh-stars>${p.repoName === 'HaKING' ? '1' : '0'}</td>
                <td style="white-space:nowrap;">
                  <a class="text-link" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
                  ${p.backendRepoUrl ? ` · <a class="text-link" href="${esc(p.backendRepoUrl)}" target="_blank" rel="noopener noreferrer">API ↗</a>` : ''}
                  ${p.liveUrl ? ` · <a class="text-link" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Canlı ↗', 'Live ↗', 'مباشر ↗')}</a>` : ''}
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
          <div class="eyebrow">${t3(lang, 'DİL VE TEKNOLOJİ DAĞILIMI', 'LANGUAGE & TECH BREAKDOWN', 'توزيع اللغات والتقنيات')}</div>
          <h3>${t3(lang, 'Öne çıkan teknolojiler ve yardımcı depolar', 'Primary languages & companion repositories', 'اللغات الأساسية والمستودعات المساندة')}</h3>
          <div class="chips" style="margin-top:12px;">
            ${Object.entries(langCounts)
              .map(([k, v]) => `<span class="tag">${esc(k)} (${v})</span>`)
              .join('')}
          </div>
          <p style="margin-top:14px;font-size:0.92rem;">${t3(
            lang,
            'Ana ürünlerin yanında <code>haking-asistan-backend</code> (FastAPI), <code>chat-backend</code> (Socket.IO), <code>UnlockTR-Backend</code> (Express/Neon), akademik <code>Laravel 12</code> tasarım desenleri ve <code>ZenMode</code> gibi yardımcı depolar da GitHub profilinde açık olarak yer alır.',
            'Alongside flagship apps, companion repos such as <code>haking-asistan-backend</code> (FastAPI), <code>chat-backend</code> (Socket.IO), <code>UnlockTR-Backend</code> (Express/Neon), academic <code>Laravel 12</code> patterns, and <code>ZenMode</code> are openly maintained.',
            'إلى جانب المنتجات الرائدة، تتوفر مستودعات مساندة مثل <code>haking-asistan-backend</code> و<code>chat-backend</code> و<code>UnlockTR-Backend</code> و<code>Laravel 12</code> بشكل مفتوح.'
          )}</p>
        </div>
        <div class="panel">
          <div class="eyebrow">${t3(lang, 'KATKI & GÜVENLİK BİLDİRİMİ', 'CONTRIBUTION & SECURITY', 'المساهمة والإبلاغ الأمني')}</div>
          <h3>${t3(lang, 'Hata bildirimi ve Pull Request ilkeleri', 'Issue reporting & responsible disclosure', 'الإبلاغ عن الأخطاء والمساهمات')}</h3>
          <p style="font-size:0.92rem;">${t3(
            lang,
            `Büyük depolarda <code>README.md</code>, <code>CHANGELOG.md</code> ve <code>SECURITY.md</code> belgeleri bulunur. Hata bildirimi için ilgili depoda Issue açabilir, güvenlik bildirimi için doğrudan <a href="mailto:${site.author.email}">${site.author.email}</a> adresine yazabilirsiniz.`,
            `Flagship repositories ship with <code>README.md</code>, <code>CHANGELOG.md</code>, and <code>SECURITY.md</code>. Open a GitHub Issue for bugs or email <a href="mailto:${site.author.email}">${site.author.email}</a> directly for security disclosures.`,
            `تتضمن المستودعات الرئيسية ملفات <code>README.md</code> و<code>CHANGELOG.md</code> و<code>SECURITY.md</code>. يمكنك فتح Issue للأخطاء أو مراسلة <a href="mailto:${site.author.email}">${site.author.email}</a> للإبلاغ الأمني.`
          )}</p>
          <div class="actions" style="margin-top:14px;">
            <a class="btn btn-sm btn-icon" href="${site.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(15)}<span>${t3(lang, "GitHub'da Takip Et ↗", 'Follow on GitHub ↗', 'تابع على GitHub ↗')}</span></a>
            <a class="btn btn-forest btn-sm btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">${iconBionluk(15)}<span>Bionluk ↗</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer">${iconLinkedIn(15)}<span>LinkedIn ↗</span></a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: t3(
      lang,
      `GitHub Sayfam (HaKING06) — ${projects.length} Public Açık Kaynak Proje | Halit Güneş`,
      `GitHub Portfolio (HaKING06) — ${projects.length} Open-Source Projects | Halit Gunes`,
      `مستودعات GitHub (HaKING06) — ${projects.length} مشروعاً مفتوح المصدر | خالط غونيش`
    ),
    description: t3(
      lang,
      `Halit Güneş (github.com/HaKING06) açık kaynak yazılım profili: ${projects.length} büyük public GitHub deposu, son sürümleri, canlı haking.tr adresleri ve canlı GitHub API doğrulaması.`,
      `Halit Gunes (github.com/HaKING06) open-source profile: ${projects.length} active repositories, live haking.tr deployments, and GitHub API verification.`,
      `ملف خالط غونيش المفتوح المصدر على github.com/HaKING06: ${projects.length} مستودعاً نشطاً وإصدارات حية على haking.tr.`
    ),
    canonicalPath: `${prefix}github.html`,
    trPath: 'github.html',
    enPath: 'en/github.html',
    arPath: 'ar/github.html',
    activeNav: 'github',
    breadcrumbs,
    bodyHtml,
  });
}

export function renderHirePage(lang = 'tr') {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const prefix = isEn ? 'en/' : isAr ? 'ar/' : '';

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, 'Web Sitesi & Proje Yaptır (İş Ver)', 'Hire Me / Build a Project', 'اطلب موقعاً أو مشروعاً') },
  ];

  const packages = isAr
    ? [
        {
          id: 'kurumsal',
          badge: 'الأكثر طلباً',
          tone: 'accent',
          title: 'موقع تعريفي، شركة أو معرض أعمال احترافي',
          subtitle: 'موقع حديث فائق السرعة ومهيأ لمحركات البحث Google ومتقن بالكامل على الجوال من الصفر.',
          duration: '5 – 10 أيام',
          proofLabel: 'دليل حي: haking.tr وritavo.haking.tr',
          proofHref: 'index.html',
          items: [
            'تصميم UI/UX فريد، مظهر ليلي/نهاري وحركة سلسة',
            'تجاوب تام للجوال (صفر تجاوز عرضي من 360px حتى 4K)',
            'SEO تقني كامل، Schema.org JSON-LD وخريطة XML وCore Web Vitals',
            'ربط النطاق الخاص + نشر مجاني سريع عبر Cloudflare Pages',
            'تسليم %100 من الكود المصدري النظيف ومستودع Git',
          ],
        },
        {
          id: 'webapp',
          badge: 'منتج متكامل',
          tone: 'forest',
          title: 'تطبيق ويب مخصص، SaaS أو أداة تفاعلية',
          subtitle: 'أكثر من مجرد موقع تعريفي — لوحات تحكم، حاسبات، محولات ومنصات ويب بقاعدة بيانات حقيقية.',
          duration: '2 – 4 أسابيع',
          proofLabel: 'دليل حي: TUVAL v21.0 وTO v0.6.1',
          proofHref: 'proje-tuval.html',
          items: [
            'واجهة تفاعلية حديثة بـ React 19 / Astro 5 / ES2024',
            'خلفية API بـ FastAPI أو Node.js أو Cloudflare Workers + D1 / PostgreSQL',
            'حسابات مستخدمين، بحث فوري وتصفية ديناميكية',
            'دعم PWA والعمل المحلي السريع بزمن استجابة صفري',
            'إعداد CI/CD واختبارات جودة وتوثيق تقني كامل',
          ],
        },
        {
          id: 'ai3d',
          badge: 'هندسة متخصصة',
          tone: 'ochre',
          title: 'أدوات ذكاء اصطناعي، WebGL 3D وإضافات متصفح',
          subtitle: 'تميّز بمساعدات AI متدفقة، أدوات ONNX محلية، عروض Three.js 3D أو إضافات Chrome/Edge.',
          duration: '1 – 3 أسابيع',
          proofLabel: 'دليل حي: Ritavo وHaKING AI وVECTRA 3D',
          proofHref: 'proje-ritavo.html',
          items: [
            'واجهات محادثة متدفقة (SSE) لـ Gemini / Groq / OpenAI وهندسة أوامر',
            'مشاهد Three.js ثلاثية الأبعاد وتجارب تمرير سينمائية',
            'إضافات Manifest V3 لمتصفحات Chrome وEdge وFirefox أو أدوات C++20',
            'تحديث المواقع القديمة البطيئة ورفع سرعتها وجودتها على الجوال',
            'حماية CSP وحدود استخدام آمنة واختبارات شاملة',
          ],
        },
      ]
    : isEn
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

  const services = isAr
    ? [
        { tag: 'مواقع الويب', title: 'مواقع الشركات ومعارض الأعمال والإطلاق', desc: 'هوية بصرية مخصصة، سرعة Lighthouse تتجاوز 95، SEO تقني متكامل وتجربة جوال بمستوى التطبيقات.' },
        { tag: 'تطبيقات ويب وSaaS', title: 'تطبيقات تفاعلية ولوحات بيانات', desc: 'حاسبات، محولات، بوابات عملاء، تطبيقات PWA تعمل دون إنترنت وأدوات إنتاجية مخصصة.' },
        { tag: 'الذكاء الاصطناعي', title: 'مساعدات AI وأدوات ONNX محلية', desc: 'خوادم FastAPI/Node.js بتدفق SSE، هندسة أوامر، نماذج ONNX داخل المتصفح وتكامل Gemini/Groq.' },
        { tag: 'إضافات وسطح مكتب', title: 'إضافات متصفح (MV3) وأدوات C++20', desc: 'إضافات Chrome/Edge/Firefox سريعة وبأقل الأذونات وتطبيقات ويندوز خفيفة محمولة.' },
        { tag: '3D والحركة', title: 'مشاهد Three.js ثلاثية الأبعاد', desc: 'حركة تمرير متقدمة بـ GSAP ScrollTrigger وLenis وThree.js تترك انطباعاً استثنائياً.' },
        { tag: 'تحديث وSEO', title: 'تطوير المواقع القديمة والسرعة وSEO', desc: 'إعادة تصميم المواقع البطيئة، معالجة مشاكل الجوال، إضافة JSON-LD والانتقال إلى Cloudflare.' },
      ]
    : isEn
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

  const faqs = isAr
    ? [
        { q: 'كم يستغرق بناء موقع ويب مخصص؟', a: 'عادة ما يتم تسليم موقع تعريفي أو معرض أعمال حديث خلال 5–10 أيام. أما تطبيقات الويب بقاعدة بيانات أو أدوات الذكاء الاصطناعي فتستغرق 2–4 أسابيع.' },
        { q: 'هل أمتلك %100 من الكود المصدري والنطاق؟', a: 'نعم بالكامل (%100). يُسلَّم المشروع كمستودع Git نظيف مع إرشادات النشر، وتُربط الاستضافة والنطاق بحساباتك الخاصة.' },
        { q: 'هل المشاريع مختبرة للجوال وSEO؟', a: 'نعم. يشمل كل تسليم اختبار تجاوب من 360px حتى 4K دون أي تجاوز عرضي، وتحسين صور WebP وبيانات Schema.org JSON-LD وخرائط XML.' },
      ]
    : isEn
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
            <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'WEB SİTESİ YAPTIR · ÖZEL YAZILIM · FREELANCE (BIONLUK)', 'HIRE ME · CUSTOM WEBSITES, AI & SOFTWARE', 'اطلب موقعك · تطوير برمجيات وذكاء اصطناعي')}</div>
            <h1>${t3(lang, 'Modern bir <span class="hero-title-accent">web sitesi yaptır</span>, özel yazılım veya AI projeni hemen başlat.', 'Commission a modern <span class="hero-title-accent">website</span>, AI tool, or custom software product.', 'اطلب <span class="hero-title-accent">موقعاً حديثاً</span> أو تطبيق ويب مخصصاً أو أداة ذكاء اصطناعي الآن.')}</h1>
            <p class="lead">${t3(
              lang,
              '<strong>Halit Güneş (HaKING)</strong> ile hızlı açılan, mobil uyumlu, teknik SEO’su eksiksiz kurumsal web siteleri, özel web uygulamaları, yapay zekâ arayüzleri, 3D WebGL vitrinleri ve tarayıcı eklentileri geliştirin. 20 saniyede hızlı sipariş kartı oluşturun veya doğrudan <strong>Bionluk</strong> üzerinden sipariş verin.',
              'Work directly with <strong>Halit Gunes (HaKING)</strong> to build blazing-fast, SEO-engineered corporate websites, interactive web apps, AI interfaces, 3D WebGL stages, and browser extensions. Start a 20-second quick order or book safely via <strong>Bionluk</strong>.',
              'اعمل مباشرة مع <strong>خالط غونيش (HaKING)</strong> لبناء مواقع فائقة السرعة ومهيأة لمحركات البحث، وتطبيقات ويب مخصصة، وواجهات ذكاء اصطناعي وWebGL 3D. أنشئ بطاقة طلبك في 20 ثانية أو اطلب بأمان عبر <strong>Bionluk</strong>.'
            )}</p>
            <div class="actions" style="margin-top:24px;">
              <button type="button" class="btn btn-accent btn-magnetic" data-open-order>${t3(lang, '⚡ 20 Saniyede Hızlı Sipariş', '⚡ 20-Second Quick Order', '⚡ طلب سريع في 20 ثانية')}</button>
              <a class="btn btn-forest btn-magnetic btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${t3(lang, 'Bionluk’ta Sipariş Ver ↗', 'Order on Bionluk ↗', 'اطلب عبر Bionluk ↗')}</span></a>
              <a class="btn btn-secondary" href="#kapsam-hesapla">${t3(lang, 'Kapsam & Süre Hesapla ↓', 'Configure Scope ↓', 'احسب النطاق والمدة ↓')}</a>
            </div>
          </div>

          <div class="hire-hero-card" data-spotlight>
            <div class="hire-card-top">
              <span class="live-pill">${t3(lang, 'Yeni Proje Alımı Açık', 'Available for New Projects', 'متاح للمشاريع الجديدة')}</span>
              <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${t3(lang, 'İstanbul · Uzaktan TR/Global', 'Istanbul · Remote Worldwide', 'إسطنبول · عمل عن بُعد عالمياً')}</span>
            </div>
            <div class="hire-trust-grid">
              <div class="hire-trust-stat"><strong class="mono">${projects.length}+</strong><span>${t3(lang, 'Yayında Canlı Ürün Kanıtı', 'Live Open-Source Proofs', 'منتجات حية مفتوحة')}</span></div>
              <div class="hire-trust-stat"><strong class="mono" dir="ltr">&lt; 24h</strong><span>${t3(lang, 'Ortalama Geri Dönüş Süresi', 'Avg. Response Time', 'متوسط زمن الرد')}</span></div>
              <div class="hire-trust-stat"><strong class="mono">100%</strong><span>${t3(lang, 'Kaynak Kodu & Git Teslimi', 'Source Code & Git Handover', 'تسليم الكود وGit')}</span></div>
              <div class="hire-trust-stat"><strong class="mono">SEO</strong><span>${t3(lang, 'Google, Mobil & Hız Garantisi', 'Mobile, Speed & Schema', 'ضمان الجوال وSEO')}</span></div>
            </div>
            <div class="hire-card-channels">
              <a class="social-pill social-bionluk" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span dir="ltr">bionluk.com/halitguns06</span></a>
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
          <div class="eyebrow">${t3(lang, '01 / ETKİLEŞİMLİ KAPSAM & SÜRE HESAPLAYICI', '01 / INTERACTIVE SCOPE & TIMELINE CONFIGURATOR', '01 / حاسبة النطاق والمدة التفاعلية')}</div>
          <h2 id="kapsam-hesapla-baslik">${t3(lang, 'Nasıl bir web sitesi veya yazılım yaptırmak istiyorsun?', 'What would you like to build?', 'ما الموقع أو التطبيق الذي ترغب في بنائه؟')}</h2>
          <p>${t3(lang, 'Proje türünü ve istediğin özellikleri seç; tahmini teslim süresi, önerilen teknoloji mimarisi ve teslimat listen anında oluşsun.', 'Select a project category and toggle add-ons to preview estimated timeline, stack, and deliverables instantly.', 'اختر نوع المشروع والإضافات لتظهر المدة التقديرية والتقنيات المقترحة وقائمة التسليمات فوراً.')}</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="projects.html">${t3(lang, `${projects.length} Canlı Referansı Gör →`, `View ${projects.length} Live Proofs →`, `عرض ${projects.length} مشروعاً حياً →`)}</a>
      </div>

      <div class="hire-config-shell" data-hire-configurator>
        <div class="hire-config-left">
          <div class="hire-config-block">
            <span class="hire-step-label mono">${t3(lang, '1. PROJE TÜRÜNÜ SEÇ', '1. CHOOSE PROJECT TYPE', '1. اختر نوع المشروع')}</span>
            <div class="hire-type-grid" role="radiogroup" aria-label="${t3(lang, 'Proje türü seçimi', 'Project type', 'نوع المشروع')}">
              <button type="button" class="hire-type-btn is-active" data-hc-type="kurumsal" aria-pressed="true">
                <strong>${t3(lang, 'Kurumsal / Portfolyo Web Sitesi', 'Corporate / Portfolio Website', 'موقع شركة / معرض أعمال')}</strong>
                <span>${t3(lang, 'Şirket, marka, kişisel site & ürün tanıtımı', 'Company, personal brand & product launch', 'موقع علامة تجارية أو شخصي أو إطلاق منتج')}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="webapp" aria-pressed="false">
                <strong>${t3(lang, 'Özel Web Uygulaması / SaaS', 'Custom Web App / SaaS Tool', 'تطبيق ويب مخصص / SaaS')}</strong>
                <span>${t3(lang, 'Hesaplayıcı, panel, araç veya veritabanlı sistem', 'Calculator, dashboard, converter or full-stack app', 'حاسبة، لوحة تحكم، أداة أو نظام بقاعدة بيانات')}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="ai" aria-pressed="false">
                <strong>${t3(lang, 'Yapay Zekâ & Chatbot Aracı', 'AI Assistant & Automation', 'مساعد ذكاء اصطناعي وأتمتة')}</strong>
                <span>${t3(lang, 'Gemini/Groq/OpenAI akışlı asistan & otomasyon', 'Gemini/Groq/OpenAI SSE app & workflows', 'مساعد متدفق بـ Gemini/Groq/OpenAI وأتمتة')}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="extension" aria-pressed="false">
                <strong>${t3(lang, 'Tarayıcı Eklentisi (Chrome / Edge)', 'Browser Extension (MV3)', 'إضافة متصفح (Chrome / Edge)')}</strong>
                <span>${t3(lang, 'Manifest V3 verimlilik veya otomasyon eklentisi', 'Cross-browser productivity or utility extension', 'إضافة إنتاجية أو أتمتة بـ Manifest V3')}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="3d" aria-pressed="false">
                <strong>${t3(lang, '3D WebGL & İnteraktif Lansman', '3D WebGL & Interactive Launch', 'موقع WebGL 3D تفاعلي')}</strong>
                <span>${t3(lang, 'Three.js 3D ürün vitrini & Scroll Cinema akışı', 'Three.js 3D showcase & Scroll Cinema', 'معرض منتجات Three.js وحركة تمرير سينمائية')}</span>
              </button>
              <button type="button" class="hire-type-btn" data-hc-type="revamp" aria-pressed="false">
                <strong>${t3(lang, 'Mevcut Site Yenileme & SEO', 'Site Modernization & SEO', 'تحديث موقع وتحسين SEO')}</strong>
                <span>${t3(lang, 'Tasarım modernizasyonu, mobil onarım & hız artışı', 'UI overhaul, mobile fixes & Lighthouse speed', 'تحديث التصميم وإصلاح الجوال ومضاعفة السرعة')}</span>
              </button>
            </div>
          </div>

          <div class="hire-config-block">
            <span class="hire-step-label mono">${t3(lang, '2. EK ÖZELLİKLERİ AÇ / KAPAT', '2. TOGGLE ADD-ONS', '2. اختر الميزات الإضافية')}</span>
            <div class="hire-addon-grid">
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="design" checked><span>${t3(lang, 'Özgün UI + Koyu/Açık Tema', 'Custom UI + Dark/Light Theme', 'تصميم مخصص + ليلي/نهاري')}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="seo" checked><span>${t3(lang, 'Tam Teknik SEO + Google Kayıt', 'Full Technical SEO + Schema', 'SEO تقني كامل + Schema')}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="motion" checked><span>${t3(lang, 'Modern Scroll Animasyonları', 'Modern Scroll Motion', 'حركات تمرير حديثة')}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="api"><span>${t3(lang, 'Backend API & Veritabanı', 'Backend API & Database', 'خلفية API وقاعدة بيانات')}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="i18n"><span>${t3(lang, 'Çok Dilli Destek (TR / EN / AR)', 'Multi-Language (TR / EN / AR)', 'تعدد اللغات (AR / EN / TR)')}</span></label>
              <label class="hire-addon-pill"><input type="checkbox" data-hc-addon="deploy" checked><span>${t3(lang, 'Alan Adı & Cloudflare Yayın', 'Domain & Cloudflare Deploy', 'ربط النطاق ونشر Cloudflare')}</span></label>
            </div>
          </div>
        </div>

        <aside class="hire-config-summary" data-spotlight>
          <div class="hire-summary-head">
            <span class="tag tag-accent">${t3(lang, 'CANLI PLAN ÖZETİ', 'LIVE PLAN SUMMARY', 'ملخص الخطة الحي')}</span>
            <span class="live-pill mono" style="font-size:0.7rem;">${t3(lang, 'Ücretsiz Ön Değerlendirme', 'Free Discovery Call', 'استشارة أولية مجانية')}</span>
          </div>
          <h3 data-hc-title>${t3(lang, 'Kurumsal / Portfolyo Web Sitesi', 'Corporate / Portfolio Website', 'موقع شركة / معرض أعمال')}</h3>
          <div class="hire-summary-metrics">
            <div class="hire-metric-pill">
              <span class="mono">${t3(lang, 'TAHMİNİ TESLİM', 'EST. DELIVERY', 'المدة التقديرية')}</span>
              <strong data-hc-eta>${t3(lang, '5 – 10 Gün', '5 – 10 Days', '5 – 10 أيام')}</strong>
            </div>
            <div class="hire-metric-pill">
              <span class="mono">${t3(lang, 'ÖNERİLEN YIĞIN', 'RECOMMENDED STACK', 'التقنيات المقترحة')}</span>
              <strong data-hc-stack dir="ltr">HTML5 · Modern CSS · ES2024 · Cloudflare</strong>
            </div>
          </div>
          <div class="hire-summary-list-wrap">
            <span class="mono hire-step-label">${t3(lang, 'TESLİMAT KAPSAMINA DAHİL', 'INCLUDED IN DELIVERY', 'مشمول في التسليم')}</span>
            <ul class="hire-summary-list" data-hc-deliverables></ul>
          </div>
          <div class="hire-summary-actions">
            <button type="button" class="btn btn-accent" style="width:100%;" data-hc-apply>${t3(lang, 'Bu Planı Brief’e Aktar & Teklif Al ↓', 'Send Plan to Brief Builder ↓', 'نقل الخطة لنموذج الطلب ↓')}</button>
            <div class="hire-summary-row2">
              <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-open-order>${t3(lang, '⚡ Hızlı Sipariş', '⚡ Quick Order', '⚡ طلب سريع')}</button>
              <a class="btn btn-forest btn-sm btn-icon" style="flex:1;" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk ↗</span></a>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="section section-band" id="paketler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${t3(lang, '02 / HİZMET PAKETLERİ · ŞEFFAF TESLİMAT', '02 / SERVICE PACKAGES · TRANSPARENT DELIVERY', '02 / باقات الخدمات · تسليم شفاف')}</div>
            <h2>${t3(lang, 'İhtiyacına göre 3 net mühendislik paketi', '3 focused engineering tiers', '3 باقات هندسية واضحة حسب احتياجك')}</h2>
            <p>${t3(lang, 'Gizli maliyet veya hazır şablon karmaşası yok. Her paket temiz kod, mobil doğrulama ve canlı yayın desteğiyle teslim edilir.', 'No bloated templates or hidden fees — every tier ships with clean code, mobile QA, and live deployment.', 'بدون قوالب ثقيلة أو تكاليف خفية — كل باقة تُسلَّم بكود نظيف واختبار جوال ونشر مباشر.')}</p>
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
                  <button type="button" class="btn ${pkg.tone === 'forest' ? 'btn-forest' : 'btn-accent'} btn-sm" style="width:100%;" data-pick-package="${esc(pkg.id)}">${t3(lang, 'Bu Paketi Seç & Brief Hazırla ↓', 'Select Tier & Draft Brief ↓', 'اختر الباقة وأنشئ الطلب ↓')}</button>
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
          <div class="eyebrow">${t3(lang, '03 / UZMANLIK ALANLARI & SÜREÇ', '03 / CAPABILITIES & PROCESS', '03 / مجالات الخبرة ومسار العمل')}</div>
          <h2>${t3(lang, 'Hangi tür web ve yazılım projelerini geliştiriyorum?', '6 core areas backed by live production code', '6 مجالات أساسية مدعومة بمشاريع حية')}</h2>
        </div>
        <a class="btn btn-secondary btn-sm" href="projects.html">${t3(lang, 'Canlı Referansları Gör →', 'Live Proofs →', 'المشاريع الحية →')}</a>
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
        <div class="hire-process-step"><span class="mono">01</span><strong>${t3(lang, 'Keşif & Brief', 'Discovery', 'التحليل والملخص')}</strong><small>${t3(lang, 'Hedef, kapsam ve teslim takvimi netleşir.', 'Goals, scope & milestones locked.', 'تحديد الأهداف والنطاق والجدول الزمني.')}</small></div>
        <div class="hire-process-step"><span class="mono">02</span><strong>${t3(lang, 'Tasarım & Mimari', 'Architecture', 'التصميم والمعمارية')}</strong><small>${t3(lang, 'Modern UI akışı ve hız mimarisi kurulur.', 'UI flow & performance blueprint.', 'بناء تجربة المستخدم وهيكل الأداء.')}</small></div>
        <div class="hire-process-step"><span class="mono">03</span><strong>${t3(lang, 'Geliştirme', 'Engineering', 'التطوير والبرمجة')}</strong><small>${t3(lang, 'Canlı ara önizlemelerle şeffaf kodlama.', 'Transparent builds & live previews.', 'برمجة شفافة مع معاينات حية مستمرة.')}</small></div>
        <div class="hire-process-step"><span class="mono">04</span><strong>${t3(lang, 'Mobil & SEO QA', 'Mobile & SEO QA', 'اختبار الجوال وSEO')}</strong><small>${t3(lang, '360px–4K mobil test, hız ve JSON-LD kontrolü.', '360px–4K audit, speed & JSON-LD.', 'فحص 360px–4K والسرعة وJSON-LD.')}</small></div>
        <div class="hire-process-step"><span class="mono">05</span><strong>${t3(lang, 'Yayın & Kod Teslimi', 'Launch & Handover', 'الإطلاق وتسليم الكود')}</strong><small>${t3(lang, 'Alan adı yayını ve %100 kaynak kod devri.', 'Custom domain & 100% Git transfer.', 'ربط النطاق وتسليم %100 من الكود.')}</small></div>
      </div>
    </section>

    <section class="section section-band" id="brief-olustur">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${t3(lang, '04 / ETKİLEŞİMLİ PROJE KAPSAM OLUŞTURUCU', '04 / INTERACTIVE PROJECT BRIEF BUILDER', '04 / منشئ ملخص الطلب التفاعلي')}</div>
            <h2>${t3(lang, '2 dakikada yapılandırılmış proje brief’i hazırla', 'Generate a structured project brief in 2 minutes', 'أنشئ ملخص مشروعك المنظم في دقيقتين')}</h2>
            <p>${t3(
              lang,
              `Seçimlerinize göre sağdaki teknik özet anlık güncellenir. Hazırlanan brief’i tek tıkla kopyalayıp <strong>Bionluk</strong> mesajına yapıştırabilir veya doğrudan <strong>${site.author.email}</strong> adresine gönderebilirsiniz.`,
              `The live preview updates as you type. Copy it directly into a <strong>Bionluk</strong> message or open a ready email draft to <strong>${site.author.email}</strong>.`,
              `تتحدث المعاينة فورياً أثناء الكتابة. انسخ الملخص بنقرة واحدة إلى <strong>Bionluk</strong> أو افتح مسودة بريد جاهزة إلى <strong>${site.author.email}</strong>.`
            )}</p>
          </div>
        </div>

        <div class="grid-2" style="align-items:start;">
          <form class="panel form-grid" id="brief-builder-form">
            <div class="grid-2">
              <div class="form-row">
                <label for="brief-name">${t3(lang, 'Adınız / Marka', 'Your Name / Brand', 'الاسم / العلامة التجارية')}</label>
                <input id="brief-name" type="text" placeholder="${t3(lang, 'Örn. Ahmet Yılmaz / Firma Adı', 'e.g. Alex Rivera / Company', 'مثال: أحمد علي / اسم الشركة')}" maxlength="100">
              </div>
              <div class="form-row">
                <label for="brief-email">${t3(lang, 'E-posta Adresiniz', 'Your Email', 'بريدك الإلكتروني')}</label>
                <input id="brief-email" type="email" placeholder="${t3(lang, 'ornek@alanadi.com', 'you@company.com', 'name@company.com')}" maxlength="150">
              </div>
            </div>

            <div class="grid-2">
              <div class="form-row">
                <label for="brief-type">${t3(lang, 'Proje Türü', 'Project Type', 'نوع المشروع')}</label>
                <select id="brief-type">
                  <option selected>${t3(lang, 'Kurumsal / Portfolyo Web Sitesi & SEO', 'Corporate / Portfolio Website & SEO', 'موقع تعريفي / شركة وSEO')}</option>
                  <option>${t3(lang, 'Özel Web Uygulaması / SaaS Aracı', 'Custom Web Application / SaaS Tool', 'تطبيق ويب مخصص / أداة SaaS')}</option>
                  <option>${t3(lang, 'Yapay Zekâ Sohbet / API Entegrasyonu', 'AI Chat / LLM API Integration', 'دمج ذكاء اصطناعي / شات بوت API')}</option>
                  <option>${t3(lang, 'Tarayıcı Eklentisi (Chrome / Edge / Firefox)', 'Browser Extension (Chrome / Edge / Firefox)', 'إضافة متصفح (Chrome / Edge / Firefox)')}</option>
                  <option>${t3(lang, '3D WebGL / Three.js Ürün Vitrini', '3D WebGL / Three.js Product Stage', 'عرض منتجات ثلاثي الأبعاد Three.js')}</option>
                  <option>${t3(lang, 'Mevcut Site Yenileme & Hız Optimizasyonu', 'Site Modernization & Speed Optimization', 'تحديث موقع حالي وتحسين السرعة')}</option>
                </select>
              </div>
              <div class="form-row">
                <label for="brief-timeline">${t3(lang, 'Hedef Zaman Çizelgesi', 'Target Timeline', 'الجدول الزمني المستهدف')}</label>
                <select id="brief-timeline">
                  <option selected>${t3(lang, '5 – 10 Gün (Kurumsal / Portfolyo Site)', '5 – 10 Days (Corporate / Portfolio)', '5 – 10 أيام (موقع تعريفي / شركة)')}</option>
                  <option>${t3(lang, '1 – 2 Hafta (Hızlı MVP / Araç / Eklenti)', '1 – 2 Weeks (Fast MVP / Tool / Extension)', '1 – 2 أسبوع (MVP سريع / أداة / إضافة)')}</option>
                  <option>${t3(lang, '2 – 4 Hafta (Özel Web Uygulaması / AI)', '2 – 4 Weeks (Full-Stack Web App / AI)', '2 – 4 أسابيع (تطبيق ويب / ذكاء اصطناعي)')}</option>
                  <option>${t3(lang, 'Esnek / Görüşmede Netleşecek', 'Flexible / Discuss Together', 'مرن / يُحدد أثناء النقاش')}</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <label>${t3(lang, 'İhtiyaç Duyulan Özellikler', 'Required Features', 'الميزات المطلوبة')}</label>
              <div class="checkbox-grid">
                <label class="check-card"><input type="checkbox" name="feature" value="${t3(lang, 'Özgün UI/UX tasarım, etkileşimli JS & koyu/açık tema', 'Custom UI/UX design & dark/light themes', 'تصميم UI/UX مخصص ومظهر ليلي/نهاري')}" checked><span>${t3(lang, 'Özgün tasarım & tema', 'Custom UI & theme', 'تصميم مخصص ومظهر')}</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${t3(lang, 'Tam mobil uyumluluk (Responsive / PWA)', 'Full mobile responsiveness (PWA)', 'تجاوب كامل للجوال وتطبيق PWA')}" checked><span>${t3(lang, 'Mobil & PWA uyumu', 'Mobile & PWA', 'تجاوب الجوال وPWA')}</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${t3(lang, 'Teknik SEO, JSON-LD, sitemap & hız optimizasyonu', 'Technical SEO, JSON-LD & Core Web Vitals', 'SEO تقني وJSON-LD وخريطة موقع')}" checked><span>${t3(lang, 'Teknik SEO & Hız', 'Technical SEO & Speed', 'SEO تقني والسرعة')}</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${t3(lang, 'Backend API & Veritabanı (FastAPI / Node / PostgreSQL)', 'Backend API & Database (FastAPI / Node / D1 / Postgres)', 'خلفية API وقاعدة بيانات')}"><span>Backend API &amp; DB</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${t3(lang, 'Yapay Zekâ / LLM akışlı entegrasyon', 'AI / LLM Streaming Integration', 'دمج ذكاء اصطناعي / LLM')}"><span>${t3(lang, 'AI / LLM Entegrasyonu', 'AI / LLM Integration', 'دمج الذكاء الاصطناعي')}</span></label>
                <label class="check-card"><input type="checkbox" name="feature" value="${t3(lang, 'Çok dilli arayüz (TR/EN/AR)', 'Multi-language support (TR / EN / AR)', 'واجهة متعددة اللغات (AR / EN / TR)')}"><span>${t3(lang, 'Çok Dilli Destek', 'Multi-Language', 'تعدد اللغات')}</span></label>
              </div>
            </div>

            <div class="form-row">
              <label for="brief-notes">${t3(lang, 'Proje Özeti & Hedefler', 'Project Summary & Goals', 'ملخص المشروع والأهداف')}</label>
              <textarea id="brief-notes" placeholder="${t3(lang, 'Nasıl bir web sitesi veya yazılım yaptırmak istiyorsunuz? Varsa beğendiğiniz örnek siteleri veya mevcut alan adınızı ekleyin...', 'Briefly describe what you want to build, reference sites, or your existing domain...', 'صف بإيجاز ما تريد بناءه، والمواقع المرجعية أو النطاق الحالي إن وجد...')}"></textarea>
            </div>

            <div class="actions">
              <button type="submit" class="btn btn-accent">${t3(lang, 'E-posta ile Gönder ↗', 'Open Email Draft ↗', 'إرسال عبر البريد ↗')}</button>
              <button type="button" class="btn btn-secondary" id="brief-copy" data-copy-text="">${t3(lang, 'Özeti Kopyala', 'Copy Brief', 'نسخ الملخص')}</button>
              <a class="btn btn-forest btn-sm btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>${t3(lang, 'Bionluk’ta Paylaş ↗', 'Share on Bionluk ↗', 'مشاركة على Bionluk ↗')}</span></a>
            </div>
            <p id="brief-status" class="form-status" role="status" aria-live="polite"></p>
          </form>

          <div class="panel sticky-desktop-panel">
            <div class="eyebrow">${t3(lang, 'CANLI BRIEF ÖNİZLEMESİ', 'LIVE BRIEF PREVIEW', 'معاينة حية للملخص')}</div>
            <p style="font-size:0.88rem;margin-bottom:14px;">${t3(lang, 'Bu statik sitede form bilgileri hiçbir üçüncü taraf sunucuya kaydedilmez; doğrudan sizin e-posta taslağınıza aktarılır veya Bionluk mesajına yapıştırmak için kopyalanır.', 'Zero third-party form tracking — your brief stays strictly in your browser until you copy or send it.', 'لا يتم إرسال بياناتك لأي خادم خارجي — تبقى داخل متصفحك حتى تنسخها أو ترسلها بنفسك.')}</p>
            <div class="code-block" style="margin:0 0 16px;">
              <div class="code-head"><span dir="ltr">project-brief.txt</span><span>${t3(lang, 'Otomatik Güncellenir', 'Live Sync', 'تحديث تلقائي')}</span></div>
              <pre id="brief-preview" style="white-space:pre-wrap;"></pre>
            </div>
            <div style="display:grid;gap:10px;">
              <a id="brief-mailto" class="btn btn-accent" style="width:100%;" href="mailto:${site.author.email}">${t3(lang, 'E-posta Uygulamasında Aç ↗', 'Open in Mail App ↗', 'فتح في تطبيق البريد ↗')}</a>
              <a class="btn btn-forest btn-icon" style="width:100%;" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${t3(lang, 'Bionluk Üzerinden Sipariş Başlat ↗', 'Start Order on Bionluk ↗', 'ابدأ الطلب عبر Bionluk ↗')}</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section wrap">
      <div class="prose prose-wide">
        <div class="eyebrow">${t3(lang, 'WEB SİTESİ & YAZILIM YAPTIRMA REHBERİ · SSS', 'FREELANCE & CUSTOM BUILD FAQ', 'الأسئلة الشائعة حول طلب المشاريع')}</div>
        <h2 style="margin-top:0;border:0;padding:0;">${t3(lang, 'Site yaptırırken en sık sorulan sorular', 'Frequently asked questions', 'الأسئلة الأكثر شيوعاً قبل بدء المشروع')}</h2>
        <div class="faq-list">
          ${faqs.map((f, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: t3(
      lang,
      'Web Sitesi Yaptır & Özel Yazılım (Site Yaptır / İş Ver) — Halit Güneş | HaKING',
      'Hire Halit Gunes — Custom Websites, Web Apps, AI & 3D Engineering | HaKING',
      'اطلب موقعاً أو تطبيقاً مخصصاً — خالط غونيش (HaKING)'
    ),
    description: t3(
      lang,
      'Profesyonel, hızlı, mobil ve Google SEO uyumlu web sitesi yaptır! Halit Güneş (HaKING) ile kurumsal web sitesi, özel web uygulaması, yapay zekâ aracı, 3D WebGL vitrin veya tarayıcı eklentisi yaptırın. Bionluk (halitguns06) veya canlı brief aracıyla hemen teklif alın.',
      'Commission a high-speed, mobile-flawless, SEO-engineered website, custom SaaS app, AI assistant, 3D WebGL stage, or browser extension from Halit Gunes (HaKING).',
      'اطلب موقعاً احترافياً سريعاً ومتجاوباً ومهيأ لـ Google SEO، أو تطبيق ويب مخصص أو أداة ذكاء اصطناعي مباشرة من خالط غونيش (HaKING).'
    ),
    canonicalPath: `${prefix}proje-yaptir.html`,
    trPath: 'proje-yaptir.html',
    enPath: 'en/proje-yaptir.html',
    arPath: 'ar/proje-yaptir.html',
    activeNav: 'hire',
    ogImage: site.author.studioOg,
    secondaryOgImage: site.author.photoOg,
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: t3(lang, 'Web Sitesi Geliştirme, Özel Web Uygulaması & Yapay Zekâ Mühendisliği', 'Custom Web Development, Web Apps, AI & 3D Engineering', 'تطوير مواقع الويب والتطبيقات المخصصة والذكاء الاصطناعي'),
        provider: { '@id': `${site.domain}/#person` },
        areaServed: ['TR', 'Worldwide'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t3(lang, 'HaKING Özel Yazılım & Web Paketleri', 'HaKING Custom Software & Web Packages', 'باقات استوديو HaKING للبرمجيات والويب'),
          itemListElement: packages.map((pkg, idx) => ({
            '@type': 'Offer',
            position: idx + 1,
            itemOffered: { '@type': 'Service', name: pkg.title, description: pkg.subtitle },
          })),
        },
        url: `${site.domain}/${prefix}proje-yaptir.html`,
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
  const isAr = lang === 'ar';
  const isSub = isEn || isAr;
  const site = getSite(lang);
  const projects = getProjects(lang);
  const base = isSub ? '../' : '';
  const prefix = isEn ? 'en/' : isAr ? 'ar/' : '';

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, 'İletişime Geç', 'Contact', 'تواصل معنا') },
  ];

  const channels = [
    { cls: 'social-github', icon: iconGitHub(20), name: 'GitHub', handle: 'github.com/HaKING06', desc: t3(lang, `${projects.length} açık kaynak depo & Issue`, `${projects.length} open-source repos & Issues`, `${projects.length} مستودعاً مفتوحاً وIssues`), href: site.author.github, me: true },
    { cls: 'social-gdev', icon: iconGoogleDev(20), name: 'Google Developer', handle: 'g.dev/halitgunes', desc: t3(lang, `${site.googleDevBadges.length} rozet · Premium & GDG Istanbul`, `${site.googleDevBadges.length} badges · Premium & GDG Istanbul`, `${site.googleDevBadges.length} شارة · Premium وGDG Istanbul`), href: site.author.googleDev, me: true },
    { cls: 'social-youtube', icon: iconYouTube(20), name: 'YouTube', handle: 'youtube.com/@gunshalit', desc: t3(lang, 'Video ve geliştirme paylaşımları', 'Videos & developer updates', 'فيديوهات وتحديثات تطوير'), href: site.author.youtube, me: false },
    { cls: 'social-discord', icon: iconDiscord(20), name: 'Discord', handle: t3(lang, 'Halit Güneş · HaKING', 'Halit Gunes · HaKING', 'خالط غونيش · HaKING'), desc: t3(lang, 'Topluluk & hızlı geliştirici sohbeti', 'Direct developer chat', 'تواصل مباشر مع المطوّر'), href: site.author.discord, me: false },
    { cls: 'social-steam', icon: iconSteam(20), name: 'Steam', handle: t3(lang, 'Steam Topluluk Profili', 'Steam Community Profile', 'ملف Steam'), desc: t3(lang, 'CS2 & oyun ekosistemi profili', 'CS2 & gaming ecosystem', 'منظومة CS2 والألعاب'), href: site.author.steam, me: false },
    { cls: 'social-vcard', icon: iconVCard(20), name: t3(lang, 'Dijital Kartvizit', 'Digital vCard', 'بطاقة اتصال vCard'), handle: 'halit-gunes.vcf', desc: t3(lang, 'Tek tıkla telefon rehberine kaydet', 'Save directly to phone contacts', 'حفظ مباشر في جهات اتصال الهاتف'), href: `${base}${site.author.vcard}`, download: 'Halit-Gunes-HaKING.vcf' },
  ];

  const bodyHtml = `
    <header class="page-intro contact-hero-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'İLETİŞİME GEÇ', 'CONTACT', 'تواصل معنا')} · ${esc(site.author.name)} (${esc(site.author.handle)})</div>
        <h1>${t3(lang, 'Doğrudan ulaşın, <span class="hero-title-accent">fikrinizi konuşalım</span>.', 'Reach out directly, <span class="hero-title-accent">let’s talk</span>.', 'تواصل مباشرة، <span class="hero-title-accent">ولنناقش فكرتك</span>.')}</h1>
        <p class="lead">${t3(
          lang,
          'Yeni bir web sitesi veya yazılım projesi yaptırmak, açık kaynak ürünler hakkında geri bildirim paylaşmak ya da profesyonel iş birliği kurmak için en uygun kanalı seçin. Tüm mesajlara doğrudan <strong>Halit Güneş</strong> yanıt verir.',
          'Whether you want to commission a website or software build, share open-source feedback, or explore collaboration, choose your preferred channel below. <strong>Halit Gunes</strong> replies directly.',
          'سواء كنت ترغب في طلب موقع أو تطبيق ويب، أو مشاركة ملاحظة على المشاريع المفتوحة، أو التعاون المهني، اختر القناة الأنسب أدناه. يرد <strong>خالط غونيش</strong> على جميع الرسائل مباشرة.'
        )}</p>
        <div class="actions" style="margin-top:20px;">
          <button type="button" class="btn btn-accent btn-magnetic" data-open-order>${t3(lang, '⚡ 20 Saniyede Hızlı Sipariş Kartı', '⚡ 20-Second Quick Order Ticket', '⚡ بطاقة طلب سريعة في 20 ثانية')}</button>
          <a class="btn btn-forest btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>${t3(lang, 'Bionluk’ta Sipariş ↗', 'Order on Bionluk ↗', 'اطلب عبر Bionluk ↗')}</span></a>
        </div>
      </div>
    </header>

    <section class="section-tight wrap" aria-label="${t3(lang, 'Öncelikli iletişim kanalları', 'Priority contact channels', 'قنوات التواصل المباشر')}">
      <div class="contact-hub-grid">
        <article class="contact-hub-card contact-hub-email" data-spotlight data-reveal>
          <div class="contact-hub-top">
            <span class="tag tag-accent">${t3(lang, 'DOĞRUDAN E-POSTA', 'DIRECT EMAIL', 'بريد مباشر')}</span>
            <span class="live-pill mono" style="font-size:0.7rem;">${t3(lang, 'Yanıt < 24 Saat', 'Reply < 24h', 'رد خلال 24 ساعة')}</span>
          </div>
          <h2 dir="ltr">${site.author.email}</h2>
          <p>${t3(lang, 'Proje teklifleri, kurumsal iş birlikleri, güvenlik bildirimleri ve teknik yazılar için birincil iletişim adresi.', 'Primary inbox for project inquiries, engineering collaborations, security disclosures, and editorial notes.', 'البريد الأساسي لطلبات المشاريع، التعاون المهني، البلاغات الأمنية والمراسلات المباشرة.')}</p>
          <div class="actions" style="margin-top:auto;">
            <a class="btn btn-accent btn-sm" href="mailto:${site.author.email}">${t3(lang, 'E-posta Gönder ↗', 'Send Email ↗', 'إرسال بريد ↗')}</a>
            <button type="button" class="btn btn-secondary btn-sm" data-copy-text="${site.author.email}">${t3(lang, 'Adresi Kopyala', 'Copy Email', 'نسخ البريد')}</button>
          </div>
        </article>

        <article class="contact-hub-card contact-hub-bionluk" data-spotlight data-reveal>
          <div class="contact-hub-top">
            <span class="tag tag-forest">${t3(lang, 'FREELANCE & SİPARİŞ', 'FREELANCE ORDERS', 'طلبات العمل الحر')}</span>
            <span class="mono" style="font-size:0.72rem;color:var(--forest);">${t3(lang, 'Güvenli Ödeme', 'Escrow Protected', 'دفع محمي')}</span>
          </div>
          <h2 class="brand-heading">${iconBionluk(24)}<span>Bionluk</span></h2>
          <p>${t3(lang, `Web sitesi yaptırmak, mevcut sitenizi yeniletmek veya özel araç siparişi vermek için <strong dir="ltr">${site.author.bionlukDisplay}</strong>.`, `Commission websites, UI revamps, or custom tools securely via <strong>${site.author.bionlukDisplay}</strong>.`, `اطلب موقعاً أو تحديث واجهة أو أداة مخصصة بأمان عبر <strong dir="ltr">${site.author.bionlukDisplay}</strong>.`)}</p>
          <div class="actions" style="margin-top:auto;">
            <a class="btn btn-forest btn-sm btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>${t3(lang, 'Bionluk’tan Yaz ↗', 'Message on Bionluk ↗', 'مراسلة عبر Bionluk ↗')}</span></a>
            <a class="text-link" href="proje-yaptir.html" style="font-size:0.82rem;margin-inline-start:auto;">${t3(lang, 'Kapsam Hesapla →', 'Estimate Scope →', 'احسب النطاق →')}</a>
          </div>
        </article>

        <article class="contact-hub-card contact-hub-linkedin" data-spotlight data-reveal>
          <div class="contact-hub-top">
            <span class="tag">${t3(lang, 'PROFESYONEL AĞ', 'PROFESSIONAL NETWORK', 'الشبكة المهنية')}</span>
            <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${t3(lang, 'İstanbul, TR', 'Istanbul, TR', 'إسطنبول، تركيا')}</span>
          </div>
          <h2 class="brand-heading social-linkedin">${iconLinkedIn(24)}<span>LinkedIn</span></h2>
          <p>${t3(lang, `Kariyer bağlantıları, staj / ekip iş birlikleri ve güncel mühendislik paylaşımları için <strong dir="ltr">${site.author.linkedinDisplay}</strong>.`, `Connect for engineering roles, partnerships, and updates at <strong>${site.author.linkedinDisplay}</strong>.`, `تواصل للشراكات وفرص العمل والتحديثات الهندسية عبر <strong dir="ltr">${site.author.linkedinDisplay}</strong>.`)}</p>
          <div class="actions" style="margin-top:auto;">
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>${t3(lang, 'Bağlantı Kur ↗', 'Connect ↗', 'تواصل ↗')}</span></a>
            <a class="text-link" href="hakkimda.html" style="font-size:0.82rem;margin-inline-start:auto;">${t3(lang, 'Özgeçmiş →', 'Resume →', 'السيرة الذاتية →')}</a>
          </div>
        </article>
      </div>
    </section>

    <section class="section wrap">
      <div class="contact-main-split">
        <form class="panel contact-composer" id="contact-form" data-spotlight>
          <div class="eyebrow">${t3(lang, 'AKILLI MESAJ OLUŞTURUCU · SIFIR İZLEYİCİ', 'SMART MESSAGE COMPOSER · ZERO TRACKERS', 'منشئ الرسائل الذكي · بدون تتبع')}</div>
          <h2>${t3(lang, 'Hızlıca Mesaj Hazırla', 'Compose a Quick Message', 'أرسل رسالة سريعة')}</h2>
          <p style="font-size:0.89rem;margin-bottom:4px;">${t3(lang, 'Konunu tek tıkla seç; mesajın cihazındaki e-posta uygulamasına hazır taslak olarak açılsın ya da panoya kopyalansın.', 'Pick a topic to open a ready draft in your mail app or copy straight to clipboard.', 'اختر الموضوع بنقرة واحدة لتُفتح رسالتك كمسودة جاهزة في بريدك أو تُنسخ للحافظة.')}</p>

          <div class="contact-topic-pills" role="group" aria-label="${t3(lang, 'Hızlı konu seçimi', 'Quick topic', 'اختيار الموضوع السريع')}">
            <button type="button" class="topic-pill is-active" data-contact-topic="${t3(lang, 'Web Sitesi / Proje Yaptırma', 'Website / Project Commission', 'طلب موقع ويب / مشروع')}" data-contact-subj="${t3(lang, 'Web Sitesi / Özel Yazılım Talebi', 'Website / Custom Software Inquiry', 'طلب تطوير موقع / برمجة مخصصة')}">${t3(lang, 'Web Sitesi Yaptır', 'Build a Website', 'اطلب موقع ويب')}</button>
            <button type="button" class="topic-pill" data-contact-topic="${t3(lang, 'Yapay Zekâ & Özel Yazılım', 'AI & Custom Software', 'ذكاء اصطناعي وبرمجيات مخصصة')}" data-contact-subj="${t3(lang, 'Yapay Zekâ / Özel Yazılım İş Birliği', 'AI / Custom Software Collaboration', 'تعاون ذكاء اصطناعي وبرمجة مخصصة')}">${t3(lang, 'AI & Özel Yazılım', 'AI & Software', 'ذكاء اصطناعي وبرمجة')}</button>
            <button type="button" class="topic-pill" data-contact-topic="${t3(lang, 'Açık Kaynak Geri Bildirimi', 'Open-Source Feedback', 'ملاحظات المشاريع المفتوحة')}" data-contact-subj="${t3(lang, 'HaKING Açık Kaynak Geri Bildirimi', 'HaKING Open-Source Feedback', 'ملاحظة حول مشاريع HaKING المفتوحة')}">${t3(lang, 'Açık Kaynak / Hata', 'Open-Source / Bug', 'مفتوح المصدر / خطأ')}</button>
            <button type="button" class="topic-pill" data-contact-topic="${t3(lang, 'Genel İletişim & İş Birliği', 'General Collaboration', 'تواصل وتعاون عام')}" data-contact-subj="${t3(lang, 'İletişim & İş Birliği', 'Collaboration & Contact', 'تواصل وتعاون')}">${t3(lang, 'İş Birliği / Genel', 'Collaboration', 'تعاون / عام')}</button>
          </div>
          <input type="hidden" id="c-topic" name="topic" value="${t3(lang, 'Web Sitesi / Proje Yaptırma', 'Website / Project Commission', 'طلب موقع ويب / مشروع')}">

          <div class="grid-2">
            <div class="form-row">
              <label for="c-name">${t3(lang, 'Ad Soyad', 'Full Name', 'الاسم الكامل')}</label>
              <input id="c-name" name="name" type="text" autocomplete="name" placeholder="${t3(lang, 'Adınız Soyadınız', 'Your Name', 'اسمك الكامل')}" required maxlength="100">
            </div>
            <div class="form-row">
              <label for="c-email">${t3(lang, 'E-posta Adresi', 'Email Address', 'البريد الإلكتروني')}</label>
              <input id="c-email" name="email" type="email" autocomplete="email" placeholder="${t3(lang, 'ornek@alanadi.com', 'you@domain.com', 'name@domain.com')}" required maxlength="180">
            </div>
          </div>

          <div class="form-row">
            <label for="c-subject">${t3(lang, 'Konu Başlığı', 'Subject', 'موضوع الرسالة')}</label>
            <input id="c-subject" name="subject" type="text" value="${t3(lang, 'Web Sitesi / Özel Yazılım Talebi', 'Website / Custom Software Inquiry', 'طلب تطوير موقع / برمجة مخصصة')}" required maxlength="140">
          </div>

          <div class="form-row">
            <label for="c-message">${t3(lang, 'Mesajınız', 'Your Message', 'رسالتك')}</label>
            <textarea id="c-message" name="message" placeholder="${t3(lang, 'Kısaca projenizden, hedeflerinizden veya iletmek istediğiniz konudan bahsedin...', 'Briefly share your project goals, timeline, or question...', 'شاركنا بإيجاز أهداف مشروعك أو المدة أو استفسارك...')}" required minlength="10" maxlength="4000"></textarea>
          </div>

          <div class="actions">
            <button type="submit" class="btn btn-accent">${t3(lang, 'E-posta Taslağını Aç ↗', 'Open Email Draft ↗', 'فتح مسودة البريد ↗')}</button>
            <button type="button" class="btn btn-secondary" id="contact-copy-btn">${t3(lang, 'Mesajı Kopyala', 'Copy Message', 'نسخ الرسالة')}</button>
          </div>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
        </form>

        <div class="contact-side-col">
          <div class="panel">
            <div class="eyebrow">${t3(lang, 'DİĞER RESMÎ KANALLAR & KARTVİZİT', 'OFFICIAL PROFILES & VCARD', 'القنوات الرسمية وبطاقة الاتصال')}</div>
            <h3 style="margin-bottom:14px;">${t3(lang, 'Tüm doğrulanmış HaKING profilleri', 'All verified HaKING channels', 'جميع حسابات HaKING الموثّقة')}</h3>
            <div class="contact-channels-grid">
              ${channels
                .map(
                  (c) => `<a class="channel-card ${esc(c.cls)}" href="${esc(c.href)}"${c.download ? ` download="${esc(c.download)}"` : ` target="_blank" rel="noopener noreferrer${c.me ? ' me' : ''}"`}>
                    <span class="channel-icon">${c.icon}</span>
                    <span class="channel-copy">
                      <strong>${esc(c.name)}</strong>
                      <small class="mono" dir="ltr">${esc(c.handle)}</small>
                      <span class="channel-desc">${esc(c.desc)}</span>
                    </span>
                  </a>`
                )
                .join('')}
            </div>
          </div>

          <div class="panel contact-hire-callout" data-spotlight>
            <div>
              <span class="tag tag-forest">${t3(lang, 'WEB SİTESİ Mİ YAPTIRACAKSIN?', 'BUILDING A WEBSITE?', 'هل تخطط لبناء موقع؟')}</span>
              <h3 style="margin:10px 0 6px;font-size:1.2rem;">${t3(lang, 'Önce 30 saniyede kapsam ve süre planla', 'Estimate scope & timeline in 30 seconds', 'قدّر النطاق والمدة في 30 ثانية')}</h3>
              <p style="font-size:0.88rem;margin:0;color:var(--ink-muted);">${t3(lang, 'Proje türünü ve istediğin özellikleri seçip otomatik brief çıkaran etkileşimli aracı kullan.', 'Pick features to generate an instant structured project brief.', 'اختر الميزات لتوليد ملخص مشروع جاهز فوراً.')}</p>
            </div>
            <button type="button" class="btn btn-accent btn-sm" data-open-order style="white-space:nowrap;">${t3(lang, '⚡ Hızlı Sipariş →', '⚡ Quick Order →', '⚡ طلب سريع →')}</button>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap grid-3">
        <div class="panel">
          <span class="tag tag-accent">${t3(lang, 'HATA & DÜZELTME', 'BUGS & PRs', 'الأخطاء والمساهمات')}</span>
          <h3 style="margin:10px 0 8px;">${t3(lang, 'Açık Kaynak Hata Bildirimi', 'Open-Source Bug Reports', 'الإبلاغ عن أخطاء المصادر المفتوحة')}</h3>
          <p style="font-size:0.9rem;">${t3(lang, 'HaKING ürünlerinden birinde beklenmedik bir davranış görürseniz ilgili <a href="github.html">GitHub deposunda</a> Issue açmanız çözümün topluluğa da yansımasını sağlar.', 'Spot a bug in any HaKING product? Open an Issue in the matching <a href="github.html">GitHub repository</a> so fixes benefit everyone.', 'إذا لاحظت خطأ في أحد منتجات HaKING، افتح Issue في <a href="github.html">مستودع GitHub</a> ليستفيد الجميع من الحل.')}</p>
        </div>
        <div class="panel">
          <span class="tag tag-forest">${t3(lang, 'GÜVENLİK', 'SECURITY', 'الأمان')}</span>
          <h3 style="margin:10px 0 8px;">${t3(lang, 'Sorumlu Güvenlik Bildirimi', 'Responsible Disclosure', 'الإبلاغ الأمني المسؤول')}</h3>
          <p style="font-size:0.9rem;">${t3(lang, `Herhangi bir <code>*.haking.tr</code> servisinde güvenlik açığı bulursanız lütfen doğrudan <strong>${site.author.email}</strong> adresine veya <code>/.well-known/security.txt</code> kaydına yazın.`, `Found a security issue on any <code>*.haking.tr</code> service? Email <strong>${site.author.email}</strong> directly or see <code>/.well-known/security.txt</code>.`, `في حال اكتشاف ثغرة أمنية في أي خدمة على <code>*.haking.tr</code>، يُرجى مراسلة <strong>${site.author.email}</strong> مباشرة.`)}</p>
        </div>
        <div class="panel">
          <span class="tag tag-ochre">${t3(lang, 'YANIT & GİZLİLİK', 'DIRECT REPLY', 'رد مباشر وخصوصية')}</span>
          <h3 style="margin:10px 0 8px;">${t3(lang, 'Doğrudan & Şeffaf İletişim', 'Zero Middlemen', 'تواصل مباشر بلا وسطاء')}</h3>
          <p style="font-size:0.9rem;">${t3(lang, 'Aracı ajans veya bot yok; tüm iletiler doğrudan Halit Güneş tarafından incelenir ve yanıtlanır.', 'No agency middlemen or bots — every message is read and answered directly by Halit Gunes.', 'بدون وكالات وسيطة أو ردود آلية — يقرأ خالط غونيش كل رسالة ويرد عليها مباشرة.')}</p>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: t3(
      lang,
      'İletişime Geç — Halit Güneş (HaKING) | E-posta, Bionluk & LinkedIn',
      'Contact Halit Gunes (HaKING) — Email, Bionluk, LinkedIn & GitHub',
      'تواصل مع خالط غونيش (HaKING) — البريد، Bionluk، LinkedIn وGitHub'
    ),
    description: t3(
      lang,
      'Halit Güneş (HaKING) resmi iletişim sayfası: merhaba@haking.tr, Bionluk, LinkedIn, Google Developer, GitHub ve hızlı mesaj oluşturucu.',
      'Reach Halit Gunes (HaKING) directly via merhaba@haking.tr, Bionluk, LinkedIn, Google Developer, or GitHub.',
      'الصفحة الرسمية للتواصل مع خالط غونيش (HaKING): البريد الإلكتروني، Bionluk، LinkedIn، Google Developer وGitHub.'
    ),
    canonicalPath: `${prefix}iletisim.html`,
    trPath: 'iletisim.html',
    enPath: 'en/iletisim.html',
    arPath: 'ar/iletisim.html',
    activeNav: 'contact',
    ogImage: site.author.photoJpg,
    ogImageAlt: site.author.photoAlt,
    breadcrumbs,
    bodyHtml,
  });
}
