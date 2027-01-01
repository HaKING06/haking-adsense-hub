import { SITE } from '../data/site.mjs';
import { PROJECTS, PROJECT_CATEGORIES, PROJECT_LEVELS, LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { renderLayout, renderHoloPass, esc } from './layout.mjs';
import { iconGitHub, iconLinkedIn, iconBionluk, iconVCard, iconExpand, iconGoogleDev } from './icons.mjs';

export function renderProjectCard(p) {
  const liveBtn = p.liveUrl
    ? `<a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.downloadLabel || 'Canlı Site ↗')}</a>`
    : `<a class="btn btn-sm btn-icon" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">${iconGitHub(14)}<span>${esc(p.downloadLabel || "GitHub'da İncele")} ↗</span></a>`;

  return `<article class="project-card" data-project-card data-category="${esc(p.category)}" data-level="${esc(p.levelCode || 'orta-ileri')}" data-updated="${esc(p.updated)}" data-name="${esc(p.name)}" data-spotlight data-tilt data-reveal>
    <a class="project-thumb" href="${p.page}" aria-label="${esc(p.name)} detaylı inceleme">
      <img src="${p.image}?v=${SITE.assetVersion}" alt="${esc(p.imageAlt)}" width="1200" height="675" loading="lazy">
      <span class="project-version">${esc(p.version)}</span>
      <span class="project-status-badge">${esc(p.status || 'Aktif')}</span>
    </a>
    <div class="project-body">
      <div class="project-top-meta">
        <span class="tag">${esc(p.category)}</span>
        <span class="mono" style="font-size:0.72rem;color:var(--ink-muted);">${esc(p.updated)}</span>
      </div>
      <h3><a href="${p.page}">${esc(p.name)}</a></h3>
      <div class="project-level-line mono">${esc(p.level)}</div>
      <p>${esc(p.tagline)}</p>
      <p class="project-usecase"><strong>Kullanım:</strong> ${esc(p.useCase)}</p>
      <div class="chips">${p.stack
        .slice(0, 3)
        .map((s) => `<button type="button" class="chip chip-interactive" data-chip-filter="${esc(s)}" title="${esc(s)} kullanan projeleri filtrele">${esc(s)}</button>`)
        .join('')}</div>
      <div class="project-card-actions">
        ${liveBtn}
        <button type="button" class="btn btn-secondary btn-sm" data-quickview="${esc(p.slug)}">Hızlı Bakış</button>
        <a class="text-link" href="${p.page}" style="margin-left:auto;font-size:0.83rem;">Detay →</a>
      </div>
    </div>
  </article>`;
}

export function renderHomePage(allArticles, newsArticles) {
  const showcaseSlugs = ['ritavo', 'cs2studio', 'tuval-web', 'spread', 'to-converter', 'haking-ai', 'haking-forum', 'vectra'];
  const showcaseProjects = showcaseSlugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter(Boolean);

  const flagshipTop = ['ritavo', 'cs2studio', 'tuval-web', 'spread', 'to-converter']
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter(Boolean);

  const recentUpdates = [...PROJECTS]
    .sort((a, b) => b.updated.localeCompare(a.updated))
    .slice(0, 8);

  const leadNews = newsArticles[0];
  const sideNews = newsArticles.slice(1, 5);
  const moreArticles = allArticles.filter((a) => !newsArticles.slice(0, 5).some((n) => n.slug === a.slug)).slice(0, 6);

  const homeFaqs = [
    {
      q: 'HaKING (haking.tr) nedir?',
      a: `HaKING (webde haking, HAKING, HaKING06 ve haking.tr olarak bilinir), Halit Güneş tarafından kurulan bağımsız açık kaynak yazılım stüdyosu ve Türkçe teknoloji yayınıdır. Yeni C++20/Win32 Windows otomasyon uygulaması Ritavo, 25 dilli 15.496 sayfalık CS2 Studio v0.20.0, 102 bloklu TUVAL v21.0, 12 stratejili SPREAD v14.3.1, TO by HaKING v0.6.1, HaKING AI v1.23.2 ve HaKING Forum v0.17.2 dahil ${PROJECTS.length} aktif ürün ile ${LIVE_SERVICES_COUNT} canlı *.haking.tr servisini tek ekosistemde birleştirir.`,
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

  const marqueeItems = PROJECTS.filter((p) => p.liveUrl).map((p) => ({
    host: p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '').replace('/download.html', ''),
    name: p.name,
    version: p.version,
    page: p.page,
  }));

  const manifestoWords = [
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

  const cinemaChapters = [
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
      hudScale: '20 CANLI SERVİS',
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
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> <span data-scramble>HALİT GÜNEŞ · HAKING YAZILIM STÜDYOSU (${SITE.studioVersion})</span></div>
          <h1 class="kinetic-title">Gerçek problemler için<br><span class="hero-title-accent">yüksek hızlı</span> ürünler<br>ve açık kaynak mimari.</h1>
          <p class="lead">Merhaba, ben <strong>Halit Güneş</strong> — <strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>) kurucusu. Yeni 473 KB C++20 Windows aracı <strong>Ritavo</strong>, <strong>25 dilli 15.496 sayfalık CS2 Studio v0.20.0</strong>, <strong>102 bloklu TUVAL v21.0</strong>, <strong>12 stratejili SPREAD v14.3.1</strong>, <strong>TO (MODNet FP16 ONNX)</strong> ve <strong>HaKING AI</strong> geliştiriyorum. <strong>${PROJECTS.length} aktif açık kaynak ürünü</strong> ve <strong>${LIVE_SERVICES_COUNT} canlı servisi</strong> 2027 son sürümleriyle keşfedin.</p>
          <div class="actions hero-actions">
            <a class="btn btn-accent btn-magnetic" href="projects.html">Tüm ${PROJECTS.length} Projeyi Keşfet →</a>
            <a class="btn btn-secondary btn-magnetic" href="hakkimda.html">Halit Güneş Kimdir?</a>
            <a class="btn btn-forest btn-magnetic btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>Bionluk’ta İş Ver ↗</span></a>
          </div>
          <div class="hero-meta-strip" aria-label="Stüdyo özeti">
            <div class="metric-box"><span class="metric-val" data-count-to="${PROJECTS.length}">${PROJECTS.length}</span><span class="metric-lbl">Açık kaynak ürün</span></div>
            <div class="metric-box"><span class="metric-val" data-count-to="${LIVE_SERVICES_COUNT}">${LIVE_SERVICES_COUNT}</span><span class="metric-lbl">Canlı *.haking.tr</span></div>
            <div class="metric-box"><span class="metric-val" data-count-to="${allArticles.length + 1}">${allArticles.length + 1}</span><span class="metric-lbl">Teknik yayın &amp; dosya</span></div>
            <div class="metric-box"><span class="metric-val" data-count-to="5">5</span><span class="metric-lbl">Online araç stüdyosu</span></div>
          </div>
        </div>

        <!-- Dual-Mode Interactive Hero Deck: [Canlı Vitrin] <-> [>_ HaKING CLI] with Mobile Touch Swipe -->
        <div class="hero-stage" data-hero-stage data-tilt>
          <div class="stage-chrome">
            <div class="stage-dots" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="stage-mode-switch" role="tablist" aria-label="Vitrin görünüm modu">
              <button type="button" class="stage-mode-btn is-active" data-stage-mode="preview" aria-selected="true">Canlı Vitrin</button>
              <button type="button" class="stage-mode-btn" data-stage-mode="cli" aria-selected="false">&gt;_ HaKING CLI</button>
            </div>
            <div style="display:flex;align-items:center;gap:7px;flex-shrink:0;">
              <a class="live-pill" href="durum.html" style="font-size:0.71rem;text-decoration:none;" data-stage-status>Canlı · ${esc(showcaseProjects[0].version)}</a>
              <button type="button" class="stage-play-btn" data-stage-autoplay aria-label="Otomatik vitrin geçişini duraklat" title="Otomatik geçişi duraklat / başlat">❚❚</button>
            </div>
          </div>
          <div class="stage-progress-track" aria-hidden="true"><div class="stage-progress-fill" data-stage-progress></div></div>

          <!-- Mode 1: Interactive Live Product Viewport (Swipeable on Mobile!) -->
          <div class="stage-panel-preview" data-stage-panel="preview">
            <div class="stage-url-bar">
              <span class="stage-url mono" data-stage-url>${esc(showcaseProjects[0].liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</span>
              <span class="stage-swipe-hint mono">← Kaydır →</span>
            </div>
            <div class="stage-viewport" data-stage-swipe>
              <img src="${showcaseProjects[0].image}?v=${SITE.assetVersion}" alt="${esc(showcaseProjects[0].imageAlt)}" width="1200" height="675" fetchpriority="high" data-stage-img>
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
                  <a class="btn btn-accent btn-sm" href="${esc(showcaseProjects[0].liveUrl)}" target="_blank" rel="noopener noreferrer" data-stage-live>Canlı Siteye Git ↗</a>
                  <a class="btn btn-secondary btn-sm" href="${showcaseProjects[0].page}" data-stage-detail>İncele →</a>
                </div>
              </div>
            </div>
            <div class="stage-switcher" role="tablist" aria-label="Canlı proje önizleme sekmeleri">
              ${showcaseProjects
                .map(
                  (p, idx) => `<button type="button" class="stage-tab${idx === 0 ? ' is-active' : ''}" data-stage-tab="${p.slug}"
                    data-img="${p.image}?v=${SITE.assetVersion}"
                    data-url="${esc(p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''))}"
                    data-status="Canlı · ${esc(p.version)}"
                    data-cat="${esc(p.level)}"
                    data-ver="${esc(p.updated)}"
                    data-title="${esc(p.name)} (${esc(p.version)})"
                    data-desc="${esc(p.tagline)}"
                    data-live="${esc(p.liveUrl)}"
                    data-live-label="Canlı Siteye Git ↗"
                    data-detail="${p.page}"
                    data-detail-label="İncele →"
                    data-ext="true">${esc(p.name.replace(' Universe', '').replace(' (Web Studio)', '').replace(' for Kick', '').replace(' by HaKING', ''))}</button>`
                )
                .join('')}
            </div>
          </div>

          <!-- Mode 2: Interactive Live Developer Terminal (HaKING CLI) -->
          <div class="stage-panel-cli" data-stage-panel="cli" hidden>
            <div class="cli-output mono" id="haking-cli-output" data-lenis-prevent aria-live="polite"></div>
            <div class="cli-quick-chips" aria-label="Hızlı terminal komutları">
              <button type="button" class="cli-chip" data-cli-cmd="whoami">whoami</button>
              <button type="button" class="cli-chip" data-cli-cmd="projects">projects</button>
              <button type="button" class="cli-chip" data-cli-cmd="stack">stack</button>
              <button type="button" class="cli-chip" data-cli-cmd="ping">ping</button>
              <button type="button" class="cli-chip" data-cli-cmd="hire">hire</button>
              <button type="button" class="cli-chip" data-cli-cmd="help">help</button>
            </div>
            <form class="cli-input-row" id="haking-cli-form" autocomplete="off">
              <span class="cli-prompt mono">halit@haking.tr:~$</span>
              <label for="haking-cli-input" class="sr-only">HaKING CLI komutu</label>
              <input id="haking-cli-input" class="mono" type="text" placeholder="Komut yaz (whoami, projects, ping, hire)..." maxlength="60">
              <button type="submit" class="btn btn-accent btn-sm">Çalıştır</button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Kinetic Live Subdomains Ticker Marquee -->
    <div class="marquee-band" aria-label="Yayındaki haking.tr servisleri">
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

    <!-- Personal Brand Spotlight: "Halit Güneş (HaKING) Kimdir?" with 3D Holographic Flip Pass -->
    <section class="section wrap" id="halit-gunes" aria-labelledby="halit-gunes-baslik">
      <div class="identity-showcase" data-spotlight data-reveal>
        <div class="identity-photo-col">
          ${renderHoloPass({ eager: true })}
        </div>
        <div class="identity-copy-col">
          <div class="eyebrow"><span data-scramble>HALİT GÜNEŞ (HAKING) KİMDİR? · KURUCU &amp; GELİŞTİRİCİ</span></div>
          <h2 id="halit-gunes-baslik">Merhaba, ben <span class="hero-title-accent">Halit Güneş</span>.<br>Fikri hızlı ve ölçülebilir yazılıma dönüştürürüm.</h2>
          <p class="lead" style="margin-top:12px;">İstanbul’da yaşayan bağımsız <strong>Full-Stack Yazılım Geliştirici</strong>, <strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> öğrencisi ve <strong>Şehit Büyükelçi İsmail Erez MTAL Bilişim Teknolojileri</strong> mezunuyum. <strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>) çatısı altında yapay zekâ, sıfır bulut web stüdyoları, CS2 nicel analiz, 3D WebGL, gerçek zamanlı topluluk platformları ve çoklu tarayıcı eklentileri geliştiriyorum. <em>Sol taraftaki 3D holografik kimlik kartına tıklayarak arka yüzünü çevirebilirsiniz.</em></p>

          <div class="identity-facts-grid">
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">ÜNİVERSİTE (DEVAM)</span>
              <strong>İstanbul Kültür Üniversitesi</strong>
              <small>Bilgisayar Programcılığı (2025 – Günümüz)</small>
            </div>
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">LİSE (MEZUN)</span>
              <strong>Şehit Büyükelçi İsmail Erez MTAL</strong>
              <small>Bilişim Teknolojileri — C#, Android &amp; Grafik Temeli</small>
            </div>
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">UZMANLIK ALANI</span>
              <strong>Full-Stack, C++20, AI &amp; 3D</strong>
              <small>C++20/Win32, JS/TS, ONNX AI, FastAPI, Astro 5, D1/Workers, Three.js</small>
            </div>
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">FREELANCE &amp; İŞ ALIMI</span>
              <strong>Web Sitesi &amp; Özel Yazılım</strong>
              <small>Bionluk güvenli sipariş, kurumsal web, AI ve tarayıcı eklentisi</small>
            </div>
          </div>

          <div class="actions identity-actions" style="margin-top:20px;">
            <a class="btn btn-accent btn-sm btn-magnetic" href="hakkimda.html">Halit Güneş Kimdir? →</a>
            <a class="btn btn-forest btn-sm btn-magnetic btn-icon" href="proje-yaptir.html">${iconBionluk(15)}<span>Site / Proje Yaptır →</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-gdev" href="hakkimda.html#google-developer">${iconGoogleDev(15)}<span>Google Dev (${SITE.googleDevBadges.length} Rozet)</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn ↗</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub ↗</span></a>
          </div>
        </div>
      </div>

      <!-- High-Visibility Halit Güneş Authority & Proof Strip -->
      <div class="halit-authority-bar" data-reveal>
        <div class="authority-stat"><span class="mono">AD &amp; MARKA</span><strong>Halit Güneş · HaKING</strong></div>
        <div class="authority-stat"><span class="mono">EN YENİ ÜRÜN</span><strong>Ritavo C++20 · 473 KB EXE</strong></div>
        <div class="authority-stat"><span class="mono">WEB &amp; YAPAY ZEKÂ</span><strong>TUVAL v21 (102 Blok) · TO ONNX · AI</strong></div>
        <div class="authority-stat"><span class="mono">ÖLÇEK &amp; E-SPOR</span><strong>CS2 v0.20 (25 Dil · 15.496 Sayfa) · SPREAD v14.3</strong></div>
      </div>
    </section>

    <!-- Apple/Rockstar-Style Scroll-Scrubbed Kinetic Manifesto + Sticky 4-Chapter Scroll Cinema -->
    <section class="section section-band scroll-cinema-section" id="hikaye-akis" aria-labelledby="cinema-heading">
      <div class="wrap">
        <div class="scroll-manifesto-band" data-word-scrub>
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> <span data-scramble>MÜHENDİSLİK MANİFESTOSU · KAYDIRDIKÇA CANLANAN AKIŞ</span></div>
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
                    <img src="${ch.image}?v=${SITE.assetVersion}" alt="${esc(ch.alt)}" width="1200" height="675" loading="lazy">
                  </div>
                  <div class="actions" style="margin-top:16px;">
                    <a class="btn btn-sm ${ch.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(ch.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı Aç ↗</a>
                    <a class="text-link" href="${ch.detailHref}" style="font-size:0.85rem;">Teknik Mimari →</a>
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
                      <img src="${ch.image}?v=${SITE.assetVersion}" alt="${esc(ch.alt)}" width="1200" height="675" loading="lazy">
                      <figcaption class="cinema-slide-caption">
                        <span class="mono">${esc(ch.num)} · ${esc(ch.tag)}</span>
                        <strong>${esc(ch.title)}</strong>
                      </figcaption>
                    </figure>`
                  )
                  .join('')}
              </div>
              <div class="cinema-stage-nav" role="tablist" aria-label="Scroll Cinema bölümleri">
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

    <!-- Prominent Poster Showcase Gallery: "Öne Çıkan Afişler & Ocak 2027 Lansman Galerisi" -->
    <section class="section wrap" id="afisler" aria-labelledby="afisler-title">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> HALİT GÜNEŞ · ÖNE ÇIKAN AFİŞLER &amp; OCAK 2027 VİTRİNİ</div>
          <h2 id="afisler-title">Yeni Ritavo afişi, CS2 Studio v0.20 kapakları ve 2027 stüdyo posterleri.</h2>
          <p><strong>Halit Güneş (HaKING)</strong> ekosisteminin en yeni ürün afişleri: 473 KB C++20 <strong>Ritavo</strong>, 25 dilli <strong>CS2 Studio v0.20.0</strong> (3D Spray Arena v3 &amp; Map Veto 2027), <strong>SPREAD v14.3.1</strong> ve <strong>TO ONNX</strong>. <span class="mobile-swipe-label mono">Mobilde yana kaydır →</span></p>
        </div>
        <a class="btn btn-accent btn-sm" href="https://ritavo.haking.tr/tr/" target="_blank" rel="noopener noreferrer">Yeni Ritavo’yu İncele ↗</a>
      </div>

      <div class="poster-gallery-grid mobile-snap-row" data-lightbox-group="afisler">
        ${SITE.posters
          .map(
            (poster) => `<article class="poster-card poster-tone-${esc(poster.tone)}" data-spotlight data-reveal>
              <div class="poster-media-wrap">
                <a class="poster-media" href="${poster.href}" aria-label="${esc(poster.title)} afişi">
                  <img src="${poster.image}?v=${SITE.assetVersion}" alt="${esc(poster.alt)}" width="1200" height="675" loading="lazy">
                </a>
                <button type="button" class="poster-zoom-btn" data-lightbox
                  data-lb-src="${poster.image}?v=${SITE.assetVersion}"
                  data-lb-alt="${esc(poster.alt)}"
                  data-lb-badge="${esc(poster.badge)}"
                  data-lb-title="${esc(poster.title)}"
                  data-lb-desc="${esc(poster.subtitle)}"
                  data-lb-live="${esc(poster.liveUrl)}"
                  data-lb-href="${poster.href}"
                  aria-label="${esc(poster.title)} afişini tam ekran incele"
                  title="Tam ekran incele">${iconExpand(14)}</button>
              </div>
              <div class="poster-body">
                <span class="tag tag-${esc(poster.tone)} poster-meta-tag">${esc(poster.badge)}</span>
                <h3><a href="${poster.href}">${esc(poster.title)}</a></h3>
                <p>${esc(poster.subtitle)}</p>
                <div class="poster-actions">
                  <a class="btn btn-sm ${poster.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(poster.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı Aç ↗</a>
                  <a class="text-link" href="${poster.href}" style="font-size:0.83rem;margin-left:auto;">Teknik İnceleme →</a>
                </div>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>

    <!-- Flagship Bento Showcase (Top 5 Signature Products) -->
    <section class="section section-band" id="amiral" aria-label="Öne çıkan amiral gemisi ürünler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">01 / AMİRAL GEMİSİ ÜRÜNLER · OCAK 2027 SON SÜRÜMLER</div>
            <h2>Üretim kalitesinde canlı sistemler ve 2027 büyük sürümleri.</h2>
            <p>Her kartta güncel sürümü, mühendislik seviyesini, kullanım amacını ve yenilikleri inceleyin; <strong>Hızlı Bakış</strong> ile tüm detayları anında açın.</p>
          </div>
          <a class="btn btn-secondary" href="projects.html">Tüm ${PROJECTS.length} Ürünlük Katalog →</a>
        </div>

        <div class="bento-flagship-grid">
          ${flagshipTop
            .slice(0, 2)
            .map(
              (p, idx) => `<article class="bento-card${idx === 0 ? ' bento-accent' : ' bento-forest'}" data-spotlight data-tilt data-reveal>
                <a class="bento-media" href="${p.page}" aria-label="${esc(p.name)} inceleme">
                  <img src="${p.image}?v=${SITE.assetVersion}" alt="${esc(p.imageAlt)}" width="1200" height="675" loading="lazy">
                  <span class="project-version">${esc(p.version)}</span>
                  <span class="project-status-badge">${esc(p.updated)}</span>
                </a>
                <div class="bento-body">
                  <div class="project-top-meta">
                    <span class="tag ${idx === 0 ? 'tag-accent' : 'tag-forest'}">${idx === 0 ? 'YENİ · C++20 WIN32 & CLOUDFLARE D1' : 'GÜNCEL · 25 DİL · 15.496 SAYFA'}</span>
                    <span class="live-pill" style="font-size:0.74rem;">Yayında</span>
                  </div>
                  <h3><a href="${p.page}" style="text-decoration:none;font-size:1.48rem;">${esc(p.name)}</a></h3>
                  <div class="project-level-line mono">${esc(p.level)}</div>
                  <p>${esc(p.tagline)}</p>
                  <div class="bento-new-note">
                    <span class="mono" style="font-size:0.7rem;color:var(--accent);font-weight:700;">YENİ (${esc(p.version)}):</span>
                    <span>${esc((p.whatsNew && p.whatsNew[0]) || p.useCase)}</span>
                  </div>
                  <div class="chips">${p.stack.slice(0, 4).map((s) => `<button type="button" class="chip chip-interactive" data-chip-filter="${esc(s)}">${esc(s)}</button>`).join('')}</div>
                  <div class="actions" style="margin-top:auto;padding-top:12px;">
                    <a class="btn btn-accent btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı Siteye Git ↗</a>
                    <button type="button" class="btn btn-secondary btn-sm" data-quickview="${esc(p.slug)}">Hızlı Bakış</button>
                    <a class="text-link" href="${p.page}" style="font-size:0.84rem;margin-left:auto;">Teknik İnceleme →</a>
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
                <a class="bento-media" href="${p.page}" aria-label="${esc(p.name)} inceleme">
                  <img src="${p.image}?v=${SITE.assetVersion}" alt="${esc(p.imageAlt)}" width="1200" height="675" loading="lazy">
                  <span class="project-version">${esc(p.version)}</span>
                </a>
                <div class="bento-body">
                  <div class="project-top-meta">
                    <span class="tag tag-ochre">${esc(p.category)}</span>
                    <span class="mono" style="font-size:0.72rem;color:var(--forest);">${esc(p.updated)}</span>
                  </div>
                  <h3><a href="${p.page}" style="text-decoration:none;font-size:1.26rem;">${esc(p.name)}</a></h3>
                  <div class="project-level-line mono">${esc(p.level)}</div>
                  <p>${esc(p.tagline)}</p>
                  <div class="chips">${p.stack.slice(0, 3).map((s) => `<button type="button" class="chip chip-interactive" data-chip-filter="${esc(s)}">${esc(s)}</button>`).join('')}</div>
                  <div class="actions" style="margin-top:auto;padding-top:10px;">
                    <a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı ↗</a>
                    <button type="button" class="btn btn-secondary btn-sm" data-quickview="${esc(p.slug)}">Hızlı Bakış</button>
                    <a class="text-link" href="${p.page}" style="font-size:0.82rem;margin-left:auto;">Detay →</a>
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
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> THREE.JS WEBGL · ETKİLEŞİMLİ 3D EKOSİSTEM TOPOLOJİSİ</div>
          <h2 id="eco3d-title">${PROJECTS.length} ürünü 3 boyutlu yörüngede döndürün, hover yapın ve tek tıkla inceleyin.</h2>
          <p>HaKING çekirdeğinin etrafında 3 katmanda dönen tüm canlı servisler. Farenizle veya parmağınızla 360° döndürün, kategoriye göre süzün veya herhangi bir düğüme tıklayarak <strong>Hızlı Bakış</strong> çekmecesini açın.</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="durum.html">Canlı Durum &amp; Ping →</a>
      </div>

      <div class="eco3d-shell" data-eco3d-root data-reveal>
        <div class="eco3d-toolbar">
          <div class="eco3d-filters mobile-pill-scroll" role="group" aria-label="3D harita kategori filtresi">
            ${PROJECT_CATEGORIES.map((c, i) => `<button type="button" class="eco3d-pill${i === 0 ? ' is-active' : ''}" data-eco3d-filter="${esc(c.id)}">${esc(c.label)}${i === 0 ? ` (${PROJECTS.length})` : ''}</button>`).join('')}
          </div>
          <div class="eco3d-controls">
            <button type="button" class="btn btn-secondary btn-sm" data-eco3d-pause>❚❚ Duraklat</button>
            <button type="button" class="btn btn-secondary btn-sm" data-eco3d-reset>↻ Sıfırla</button>
          </div>
        </div>
        <div class="eco3d-canvas-wrap" data-eco3d-canvas-wrap>
          <div class="eco3d-loader mono">Three.js WebGL sahnesi hazırlanıyor…</div>
        </div>
        <div class="eco3d-tooltip" data-eco3d-tooltip hidden></div>
        <div class="eco3d-hud-foot">
          <span class="mono" data-eco3d-status>${PROJECTS.length} ürün yörüngede · Sürükle &amp; döndür, bir düğüme tıkla</span>
          <div class="eco3d-legend mono">
            <span><i style="background:#2dd4bf"></i>Sistem</span>
            <span><i style="background:#ef6f48"></i>AI</span>
            <span><i style="background:#3dd19b"></i>Web</span>
            <span><i style="background:#f2b94b"></i>CS2</span>
            <span><i style="background:#5eb8e5"></i>Eklenti</span>
            <span><i style="background:#e2a878"></i>Topluluk</span>
          </div>
        </div>
      </div>

      <!-- Bespoke Architectural Visual Craft Showcase (Parallax Editorial Triptych) -->
      <div class="craft-triptych" id="mimari-vizyon" style="margin-top:26px;">
        <a class="craft-card" href="proje-ritavo.html" data-spotlight data-reveal>
          <div class="craft-media">
            <img src="assets/images/projects/ritavo.webp?v=${SITE.assetVersion}" alt="Ritavo v1.4.0 C++20 Win32 473 KB Windows otomatik tıklayıcı ve Cloudflare D1 mimarisi — Halit Güneş" width="1200" height="675" loading="lazy" data-parallax>
            <span class="craft-badge mono">01 · RITAVO · C++20 &amp; EDGE D1</span>
          </div>
          <div class="craft-body">
            <h3>Native C++20 Masaüstü &amp; Edge D1</h3>
            <p>473 KB tek dosya Win32/GDI+ Windows ikilisi, SHA-256 build provenance, CSP nonce güvenliği ve Cloudflare D1 canlı etkileşim sayacı.</p>
          </div>
        </a>
        <a class="craft-card" href="proje-to.html" data-spotlight data-reveal>
          <div class="craft-media">
            <img src="assets/images/posters/to-wasm-engine.webp?v=${SITE.assetVersion}" alt="TO by HaKING ONNX MODNet FP16 ve HaKING AI Gemini 3.8 Flash mimari afişi — Halit Güneş" width="1200" height="675" loading="lazy" data-parallax>
            <span class="craft-badge mono">02 · ONNX AI &amp; TUVAL v21.0</span>
          </div>
          <div class="craft-body">
            <h3>Cihaz İçi ONNX AI &amp; 102 Bloklu Stüdyo</h3>
            <p>TO v0.6.1’de MODNet FP16 Web Worker, HaKING AI’da Gemini 3.8 / Groq akışı ve TUVAL v21.0’da 21 özel düzenleyicili sıfır bulut tasarım motoru.</p>
          </div>
        </a>
        <a class="craft-card" href="proje-cs2studio.html" data-spotlight data-reveal>
          <div class="craft-media">
            <img src="assets/images/posters/cs2-spray-arena-v3.webp?v=${SITE.assetVersion}" alt="CS2 Studio v0.20.0 25 dilli 15.496 sayfalık platform ve SPREAD v14.3.1 nicel motor afişi — Halit Güneş" width="1200" height="675" loading="lazy" data-parallax>
            <span class="craft-badge mono">03 · 25 DİL · 15.496 SAYFA &amp; QUANT</span>
          </div>
          <div class="craft-body">
            <h3>3D Spray v3.0, 25 Dil &amp; V14 Quant</h3>
            <p>CS2 Studio v0.20.0 (15.496 sayfa, 2.195 yerel poster, Map Veto 2027) ve SPREAD v14.3.1 (12 strateji, Knapsack DP, /cashout ve D1 backtest).</p>
          </div>
        </a>
      </div>
    </section>

    <!-- January 2027 Release Pulse Timeline (Horizontal Snap Carousel on Mobile!) -->
    <section class="section wrap" id="surumler" aria-label="Son sürüm güncellemeleri">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">02 / CANLI SÜRÜM NABZI · OCAK 2027 YENİLİKLERİ</div>
          <h2>Tüm GitHub depolarından en son sürüm notları.</h2>
          <p>HaKING ekosistemindeki her aktif projenin son güncelleme tarihi, yeni sürümü ve öne çıkan geliştirme notu. <span class="mobile-swipe-label mono">Mobilde yana kaydır →</span></p>
        </div>
        <a class="btn btn-secondary btn-sm" href="durum.html">Canlı Servis Ping Testi →</a>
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
                <button type="button" class="text-link" style="background:none;border:0;padding:0;font-size:0.82rem;" data-quickview="${esc(p.slug)}">Önizle</button>
                <a class="text-link" href="${esc(p.liveUrl || p.repoUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;">Aç ↗</a>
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
            <div class="eyebrow">03 / TÜM AÇIK KAYNAK EKOSİSTEMİ (${PROJECTS.length} AKTİF ÜRÜN)</div>
            <h2>Kategoriye, seviyeye veya teknoloji etiketine göre süzün.</h2>
            <p>Kartlardaki herhangi bir teknoloji etiketine tıklayarak aynı yığını kullanan tüm HaKING projelerini anında filtreleyebilirsiniz.</p>
          </div>
          <a class="btn btn-secondary" href="projects.html">Karşılaştırma Tablosu →</a>
        </div>

        <!-- Interactive 1-Click Project Finder -->
        <div class="finder-strip" data-project-finder>
          <div class="finder-head">
            <span class="eyebrow" style="margin:0;">AKILLI ÖNERİCİ · HANGİ İŞ İÇİN HANGİ ÜRÜN?</span>
            <div class="finder-pills mobile-pill-scroll" role="group" aria-label="Kullanım amacına göre proje önerisi">
              <button type="button" class="finder-pill is-active" data-finder="sistem">Masaüstü &amp; Sistem</button>
              <button type="button" class="finder-pill" data-finder="ai">Yapay Zekâ &amp; Prompt</button>
              <button type="button" class="finder-pill" data-finder="web">Web Tasarım &amp; 3D</button>
              <button type="button" class="finder-pill" data-finder="cs2">CS2 Ekonomi &amp; 3D</button>
              <button type="button" class="finder-pill" data-finder="topluluk">Forum, Sohbet &amp; Oyun</button>
              <button type="button" class="finder-pill" data-finder="arac">Eklenti &amp; Öğrenci</button>
            </div>
          </div>
          <div class="finder-results" data-finder-out></div>
        </div>

        <div class="filter-bar">
          <div class="filter-pills mobile-pill-scroll" role="group" aria-label="Proje kategorisi">
            ${PROJECT_CATEGORIES.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-project-filter data-filter="${esc(c.id)}">${esc(c.label)}</button>`).join('')}
          </div>
          <div class="filter-controls-right">
            <select id="project-level-filter" class="filter-select" aria-label="Mühendislik seviyesi filtresi">
              ${PROJECT_LEVELS.map((lv) => `<option value="${esc(lv.id)}">${esc(lv.label)}</option>`).join('')}
            </select>
            <div class="search-box" style="min-width:210px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <label for="project-search" class="sr-only">Projelerde ara</label>
              <input id="project-search" type="search" placeholder="Teknoloji veya proje ara...">
            </div>
          </div>
        </div>
        <div class="filter-status-row">
          <p class="mono" id="project-count" style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${PROJECTS.length} proje</p>
          <button type="button" class="btn btn-secondary btn-sm" id="project-filter-reset" hidden>Filtreyi Sıfırla ✕</button>
        </div>

        <div class="project-grid">
          ${PROJECTS.map(renderProjectCard).join('')}
        </div>
        <p id="project-empty" hidden style="text-align:center;padding:28px;color:var(--ink-muted);">Filtreyle eşleşen proje bulunamadı. Farklı bir kategori veya anahtar kelime deneyin.</p>
      </div>
    </section>

    <!-- Built-In Interactive Engineering Tools Strip (Horizontal Snap Carousel on Mobile!) -->
    <section class="section-tight wrap" aria-label="Yerleşik etkileşimli araçlar">
      <div class="tools-strip" data-spotlight>
        <div class="tools-strip-head">
          <div>
            <div class="eyebrow" style="margin-bottom:4px;">TARAYICI İÇİ 5 ÜCRETSİZ ARAÇ STÜDYOSU</div>
            <h2 style="font-size:1.42rem;">Sadece okumayın — doğrudan tarayıcıda hesaplayın ve test edin.</h2>
          </div>
          <div class="actions">
            <a class="btn btn-accent btn-sm" href="araclar.html">Tüm 5 Aracı Aç →</a>
            <a class="btn btn-secondary btn-sm" href="durum.html">Canlı Servis Durumu</a>
          </div>
        </div>
        <div class="grid-5-tools mobile-snap-row" style="margin-top:18px;">
          <a class="mini-tool-card" href="araclar.html#arac-prompt" data-spotlight>
            <span class="tag tag-accent">AI · PROMPT</span>
            <strong>Prompt Kurucu</strong>
            <small>Codex ve AI agentları için denetlenmiş Türkçe görev promptu oluştur</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-valve" data-spotlight>
            <span class="tag tag-forest">CS2 · QUANT</span>
            <strong>Valve Cent &amp; Başa Baş</strong>
            <small>Kuruş hassasiyetli Steam kesintisi, net kâr ve başa baş satış fiyatı</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-renk" data-spotlight>
            <span class="tag tag-ochre">UI · WCAG</span>
            <strong>OKLCH &amp; Kontrast</strong>
            <small>HEX/RGB/HSL/OKLCH dönüşümü ve anlık WCAG 2.1 AA/AAA testi</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-not" data-spotlight>
            <span class="tag">EĞİTİM</span>
            <strong>Hedef Final Aracı</strong>
            <small>Vize ve ödev ağırlıklarıyla gereken minimum final notunu hesapla</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-serp" data-spotlight>
            <span class="tag tag-forest">SEO · SERP</span>
            <strong>Google SERP Testi</strong>
            <small>Başlık/meta uzunluk sayacı, arama sonucu önizleme ve okuma süresi</small>
          </a>
        </div>
      </div>
    </section>

    <!-- Magazine-Style Technology News & Deep Analyses -->
    <section class="section section-band" id="haberler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">04 / TEKNOLOJİ HABERLERİ &amp; DERİN ANALİZLER</div>
            <h2>Güncel yazılım mimarisi, yapay zekâ ve ekosistem dosyaları.</h2>
            <p>TUVAL sıfır bulut mimarisi, AI kodlama agentları, Cloudflare Workers &amp; Durable Objects, CS2 pazar likiditesi ve Core Web Vitals üzerine özgün dosyalar.</p>
          </div>
          <a class="btn btn-secondary" href="haberler.html">Tüm Haberler &amp; Sürümler →</a>
        </div>

        <div class="news-magazine-grid">
          <article class="news-lead-card" data-spotlight data-reveal>
            <a class="news-lead-media" href="${leadNews.file}">
              <img src="${leadNews.image}?v=${SITE.assetVersion}" alt="${esc(leadNews.title)}" width="1200" height="675" loading="lazy">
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
    </section>

    <!-- Brand & Person Authority Block: "HaKING Nedir? & Halit Güneş SSS" -->
    <section class="section section-band" id="haking-nedir" aria-labelledby="home-faq-title">
      <div class="wrap prose prose-wide">
        <div class="eyebrow">HAKING (HAKING.TR) &amp; HALİT GÜNEŞ · SIKÇA SORULANLAR</div>
        <h2 id="home-faq-title" style="margin-top:0;border:0;padding:0;">HaKING nedir ve Halit Güneş kimdir?</h2>
        <p><strong>HaKING</strong> (internette <code>haking</code>, <code>HaKING06</code> ve <code>haking.tr</code> olarak aranan marka), <strong>Halit Güneş</strong> tarafından İstanbul’da kurulan bağımsız açık kaynak yazılım stüdyosudur. Tüm ürünler ücretsiz, şeffaf ve doğrudan tarayıcıdan erişilebilir biçimde yayımlanır.</p>
        <div class="faq-list">
          ${homeFaqs
            .map((f, idx) => `<details class="faq-item"${idx < 2 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
            .join('')}
        </div>
      </div>
    </section>

    <!-- Commission / Hire CTA Band (Site Yaptır + Bionluk + İletişim) -->
    <section class="section-tight wrap">
      <div class="cta-band cta-band-flagship" data-spotlight data-reveal>
        <div>
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> WEB SİTESİ YAPTIR · FREELANCE &amp; ÖZEL YAZILIM</div>
          <h2>Profesyonel web sitesi, yapay zekâ aracı veya özel yazılım mı yaptırmak istiyorsun?</h2>
          <p>Etkileşimli kapsam hesaplayıcı ile projeni 2 dakikada planla, <strong>Bionluk</strong> güvencesiyle sipariş ver veya doğrudan <strong>Halit Güneş</strong> ile iletişime geç.</p>
          <div class="cta-trust-row mono">
            <span>✓ 100/100 Mobil &amp; SEO</span>
            <span>✓ %100 Kaynak Kod Teslimi</span>
            <span>✓ Ortalama Yanıt &lt; 24 Saat</span>
          </div>
        </div>
        <div class="actions">
          <a class="btn btn-accent btn-magnetic" href="proje-yaptir.html">Web Sitesi &amp; Proje Yaptır →</a>
          <a class="btn btn-forest btn-magnetic btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>Bionluk’ta Sipariş Ver ↗</span></a>
          <a class="btn btn-secondary" href="iletisim.html">İletişime Geç →</a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: SITE.fullTitle,
    description:
      `Halit Güneş (HaKING / HaKING06 / haking.tr) resmi yazılım geliştirici portföyü: Ritavo (C++20 / Win32 473 KB), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok), SPREAD v14.3.1 (12 strateji · /cashout), TO v0.6.1 ve HaKING AI dahil ${PROJECTS.length} açık kaynak proje.`,
    keywords:
      'Halit Güneş, Halit Gunes, Halit, HaKING, haking, HAKING, HaKING06, haking06, halitguns06, haking.tr, Halit Güneş kimdir, HaKING nedir, Ritavo, ritavo.haking.tr, C++20 auto clicker, TO by HaKING, to.haking.tr, MODNet FP16, TUVAL v21.0, HaKING AI, SPREAD v14.3.1, CS2 Studio v0.20.0, 3D Spray Arena, Premier Map Veto 2027, HaKING Forum, VECTRA, VOD Studio, Bionluk yazılımcı, İstanbul Kültür Üniversitesi Bilgisayar Programcılığı',
    canonicalPath: '',
    activeNav: 'home',
    showSectionRail: true,
    ogImage: SITE.author.photoOg,
    secondaryOgImage: SITE.author.photoJpg,
    ogImageAlt: `Halit Güneş (HaKING) — Yazılım Geliştirici, ${PROJECTS.length} Açık Kaynak Proje (Ritavo, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO, HaKING AI) ve haking.tr Kurucusu`,
    extraHead: `<link rel="image_src" href="${SITE.domain}/${SITE.author.photoJpg}">`,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${SITE.domain}/#homepage`,
        name: SITE.fullTitle,
        url: `${SITE.domain}/`,
        inLanguage: 'tr-TR',
        description: SITE.tagline,
        isPartOf: { '@id': `${SITE.domain}/#website` },
        about: { '@id': `${SITE.domain}/#person` },
        primaryImageOfPage: { '@id': `${SITE.domain}/#halit-gunes-photo` },
        mainEntity: {
          '@type': 'ItemList',
          name: 'Halit Güneş (HaKING) Öne Çıkan Açık Kaynak Projeleri',
          numberOfItems: PROJECTS.length,
          itemListElement: PROJECTS.slice(0, 8).map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.name} (${p.version})`,
            url: `${SITE.domain}/${p.page}`,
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
