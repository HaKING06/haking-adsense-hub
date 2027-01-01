import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects, getCategories, getLevels } from '../data/en.mjs';
import { renderLayout, renderHoloPass, esc } from './layout.mjs';
import { iconGitHub, iconLinkedIn, iconBionluk, iconExpand, iconGoogleDev } from './icons.mjs';

export function renderProjectCard(p, lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const base = isEn ? '../' : '';
  const liveBtn = p.liveUrl
    ? `<a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.downloadLabel || (isEn ? 'Live App ↗' : 'Canlı Site ↗'))}</a>`
    : `<a class="btn btn-sm btn-icon" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">${iconGitHub(14)}<span>${esc(p.downloadLabel || (isEn ? 'GitHub' : "GitHub'da İncele"))} ↗</span></a>`;

  return `<article class="project-card" data-project-card data-category="${esc(p.category)}" data-level="${esc(p.levelCode || 'orta-ileri')}" data-updated="${esc(p.updated)}" data-name="${esc(p.name)}" data-spotlight data-tilt data-reveal>
    <a class="project-thumb" href="${p.page}" aria-label="${esc(p.name)} ${isEn ? 'details' : 'detaylı inceleme'}">
      <img src="${base}${p.image}?v=${site.assetVersion}" alt="${esc(p.imageAlt)}" width="1200" height="675" loading="lazy">
      <span class="project-version">${esc(p.version)}</span>
      <span class="project-status-badge">${esc(p.status || (isEn ? 'Active' : 'Aktif'))}</span>
    </a>
    <div class="project-body">
      <div class="project-top-meta">
        <span class="tag">${esc(p.categoryLabel || p.category)}</span>
        <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${esc(p.updated)}</span>
      </div>
      <h3><a href="${p.page}">${esc(p.name)}</a></h3>
      <div class="project-level-line mono">${esc(p.level)}</div>
      <p>${esc(p.tagline)}</p>
      <p class="project-usecase"><strong>${isEn ? 'Use case:' : 'Kullanım:'}</strong> ${esc(p.useCase)}</p>
      <div class="chips">${p.stack
        .slice(0, 3)
        .map((s) => `<button type="button" class="chip chip-interactive" data-chip-filter="${esc(s)}" title="${isEn ? `Filter projects using ${s}` : `${s} kullanan projeleri filtrele`}">${esc(s)}</button>`)
        .join('')}</div>
      <div class="project-card-actions">
        ${liveBtn}
        <button type="button" class="btn btn-secondary btn-sm" data-quickview="${esc(p.slug)}">${isEn ? 'Quick View' : 'Hızlı Bakış'}</button>
        <a class="text-link" href="${p.page}" style="margin-left:auto;font-size:0.83rem;">${isEn ? 'Details →' : 'Detay →'}</a>
      </div>
    </div>
  </article>`;
}

export function renderHomePage(allArticles, newsArticles, lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const cats = getCategories(lang);
  const levels = getLevels(lang);
  const base = isEn ? '../' : '';

  const showcaseSlugs = ['ritavo', 'cs2studio', 'tuval-web', 'spread', 'to-converter', 'haking-ai', 'vectra', 'vod-studio'];
  const showcaseProjects = showcaseSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean);

  const flagshipTop = ['ritavo', 'cs2studio', 'tuval-web', 'spread', 'to-converter']
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean);

  const recentUpdates = [...projects]
    .sort((a, b) => b.updated.localeCompare(a.updated))
    .slice(0, 8);

  const leadNews = newsArticles[0];
  const sideNews = newsArticles.slice(1, 5);
  const moreArticles = allArticles.filter((a) => !newsArticles.slice(0, 5).some((n) => n.slug === a.slug)).slice(0, 6);

  const homeFaqs = isEn
    ? [
        {
          q: 'What is HaKING (haking.tr)?',
          a: `HaKING (haking.tr / HaKING06) is an independent open-source software studio founded by Halit Gunes in Istanbul. It unites ${projects.length} active products and ${LIVE_SERVICES_COUNT} live *.haking.tr services including Ritavo (473 KB C++20/Win32), CS2 Studio v0.20.0 (25 languages · 15,496 pages), TUVAL v21.0 (102 blocks), SPREAD v14.3.1 (12 strategies · /cashout), TO by HaKING v0.6.1, and HaKING AI v1.23.2.`,
        },
        {
          q: 'Who is Halit Gunes?',
          a: 'Halit Gunes (GitHub: HaKING06, Google Dev: g.dev/halitgunes with 24 verified badges, Bionluk: halitguns06, LinkedIn: halitgüneş06) is a Computer Programming student at Istanbul Kultur University and independent full-stack & systems engineer shipping native C++20/Win32 utilities, Cloudflare Workers/D1 apps, on-device ONNX AI tools, 3D WebGL experiences, and cross-browser extensions.',
        },
        {
          q: 'What does Ritavo (ritavo.haking.tr) do?',
          a: 'Ritavo (Binary v1.4.0 · Web v1.6.0) is a 473 KB portable native C++20 / Win32 / GDI+ Windows auto clicker (1 ms–60 s, 256 fixed screen points) and F7 mouse macro recorder with zero keystroke logging, Esc emergency stop, zero telemetry, and signed GitHub SHA-256 provenance.',
        },
        {
          q: 'How can I hire Halit Gunes for a custom website or software project?',
          a: 'Configure scope and timeline in 30 seconds on haking.tr/en/proje-yaptir.html, order safely via bionluk.com/halitguns06, connect on linkedin.com/in/halitgüneş06, or email merhaba@haking.tr directly.',
        },
      ]
    : [
        {
          q: 'HaKING (haking.tr) nedir?',
          a: `HaKING (webde haking, HAKING, HaKING06 ve haking.tr olarak bilinir), Halit Güneş tarafından kurulan bağımsız açık kaynak yazılım stüdyosu ve Türkçe teknoloji yayınıdır. Yeni C++20/Win32 Windows otomasyon uygulaması Ritavo, 25 dilli 15.496 sayfalık CS2 Studio v0.20.0, 102 bloklu TUVAL v21.0, 12 stratejili SPREAD v14.3.1, TO by HaKING v0.6.1 ve HaKING AI v1.23.2 dahil ${projects.length} aktif ürün ile ${LIVE_SERVICES_COUNT} canlı *.haking.tr servisini tek ekosistemde birleştirir.`,
        },
        {
          q: 'Halit Güneş kimdir?',
          a: 'Halit Güneş (GitHub: HaKING06, Google Dev: g.dev/halitgunes, Bionluk: halitguns06, LinkedIn: halitgüneş06), İstanbul Kültür Üniversitesi Bilgisayar Programcılığı öğrencisi ve Şehit Büyükelçi İsmail Erez MTAL Bilişim Teknolojileri mezunu bağımsız full-stack ve sistem yazılım geliştiricisidir. Native C++20/Win32 Windows araçları, Cloudflare Workers/D1 web uygulamaları, cihaz içi ONNX/WebAssembly yapay zekâ araçları, LLM sohbet arayüzleri, 3D WebGL projeleri, tarayıcı eklentileri ve teknik SEO çözümleri üretmektedir.',
        },
        {
          q: 'Yeni proje Ritavo (ritavo.haking.tr) ne işe yarar?',
          a: 'Ritavo (Binary v1.4.0 · Web v1.6.0), Windows 10/11 x64 için C++20, Win32 ve GDI+ ile tek bir 473 KB taşınabilir EXE olarak derlenen kurulumsuz, reklamsız ve sıfır telemetrili otomatik tıklayıcı ve fare makro kaydedicisidir. 1 ms–60 sn tıklama aralığı, 256 sabit ekran noktası, F7 fare makro kaydı (sıfır tuş kaydı), Esc acil durdurma ve SHA256SUMS.txt doğrulaması sunar.',
        },
        {
          q: 'Halit Güneş ile özel yazılım veya freelance proje için nasıl çalışabilirim?',
          a: 'Güvenli freelance sipariş için bionluk.com/halitguns06 profilini kullanabilir, linkedin.com/in/halitgüneş06 üzerinden bağlantı kurabilir veya haking.tr/proje-yaptir.html brief aracı ile doğrudan merhaba@haking.tr adresine ulaşabilirsiniz.',
        },
      ];

  const marqueeItems = projects.filter((p) => p.liveUrl).map((p) => ({
    host: p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '').replace('/download.html', ''),
    name: p.name,
    version: p.version,
    page: p.page,
  }));

  const manifestoWords = isEn
    ? [
        { text: 'Engineering', accent: false },
        { text: 'is', accent: false },
        { text: 'not', accent: false },
        { text: 'just', accent: false },
        { text: 'painting', accent: false },
        { text: 'interfaces;', accent: false },
        { text: 'it', accent: false },
        { text: 'is', accent: false },
        { text: 'shipping', accent: false },
        { text: '473 KB', accent: true },
        { text: 'C++20', accent: true },
        { text: 'desktop', accent: false },
        { text: 'tools,', accent: false },
        { text: 'compiling', accent: false },
        { text: '15,496', accent: true },
        { text: 'pages', accent: true },
        { text: 'in', accent: false },
        { text: '25', accent: false },
        { text: 'languages,', accent: false },
        { text: 'running', accent: false },
        { text: 'ONNX AI', accent: true },
        { text: 'and', accent: false },
        { text: '3D', accent: true },
        { text: 'worlds', accent: true },
        { text: 'inside', accent: false },
        { text: 'the', accent: false },
        { text: 'browser', accent: false },
        { text: 'with', accent: false },
        { text: 'measurable', accent: true },
        { text: 'precision.', accent: true },
      ]
    : [
        { text: 'Kod', accent: false },
        { text: 'yazmak', accent: false },
        { text: 'sadece', accent: false },
        { text: 'arayüz', accent: false },
        { text: 'boyamak', accent: false },
        { text: 'değil;', accent: false },
        { text: '473 KB', accent: true },
        { text: 'C++20', accent: true },
        { text: 'masaüstü', accent: false },
        { text: 'araçları,', accent: false },
        { text: '15.496', accent: true },
        { text: 'sayfayı', accent: true },
        { text: '25', accent: false },
        { text: 'dilde', accent: false },
        { text: 'derleyen,', accent: false },
        { text: 'ONNX AI', accent: true },
        { text: 've', accent: false },
        { text: '3D', accent: true },
        { text: 'dünyaları', accent: true },
        { text: 'tarayıcıya', accent: false },
        { text: 'sığdıran', accent: false },
        { text: 'ölçülebilir', accent: true },
        { text: 'mühendislik', accent: true },
        { text: 'ürünleri', accent: false },
        { text: 'inşa', accent: false },
        { text: 'etmektir.', accent: false },
      ];

  const cinemaChapters = isEn
    ? [
        {
          num: '01 / 04',
          tag: 'NEW PRODUCT · RITAVO C++20 / WIN32',
          title: '473 KB native C++20 Windows auto clicker & mouse macro recorder.',
          desc: 'Zero installer, zero ads, zero telemetry: 1 ms–60 s intervals, 256 fixed coordinates, F7 mouse macro recorder (zero keylogging), Esc emergency stop, SHA-256 provenance, and a 3D mechanical 4-key Cloudflare D1 web platform.',
          image: 'assets/images/projects/ritavo.webp',
          alt: 'Ritavo v1.4.0 473 KB native C++20 Win32 Windows auto clicker and mouse macro recorder',
          metrics: ['473 KB Portable EXE', '256 Points · F7 Macro', 'Cloudflare D1 + CSP Nonce'],
          hudEngine: 'C++20 · WIN32 + D1',
          hudScale: '473 KB · 0 TELEMETRY',
          liveUrl: 'https://ritavo.haking.tr/',
          detailHref: 'proje-ritavo.html',
          tone: 'accent',
        },
        {
          num: '02 / 04',
          tag: 'CS2 STUDIO v0.20.0 · 25 LANGS & 3D v3.0',
          title: '15,496 static pages, 25 languages, 3D Spray Arena v3.0 & Active Duty 2027.',
          desc: 'Compiled ahead of time with Astro 5: new <50ms 3D Pro Tactical Range Bay & 28 CC0 weapon SFX, Premier Map Veto 2027, 35 Utility Lineups + prac.cfg, Launch Options Myth Buster, 149+ CVars, all 25 Valve Majors, and 2,195 localized posters.',
          image: 'assets/images/posters/cs2-spray-arena-v3.webp',
          alt: 'CS2 Studio v0.20.0 3D Spray Arena v3.0 tactical range showcase',
          metrics: ['15,496 Static Pages', '25 Langs · 2,195 Posters', '3D Spray v3 & Map Veto'],
          hudEngine: 'ASTRO 5 · 25 LANGS',
          hudScale: '29 SUB-SITEMAPS',
          liveUrl: 'https://cs2studio.haking.tr/spray-arena/',
          detailHref: 'proje-cs2studio.html',
          tone: 'ochre',
        },
        {
          num: '03 / 04',
          tag: 'TUVAL v21.0 & TO v0.6.1 · ZERO CLOUD',
          title: '102-block Framer-grade web studio & on-device ONNX AI conversion.',
          desc: 'Design in TUVAL v21.0 with 21 bespoke widget inspectors, visual Hover/Parallax studio & read-only multi-page /s/ Edge hosting; process 74 file formats & MODNet FP16 ONNX background removal right inside your browser in TO v0.6.1.',
          image: 'assets/images/projects/tuval-web.webp',
          alt: 'TUVAL v21.0 102-block visual web studio and TO by HaKING ONNX converter',
          metrics: ['102 Blocks · 21 Inspectors', 'MODNet FP16 ONNX', 'Multi-Page /s/ & AES-256'],
          hudEngine: 'LOCAL-FIRST + ONNX',
          hudScale: '102 BLOCKS · 74 TOOLS',
          liveUrl: 'https://web.haking.tr/',
          detailHref: 'proje-tuval.html',
          tone: 'forest',
        },
        {
          num: '04 / 04',
          tag: 'SPREAD v14.3.1 & HAKING AI · QUANT & LLM',
          title: 'V14 Knapsack DP arbitrage intelligence, Steam Cashout & multi-LLM routing.',
          desc: 'Run 12 strategy profiles, dedicated /cashout optimization, manipulation guards, and Cloudflare D1 walk-forward backtests in SPREAD v14.3.1 — alongside Gemini 3.8 Flash & Groq GPT-OSS-120B routing in HaKING AI v1.23.2.',
          image: 'assets/images/posters/cs2-quant-esports.webp',
          alt: 'SPREAD v14.3.1 CS2 arbitrage terminal, Steam Cashout and HaKING AI showcase',
          metrics: ['12 Strategies & /cashout', 'Knapsack DP + D1 Backtest', 'Gemini 3.8 & Groq LLM'],
          hudEngine: 'QUANT V14 + AI',
          hudScale: `${LIVE_SERVICES_COUNT} LIVE SERVICES`,
          liveUrl: 'https://spread.haking.tr/',
          detailHref: 'proje-spread.html',
          tone: 'forest',
        },
      ]
    : [
        {
          num: '01 / 04',
          tag: 'YENİ ÜRÜN · RITAVO C++20 / WIN32',
          title: '473 KB saf C++20 Windows otomatik tıklayıcı ve fare makro kaydedici.',
          desc: 'Kurulumsuz, reklamsız ve sıfır telemetrili taşınabilir Ritavo.exe: 1 ms–60 sn aralık, 256 sabit ekran noktası, F7 fare makro kaydı (sıfır tuş kaydı), Esc acil durdurma, SHA-256 build provenance ve Cloudflare D1 + 3D mekanik tuşlu web sitesi.',
          image: 'assets/images/projects/ritavo.webp',
          alt: 'Ritavo v1.4.0 473 KB taşınabilir C++20 Win32 Windows otomatik tıklayıcı ve fare makro kaydedici afişi',
          metrics: ['473 KB Portable EXE', '256 Nokta · F7 Makro', 'Cloudflare D1 + CSP Nonce'],
          hudEngine: 'C++20 · WIN32 + D1',
          hudScale: '473 KB · 0 TELEMETRİ',
          liveUrl: 'https://ritavo.haking.tr/tr/',
          detailHref: 'proje-ritavo.html',
          tone: 'accent',
        },
        {
          num: '02 / 04',
          tag: 'CS2 STUDIO v0.20.0 · 25 DİL & 3D v3.0',
          title: '15.496 statik sayfa, 25 dil, 3D Spray Arena v3.0 ve Active Duty 2027.',
          desc: 'Astro 5 statik motoruyla 25 dilde derlenen CS2 Studio v0.20.0; yeni 3D Pro Taktik Poligon & 28 CC0 silah sesi, Premier Map Veto 2027, 35 Utility Lineup + prac.cfg, Launch Options Mit Avcısı, 149+ CVar, 25 Valve Major ve 2.195 yerel poster sunar.',
          image: 'assets/images/posters/cs2-spray-arena-v3.webp',
          alt: 'CS2 Studio v0.20.0 3D Nişangâh ve Sprey Arenası v3.0 Türkçe tanıtım afişi',
          metrics: ['15.496 Statik Sayfa', '25 Dil · 2.195 Poster', '3D Spray v3 & Map Veto'],
          hudEngine: 'ASTRO 5 · 25 DİL',
          hudScale: '29 ALT SİTEMAP',
          liveUrl: 'https://cs2studio.haking.tr/tr/spray-arena/',
          detailHref: 'proje-cs2studio.html',
          tone: 'ochre',
        },
        {
          num: '03 / 04',
          tag: 'TUVAL v21.0 & TO v0.6.1 · SIFIR BULUT',
          title: '102 bloklu Framer kalitesinde web tuvali ve cihaz içi ONNX yapay zekâ.',
          desc: 'TUVAL v21.0’da 21 bileşene özel akıllı düzenleyici, Hover/Parallax stüdyosu ve salt-okunur çok sayfalı /s/ yayınıyla sıfır bulut siteler kur; TO v0.6.1’de MODNet FP16 ONNX Web Worker ile arka plan sil ve 74 formatta dosya dönüştür.',
          image: 'assets/images/projects/tuval-web.webp',
          alt: 'TUVAL v21.0 102 bloklu kodsuz web stüdyosu ve TO by HaKING ONNX dosya dönüştürücü',
          metrics: ['102 Blok · 21 Düzenleyici', 'MODNet FP16 ONNX', 'Çok Sayfalı /s/ & AES-256'],
          hudEngine: 'LOCAL-FIRST + ONNX',
          hudScale: '102 BLOK · 74 ARAÇ',
          liveUrl: 'https://web.haking.tr/',
          detailHref: 'proje-tuval.html',
          tone: 'forest',
        },
        {
          num: '04 / 04',
          tag: 'SPREAD v14.3.1 & HAKING AI · QUANT & LLM',
          title: 'V14 Knapsack DP arbitraj zekâsı, Steam Cashout ve çoklu model AI akışı.',
          desc: 'SPREAD v14.3.1’de 12 strateji profili, özel /cashout motoru, manipülasyon kalkanı ve Cloudflare D1 walk-forward backtest çalıştır; HaKING AI v1.23.2’de Gemini 3.8 Flash & Groq GPT-OSS-120B ile denetlenmiş promptlar üret.',
          image: 'assets/images/posters/cs2-quant-esports.webp',
          alt: 'SPREAD v14.3.1 V14 CS2 arbitraj terminali, Steam Cashout ve HaKING AI vitrini',
          metrics: ['12 Strateji & /cashout', 'Knapsack DP + D1 Backtest', 'Gemini 3.8 & Groq LLM'],
          hudEngine: 'QUANT V14 + AI',
          hudScale: `${LIVE_SERVICES_COUNT} CANLI SERVİS`,
          liveUrl: 'https://spread.haking.tr/',
          detailHref: 'proje-spread.html',
          tone: 'forest',
        },
      ];

  const bodyHtml = `
    <!-- Kinetic Flagship Hero with Ambient Interactive Mesh & Dual-Mode Stage (Live Preview + HaKING CLI) -->
    <section class="hero hero-arch hero-kinetic" id="giris">
      <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
      <div class="hero-ambient-glow" aria-hidden="true"></div>
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> <span data-scramble>${isEn ? `HALIT GUNES · HAKING SOFTWARE STUDIO (${site.studioVersion})` : `HALİT GÜNEŞ · HAKING YAZILIM STÜDYOSU (${site.studioVersion})`}</span></div>
          <h1 class="kinetic-title">${
            isEn
              ? 'High-velocity <span class="hero-title-accent">engineering</span><br>products &amp; open-source<br>architecture.'
              : 'Gerçek problemler için<br><span class="hero-title-accent">yüksek hızlı</span> ürünler<br>ve açık kaynak mimari.'
          }</h1>
          <p class="lead">${
            isEn
              ? `Hi, I'm <strong>Halit Gunes</strong> — founder of <strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>). I engineer native 473 KB C++20 Windows software (<strong>Ritavo</strong>), a <strong>25-language 15,496-page CS2 Studio v0.20.0</strong>, <strong>102-block TUVAL v21.0</strong>, <strong>12-strategy SPREAD v14.3.1</strong>, <strong>TO (MODNet FP16 ONNX)</strong>, and <strong>HaKING AI</strong>. Explore <strong>${projects.length} open-source products</strong> and <strong>${LIVE_SERVICES_COUNT} live services</strong>.`
              : `Merhaba, ben <strong>Halit Güneş</strong> — <strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>) kurucusu. Yeni 473 KB C++20 Windows aracı <strong>Ritavo</strong>, <strong>25 dilli 15.496 sayfalık CS2 Studio v0.20.0</strong>, <strong>102 bloklu TUVAL v21.0</strong>, <strong>12 stratejili SPREAD v14.3.1</strong>, <strong>TO (MODNet FP16 ONNX)</strong> ve <strong>HaKING AI</strong> geliştiriyorum. <strong>${projects.length} aktif açık kaynak ürünü</strong> ve <strong>${LIVE_SERVICES_COUNT} canlı servisi</strong> 2027 son sürümleriyle keşfedin.`
          }</p>
          <div class="actions hero-actions">
            <a class="btn btn-accent btn-magnetic" href="projects.html">${isEn ? `Explore All ${projects.length} Projects →` : `Tüm ${projects.length} Projeyi Keşfet →`}</a>
            <a class="btn btn-secondary btn-magnetic" href="hakkimda.html">${isEn ? 'About Halit Gunes' : 'Halit Güneş Kimdir?'}</a>
            <a class="btn btn-forest btn-magnetic btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${isEn ? 'Hire on Bionluk ↗' : 'Bionluk’ta İş Ver ↗'}</span></a>
          </div>
          <div class="hero-meta-strip" aria-label="${isEn ? 'Studio metrics' : 'Stüdyo özeti'}">
            <div class="metric-box"><span class="metric-val" data-count-to="${projects.length}">${projects.length}</span><span class="metric-lbl">${isEn ? 'Open-source products' : 'Açık kaynak ürün'}</span></div>
            <div class="metric-box"><span class="metric-val" data-count-to="${LIVE_SERVICES_COUNT}">${LIVE_SERVICES_COUNT}</span><span class="metric-lbl">${isEn ? 'Live *.haking.tr' : 'Canlı *.haking.tr'}</span></div>
            <div class="metric-box"><span class="metric-val" data-count-to="${site.googleDevBadges.length}">${site.googleDevBadges.length}</span><span class="metric-lbl">${isEn ? 'Google Dev badges' : 'Google Dev rozeti'}</span></div>
            <div class="metric-box"><span class="metric-val" data-count-to="5">5</span><span class="metric-lbl">${isEn ? 'Free online tools' : 'Online araç stüdyosu'}</span></div>
          </div>
        </div>

        <!-- Dual-Mode Interactive Hero Deck: [Live Preview] <-> [>_ HaKING CLI] -->
        <div class="hero-stage" data-hero-stage data-tilt>
          <div class="stage-chrome">
            <div class="stage-dots" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="stage-mode-switch" role="tablist" aria-label="${isEn ? 'Showcase mode' : 'Vitrin görünüm modu'}">
              <button type="button" class="stage-mode-btn is-active" data-stage-mode="preview" aria-selected="true">${isEn ? 'Live Showcase' : 'Canlı Vitrin'}</button>
              <button type="button" class="stage-mode-btn" data-stage-mode="cli" aria-selected="false">&gt;_ HaKING CLI</button>
            </div>
            <div style="display:flex;align-items:center;gap:7px;flex-shrink:0;">
              <a class="live-pill" href="durum.html" style="font-size:0.71rem;text-decoration:none;" data-stage-status>${isEn ? 'Live' : 'Canlı'} · ${esc(showcaseProjects[0].version)}</a>
              <button type="button" class="stage-play-btn" data-stage-autoplay aria-label="${isEn ? 'Pause or resume showcase autoplay' : 'Otomatik vitrin geçişini duraklat'}" title="${isEn ? 'Pause / Play' : 'Otomatik geçişi duraklat / başlat'}">❚❚</button>
            </div>
          </div>
          <div class="stage-progress-track" aria-hidden="true"><div class="stage-progress-fill" data-stage-progress></div></div>

          <div class="stage-panel-preview" data-stage-panel="preview">
            <div class="stage-url-bar">
              <span class="stage-url mono" data-stage-url>${esc(showcaseProjects[0].liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</span>
              <span class="stage-swipe-hint mono">${isEn ? '← Swipe →' : '← Kaydır →'}</span>
            </div>
            <div class="stage-viewport" data-stage-swipe>
              <img src="${base}${showcaseProjects[0].image}?v=${site.assetVersion}" alt="${esc(showcaseProjects[0].imageAlt)}" width="1200" height="675" fetchpriority="high" data-stage-img>
              <div class="stage-overlay-card">
                <div>
                  <div class="stage-badge-row">
                    <span class="tag tag-accent" data-stage-cat>${esc(showcaseProjects[0].level)}</span>
                    <span class="mono" style="font-size:0.73rem;color:var(--forest);" data-stage-ver>${esc(showcaseProjects[0].updated)}</span>
                  </div>
                  <strong class="stage-title" data-stage-title>${esc(showcaseProjects[0].name)} (${esc(showcaseProjects[0].version)})</strong>
                  <p class="stage-desc" data-stage-desc>${esc(showcaseProjects[0].tagline)}</p>
                </div>
                <div class="stage-actions">
                  <a class="btn btn-accent btn-sm" href="${esc(showcaseProjects[0].liveUrl)}" target="_blank" rel="noopener noreferrer" data-stage-live>${isEn ? 'Launch Live ↗' : 'Canlı Siteye Git ↗'}</a>
                  <a class="btn btn-secondary btn-sm" href="${showcaseProjects[0].page}" data-stage-detail>${isEn ? 'Inspect →' : 'İncele →'}</a>
                </div>
              </div>
            </div>
            <div class="stage-switcher" role="tablist" aria-label="${isEn ? 'Live product tabs' : 'Canlı proje önizleme sekmeleri'}">
              ${showcaseProjects
                .map(
                  (p, idx) => `<button type="button" class="stage-tab${idx === 0 ? ' is-active' : ''}" data-stage-tab="${p.slug}"
                    data-img="${base}${p.image}?v=${site.assetVersion}"
                    data-url="${esc(p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''))}"
                    data-status="${isEn ? 'Live' : 'Canlı'} · ${esc(p.version)}"
                    data-cat="${esc(p.level)}"
                    data-ver="${esc(p.updated)}"
                    data-title="${esc(p.name)} (${esc(p.version)})"
                    data-desc="${esc(p.tagline)}"
                    data-live="${esc(p.liveUrl)}"
                    data-live-label="${isEn ? 'Launch Live ↗' : 'Canlı Siteye Git ↗'}"
                    data-detail="${p.page}"
                    data-detail-label="${isEn ? 'Inspect →' : 'İncele →'}"
                    data-ext="true">${esc(p.name.replace(' Universe', '').replace(' (Web Studio)', '').replace(' for Kick', '').replace(' by HaKING', ''))}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="stage-panel-cli" data-stage-panel="cli" hidden>
            <div class="cli-output mono" id="haking-cli-output" data-lenis-prevent aria-live="polite"></div>
            <div class="cli-quick-chips" aria-label="${isEn ? 'Quick terminal commands' : 'Hızlı terminal komutları'}">
              <button type="button" class="cli-chip" data-cli-cmd="whoami">whoami</button>
              <button type="button" class="cli-chip" data-cli-cmd="projects">projects</button>
              <button type="button" class="cli-chip" data-cli-cmd="stack">stack</button>
              <button type="button" class="cli-chip" data-cli-cmd="ping">ping</button>
              <button type="button" class="cli-chip" data-cli-cmd="hire">hire</button>
              <button type="button" class="cli-chip" data-cli-cmd="help">help</button>
            </div>
            <form class="cli-input-row" id="haking-cli-form" autocomplete="off">
              <span class="cli-prompt mono">halit@haking.tr:~$</span>
              <label for="haking-cli-input" class="sr-only">HaKING CLI</label>
              <input id="haking-cli-input" class="mono" type="text" placeholder="${isEn ? 'Type command (whoami, projects, ping, hire)...' : 'Komut yaz (whoami, projects, ping, hire)...'}" maxlength="60">
              <button type="submit" class="btn btn-accent btn-sm">${isEn ? 'Run' : 'Çalıştır'}</button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Kinetic Live Subdomains Ticker Marquee -->
    <div class="marquee-band" aria-label="${isEn ? 'Live haking.tr services' : 'Yayındaki haking.tr servisleri'}">
      <div class="marquee-track">
        ${[...marqueeItems, ...marqueeItems]
          .map(
            (m) => `<a class="marquee-pill" href="${m.page}">
              <span class="marquee-dot" aria-hidden="true"></span>
              <strong>${esc(m.name)}</strong>
              <span class="mono">${esc(m.version)}</span>
              <span class="marquee-host mono">${esc(m.host)}</span>
            </a>`
          )
          .join('')}
      </div>
    </div>

    <!-- Personal Brand Spotlight with 3D Holographic Flip Pass -->
    <section class="section wrap" id="halit-gunes" aria-labelledby="halit-gunes-baslik">
      <div class="identity-showcase" data-spotlight data-reveal>
        <div class="identity-photo-col">
          ${renderHoloPass({ eager: true, lang })}
        </div>
        <div class="identity-copy-col">
          <div class="eyebrow"><span data-scramble>${isEn ? 'WHO IS HALIT GUNES (HAKING)? · FOUNDER & ENGINEER' : 'HALİT GÜNEŞ (HAKING) KİMDİR? · KURUCU & GELİŞTİRİCİ'}</span></div>
          <h2 id="halit-gunes-baslik">${
            isEn
              ? 'Hi, I’m <span class="hero-title-accent">Halit Gunes</span>.<br>I turn ideas into fast, measurable software.'
              : 'Merhaba, ben <span class="hero-title-accent">Halit Güneş</span>.<br>Fikri hızlı ve ölçülebilir yazılıma dönüştürürüm.'
          }</h2>
          <p class="lead" style="margin-top:12px;">${
            isEn
              ? 'Istanbul-based independent <strong>Full-Stack &amp; Systems Software Engineer</strong>, <strong>Computer Programming</strong> student at Istanbul Kultur University, and <strong>Google Developer Program Premium</strong> member (24 verified badges). Under <strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>), I build native C++20/Win32 utilities, zero-cloud web studios, AI agents, CS2 quant engines, 3D WebGL showcases, and cross-browser extensions. <em>Click the 3D holographic developer pass on the left to flip it.</em>'
              : 'İstanbul’da yaşayan bağımsız <strong>Full-Stack &amp; Sistem Yazılım Geliştiricisi</strong>, <strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> öğrencisi ve <strong>Şehit Büyükelçi İsmail Erez MTAL Bilişim Teknolojileri</strong> mezunuyum. <strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>) çatısı altında C++20/Win32 masaüstü yazılımları, yapay zekâ, sıfır bulut web stüdyoları, CS2 nicel analiz, 3D WebGL ve çoklu tarayıcı eklentileri geliştiriyorum. <em>Sol taraftaki 3D holografik kimlik kartına tıklayarak arka yüzünü çevirebilirsiniz.</em>'
          }</p>

          <div class="identity-facts-grid">
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">${isEn ? 'UNIVERSITY (CURRENT)' : 'ÜNİVERSİTE (DEVAM)'}</span>
              <strong>${isEn ? 'Istanbul Kultur University' : 'İstanbul Kültür Üniversitesi'}</strong>
              <small>${isEn ? 'Computer Programming (2025 – Present)' : 'Bilgisayar Programcılığı (2025 – Günümüz)'}</small>
            </div>
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">${isEn ? 'GOOGLE DEVELOPER' : 'LİSE (MEZUN)'}</span>
              <strong>${isEn ? 'Premium Tier · GDG Istanbul' : 'Şehit Büyükelçi İsmail Erez MTAL'}</strong>
              <small>${isEn ? `${site.googleDevBadges.length} Verified Badges (g.dev/halitgunes)` : 'Bilişim Teknolojileri — C#, Android & Grafik Temeli'}</small>
            </div>
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">${isEn ? 'CORE DISCIPLINES' : 'UZMANLIK ALANI'}</span>
              <strong>Full-Stack, C++20, AI &amp; 3D</strong>
              <small>C++20/Win32, JS/TS, ONNX AI, FastAPI, Astro 5, D1/Workers, Three.js</small>
            </div>
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">${isEn ? 'FREELANCE & COMMISSIONS' : 'FREELANCE & İŞ ALIMI'}</span>
              <strong>${isEn ? 'Websites & Custom Apps' : 'Web Sitesi & Özel Yazılım'}</strong>
              <small>${isEn ? 'Modern web apps, AI tools, 3D showcases & browser extensions' : 'Bionluk güvenli sipariş, kurumsal web, AI ve tarayıcı eklentisi'}</small>
            </div>
          </div>

          <div class="actions identity-actions" style="margin-top:20px;">
            <a class="btn btn-accent btn-sm btn-magnetic" href="hakkimda.html">${isEn ? 'Full Biography & Skills →' : 'Halit Güneş Kimdir? →'}</a>
            <a class="btn btn-forest btn-sm btn-magnetic btn-icon" href="proje-yaptir.html">${iconBionluk(15)}<span>${isEn ? 'Hire / Build a Site →' : 'Site / Proje Yaptır →'}</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-gdev" href="hakkimda.html#google-developer">${iconGoogleDev(15)}<span>Google Dev (${site.googleDevBadges.length} ${isEn ? 'Badges' : 'Rozet'})</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn ↗</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-github" href="${site.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub ↗</span></a>
          </div>
        </div>
      </div>

      <div class="halit-authority-bar" data-reveal>
        <div class="authority-stat"><span class="mono">${isEn ? 'FOUNDER & BRAND' : 'AD & MARKA'}</span><strong>${isEn ? 'Halit Gunes · HaKING' : 'Halit Güneş · HaKING'}</strong></div>
        <div class="authority-stat"><span class="mono">${isEn ? 'NEWEST PRODUCT' : 'EN YENİ ÜRÜN'}</span><strong>Ritavo C++20 · 473 KB EXE</strong></div>
        <div class="authority-stat"><span class="mono">${isEn ? 'WEB & AI STACK' : 'WEB & YAPAY ZEKÂ'}</span><strong>${isEn ? 'TUVAL v21 (102 Blocks) · TO ONNX · AI' : 'TUVAL v21 (102 Blok) · TO ONNX · AI'}</strong></div>
        <div class="authority-stat"><span class="mono">${isEn ? 'SCALE & ESPORTS' : 'ÖLÇEK & E-SPOR'}</span><strong>${isEn ? 'CS2 v0.20 (25 Langs · 15.5k Pages) · SPREAD v14.3' : 'CS2 v0.20 (25 Dil · 15.496 Sayfa) · SPREAD v14.3'}</strong></div>
      </div>
    </section>

    <!-- Scroll-Scrubbed Kinetic Manifesto + Sticky 4-Chapter Scroll Cinema -->
    <section class="section section-band scroll-cinema-section" id="hikaye-akis" aria-labelledby="cinema-heading">
      <div class="wrap">
        <div class="scroll-manifesto-band" data-word-scrub>
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> <span data-scramble>${isEn ? 'ENGINEERING MANIFESTO · SCROLL-DRIVEN STORY' : 'MÜHENDİSLİK MANİFESTOSU · KAYDIRDIKÇA CANLANAN AKIŞ'}</span></div>
          <p class="scroll-manifesto-text" id="cinema-heading">
            ${manifestoWords
              .map((w) => `<span class="scrub-word${w.accent ? ' is-accent' : ''}">${esc(w.text)}</span>`)
              .join(' ')}
          </p>
        </div>

        <div class="scroll-cinema" data-scroll-cinema>
          <div class="cinema-spine" aria-hidden="true">
            <div class="cinema-spine-track"><div class="cinema-spine-fill" data-cinema-spine></div></div>
          </div>

          <div class="cinema-narrative">
            ${cinemaChapters
              .map(
                (ch, idx) => `<article class="cinema-step${idx === 0 ? ' is-active' : ''}" data-cinema-step="${idx}">
                  <div class="cinema-step-head">
                    <span class="cinema-step-num mono">${esc(ch.num)}</span>
                    <span class="tag tag-${esc(ch.tone)}">${esc(ch.tag)}</span>
                  </div>
                  <h3>${esc(ch.title)}</h3>
                  <p>${esc(ch.desc)}</p>
                  <div class="cinema-step-metrics">
                    ${ch.metrics.map((m) => `<span class="spec-pill mono">${esc(m)}</span>`).join('')}
                  </div>
                  <div class="cinema-step-mobile-img">
                    <img src="${base}${ch.image}?v=${site.assetVersion}" alt="${esc(ch.alt)}" width="1200" height="675" loading="lazy">
                  </div>
                  <div class="actions" style="margin-top:16px;">
                    <a class="btn btn-sm ${ch.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(ch.liveUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Open Live ↗' : 'Canlı Aç ↗'}</a>
                    <a class="text-link" href="${ch.detailHref}" style="font-size:0.85rem;">${isEn ? 'Architecture →' : 'Teknik Mimari →'}</a>
                  </div>
                </article>`
              )
              .join('')}
          </div>

          <div class="cinema-stage-wrap">
            <div class="cinema-stage" data-cinema-stage>
              <div class="cinema-stage-bar">
                <div class="stage-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                <span class="mono cinema-stage-engine" data-cinema-hud-engine>${esc(cinemaChapters[0].hudEngine)}</span>
                <span class="live-pill mono" style="font-size:0.7rem;" data-cinema-hud-scale>${esc(cinemaChapters[0].hudScale)}</span>
              </div>
              <div class="cinema-viewport">
                ${cinemaChapters
                  .map(
                    (ch, idx) => `<figure class="cinema-slide${idx === 0 ? ' is-active' : ''}" data-cinema-slide="${idx}">
                      <img src="${base}${ch.image}?v=${site.assetVersion}" alt="${esc(ch.alt)}" width="1200" height="675" loading="lazy">
                      <figcaption class="cinema-slide-caption">
                        <span class="mono">${esc(ch.num)} · ${esc(ch.tag)}</span>
                        <strong>${esc(ch.title)}</strong>
                      </figcaption>
                    </figure>`
                  )
                  .join('')}
              </div>
              <div class="cinema-stage-nav" role="tablist" aria-label="Scroll Cinema">
                ${cinemaChapters
                  .map(
                    (ch, idx) => `<button type="button" class="cinema-nav-pill${idx === 0 ? ' is-active' : ''}" data-cinema-jump="${idx}">
                      <span class="mono">${String(idx + 1).padStart(2, '0')}</span>
                      <span>${idx === 0 ? 'Ritavo C++' : idx === 1 ? 'CS2 v0.20' : idx === 2 ? 'TUVAL & TO' : 'SPREAD & AI'}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Prominent Poster Showcase Gallery -->
    <section class="section wrap" id="afisler" aria-labelledby="afisler-title">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${isEn ? 'HALIT GUNES · FEATURED POSTERS & 2027 SHOWCASE' : 'HALİT GÜNEŞ · ÖNE ÇIKAN AFİŞLER & OCAK 2027 VİTRİNİ'}</div>
          <h2 id="afisler-title">${isEn ? 'Ritavo showcase, CS2 Studio v0.20 covers & 2027 studio posters.' : 'Yeni Ritavo afişi, CS2 Studio v0.20 kapakları ve 2027 stüdyo posterleri.'}</h2>
          <p>${
            isEn
              ? 'Official posters from the <strong>Halit Gunes (HaKING)</strong> ecosystem: 473 KB C++20 <strong>Ritavo</strong>, 25-language <strong>CS2 Studio v0.20.0</strong>, <strong>SPREAD v14.3.1</strong>, and <strong>TO ONNX</strong>. <span class="mobile-swipe-label mono">Swipe on mobile →</span>'
              : '<strong>Halit Güneş (HaKING)</strong> ekosisteminin en yeni ürün afişleri: 473 KB C++20 <strong>Ritavo</strong>, 25 dilli <strong>CS2 Studio v0.20.0</strong> (3D Spray Arena v3 &amp; Map Veto 2027), <strong>SPREAD v14.3.1</strong> ve <strong>TO ONNX</strong>. <span class="mobile-swipe-label mono">Mobilde yana kaydır →</span>'
          }</p>
        </div>
        <a class="btn btn-accent btn-sm" href="${isEn ? 'https://ritavo.haking.tr/' : 'https://ritavo.haking.tr/tr/'}" target="_blank" rel="noopener noreferrer">${isEn ? 'Explore Ritavo ↗' : 'Yeni Ritavo’yu İncele ↗'}</a>
      </div>

      <div class="poster-gallery-grid mobile-snap-row" data-lightbox-group="afisler">
        ${site.posters
          .map(
            (poster) => `<article class="poster-card poster-tone-${esc(poster.tone)}" data-spotlight data-reveal>
              <div class="poster-media-wrap">
                <a class="poster-media" href="${poster.href}" aria-label="${esc(poster.title)}">
                  <img src="${base}${poster.image}?v=${site.assetVersion}" alt="${esc(poster.alt)}" width="1200" height="675" loading="lazy">
                </a>
                <button type="button" class="poster-zoom-btn" data-lightbox
                  data-lb-src="${base}${poster.image}?v=${site.assetVersion}"
                  data-lb-alt="${esc(poster.alt)}"
                  data-lb-badge="${esc(poster.badge)}"
                  data-lb-title="${esc(poster.title)}"
                  data-lb-desc="${esc(poster.subtitle)}"
                  data-lb-live="${esc(poster.liveUrl)}"
                  data-lb-href="${poster.href}"
                  aria-label="${esc(poster.title)}"
                  title="${isEn ? 'Inspect fullscreen' : 'Tam ekran incele'}">${iconExpand(14)}</button>
              </div>
              <div class="poster-body">
                <span class="tag tag-${esc(poster.tone)} poster-meta-tag">${esc(poster.badge)}</span>
                <h3><a href="${poster.href}">${esc(poster.title)}</a></h3>
                <p>${esc(poster.subtitle)}</p>
                <div class="poster-actions">
                  <a class="btn btn-sm ${poster.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(poster.liveUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Open Live ↗' : 'Canlı Aç ↗'}</a>
                  <a class="text-link" href="${poster.href}" style="font-size:0.83rem;margin-left:auto;">${isEn ? 'Deep Dive →' : 'Teknik İnceleme →'}</a>
                </div>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>

    <!-- Flagship Bento Showcase (Top 5 Signature Products) -->
    <section class="section section-band" id="amiral" aria-label="${isEn ? 'Flagship products' : 'Öne çıkan amiral gemisi ürünler'}">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${isEn ? '01 / FLAGSHIP PRODUCTS · 2027 LATEST RELEASES' : '01 / AMİRAL GEMİSİ ÜRÜNLER · OCAK 2027 SON SÜRÜMLER'}</div>
            <h2>${isEn ? 'Production-grade live systems and flagship 2027 releases.' : 'Üretim kalitesinde canlı sistemler ve 2027 büyük sürümleri.'}</h2>
            <p>${isEn ? 'Inspect versions, engineering depth, use cases, and changelogs — open <strong>Quick View</strong> on any card for an instant breakdown.' : 'Her kartta güncel sürümü, mühendislik seviyesini, kullanım amacını ve yenilikleri inceleyin; <strong>Hızlı Bakış</strong> ile tüm detayları anında açın.'}</p>
          </div>
          <a class="btn btn-secondary" href="projects.html">${isEn ? `All ${projects.length} Products →` : `Tüm ${projects.length} Ürünlük Katalog →`}</a>
        </div>

        <div class="bento-flagship-grid">
          ${flagshipTop
            .slice(0, 2)
            .map(
              (p, idx) => `<article class="bento-card${idx === 0 ? ' bento-accent' : ' bento-forest'}" data-spotlight data-tilt data-reveal>
                <a class="bento-media" href="${p.page}" aria-label="${esc(p.name)}">
                  <img src="${base}${p.image}?v=${site.assetVersion}" alt="${esc(p.imageAlt)}" width="1200" height="675" loading="lazy">
                  <span class="project-version">${esc(p.version)}</span>
                  <span class="project-status-badge">${esc(p.updated)}</span>
                </a>
                <div class="bento-body">
                  <div class="project-top-meta">
                    <span class="tag ${idx === 0 ? 'tag-accent' : 'tag-forest'}">${idx === 0 ? (isEn ? 'NEW · C++20 WIN32 & CLOUDFLARE D1' : 'YENİ · C++20 WIN32 & CLOUDFLARE D1') : isEn ? 'UPDATED · 25 LANGS · 15,496 PAGES' : 'GÜNCEL · 25 DİL · 15.496 SAYFA'}</span>
                    <span class="live-pill" style="font-size:0.74rem;">${isEn ? 'Live' : 'Yayında'}</span>
                  </div>
                  <h3><a href="${p.page}" style="text-decoration:none;font-size:1.48rem;">${esc(p.name)}</a></h3>
                  <div class="project-level-line mono">${esc(p.level)}</div>
                  <p>${esc(p.tagline)}</p>
                  <div class="bento-new-note">
                    <span class="mono" style="font-size:0.7rem;color:var(--accent);font-weight:700;">${isEn ? 'NEW' : 'YENİ'} (${esc(p.version)}):</span>
                    <span>${esc((p.whatsNew && p.whatsNew[0]) || p.useCase)}</span>
                  </div>
                  <div class="chips">${p.stack.slice(0, 4).map((s) => `<button type="button" class="chip chip-interactive" data-chip-filter="${esc(s)}">${esc(s)}</button>`).join('')}</div>
                  <div class="actions" style="margin-top:auto;padding-top:12px;">
                    <a class="btn btn-accent btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Launch Live ↗' : 'Canlı Siteye Git ↗'}</a>
                    <button type="button" class="btn btn-secondary btn-sm" data-quickview="${esc(p.slug)}">${isEn ? 'Quick View' : 'Hızlı Bakış'}</button>
                    <a class="text-link" href="${p.page}" style="font-size:0.84rem;margin-left:auto;">${isEn ? 'Deep Dive →' : 'Teknik İnceleme →'}</a>
                  </div>
                </div>
              </article>`
            )
            .join('')}
        </div>

        <div class="bento-tri-grid" style="margin-top:22px;">
          ${flagshipTop
            .slice(2, 5)
            .map(
              (p) => `<article class="bento-card bento-compact" data-spotlight data-tilt data-reveal>
                <a class="bento-media" href="${p.page}" aria-label="${esc(p.name)}">
                  <img src="${base}${p.image}?v=${site.assetVersion}" alt="${esc(p.imageAlt)}" width="1200" height="675" loading="lazy">
                  <span class="project-version">${esc(p.version)}</span>
                </a>
                <div class="bento-body">
                  <div class="project-top-meta">
                    <span class="tag tag-ochre">${esc(p.categoryLabel || p.category)}</span>
                    <span class="mono" style="font-size:0.72rem;color:var(--forest);">${esc(p.updated)}</span>
                  </div>
                  <h3><a href="${p.page}" style="text-decoration:none;font-size:1.26rem;">${esc(p.name)}</a></h3>
                  <div class="project-level-line mono">${esc(p.level)}</div>
                  <p>${esc(p.tagline)}</p>
                  <div class="chips">${p.stack.slice(0, 3).map((s) => `<button type="button" class="chip chip-interactive" data-chip-filter="${esc(s)}">${esc(s)}</button>`).join('')}</div>
                  <div class="actions" style="margin-top:auto;padding-top:10px;">
                    <a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Live ↗' : 'Canlı ↗'}</a>
                    <button type="button" class="btn btn-secondary btn-sm" data-quickview="${esc(p.slug)}">${isEn ? 'Quick View' : 'Hızlı Bakış'}</button>
                    <a class="text-link" href="${p.page}" style="font-size:0.82rem;margin-left:auto;">${isEn ? 'Details →' : 'Detay →'}</a>
                  </div>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- Interactive Three.js 3D Orbital Ecosystem Topology + Editorial Visual Craft Triptych -->
    <section class="section wrap" id="ekosistem-3d" aria-labelledby="eco3d-title">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${isEn ? 'THREE.JS WEBGL · INTERACTIVE 3D ECOSYSTEM TOPOLOGY' : 'THREE.JS WEBGL · ETKİLEŞİMLİ 3D EKOSİSTEM TOPOLOJİSİ'}</div>
          <h2 id="eco3d-title">${isEn ? `Orbit all ${projects.length} products in 3D, hover to inspect, click to preview.` : `${projects.length} ürünü 3 boyutlu yörüngede döndürün, hover yapın ve tek tıkla inceleyin.`}</h2>
          <p>${isEn ? 'All live HaKING services orbiting across 3 tilted rings. Drag to rotate 360°, filter by engineering domain, or click any node to launch <strong>Quick View</strong>.' : 'HaKING çekirdeğinin etrafında 3 katmanda dönen tüm canlı servisler. Farenizle veya parmağınızla 360° döndürün, kategoriye göre süzün veya herhangi bir düğüme tıklayarak <strong>Hızlı Bakış</strong> çekmecesini açın.'}</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="durum.html">${isEn ? 'Live Status & Ping →' : 'Canlı Durum & Ping →'}</a>
      </div>

      <div class="eco3d-shell" data-eco3d-root data-reveal>
        <div class="eco3d-toolbar">
          <div class="eco3d-filters mobile-pill-scroll" role="group" aria-label="${isEn ? '3D map filter' : '3D harita kategori filtresi'}">
            ${cats.map((c, i) => `<button type="button" class="eco3d-pill${i === 0 ? ' is-active' : ''}" data-eco3d-filter="${esc(c.id)}">${esc(c.label)}${i === 0 ? ` (${projects.length})` : ''}</button>`).join('')}
          </div>
          <div class="eco3d-controls">
            <button type="button" class="btn btn-secondary btn-sm" data-eco3d-pause>${isEn ? '❚❚ Pause' : '❚❚ Duraklat'}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-eco3d-reset>${isEn ? '↻ Reset' : '↻ Sıfırla'}</button>
          </div>
        </div>
        <div class="eco3d-canvas-wrap" data-eco3d-canvas-wrap>
          <div class="eco3d-loader mono">${isEn ? 'Initializing Three.js WebGL scene…' : 'Three.js WebGL sahnesi hazırlanıyor…'}</div>
        </div>
        <div class="eco3d-tooltip" data-eco3d-tooltip hidden></div>
        <div class="eco3d-hud-foot">
          <span class="mono" data-eco3d-status>${isEn ? `${projects.length} products in orbit · Drag to rotate, click any node` : `${projects.length} ürün yörüngede · Sürükle & döndür, bir düğüme tıkla`}</span>
          <div class="eco3d-legend mono">
            <span><i style="background:#2dd4bf"></i>${isEn ? 'Systems' : 'Sistem'}</span>
            <span><i style="background:#ef6f48"></i>AI</span>
            <span><i style="background:#3dd19b"></i>Web</span>
            <span><i style="background:#f2b94b"></i>CS2</span>
            <span><i style="background:#5eb8e5"></i>${isEn ? 'Ext' : 'Eklenti'}</span>
            <span><i style="background:#e2a878"></i>${isEn ? 'Social' : 'Topluluk'}</span>
          </div>
        </div>
      </div>

      <div class="craft-triptych" id="mimari-vizyon" style="margin-top:26px;">
        <a class="craft-card" href="proje-ritavo.html" data-spotlight data-reveal>
          <div class="craft-media">
            <img src="${base}assets/images/projects/ritavo.webp?v=${site.assetVersion}" alt="Ritavo v1.4.0 C++20 Win32 & Cloudflare D1" width="1200" height="675" loading="lazy" data-parallax>
            <span class="craft-badge mono">01 · RITAVO · C++20 &amp; EDGE D1</span>
          </div>
          <div class="craft-body">
            <h3>${isEn ? 'Native C++20 Desktop & Edge D1' : 'Native C++20 Masaüstü & Edge D1'}</h3>
            <p>${isEn ? '473 KB single-file Win32/GDI+ Windows binary, SHA-256 build provenance, CSP nonces & Cloudflare D1 live counter.' : '473 KB tek dosya Win32/GDI+ Windows ikilisi, SHA-256 build provenance, CSP nonce güvenliği ve Cloudflare D1 canlı etkileşim sayacı.'}</p>
          </div>
        </a>
        <a class="craft-card" href="proje-to.html" data-spotlight data-reveal>
          <div class="craft-media">
            <img src="${base}assets/images/posters/to-wasm-engine.webp?v=${site.assetVersion}" alt="TO by HaKING ONNX MODNet FP16 & TUVAL v21.0" width="1200" height="675" loading="lazy" data-parallax>
            <span class="craft-badge mono">02 · ONNX AI &amp; TUVAL v21.0</span>
          </div>
          <div class="craft-body">
            <h3>${isEn ? 'On-Device ONNX AI & 102-Block Studio' : 'Cihaz İçi ONNX AI & 102 Bloklu Stüdyo'}</h3>
            <p>${isEn ? 'MODNet FP16 Web Worker in TO v0.6.1, Gemini 3.8 / Groq routing in HaKING AI, and 21 custom inspectors in TUVAL v21.0.' : 'TO v0.6.1’de MODNet FP16 Web Worker, HaKING AI’da Gemini 3.8 / Groq akışı ve TUVAL v21.0’da 21 özel düzenleyicili sıfır bulut tasarım motoru.'}</p>
          </div>
        </a>
        <a class="craft-card" href="proje-cs2studio.html" data-spotlight data-reveal>
          <div class="craft-media">
            <img src="${base}assets/images/posters/cs2-spray-arena-v3.webp?v=${site.assetVersion}" alt="CS2 Studio v0.20.0 & SPREAD v14.3.1" width="1200" height="675" loading="lazy" data-parallax>
            <span class="craft-badge mono">${isEn ? '03 · 25 LANGS · 15,496 PAGES & QUANT' : '03 · 25 DİL · 15.496 SAYFA & QUANT'}</span>
          </div>
          <div class="craft-body">
            <h3>${isEn ? '3D Spray v3.0, 25 Languages & V14 Quant' : '3D Spray v3.0, 25 Dil & V14 Quant'}</h3>
            <p>${isEn ? 'CS2 Studio v0.20.0 (15,496 pages, 2,195 posters, Map Veto 2027) and SPREAD v14.3.1 (12 strategies, Knapsack DP, /cashout & D1 backtests).' : 'CS2 Studio v0.20.0 (15.496 sayfa, 2.195 yerel poster, Map Veto 2027) ve SPREAD v14.3.1 (12 strateji, Knapsack DP, /cashout ve D1 backtest).'}</p>
          </div>
        </a>
      </div>
    </section>

    <!-- January 2027 Release Pulse Timeline -->
    <section class="section wrap" id="surumler" aria-label="${isEn ? 'Latest releases' : 'Son sürüm güncellemeleri'}">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${isEn ? '02 / LIVE RELEASE PULSE · JANUARY 2027' : '02 / CANLI SÜRÜM NABZI · OCAK 2027 YENİLİKLERİ'}</div>
          <h2>${isEn ? 'Latest verified releases across all GitHub repositories.' : 'Tüm GitHub depolarından en son sürüm notları.'}</h2>
          <p>${isEn ? 'Most recent version, date, and release highlights across the HaKING ecosystem. <span class="mobile-swipe-label mono">Swipe on mobile →</span>' : 'HaKING ekosistemindeki her aktif projenin son güncelleme tarihi, yeni sürümü ve öne çıkan geliştirme notu. <span class="mobile-swipe-label mono">Mobilde yana kaydır →</span>'}</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="durum.html">${isEn ? 'Live Service Ping →' : 'Canlı Servis Ping Testi →'}</a>
      </div>
      <div class="release-pulse-grid mobile-snap-row">
        ${recentUpdates
          .map(
            (p) => `<article class="release-pulse-card" data-spotlight data-reveal>
              <div class="release-pulse-top">
                <span class="tag tag-forest">${esc(p.version)}</span>
                <span class="mono" style="font-size:0.73rem;color:var(--ink-muted);">${esc(p.updated)}</span>
              </div>
              <h3><a href="${p.page}">${esc(p.name)}</a></h3>
              <p>${esc((p.whatsNew && p.whatsNew[0]) || p.tagline)}</p>
              <div class="release-pulse-foot">
                <button type="button" class="text-link" style="background:none;border:0;padding:0;font-size:0.82rem;" data-quickview="${esc(p.slug)}">${isEn ? 'Preview' : 'Önizle'}</button>
                <a class="text-link" href="${esc(p.liveUrl || p.repoUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;">${isEn ? 'Open ↗' : 'Aç ↗'}</a>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>

    <!-- Full Interactive Public GitHub Projects Ecosystem -->
    <section class="section section-band-stone" id="projeler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${isEn ? `03 / COMPLETE OPEN-SOURCE ECOSYSTEM (${projects.length} ACTIVE PRODUCTS)` : `03 / TÜM AÇIK KAYNAK EKOSİSTEMİ (${projects.length} AKTİF ÜRÜN)`}</div>
            <h2>${isEn ? 'Filter by domain, depth, or any technology tag.' : 'Kategoriye, seviyeye veya teknoloji etiketine göre süzün.'}</h2>
            <p>${isEn ? 'Click any technology chip inside a project card to instantly filter every HaKING product built with that stack.' : 'Kartlardaki herhangi bir teknoloji etiketine tıklayarak aynı yığını kullanan tüm HaKING projelerini anında filtreleyebilirsiniz.'}</p>
          </div>
          <a class="btn btn-secondary" href="projects.html">${isEn ? 'Side-by-Side Comparator →' : 'Karşılaştırma Tablosu →'}</a>
        </div>

        <div class="finder-strip" data-project-finder>
          <div class="finder-head">
            <span class="eyebrow" style="margin:0;">${isEn ? 'SMART RECOMMENDER · WHICH PRODUCT FOR WHICH TASK?' : 'AKILLI ÖNERİCİ · HANGİ İŞ İÇİN HANGİ ÜRÜN?'}</span>
            <div class="finder-pills mobile-pill-scroll" role="group" aria-label="${isEn ? 'Recommend by goal' : 'Kullanım amacına göre proje önerisi'}">
              <button type="button" class="finder-pill is-active" data-finder="sistem">${isEn ? 'Desktop & Systems' : 'Masaüstü & Sistem'}</button>
              <button type="button" class="finder-pill" data-finder="ai">${isEn ? 'AI & Prompts' : 'Yapay Zekâ & Prompt'}</button>
              <button type="button" class="finder-pill" data-finder="web">${isEn ? 'Web Design & 3D' : 'Web Tasarım & 3D'}</button>
              <button type="button" class="finder-pill" data-finder="cs2">${isEn ? 'CS2 Quant & 3D' : 'CS2 Ekonomi & 3D'}</button>
              <button type="button" class="finder-pill" data-finder="topluluk">${isEn ? 'Multiplayer & Games' : 'Sohbet & Oyun'}</button>
              <button type="button" class="finder-pill" data-finder="arac">${isEn ? 'Extensions & Study' : 'Eklenti & Öğrenci'}</button>
            </div>
          </div>
          <div class="finder-results" data-finder-out></div>
        </div>

        <div class="filter-bar">
          <div class="filter-pills mobile-pill-scroll" role="group" aria-label="${isEn ? 'Project category' : 'Proje kategorisi'}">
            ${cats.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-project-filter data-filter="${esc(c.id)}">${esc(c.label)}</button>`).join('')}
          </div>
          <div class="filter-controls-right">
            <select id="project-level-filter" class="filter-select" aria-label="${isEn ? 'Engineering level' : 'Mühendislik seviyesi filtresi'}">
              ${levels.map((lv) => `<option value="${esc(lv.id)}">${esc(lv.label)}</option>`).join('')}
            </select>
            <div class="search-box" style="min-width:210px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <label for="project-search" class="sr-only">${isEn ? 'Search projects' : 'Projelerde ara'}</label>
              <input id="project-search" type="search" placeholder="${isEn ? 'Search tech or product...' : 'Teknoloji veya proje ara...'}">
            </div>
          </div>
        </div>
        <div class="filter-status-row">
          <p class="mono" id="project-count" style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${projects.length} ${isEn ? 'projects' : 'proje'}</p>
          <button type="button" class="btn btn-secondary btn-sm" id="project-filter-reset" hidden>${isEn ? 'Reset Filters ✕' : 'Filtreyi Sıfırla ✕'}</button>
        </div>

        <div class="project-grid">
          ${projects.map((p) => renderProjectCard(p, lang)).join('')}
        </div>
        <p id="project-empty" hidden style="text-align:center;padding:28px;color:var(--ink-muted);">${isEn ? 'No matching projects found. Try another category or keyword.' : 'Filtreyle eşleşen proje bulunamadı. Farklı bir kategori veya anahtar kelime deneyin.'}</p>
      </div>
    </section>

    <!-- Built-In Interactive Engineering Tools Strip -->
    <section class="section-tight wrap" aria-label="${isEn ? 'Built-in interactive tools' : 'Yerleşik etkileşimli araçlar'}">
      <div class="tools-strip" data-spotlight>
        <div class="tools-strip-head">
          <div>
            <div class="eyebrow" style="margin-bottom:4px;">${isEn ? '5 FREE CLIENT-SIDE ENGINEERING TOOLS' : 'TARAYICI İÇİ 5 ÜCRETSİZ ARAÇ STÜDYOSU'}</div>
            <h2 style="font-size:1.42rem;">${isEn ? 'Don’t just read — calculate and benchmark right in your browser.' : 'Sadece okumayın — doğrudan tarayıcıda hesaplayın ve test edin.'}</h2>
          </div>
          <div class="actions">
            <a class="btn btn-accent btn-sm" href="araclar.html">${isEn ? 'Open All 5 Tools →' : 'Tüm 5 Aracı Aç →'}</a>
            <a class="btn btn-secondary btn-sm" href="durum.html">${isEn ? 'Live Service Status' : 'Canlı Servis Durumu'}</a>
          </div>
        </div>
        <div class="grid-5-tools mobile-snap-row" style="margin-top:18px;">
          <a class="mini-tool-card" href="araclar.html#arac-prompt" data-spotlight>
            <span class="tag tag-accent">AI · PROMPT</span>
            <strong>${isEn ? 'Prompt Builder' : 'Prompt Kurucu'}</strong>
            <small>${isEn ? 'Build structured audited prompts for Codex & AI coding agents' : 'Codex ve AI agentları için denetlenmiş Türkçe görev promptu oluştur'}</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-valve" data-spotlight>
            <span class="tag tag-forest">CS2 · QUANT</span>
            <strong>${isEn ? 'Valve Cent & Break-Even' : 'Valve Cent & Başa Baş'}</strong>
            <small>${isEn ? 'Exact cent-floor Steam fee solver, net profit & break-even price' : 'Kuruş hassasiyetli Steam kesintisi, net kâr ve başa baş satış fiyatı'}</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-renk" data-spotlight>
            <span class="tag tag-ochre">UI · WCAG</span>
            <strong>${isEn ? 'OKLCH & Contrast' : 'OKLCH & Kontrast'}</strong>
            <small>${isEn ? 'HEX/RGB/HSL/OKLCH converter with live WCAG 2.1 AA/AAA checks' : 'HEX/RGB/HSL/OKLCH dönüşümü ve anlık WCAG 2.1 AA/AAA testi'}</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-not" data-spotlight>
            <span class="tag">${isEn ? 'STUDY' : 'EĞİTİM'}</span>
            <strong>${isEn ? 'Target Final Solver' : 'Hedef Final Aracı'}</strong>
            <small>${isEn ? 'Compute exact minimum final exam score from course weights' : 'Vize ve ödev ağırlıklarıyla gereken minimum final notunu hesapla'}</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-serp" data-spotlight>
            <span class="tag tag-forest">SEO · SERP</span>
            <strong>${isEn ? 'Google SERP Tester' : 'Google SERP Testi'}</strong>
            <small>${isEn ? 'Live title/meta length meter, snippet preview & reading time' : 'Başlık/meta uzunluk sayacı, arama sonucu önizleme ve okuma süresi'}</small>
          </a>
        </div>
      </div>
    </section>

    ${
      isEn
        ? `<section class="section section-band" id="haberler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">04 / JANUARY 2027 ENGINEERING RELEASES &amp; DEEP DIVES</div>
            <h2>Latest release notes and architectural write-ups.</h2>
            <p>Full English release summaries for Ritavo, CS2 Studio v0.20.0, TUVAL v21.0, and SPREAD v14.3.1, plus links to our Turkish engineering archive.</p>
          </div>
          <a class="btn btn-secondary" href="haberler.html">All Releases &amp; Notes →</a>
        </div>
        <div class="article-grid">
          <article class="article-card" data-spotlight data-reveal>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-accent">NEW · C++20 / WIN32</span>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">Jan 1, 2027</span>
            </div>
            <h3><a href="proje-ritavo.html">Ritavo v1.4.0 &amp; Web v1.6.0: Why 473 KB Pure C++20 Beats Electron Wrappers</a></h3>
            <p>Static-CRT Win32/GDI+ portable binary, 256 fixed coordinates, F7 zero-keylogging mouse macro, signed GitHub provenance, and Cloudflare D1 CSP-nonce web architecture.</p>
            <div class="article-card-foot"><span>Ritavo</span><a class="text-link" href="proje-ritavo.html">Read Architecture →</a></div>
          </article>
          <article class="article-card" data-spotlight data-reveal>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-ochre">CS2 STUDIO · v0.20.0</span>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">Dec 31, 2026</span>
            </div>
            <h3><a href="proje-cs2studio.html">Scaling CS2 Studio to 25 Languages, 15,496 Pages &amp; 3D Spray Arena v3.0</a></h3>
            <p>Inside the 2,195-poster Chromium/Pillow pipeline, <50ms 3D Pro Range Bay, Premier Map Veto 2027, 35 smoke lineups, and 149+ Source 2 CVars under Cloudflare’s 20k asset cap.</p>
            <div class="article-card-foot"><span>CS2 Studio</span><a class="text-link" href="proje-cs2studio.html">Read Architecture →</a></div>
          </article>
          <article class="article-card" data-spotlight data-reveal>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-forest">TUVAL v21.0 &amp; SPREAD v14.3.1</span>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">Dec 29, 2026</span>
            </div>
            <h3><a href="proje-spread.html">102-Block Visual Studio &amp; V14 Knapsack DP Arbitrage + D1 Backtesting</a></h3>
            <p>21 bespoke widget inspectors, multi-page /s/ Durable Object hosting in TUVAL v21.0, plus dedicated /cashout and 6-hour isolated walk-forward backtests in SPREAD v14.3.1.</p>
            <div class="article-card-foot"><span>TUVAL &amp; SPREAD</span><a class="text-link" href="proje-spread.html">Read Architecture →</a></div>
          </article>
        </div>
      </div>
    </section>`
        : `<!-- Magazine-Style Technology News & Deep Analyses -->
    <section class="section section-band" id="haberler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">04 / TEKNOLOJİ HABERLERİ &amp; DERİN ANALİZLER</div>
            <h2>Güncel yazılım mimarisi, yapay zekâ ve ekosistem dosyaları.</h2>
            <p>Ritavo C++20/Win32, CS2 Studio 25 dilli MPA, TUVAL sıfır bulut mimarisi, AI kodlama agentları, Cloudflare Workers/D1 ve Core Web Vitals üzerine özgün dosyalar.</p>
          </div>
          <a class="btn btn-secondary" href="haberler.html">Tüm Haberler &amp; Sürümler →</a>
        </div>

        <div class="news-magazine-grid">
          <article class="news-lead-card" data-spotlight data-reveal>
            <a class="news-lead-media" href="${leadNews.file}">
              <img src="${base}${leadNews.image}?v=${site.assetVersion}" alt="${esc(leadNews.title)}" width="1200" height="675" loading="lazy">
            </a>
            <div class="news-lead-body">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="tag tag-accent">${esc(leadNews.category)} · ${esc(leadNews.kind)}</span>
                <span class="mono" style="font-size:0.75rem;color:var(--ink-muted);">${esc(leadNews.dateDisplay)} · ${esc(leadNews.readTime)}</span>
              </div>
              <h3><a href="${leadNews.file}">${esc(leadNews.title)}</a></h3>
              <p>${esc(leadNews.shortDesc)}</p>
              <div class="actions" style="margin-top:auto;">
                <a class="btn btn-sm" href="${leadNews.file}">Dosyayı Oku →</a>
                <a class="text-link" href="haking-ai-prompt-modu.html">Prompt Modu Özel Dosyası ↗</a>
              </div>
            </div>
          </article>

          <div class="news-stack">
            <article class="news-row-card news-row-highlight" data-reveal>
              <div class="news-row-meta"><span class="tag tag-accent">GÜNCEL · v1.23.2</span><span class="mono">2 Aralık 2026</span></div>
              <h3><a href="haking-ai-prompt-modu.html">HaKING AI v1.23.2: AI Uygulamalarını Tanıyan Prompt Modu ve Resmî Doküman Taramalı Çılgın Mod</a></h3>
              <p>Ücretsiz keşif soruları, görev kartı belleği, bağımsız denetim ve Qt Desktop v0.4.0 dağıtımı.</p>
            </article>
            ${sideNews
              .map(
                (n) => `<article class="news-row-card" data-reveal>
                  <div class="news-row-meta"><span class="tag">${esc(n.category)}</span><span class="mono">${esc(n.dateDisplay)} · ${esc(n.readTime)}</span></div>
                  <h3><a href="${n.file}">${esc(n.title)}</a></h3>
                  <p>${esc(n.shortDesc)}</p>
                </article>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- Engineering Case Studies & Practical Guides -->
    <section class="section wrap" id="makaleler">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">05 / MÜHENDİSLİK VAKA ANALİZLERİ &amp; REHBERLER</div>
          <h2>Kod sınırları, mimari kararlar ve uygulamalı kılavuzlar.</h2>
          <p>SSE akış gecikmesi, Three.js WebGL performansı, Manifest V3 güvenliği, OKLCH tasarım tokenları ve hibrit arama algoritmaları üzerine derin yazılar.</p>
        </div>
        <a class="btn btn-secondary" href="blog.html">Tüm Yazılar (${allArticles.length + 1}) →</a>
      </div>
      <div class="article-grid">
        ${moreArticles
          .map(
            (a) => `<article class="article-card" data-spotlight data-reveal>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <span class="tag">${esc(a.category)} · ${esc(a.kind)}</span>
                <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${esc(a.readTime)}</span>
              </div>
              <h3><a href="${a.file}">${esc(a.title)}</a></h3>
              <p>${esc(a.shortDesc)}</p>
              <div class="article-card-foot">
                <span>${esc(a.dateDisplay)}</span>
                <a class="text-link" href="${a.file}">Oku →</a>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>`
    }

    <!-- Brand & Person Authority Block -->
    <section class="section ${isEn ? 'wrap' : 'section-band'}" id="haking-nedir" aria-labelledby="home-faq-title">
      <div class="${isEn ? '' : 'wrap '}prose prose-wide">
        <div class="eyebrow">${isEn ? 'HAKING (HAKING.TR) & HALIT GUNES · FAQ' : 'HAKING (HAKING.TR) & HALİT GÜNEŞ · SIKÇA SORULANLAR'}</div>
        <h2 id="home-faq-title" style="margin-top:0;border:0;padding:0;">${isEn ? 'What is HaKING & who is Halit Gunes?' : 'HaKING nedir ve Halit Güneş kimdir?'}</h2>
        <p>${
          isEn
            ? '<strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>) is an independent open-source software studio founded by <strong>Halit Gunes</strong> in Istanbul. Every product is published transparently with auditable source code and zero bloat.'
            : '<strong>HaKING</strong> (internette <code>haking</code>, <code>HaKING06</code> ve <code>haking.tr</code> olarak aranan marka), <strong>Halit Güneş</strong> tarafından İstanbul’da kurulan bağımsız açık kaynak yazılım stüdyosudur. Tüm ürünler ücretsiz, şeffaf ve doğrudan erişilebilir biçimde yayımlanır.'
        }</p>
        <div class="faq-list">
          ${homeFaqs
            .map((f, idx) => `<details class="faq-item"${idx < 2 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
            .join('')}
        </div>
      </div>
    </section>

    <!-- Commission / Hire CTA Band -->
    <section class="section-tight wrap">
      <div class="cta-band cta-band-flagship" data-spotlight data-reveal>
        <div>
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${isEn ? 'BUILD A WEBSITE · CUSTOM SOFTWARE & FREELANCE' : 'WEB SİTESİ YAPTIR · FREELANCE & ÖZEL YAZILIM'}</div>
          <h2>${isEn ? 'Need a high-speed website, AI tool, or custom software product?' : 'Profesyonel web sitesi, yapay zekâ aracı veya özel yazılım mı yaptırmak istiyorsun?'}</h2>
          <p>${
            isEn
              ? 'Plan your scope in 30 seconds with the live configurator, order securely on <strong>Bionluk</strong>, or contact <strong>Halit Gunes</strong> directly.'
              : 'Etkileşimli kapsam hesaplayıcı ile projeni 2 dakikada planla, <strong>Bionluk</strong> güvencesiyle sipariş ver veya doğrudan <strong>Halit Güneş</strong> ile iletişime geç.'
          }</p>
          <div class="cta-trust-row mono">
            <span>${isEn ? '✓ 100/100 Mobile & SEO' : '✓ 100/100 Mobil & SEO'}</span>
            <span>${isEn ? '✓ 100% Source Code Handover' : '✓ %100 Kaynak Kod Teslimi'}</span>
            <span>${isEn ? '✓ Avg. Response < 24h' : '✓ Ortalama Yanıt < 24 Saat'}</span>
          </div>
        </div>
        <div class="actions">
          <a class="btn btn-accent btn-magnetic" href="proje-yaptir.html">${isEn ? 'Plan Your Project →' : 'Web Sitesi & Proje Yaptır →'}</a>
          <a class="btn btn-forest btn-magnetic btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${isEn ? 'Order on Bionluk ↗' : 'Bionluk’ta Sipariş Ver ↗'}</span></a>
          <a class="btn btn-secondary" href="iletisim.html">${isEn ? 'Contact →' : 'İletişime Geç →'}</a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: site.fullTitle,
    description: isEn
      ? `Official software engineering portfolio of Halit Gunes (HaKING / HaKING06 / haking.tr): Ritavo (473 KB C++20/Win32), CS2 Studio v0.20.0 (25 languages · 15,496 pages), TUVAL v21.0 (102 blocks), SPREAD v14.3.1, TO v0.6.1 & ${projects.length} open-source products.`
      : `Halit Güneş (HaKING / HaKING06 / haking.tr) resmi yazılım geliştirici portföyü: Ritavo (C++20 / Win32 473 KB), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok), SPREAD v14.3.1 (12 strateji · /cashout), TO v0.6.1 ve HaKING AI dahil ${projects.length} açık kaynak proje.`,
    canonicalPath: isEn ? 'en/' : '',
    trPath: '',
    enPath: 'en/',
    activeNav: 'home',
    showSectionRail: true,
    ogImage: site.author.photoOg,
    secondaryOgImage: site.author.photoJpg,
    ogImageAlt: isEn
      ? `Halit Gunes (HaKING) — Software Engineer, ${projects.length} Open-Source Projects & haking.tr Founder`
      : `Halit Güneş (HaKING) — Yazılım Geliştirici, ${projects.length} Açık Kaynak Proje (Ritavo, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO, HaKING AI) ve haking.tr Kurucusu`,
    extraHead: `<link rel="image_src" href="${site.domain}/${site.author.photoJpg}">`,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${site.domain}/${isEn ? 'en/' : ''}#homepage`,
        name: site.fullTitle,
        url: `${site.domain}/${isEn ? 'en/' : ''}`,
        inLanguage: isEn ? 'en-US' : 'tr-TR',
        description: site.tagline,
        isPartOf: { '@id': `${site.domain}/#website` },
        about: { '@id': `${site.domain}/#person` },
        primaryImageOfPage: { '@id': `${site.domain}/#halit-gunes-photo` },
        mainEntity: {
          '@type': 'ItemList',
          name: isEn ? 'Halit Gunes (HaKING) Featured Open-Source Projects' : 'Halit Güneş (HaKING) Öne Çıkan Açık Kaynak Projeleri',
          numberOfItems: projects.length,
          itemListElement: projects.slice(0, 8).map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.name} (${p.version})`,
            url: `${site.domain}/${isEn ? 'en/' : ''}${p.page}`,
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: homeFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });
}
