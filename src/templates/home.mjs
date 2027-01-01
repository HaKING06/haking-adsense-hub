import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects, getCategories, getLevels, t3 } from '../data/en.mjs';
import { renderLayout, renderHoloPass, esc } from './layout.mjs';
import { iconGitHub, iconLinkedIn, iconBionluk, iconExpand, iconGoogleDev } from './icons.mjs';

export function renderProjectCard(p, lang = 'tr') {
  const isSub = lang === 'en' || lang === 'ar';
  const site = getSite(lang);
  const base = isSub ? '../' : '';
  const liveBtn = p.liveUrl
    ? `<a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.downloadLabel || t3(lang, 'Canlı Site ↗', 'Live App ↗', 'التجربة الحية ↗'))}</a>`
    : `<a class="btn btn-sm btn-icon" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">${iconGitHub(14)}<span>${esc(p.downloadLabel || t3(lang, "GitHub'da İncele", 'GitHub', 'GitHub'))} ↗</span></a>`;

  return `<article class="project-card" data-project-card data-category="${esc(p.category)}" data-level="${esc(p.levelCode || 'orta-ileri')}" data-updated="${esc(p.updated)}" data-name="${esc(p.name)}" data-spotlight data-tilt data-reveal>
    <a class="project-thumb" href="${p.page}" aria-label="${esc(p.name)} ${t3(lang, 'detaylı inceleme', 'details', 'التفاصيل')}">
      <img src="${base}${p.image}?v=${site.assetVersion}" alt="${esc(p.imageAlt)}" width="1200" height="675" loading="lazy">
      <span class="project-version" dir="ltr">${esc(p.version)}</span>
      <span class="project-status-badge">${esc(p.status || t3(lang, 'Aktif', 'Active', 'نشط'))}</span>
    </a>
    <div class="project-body">
      <div class="project-top-meta">
        <span class="tag">${esc(p.categoryLabel || p.category)}</span>
        <span class="mono" dir="ltr" style="font-size:0.72rem;color:var(--ink-muted);">${esc(p.updated)}</span>
      </div>
      <h3><a href="${p.page}">${esc(p.name)}</a></h3>
      <div class="project-level-line mono">${esc(p.level)}</div>
      <p>${esc(p.tagline)}</p>
      <p class="project-usecase"><strong>${t3(lang, 'Kullanım:', 'Use case:', 'الاستخدام:')}</strong> ${esc(p.useCase)}</p>
      <div class="chips">${p.stack
        .slice(0, 3)
        .map((s) => `<button type="button" class="chip chip-interactive" data-chip-filter="${esc(s)}" title="${t3(lang, `${s} kullanan projeleri filtrele`, `Filter projects using ${s}`, `تصفية المشاريع بـ ${s}`)}">${esc(s)}</button>`)
        .join('')}</div>
      <div class="project-card-actions">
        ${liveBtn}
        <button type="button" class="btn btn-secondary btn-sm" data-quickview="${esc(p.slug)}">${t3(lang, 'Hızlı Bakış', 'Quick View', 'معاينة')}</button>
        <a class="text-link" href="${p.page}" style="margin-inline-start:auto;font-size:0.83rem;">${t3(lang, 'Detay →', 'Details →', 'التفاصيل →')}</a>
      </div>
    </div>
  </article>`;
}

export function renderHomePage(allArticles, newsArticles, lang = 'tr') {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';
  const isSub = isEn || isAr;
  const prefix = isSub ? `${lang}/` : '';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const cats = getCategories(lang);
  const levels = getLevels(lang);
  const base = isSub ? '../' : '';

  const showcaseSlugs = ['ritavo', 'cs2studio', 'tuval-web', 'spread', 'to-converter', 'haking-ai', 'vectra', 'vod-studio'];
  const showcaseProjects = showcaseSlugs.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);

  const flagshipTop = ['ritavo', 'cs2studio', 'tuval-web', 'spread', 'to-converter']
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter(Boolean);

  const recentUpdates = [...projects].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 8);

  const leadNews = newsArticles[0];
  const sideNews = newsArticles.slice(1, 5);
  const moreArticles = allArticles.filter((a) => !newsArticles.slice(0, 5).some((n) => n.slug === a.slug)).slice(0, 6);

  const homeFaqs = isAr
    ? [
        { q: 'ما هي منصة HaKING (haking.tr)؟', a: `HaKING استوديو برمجيات مفتوح المصدر أسّسه خالط غونيش في إسطنبول، ويجمع ${projects.length} منتجاً نشطاً و${LIVE_SERVICES_COUNT} خدمة حية على *.haking.tr تشمل Ritavo (473 KB C++20/Win32) وCS2 Studio v0.20.0 وTUVAL v21.0 وSPREAD v14.3.1 وTO وHaKING AI.` },
        { q: 'كيف أطلب موقعاً إلكترونياً أو تطبيقاً مخصصاً من خالط غونيش؟', a: 'اضغط على زر «اطلب مشروعك» في أي صفحة لإنشاء بطاقة طلب خلال 20 ثانية، أو احجز بأمان عبر Bionluk (bionluk.com/halitguns06)، أو تواصل عبر البريد الإلكتروني merhaba@haking.tr وLinkedIn.' },
        { q: 'ما الذي يميز تطبيق Ritavo (ritavo.haking.tr)؟', a: 'تطبيق ويندوز محمول بحجم 473 كيلوبايت فقط بلغة C++20/Win32 للنقرات التلقائية (1 ms–60 s و256 نقطة) ومسجل ماكرو الماوس F7 دون أي تسجيل للوحة المفاتيح أو تتبع سحابي.' },
        { q: 'هل جميع المشاريع مفتوحة المصدر فعلاً؟', a: `نعم — جميع المنتجات الـ ${projects.length} منشورة بشفافية على github.com/HaKING06 بترخيص مفتوح (MIT غالباً) وتعمل مباشرة على الإنترنت.` },
      ]
    : isEn
      ? [
          { q: 'What is HaKING (haking.tr)?', a: `HaKING (haking.tr / HaKING06) is an independent open-source software studio founded by Halit Gunes in Istanbul. It unites ${projects.length} active products and ${LIVE_SERVICES_COUNT} live *.haking.tr services including Ritavo (473 KB C++20/Win32), CS2 Studio v0.20.0 (25 languages · 15,496 pages), TUVAL v21.0 (102 blocks), SPREAD v14.3.1 (12 strategies · /cashout), TO by HaKING v0.6.1, and HaKING AI v1.23.2.` },
          { q: 'Who is Halit Gunes?', a: 'Halit Gunes (GitHub: HaKING06, Google Dev: g.dev/halitgunes with 24 verified badges, Bionluk: halitguns06, LinkedIn: halitgüneş06) is a Computer Programming student at Istanbul Kultur University and independent full-stack & systems engineer shipping native C++20/Win32 utilities, Cloudflare Workers/D1 apps, on-device ONNX AI tools, 3D WebGL experiences, and cross-browser extensions.' },
          { q: 'What does Ritavo (ritavo.haking.tr) do?', a: 'Ritavo (Binary v1.4.0 · Web v1.6.0) is a 473 KB portable native C++20 / Win32 / GDI+ Windows auto clicker (1 ms–60 s, 256 fixed screen points) and F7 mouse macro recorder with zero keystroke logging, Esc emergency stop, zero telemetry, and signed GitHub SHA-256 provenance.' },
          { q: 'How can I order a custom website or software project?', a: 'Open the Quick Order drawer from any page in 1 click, configure scope on haking.tr/en/proje-yaptir.html, order via bionluk.com/halitguns06, or email merhaba@haking.tr directly.' },
        ]
      : [
          { q: 'HaKING (haking.tr) nedir?', a: `HaKING (webde haking, HAKING, HaKING06 ve haking.tr olarak bilinir), Halit Güneş tarafından kurulan bağımsız açık kaynak yazılım stüdyosu ve Türkçe teknoloji yayınıdır. Ritavo, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO by HaKING v0.6.1 ve HaKING AI v1.23.2 dahil ${projects.length} aktif ürün ile ${LIVE_SERVICES_COUNT} canlı *.haking.tr servisini tek ekosistemde birleştirir.` },
          { q: 'Halit Güneş kimdir?', a: 'Halit Güneş (GitHub: HaKING06, Google Dev: g.dev/halitgunes, Bionluk: halitguns06, LinkedIn: halitgüneş06), İstanbul Kültür Üniversitesi Bilgisayar Programcılığı öğrencisi ve bağımsız full-stack / sistem yazılım geliştiricisidir.' },
          { q: 'Bu siteden doğrudan web sitesi veya özel yazılım siparişi verebilir miyim?', a: 'Evet! Her sayfadaki “Sipariş Ver · İletişim” düğmesiyle 20 saniyede sipariş kartınızı oluşturup tek tıkla Bionluk güvencesiyle, e-posta veya LinkedIn üzerinden Halit Güneş’e doğrudan iletebilirsiniz.' },
          { q: 'Yeni proje Ritavo (ritavo.haking.tr) ne işe yarar?', a: 'Ritavo (Binary v1.4.0 · Web v1.6.0), Windows 10/11 x64 için C++20, Win32 ve GDI+ ile tek bir 473 KB taşınabilir EXE olarak derlenen kurulumsuz, reklamsız ve sıfır telemetrili otomatik tıklayıcı ve fare makro kaydedicisidir.' },
        ];

  const marqueeItems = projects.filter((p) => p.liveUrl).map((p) => ({
    host: p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '').replace('/download.html', ''),
    name: p.name,
    version: p.version,
    page: p.page,
  }));

  const manifestoWords = isAr
    ? [
        { text: 'الهندسة', accent: false },
        { text: 'البرمجية', accent: false },
        { text: 'ليست', accent: false },
        { text: 'تلوين', accent: false },
        { text: 'واجهات', accent: false },
        { text: 'فحسب؛', accent: false },
        { text: 'بل', accent: false },
        { text: 'بناء', accent: false },
        { text: 'أدوات', accent: false },
        { text: '473 KB', accent: true },
        { text: 'بـ C++20،', accent: true },
        { text: 'وتوليد', accent: false },
        { text: '15,496', accent: true },
        { text: 'صفحة', accent: true },
        { text: 'بـ 25 لغة،', accent: false },
        { text: 'وتشغيل', accent: false },
        { text: 'ONNX AI', accent: true },
        { text: 'وعوالم', accent: false },
        { text: '3D', accent: true },
        { text: 'بدقة', accent: true },
        { text: 'وسرعة', accent: true },
        { text: 'قابلة', accent: false },
        { text: 'للقياس.', accent: false },
      ]
    : isEn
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

  const cinemaChapters = isAr
    ? [
        { num: '01 / 04', tag: 'منتج جديد · RITAVO C++20 / WIN32', title: 'ناقر تلقائي ومسجل ماكرو لويندوز بحجم 473 KB بلغة C++20 الأصلية.', desc: 'بدون تثبيت أو إعلانات أو تتبع: فاصل 1 ms–60 s، 256 نقطة ثابتة، مسجل ماكرو الماوس F7 (بدون تسجيل لوحة مفاتيح)، إيقاف Esc ومنصة Cloudflare D1.', image: 'assets/images/projects/ritavo.webp', alt: 'Ritavo v1.4.0 C++20 Win32', metrics: ['473 KB محمول', '256 نقطة · ماكرو F7', 'Cloudflare D1 + CSP'], hudEngine: 'C++20 · WIN32 + D1', hudScale: '473 KB · 0 تتبع', liveUrl: 'https://ritavo.haking.tr/', detailHref: 'proje-ritavo.html', tone: 'accent' },
        { num: '02 / 04', tag: 'CS2 STUDIO v0.20.0 · 25 لغة و3D v3.0', title: '15,496 صفحة ثابتة بـ 25 لغة وساحة رماية 3D v3.0 وMap Veto 2027.', desc: 'مبنية سلفاً بـ Astro 5: ميدان رماية PBR ثلاثي الأبعاد مع 28 صوت CC0، محاكي خرائط 2027، 35 خط Smoke، 149+ متغير CVar و25 بطولة Major.', image: 'assets/images/posters/cs2-spray-arena-v3.webp', alt: 'CS2 Studio v0.20.0 3D Spray Arena', metrics: ['15,496 صفحة ثابتة', '25 لغة · 2,195 ملصق', '3D Spray v3 وMap Veto'], hudEngine: 'ASTRO 5 · 25 لغة', hudScale: '29 خريطة موقع', liveUrl: 'https://cs2studio.haking.tr/spray-arena/', detailHref: 'proje-cs2studio.html', tone: 'ochre' },
        { num: '03 / 04', tag: 'TUVAL v21.0 وTO v0.6.1 · صفر سحابة', title: 'استوديو ويب بـ 102 كتلة وإزالة خلفية ONNX AI داخل المتصفح.', desc: 'صمّم مواقعك في TUVAL v21.0 بـ 21 محرراً ذكياً وحركات Hover/Parallax؛ وحوّل 74 صيغة وأزل خلفيات الصور محلياً عبر MODNet FP16 في TO v0.6.1.', image: 'assets/images/projects/tuval-web.webp', alt: 'TUVAL v21.0 & TO v0.6.1', metrics: ['102 كتلة · 21 محرراً', 'MODNet FP16 ONNX', 'استضافة /s/ وAES-256'], hudEngine: 'محلي + ONNX AI', hudScale: '102 كتلة · 74 أداة', liveUrl: 'https://web.haking.tr/', detailHref: 'proje-tuval.html', tone: 'forest' },
        { num: '04 / 04', tag: 'SPREAD v14.3.1 وHAKING AI', title: 'تحليل كمي Knapsack DP وصفحة Steam Cashout وتوجيه متعدد لنماذج AI.', desc: 'شغّل 12 استراتيجية وصفحة /cashout واختبارات D1 التاريخية في SPREAD v14.3.1 مع بث Gemini 3.8 وGroq في HaKING AI v1.23.2.', image: 'assets/images/posters/cs2-quant-esports.webp', alt: 'SPREAD v14.3.1 & HaKING AI', metrics: ['12 استراتيجية و/cashout', 'Knapsack DP + D1', 'Gemini 3.8 وGroq'], hudEngine: 'QUANT V14 + AI', hudScale: `${LIVE_SERVICES_COUNT} خدمة حية`, liveUrl: 'https://spread.haking.tr/', detailHref: 'proje-spread.html', tone: 'forest' },
      ]
    : isEn
      ? [
          { num: '01 / 04', tag: 'NEW PRODUCT · RITAVO C++20 / WIN32', title: '473 KB native C++20 Windows auto clicker & mouse macro recorder.', desc: 'Zero installer, zero ads, zero telemetry: 1 ms–60 s intervals, 256 fixed coordinates, F7 mouse macro recorder (zero keylogging), Esc emergency stop, SHA-256 provenance, and a 3D mechanical 4-key Cloudflare D1 web platform.', image: 'assets/images/projects/ritavo.webp', alt: 'Ritavo v1.4.0 473 KB native C++20 Win32 Windows auto clicker', metrics: ['473 KB Portable EXE', '256 Points · F7 Macro', 'Cloudflare D1 + CSP Nonce'], hudEngine: 'C++20 · WIN32 + D1', hudScale: '473 KB · 0 TELEMETRY', liveUrl: 'https://ritavo.haking.tr/', detailHref: 'proje-ritavo.html', tone: 'accent' },
          { num: '02 / 04', tag: 'CS2 STUDIO v0.20.0 · 25 LANGS & 3D v3.0', title: '15,496 static pages, 25 languages, 3D Spray Arena v3.0 & Active Duty 2027.', desc: 'Compiled ahead of time with Astro 5: new <50ms 3D Pro Tactical Range Bay & 28 CC0 weapon SFX, Premier Map Veto 2027, 35 Utility Lineups + prac.cfg, Launch Options Myth Buster, 149+ CVars, all 25 Valve Majors, and 2,195 localized posters.', image: 'assets/images/posters/cs2-spray-arena-v3.webp', alt: 'CS2 Studio v0.20.0 3D Spray Arena v3.0', metrics: ['15,496 Static Pages', '25 Langs · 2,195 Posters', '3D Spray v3 & Map Veto'], hudEngine: 'ASTRO 5 · 25 LANGS', hudScale: '29 SUB-SITEMAPS', liveUrl: 'https://cs2studio.haking.tr/spray-arena/', detailHref: 'proje-cs2studio.html', tone: 'ochre' },
          { num: '03 / 04', tag: 'TUVAL v21.0 & TO v0.6.1 · ZERO CLOUD', title: '102-block Framer-grade web studio & on-device ONNX AI conversion.', desc: 'Design in TUVAL v21.0 with 21 bespoke widget inspectors, visual Hover/Parallax studio & read-only multi-page /s/ Edge hosting; process 74 file formats & MODNet FP16 ONNX background removal right inside your browser in TO v0.6.1.', image: 'assets/images/projects/tuval-web.webp', alt: 'TUVAL v21.0 & TO v0.6.1', metrics: ['102 Blocks · 21 Inspectors', 'MODNet FP16 ONNX', 'Multi-Page /s/ & AES-256'], hudEngine: 'LOCAL-FIRST + ONNX', hudScale: '102 BLOCKS · 74 TOOLS', liveUrl: 'https://web.haking.tr/', detailHref: 'proje-tuval.html', tone: 'forest' },
          { num: '04 / 04', tag: 'SPREAD v14.3.1 & HAKING AI · QUANT & LLM', title: 'V14 Knapsack DP arbitrage intelligence, Steam Cashout & multi-LLM routing.', desc: 'Run 12 strategy profiles, dedicated /cashout optimization, manipulation guards, and Cloudflare D1 walk-forward backtests in SPREAD v14.3.1 — alongside Gemini 3.8 Flash & Groq GPT-OSS-120B routing in HaKING AI v1.23.2.', image: 'assets/images/posters/cs2-quant-esports.webp', alt: 'SPREAD v14.3.1 & HaKING AI', metrics: ['12 Strategies & /cashout', 'Knapsack DP + D1 Backtest', 'Gemini 3.8 & Groq LLM'], hudEngine: 'QUANT V14 + AI', hudScale: `${LIVE_SERVICES_COUNT} LIVE SERVICES`, liveUrl: 'https://spread.haking.tr/', detailHref: 'proje-spread.html', tone: 'forest' },
        ]
      : [
          { num: '01 / 04', tag: 'YENİ ÜRÜN · RITAVO C++20 / WIN32', title: '473 KB saf C++20 Windows otomatik tıklayıcı ve fare makro kaydedici.', desc: 'Kurulumsuz, reklamsız ve sıfır telemetrili taşınabilir Ritavo.exe: 1 ms–60 sn aralık, 256 sabit ekran noktası, F7 fare makro kaydı (sıfır tuş kaydı), Esc acil durdurma, SHA-256 build provenance ve Cloudflare D1 + 3D mekanik tuşlu web sitesi.', image: 'assets/images/projects/ritavo.webp', alt: 'Ritavo v1.4.0 473 KB C++20 Win32', metrics: ['473 KB Portable EXE', '256 Nokta · F7 Makro', 'Cloudflare D1 + CSP Nonce'], hudEngine: 'C++20 · WIN32 + D1', hudScale: '473 KB · 0 TELEMETRİ', liveUrl: 'https://ritavo.haking.tr/tr/', detailHref: 'proje-ritavo.html', tone: 'accent' },
          { num: '02 / 04', tag: 'CS2 STUDIO v0.20.0 · 25 DİL & 3D v3.0', title: '15.496 statik sayfa, 25 dil, 3D Spray Arena v3.0 ve Active Duty 2027.', desc: 'Astro 5 statik motoruyla 25 dilde derlenen CS2 Studio v0.20.0; yeni 3D Pro Taktik Poligon & 28 CC0 silah sesi, Premier Map Veto 2027, 35 Utility Lineup + prac.cfg, Launch Options Mit Avcısı, 149+ CVar, 25 Valve Major ve 2.195 yerel poster sunar.', image: 'assets/images/posters/cs2-spray-arena-v3.webp', alt: 'CS2 Studio v0.20.0 3D Spray Arena v3.0', metrics: ['15.496 Statik Sayfa', '25 Dil · 2.195 Poster', '3D Spray v3 & Map Veto'], hudEngine: 'ASTRO 5 · 25 DİL', hudScale: '29 ALT SİTEMAP', liveUrl: 'https://cs2studio.haking.tr/tr/spray-arena/', detailHref: 'proje-cs2studio.html', tone: 'ochre' },
          { num: '03 / 04', tag: 'TUVAL v21.0 & TO v0.6.1 · SIFIR BULUT', title: '102 bloklu Framer düzeyi web stüdyosu ve cihaz içi ONNX AI.', desc: 'TUVAL v21.0’da 21 bileşene özel düzenleyici, Hover/Parallax stüdyosu ve çok sayfalı /s/ Edge yayınıyla tasarla; TO v0.6.1’de 74 dosya formatı ve MODNet FP16 ONNX arka plan kaldırmayı tarayıcında çalıştır.', image: 'assets/images/projects/tuval-web.webp', alt: 'TUVAL v21.0 & TO v0.6.1', metrics: ['102 Blok · 21 Düzenleyici', 'MODNet FP16 ONNX', 'Çok Sayfalı /s/ & AES-256'], hudEngine: 'LOCAL-FIRST + ONNX', hudScale: '102 BLOK · 74 ARAÇ', liveUrl: 'https://web.haking.tr/', detailHref: 'proje-tuval.html', tone: 'forest' },
          { num: '04 / 04', tag: 'SPREAD v14.3.1 & HAKING AI · QUANT & LLM', title: 'V14 Knapsack DP arbitraj zekâsı, Steam Cashout ve çoklu LLM.', desc: 'SPREAD v14.3.1’de 12 strateji profili, özel /cashout motoru, manipülasyon kalkanı ve Cloudflare D1 walk-forward backtest çalıştır; HaKING AI v1.23.2’de Gemini 3.8 Flash & Groq GPT-OSS-120B ile denetlenmiş promptlar üret.', image: 'assets/images/posters/cs2-quant-esports.webp', alt: 'SPREAD v14.3.1 & HaKING AI', metrics: ['12 Strateji & /cashout', 'Knapsack DP + D1 Backtest', 'Gemini 3.8 & Groq LLM'], hudEngine: 'QUANT V14 + AI', hudScale: `${LIVE_SERVICES_COUNT} CANLI SERVİS`, liveUrl: 'https://spread.haking.tr/', detailHref: 'proje-spread.html', tone: 'forest' },
        ];

  const bodyHtml = `
    <!-- Kinetic Flagship Hero with Ambient Interactive Mesh & Dual-Mode Stage -->
    <section class="hero hero-arch hero-kinetic" id="giris">
      <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
      <div class="hero-ambient-glow" aria-hidden="true"></div>
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> <span data-scramble>${t3(lang, `HALİT GÜNEŞ · HAKING YAZILIM STÜDYOSU (${site.studioVersion})`, `HALIT GUNES · HAKING SOFTWARE STUDIO (${site.studioVersion})`, `خالط غونيش · استوديو HAKING (${site.studioVersion})`)}</span></div>
          <h1 class="kinetic-title">${t3(
            lang,
            'Gerçek problemler için<br><span class="hero-title-accent">yüksek hızlı</span> ürünler<br>ve açık kaynak mimari.',
            'High-velocity <span class="hero-title-accent">engineering</span><br>products &amp; open-source<br>architecture.',
            'منتجات برمجية <span class="hero-title-accent">فائقة السرعة</span><br>وهندسة مفتوحة المصدر<br>للمشاكل الحقيقية.'
          )}</h1>
          <p class="lead">${t3(
            lang,
            `Merhaba, ben <strong>Halit Güneş</strong> — <strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>) kurucusu. 473 KB C++20 Windows aracı <strong>Ritavo</strong>, <strong>25 dilli 15.496 sayfalık CS2 Studio v0.20.0</strong>, <strong>102 bloklu TUVAL v21.0</strong>, <strong>12 stratejili SPREAD v14.3.1</strong>, <strong>TO (MODNet FP16 ONNX)</strong> ve <strong>HaKING AI</strong> geliştiriyorum. <strong>${projects.length} açık kaynak ürünü</strong> keşfedin veya özel projeniz için hemen sipariş verin.`,
            `Hi, I'm <strong>Halit Gunes</strong> — founder of <strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>). I engineer native 473 KB C++20 Windows software (<strong>Ritavo</strong>), a <strong>25-language 15,496-page CS2 Studio v0.20.0</strong>, <strong>102-block TUVAL v21.0</strong>, <strong>12-strategy SPREAD v14.3.1</strong>, <strong>TO (MODNet FP16 ONNX)</strong>, and <strong>HaKING AI</strong>. Explore <strong>${projects.length} open-source products</strong> or start a custom order.`,
            `مرحباً، أنا <strong>خالط غونيش (Halit Güneş)</strong> — مؤسس <strong>HaKING</strong> (<code>haking.tr</code> · <code>HaKING06</code>). أُطوّر تطبيق <strong>Ritavo</strong> بلغة C++20 بحجم 473 KB، ومنصة <strong>CS2 Studio v0.20.0</strong> بـ 25 لغة و15,496 صفحة، و<strong>TUVAL v21.0</strong> و<strong>SPREAD v14.3.1</strong> و<strong>TO</strong> و<strong>HaKING AI</strong>. استكشف <strong>${projects.length} منتجاً مفتوح المصدر</strong> أو اطلب مشروعك المخصص الآن.`
          )}</p>
          <div class="actions hero-actions">
            <button type="button" class="btn btn-accent btn-magnetic" data-open-order>${t3(lang, '⚡ Hızlı Sipariş / Teklif Al', '⚡ Start Quick Order', '⚡ اطلب مشروعك الآن')}</button>
            <a class="btn btn-secondary btn-magnetic" href="projects.html">${t3(lang, `${projects.length} Projeyi Keşfet →`, `Explore ${projects.length} Projects →`, `استكشف ${projects.length} مشروعاً →`)}</a>
            <a class="btn btn-forest btn-magnetic btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${t3(lang, 'Bionluk Sipariş ↗', 'Hire on Bionluk ↗', 'اطلب عبر Bionluk ↗')}</span></a>
          </div>
          <div class="hero-meta-strip" aria-label="${t3(lang, 'Stüdyo özeti', 'Studio metrics', 'ملخص الاستوديو')}">
            <div class="metric-box"><span class="metric-val" data-count-to="${projects.length}">${projects.length}</span><span class="metric-lbl">${t3(lang, 'Açık kaynak ürün', 'Open-source products', 'منتج مفتوح المصدر')}</span></div>
            <div class="metric-box"><span class="metric-val" data-count-to="${LIVE_SERVICES_COUNT}">${LIVE_SERVICES_COUNT}</span><span class="metric-lbl">${t3(lang, 'Canlı *.haking.tr', 'Live *.haking.tr', 'خدمة حية')}</span></div>
            <div class="metric-box"><span class="metric-val" data-count-to="${site.googleDevBadges.length}">${site.googleDevBadges.length}</span><span class="metric-lbl">${t3(lang, 'Google Dev rozeti', 'Google Dev badges', 'شارة Google Dev')}</span></div>
            <div class="metric-box"><span class="metric-val" data-count-to="5">5</span><span class="metric-lbl">${t3(lang, 'Online araç stüdyosu', 'Free online tools', 'أدوات مجانية')}</span></div>
          </div>
        </div>

        <!-- Dual-Mode Interactive Hero Deck -->
        <div class="hero-stage" data-hero-stage data-tilt>
          <div class="stage-chrome" dir="ltr">
            <div class="stage-dots" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="stage-mode-switch" role="tablist" aria-label="${t3(lang, 'Vitrin görünüm modu', 'Showcase mode', 'وضع العرض')}">
              <button type="button" class="stage-mode-btn is-active" data-stage-mode="preview" aria-selected="true">${t3(lang, 'Canlı Vitrin', 'Live Showcase', 'العرض الحي')}</button>
              <button type="button" class="stage-mode-btn" data-stage-mode="cli" aria-selected="false">&gt;_ HaKING CLI</button>
            </div>
            <div style="display:flex;align-items:center;gap:7px;flex-shrink:0;">
              <a class="live-pill" href="durum.html" style="font-size:0.71rem;text-decoration:none;" data-stage-status>${t3(lang, 'Canlı', 'Live', 'مباشر')} · ${esc(showcaseProjects[0].version)}</a>
              <button type="button" class="stage-play-btn" data-stage-autoplay aria-label="${t3(lang, 'Otomatik vitrin geçişini duraklat', 'Pause showcase autoplay', 'إيقاف/تشغيل العرض')}" title="${t3(lang, 'Duraklat / Başlat', 'Pause / Play', 'إيقاف / تشغيل')}">❚❚</button>
            </div>
          </div>
          <div class="stage-progress-track" aria-hidden="true"><div class="stage-progress-fill" data-stage-progress></div></div>

          <div class="stage-panel-preview" data-stage-panel="preview">
            <div class="stage-url-bar" dir="ltr">
              <span class="stage-url mono" data-stage-url>${esc(showcaseProjects[0].liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</span>
              <span class="stage-swipe-hint mono">${t3(lang, '← Kaydır →', '← Swipe →', '← اسحب →')}</span>
            </div>
            <div class="stage-viewport" data-stage-swipe>
              <img src="${base}${showcaseProjects[0].image}?v=${site.assetVersion}" alt="${esc(showcaseProjects[0].imageAlt)}" width="1200" height="675" fetchpriority="high" data-stage-img>
              <div class="stage-overlay-card">
                <div>
                  <div class="stage-badge-row">
                    <span class="tag tag-accent" data-stage-cat>${esc(showcaseProjects[0].level)}</span>
                    <span class="mono" dir="ltr" style="font-size:0.73rem;color:var(--forest);" data-stage-ver>${esc(showcaseProjects[0].updated)}</span>
                  </div>
                  <strong class="stage-title" data-stage-title>${esc(showcaseProjects[0].name)} (${esc(showcaseProjects[0].version)})</strong>
                  <p class="stage-desc" data-stage-desc>${esc(showcaseProjects[0].tagline)}</p>
                </div>
                <div class="stage-actions">
                  <a class="btn btn-accent btn-sm" href="${esc(showcaseProjects[0].liveUrl)}" target="_blank" rel="noopener noreferrer" data-stage-live>${t3(lang, 'Canlı Siteye Git ↗', 'Launch Live ↗', 'فتح حي ↗')}</a>
                  <a class="btn btn-secondary btn-sm" href="${showcaseProjects[0].page}" data-stage-detail>${t3(lang, 'İncele →', 'Inspect →', 'التفاصيل →')}</a>
                </div>
              </div>
            </div>
            <div class="stage-switcher" role="tablist" aria-label="${t3(lang, 'Canlı proje önizleme sekmeleri', 'Live product tabs', 'تبويبات المنتجات الحية')}">
              ${showcaseProjects
                .map(
                  (p, idx) => `<button type="button" class="stage-tab${idx === 0 ? ' is-active' : ''}" data-stage-tab="${p.slug}"
                    data-img="${base}${p.image}?v=${site.assetVersion}"
                    data-url="${esc(p.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''))}"
                    data-status="${t3(lang, 'Canlı', 'Live', 'مباشر')} · ${esc(p.version)}"
                    data-cat="${esc(p.level)}"
                    data-ver="${esc(p.updated)}"
                    data-title="${esc(p.name)} (${esc(p.version)})"
                    data-desc="${esc(p.tagline)}"
                    data-live="${esc(p.liveUrl)}"
                    data-live-label="${t3(lang, 'Canlı Siteye Git ↗', 'Launch Live ↗', 'فتح حي ↗')}"
                    data-detail="${p.page}"
                    data-detail-label="${t3(lang, 'İncele →', 'Inspect →', 'التفاصيل →')}"
                    data-ext="true">${esc(p.name.replace(' Universe', '').replace(' (Web Studio)', '').replace(' for Kick', '').replace(' by HaKING', ''))}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="stage-panel-cli" data-stage-panel="cli" dir="ltr" hidden>
            <div class="cli-output mono" id="haking-cli-output" data-lenis-prevent aria-live="polite"></div>
            <div class="cli-quick-chips" aria-label="Quick terminal commands">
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
              <input id="haking-cli-input" class="mono" type="text" placeholder="${t3(lang, 'Komut yaz (whoami, projects, ping, hire)...', 'Type command (whoami, projects, ping, hire)...', 'اكتب أمراً (whoami, projects, ping, hire)...')}" maxlength="60">
              <button type="submit" class="btn btn-accent btn-sm">${t3(lang, 'Çalıştır', 'Run', 'تشغيل')}</button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Kinetic Live Subdomains Ticker Marquee -->
    <div class="marquee-band" dir="ltr" aria-label="${t3(lang, 'Yayındaki haking.tr servisleri', 'Live haking.tr services', 'خدمات haking.tr الحية')}">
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

    <!-- Personal Brand Spotlight with 3D Holographic Flip Pass & Direct Contact -->
    <section class="section wrap" id="halit-gunes" aria-labelledby="halit-gunes-baslik">
      <div class="identity-showcase" data-spotlight data-reveal>
        <div class="identity-photo-col">
          ${renderHoloPass({ eager: true, lang })}
        </div>
        <div class="identity-copy-col">
          <div class="eyebrow"><span data-scramble>${t3(lang, 'HALİT GÜNEŞ (HAKING) KİMDİR? · KURUCU & GELİŞTİRİCİ', 'WHO IS HALIT GUNES (HAKING)? · FOUNDER & ENGINEER', 'من هو خالط غونيش (HAKING)؟ · المؤسس والمهندس')}</span></div>
          <h2 id="halit-gunes-baslik">${t3(
            lang,
            'Merhaba, ben <span class="hero-title-accent">Halit Güneş</span>.<br>Fikri hızlı ve ölçülebilir yazılıma dönüştürürüm.',
            'Hi, I’m <span class="hero-title-accent">Halit Gunes</span>.<br>I turn ideas into fast, measurable software.',
            'مرحباً، أنا <span class="hero-title-accent">خالط غونيش</span>.<br>أحوّل الأفكار إلى برمجيات سريعة وقابلة للقياس.'
          )}</h2>
          <p class="lead" style="margin-top:12px;">${t3(
            lang,
            'İstanbul’da yaşayan bağımsız <strong>Full-Stack &amp; Sistem Yazılım Geliştiricisi</strong>, <strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> öğrencisi ve <strong>Google Developer Program Premium</strong> üyesiyim (24 rozet). <strong>HaKING</strong> çatısı altında C++20/Win32 masaüstü yazılımları, yapay zekâ, sıfır bulut web stüdyoları, 3D WebGL ve özel müşteri projeleri geliştiriyorum. <em>3D holografik kimlik kartına tıklayarak arka yüzünü çevirebilirsiniz.</em>',
            'Istanbul-based independent <strong>Full-Stack &amp; Systems Software Engineer</strong>, <strong>Computer Programming</strong> student at Istanbul Kultur University, and <strong>Google Developer Program Premium</strong> member (24 verified badges). Under <strong>HaKING</strong>, I engineer native C++20/Win32 utilities, zero-cloud web studios, AI agents, 3D WebGL experiences, and bespoke client software. <em>Click the 3D holographic developer pass to flip it.</em>',
            'مهندس برمجيات مستقل <strong>Full-Stack والأنظمة</strong> في إسطنبول، طالب برمجة حاسوب بجامعة إسطنبول كولتور وعضو <strong>Google Developer Program Premium</strong> (24 شارة موثّقة). أُطوّر أدوات C++20 وتطبيقات ويب وذكاء اصطناعي وWebGL 3D ومواقع احترافية مخصصة للعملاء. <em>اضغط على البطاقة الثلاثية الأبعاد لقلبها.</em>'
          )}</p>

          <div class="identity-facts-grid">
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">${t3(lang, 'ÜNİVERSİTE (DEVAM)', 'UNIVERSITY (CURRENT)', 'الجامعة (حالياً)')}</span>
              <strong>${t3(lang, 'İstanbul Kültür Üniversitesi', 'Istanbul Kultur University', 'جامعة إسطنبول كولتور')}</strong>
              <small>${t3(lang, 'Bilgisayar Programcılığı (2025 – Günümüz)', 'Computer Programming (2025 – Present)', 'برمجة الحاسوب (2025 – الآن)')}</small>
            </div>
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">${t3(lang, 'GOOGLE DEVELOPER', 'GOOGLE DEVELOPER', 'مطورو GOOGLE')}</span>
              <strong>Premium Tier · GDG Istanbul</strong>
              <small>${site.googleDevBadges.length} ${t3(lang, 'Doğrulanmış Rozet (g.dev/halitgunes)', 'Verified Badges (g.dev/halitgunes)', 'شارة موثّقة (g.dev/halitgunes)')}</small>
            </div>
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">${t3(lang, 'UZMANLIK ALANI', 'CORE DISCIPLINES', 'التخصصات الأساسية')}</span>
              <strong>Full-Stack, C++20, AI &amp; 3D</strong>
              <small dir="ltr">C++20/Win32, JS/TS, ONNX AI, FastAPI, Astro 5, D1/Workers, Three.js</small>
            </div>
            <div class="identity-fact">
              <span class="mono identity-fact-lbl">${t3(lang, 'SİPARİŞ & İŞ ALIMI', 'ORDERS & COMMISSIONS', 'الطلبات والأعمال الحرة')}</span>
              <strong>${t3(lang, 'Web Sitesi & Özel Yazılım', 'Websites & Custom Apps', 'مواقع وتطبيقات مخصصة')}</strong>
              <small>${t3(lang, 'Doğrudan sipariş, Bionluk güvencesi & <24 saat yanıt', 'Direct order modal, Bionluk escrow & <24h response', 'طلب مباشر أو عبر Bionluk ورد خلال 24 ساعة')}</small>
            </div>
          </div>

          <div class="actions identity-actions" style="margin-top:20px;">
            <button type="button" class="btn btn-accent btn-sm btn-magnetic" data-open-order>${t3(lang, '⚡ Hızlı Sipariş & İletişim', '⚡ Quick Order & Contact', '⚡ اطلب مشروعك وتواصل')}</button>
            <a class="btn btn-forest btn-sm btn-magnetic btn-icon" href="proje-yaptir.html">${iconBionluk(15)}<span>${t3(lang, 'Paketler & Hesaplayıcı →', 'Packages & Estimator →', 'الباقات والحاسبة →')}</span></a>
            <a class="btn btn-secondary btn-sm" href="hakkimda.html">${t3(lang, 'Tam Özgeçmiş →', 'Full Bio →', 'السيرة الكاملة →')}</a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-gdev" href="hakkimda.html#google-developer">${iconGoogleDev(15)}<span>g.dev (${site.googleDevBadges.length})</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn ↗</span></a>
          </div>
        </div>
      </div>

      <div class="halit-authority-bar" data-reveal>
        <div class="authority-stat"><span class="mono">${t3(lang, 'AD & MARKA', 'FOUNDER & BRAND', 'المؤسس والعلامة')}</span><strong>${t3(lang, 'Halit Güneş · HaKING', 'Halit Gunes · HaKING', 'خالط غونيش · HaKING')}</strong></div>
        <div class="authority-stat"><span class="mono">${t3(lang, 'EN YENİ ÜRÜN', 'NEWEST PRODUCT', 'أحدث منتج')}</span><strong dir="ltr">Ritavo C++20 · 473 KB EXE</strong></div>
        <div class="authority-stat"><span class="mono">${t3(lang, 'WEB & YAPAY ZEKÂ', 'WEB & AI STACK', 'الويب والذكاء الاصطناعي')}</span><strong>${t3(lang, 'TUVAL v21 (102 Blok) · TO ONNX · AI', 'TUVAL v21 (102 Blocks) · TO ONNX · AI', 'TUVAL v21 · TO ONNX · HaKING AI')}</strong></div>
        <div class="authority-stat"><span class="mono">${t3(lang, 'ÖLÇEK & E-SPOR', 'SCALE & ESPORTS', 'النطاق والألعاب')}</span><strong>${t3(lang, 'CS2 v0.20 (25 Dil · 15.496 Sayfa) · SPREAD v14.3', 'CS2 v0.20 (25 Langs · 15.5k Pages) · SPREAD v14.3', 'CS2 v0.20 (25 لغة) · SPREAD v14.3')}</strong></div>
      </div>
    </section>

    <!-- Scroll-Scrubbed Kinetic Manifesto + Sticky 4-Chapter Scroll Cinema -->
    <section class="section section-band scroll-cinema-section" id="hikaye-akis" aria-labelledby="cinema-heading">
      <div class="wrap">
        <div class="scroll-manifesto-band" data-word-scrub>
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> <span data-scramble>${t3(lang, 'MÜHENDİSLİK MANİFESTOSU · KAYDIRDIKÇA CANLANAN AKIŞ', 'ENGINEERING MANIFESTO · SCROLL-DRIVEN STORY', 'بيان الهندسة البرمجية · عرض تفاعلي مع التمرير')}</span></div>
          <p class="scroll-manifesto-text" id="cinema-heading">
            ${manifestoWords.map((w) => `<span class="scrub-word${w.accent ? ' is-accent' : ''}">${esc(w.text)}</span>`).join(' ')}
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
                    <span class="cinema-step-num mono" dir="ltr">${esc(ch.num)}</span>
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
                    <a class="btn btn-sm ${ch.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(ch.liveUrl)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Canlı Aç ↗', 'Open Live ↗', 'فتح حي ↗')}</a>
                    <a class="text-link" href="${ch.detailHref}" style="font-size:0.85rem;">${t3(lang, 'Teknik Mimari →', 'Architecture →', 'المعمارية →')}</a>
                  </div>
                </article>`
              )
              .join('')}
          </div>

          <div class="cinema-stage-wrap">
            <div class="cinema-stage" data-cinema-stage>
              <div class="cinema-stage-bar" dir="ltr">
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
                      <span class="mono" dir="ltr">${String(idx + 1).padStart(2, '0')}</span>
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
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'HALİT GÜNEŞ · ÖNE ÇIKAN AFİŞLER & OCAK 2027 VİTRİNİ', 'HALIT GUNES · FEATURED POSTERS & 2027 SHOWCASE', 'خالط غونيش · معرض الملصقات وإصدارات 2027')}</div>
          <h2 id="afisler-title">${t3(lang, 'Yeni Ritavo afişi, CS2 Studio v0.20 kapakları ve 2027 stüdyo posterleri.', 'Ritavo showcase, CS2 Studio v0.20 covers & 2027 studio posters.', 'ملصقات Ritavo وأغلفة CS2 Studio v0.20 وأبرز إصدارات 2027.')}</h2>
          <p>${t3(
            lang,
            '<strong>Halit Güneş (HaKING)</strong> ekosisteminin en yeni ürün afişleri. <span class="mobile-swipe-label mono">Mobilde yana kaydır →</span>',
            'Official posters from the <strong>Halit Gunes (HaKING)</strong> ecosystem. <span class="mobile-swipe-label mono">Swipe on mobile →</span>',
            'الملصقات الرسمية لأحدث منتجات منظومة <strong>HaKING</strong>. <span class="mobile-swipe-label mono">اسحب أفقياً على الجوال →</span>'
          )}</p>
        </div>
        <a class="btn btn-accent btn-sm" href="${isSub ? 'https://ritavo.haking.tr/' : 'https://ritavo.haking.tr/tr/'}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Yeni Ritavo’yu İncele ↗', 'Explore Ritavo ↗', 'استكشف Ritavo ↗')}</a>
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
                  title="${t3(lang, 'Tam ekran incele', 'Inspect fullscreen', 'عرض بملء الشاشة')}">${iconExpand(14)}</button>
              </div>
              <div class="poster-body">
                <span class="tag tag-${esc(poster.tone)} poster-meta-tag">${esc(poster.badge)}</span>
                <h3><a href="${poster.href}">${esc(poster.title)}</a></h3>
                <p>${esc(poster.subtitle)}</p>
                <div class="poster-actions">
                  <a class="btn btn-sm ${poster.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(poster.liveUrl)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Canlı Aç ↗', 'Open Live ↗', 'فتح حي ↗')}</a>
                  <a class="text-link" href="${poster.href}" style="font-size:0.83rem;margin-inline-start:auto;">${t3(lang, 'Teknik İnceleme →', 'Deep Dive →', 'التفاصيل →')}</a>
                </div>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>

    <!-- Flagship Bento Showcase -->
    <section class="section section-band" id="amiral" aria-label="${t3(lang, 'Öne çıkan amiral gemisi ürünler', 'Flagship products', 'المنتجات الرائدة')}">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${t3(lang, '01 / AMİRAL GEMİSİ ÜRÜNLER · OCAK 2027 SON SÜRÜMLER', '01 / FLAGSHIP PRODUCTS · 2027 LATEST RELEASES', '01 / المنتجات الرائدة · إصدارات 2027')}</div>
            <h2>${t3(lang, 'Üretim kalitesinde canlı sistemler ve 2027 büyük sürümleri.', 'Production-grade live systems and flagship 2027 releases.', 'أنظمة حية بجودة إنتاجية وأبرز إصدارات 2027.')}</h2>
            <p>${t3(lang, 'Her kartta güncel sürümü, mühendislik seviyesini ve yenilikleri inceleyin; <strong>Hızlı Bakış</strong> ile tüm detayları anında açın.', 'Inspect versions, engineering depth, and changelogs — open <strong>Quick View</strong> on any card for an instant breakdown.', 'استعرض الإصدار والمستوى الهندسي والتحديثات، واضغط <strong>معاينة</strong> لأي بطاقة لفتح التفاصيل فوراً.')}</p>
          </div>
          <a class="btn btn-secondary" href="projects.html">${t3(lang, `Tüm ${projects.length} Ürünlük Katalog →`, `All ${projects.length} Products →`, `جميع المشاريع (${projects.length}) →`)}</a>
        </div>

        <div class="bento-flagship-grid">
          ${flagshipTop
            .slice(0, 2)
            .map(
              (p, i) => `<article class="bento-card ${i === 0 ? 'bento-accent' : 'bento-forest'}" data-spotlight data-tilt data-reveal>
                <a class="bento-media" href="${p.page}" aria-label="${esc(p.name)}">
                  <img src="${base}${p.image}?v=${site.assetVersion}" alt="${esc(p.imageAlt)}" width="1200" height="675" loading="lazy">
                  <span class="project-version" dir="ltr">${esc(p.version)}</span>
                  <span class="project-status-badge">${esc(p.status)}</span>
                </a>
                <div class="bento-body">
                  <div class="stage-badge-row">
                    <span class="tag ${i === 0 ? 'tag-accent' : 'tag-forest'}">${esc(p.categoryLabel || p.category)}</span>
                    <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${esc(p.level)}</span>
                  </div>
                  <h3><a href="${p.page}" style="text-decoration:none;">${esc(p.name)}</a></h3>
                  <p>${esc(p.tagline)}</p>
                  <div class="bento-new-note">
                    <strong>${t3(lang, 'Son Sürüm:', 'Latest:', 'الأحدث:')}</strong> ${esc((p.whatsNew && p.whatsNew[0]) || p.useCase)}
                  </div>
                  <div class="chips">${p.stack.slice(0, 4).map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
                  <div class="actions" style="margin-top:auto;">
                    <a class="btn ${i === 0 ? 'btn-accent' : 'btn-forest'} btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Canlı Site ↗', 'Launch Live ↗', 'فتح حي ↗')}</a>
                    <button type="button" class="btn btn-secondary btn-sm" data-quickview="${esc(p.slug)}">${t3(lang, 'Hızlı Bakış', 'Quick View', 'معاينة')}</button>
                    <a class="text-link" href="${p.page}" style="margin-inline-start:auto;">${t3(lang, 'İncele →', 'Inspect →', 'التفاصيل →')}</a>
                  </div>
                </div>
              </article>`
            )
            .join('')}
        </div>

        <div class="bento-tri-grid" style="margin-top:20px;">
          ${flagshipTop
            .slice(2, 5)
            .map(
              (p) => `<article class="bento-card" data-spotlight data-tilt data-reveal>
                <a class="bento-media" href="${p.page}" aria-label="${esc(p.name)}">
                  <img src="${base}${p.image}?v=${site.assetVersion}" alt="${esc(p.imageAlt)}" width="1200" height="675" loading="lazy">
                  <span class="project-version" dir="ltr">${esc(p.version)}</span>
                  <span class="project-status-badge">${esc(p.status)}</span>
                </a>
                <div class="bento-body" style="padding:18px 20px 20px;">
                  <div class="stage-badge-row">
                    <span class="tag">${esc(p.categoryLabel || p.category)}</span>
                    <span class="mono" dir="ltr" style="font-size:0.72rem;color:var(--forest);">${esc(p.updated)}</span>
                  </div>
                  <h3 style="font-size:1.22rem;"><a href="${p.page}" style="text-decoration:none;">${esc(p.name)}</a></h3>
                  <p style="font-size:0.88rem;">${esc(p.tagline)}</p>
                  <div class="actions" style="margin-top:auto;">
                    <a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Canlı ↗', 'Live ↗', 'مباشر ↗')}</a>
                    <button type="button" class="btn btn-secondary btn-sm" data-quickview="${esc(p.slug)}">${t3(lang, 'Hızlı Bakış', 'Quick View', 'معاينة')}</button>
                    <a class="text-link" href="${p.page}" style="margin-inline-start:auto;font-size:0.82rem;">${t3(lang, 'Detay →', 'Details →', 'التفاصيل →')}</a>
                  </div>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- Interactive 3D WebGL Ecosystem Topology Map -->
    <section class="section wrap" id="ekosistem-3d" aria-labelledby="eco3d-heading">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'ETKİLEŞİMLİ 3D WEBGL EKOSİSTEM HARİTASI · THREE.JS R170', 'INTERACTIVE 3D WEBGL ECOSYSTEM MAP · THREE.JS R170', 'خريطة المنظومة التفاعلية ثلاثية الأبعاد · THREE.JS')}</div>
          <h2 id="eco3d-heading">${t3(lang, `Tüm ${projects.length} ürünü 3B yörüngede döndürün, süzün ve anında inceleyin.`, `Orbit all ${projects.length} products in 3D, filter by domain, and click any node.`, `استكشف جميع المنتجات الـ ${projects.length} في مدار ثلاثي الأبعاد تفاعلي.`)}</h2>
          <p>${t3(lang, 'Gerçek zamanlı Three.js WebGL sahnesi: sahneyi sürükleyerek döndürün, kategoriye göre düğümleri öne çıkarın ve herhangi bir yörünge düğümüne tıklayın.', 'Live Three.js WebGL scene: drag to orbit, highlight nodes by domain, and click any orbiting sphere for instant Quick View.', 'مشهد WebGL حي: اسحب لتدوير المنظومة، صفّ حسب المجال، واضغط على أي كرة لفتح المعاينة السريعة فوراً.')}</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="durum.html">${t3(lang, 'Canlı Durum & Ping →', 'Live Status & Ping →', 'الحالة الحية →')}</a>
      </div>

      <div class="eco3d-shell" data-eco3d-root data-reveal>
        <div class="eco3d-toolbar">
          <div class="eco3d-filters mobile-pill-scroll" role="group" aria-label="${t3(lang, '3D harita kategori filtresi', '3D map filter', 'تصفية الخريطة ثلاثية الأبعاد')}">
            ${cats.map((c, i) => `<button type="button" class="eco3d-pill${i === 0 ? ' is-active' : ''}" data-eco3d-filter="${esc(c.id)}">${esc(c.label)}${i === 0 ? ` (${projects.length})` : ''}</button>`).join('')}
          </div>
          <div class="eco3d-controls">
            <button type="button" class="btn btn-secondary btn-sm" data-eco3d-pause>${t3(lang, '❚❚ Duraklat', '❚❚ Pause', '❚❚ إيقاف')}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-eco3d-reset>${t3(lang, '↻ Sıfırla', '↻ Reset', '↻ إعادة')}</button>
          </div>
        </div>
        <div class="eco3d-canvas-wrap" data-eco3d-canvas-wrap>
          <div class="eco3d-loader mono">${t3(lang, 'Three.js WebGL sahnesi hazırlanıyor…', 'Initializing Three.js WebGL scene…', 'جاري تجهيز مشهد Three.js ثلاثي الأبعاد…')}</div>
        </div>
        <div class="eco3d-tooltip" data-eco3d-tooltip hidden></div>
        <div class="eco3d-hud-foot">
          <span class="mono" data-eco3d-status>${t3(lang, `${projects.length} ürün yörüngede · Sürükle & döndür, bir düğüme tıkla`, `${projects.length} products in orbit · Drag to rotate, click any node`, `${projects.length} منتجاً في المدار · اسحب للتدوير واضغط على أي عقدة`)}</span>
          <div class="eco3d-legend mono">
            <span><i style="background:#2dd4bf"></i>${t3(lang, 'Sistem', 'Systems', 'أنظمة')}</span>
            <span><i style="background:#ef6f48"></i>AI</span>
            <span><i style="background:#3dd19b"></i>Web</span>
            <span><i style="background:#f2b94b"></i>CS2</span>
            <span><i style="background:#5eb8e5"></i>${t3(lang, 'Eklenti', 'Ext', 'إضافات')}</span>
            <span><i style="background:#e2a878"></i>${t3(lang, 'Topluluk', 'Social', 'مجتمع')}</span>
          </div>
        </div>
      </div>

      <div class="craft-triptych" id="mimari-vizyon" style="margin-top:26px;">
        <a class="craft-card" href="proje-ritavo.html" data-spotlight data-reveal>
          <div class="craft-media">
            <img src="${base}assets/images/projects/ritavo.webp?v=${site.assetVersion}" alt="Ritavo v1.4.0 C++20 Win32 & Cloudflare D1" width="1200" height="675" loading="lazy" data-parallax>
            <span class="craft-badge mono" dir="ltr">01 · RITAVO · C++20 &amp; EDGE D1</span>
          </div>
          <div class="craft-body">
            <h3>${t3(lang, 'Native C++20 Masaüstü & Edge D1', 'Native C++20 Desktop & Edge D1', 'تطبيقات C++20 الأصلية وCloudflare D1')}</h3>
            <p>${t3(lang, '473 KB tek dosya Win32/GDI+ Windows ikilisi, SHA-256 build provenance, CSP nonce güvenliği ve Cloudflare D1 canlı etkileşim sayacı.', '473 KB single-file Win32/GDI+ Windows binary, SHA-256 build provenance, CSP nonces & Cloudflare D1 live counter.', 'ملف ويندوز محمول بحجم 473 KB مع توثيق SHA-256 وحماية CSP Nonce وقاعدة Cloudflare D1.')}</p>
          </div>
        </a>
        <a class="craft-card" href="proje-to.html" data-spotlight data-reveal>
          <div class="craft-media">
            <img src="${base}assets/images/posters/to-wasm-engine.webp?v=${site.assetVersion}" alt="TO by HaKING ONNX MODNet FP16 & TUVAL v21.0" width="1200" height="675" loading="lazy" data-parallax>
            <span class="craft-badge mono" dir="ltr">02 · ONNX AI &amp; TUVAL v21.0</span>
          </div>
          <div class="craft-body">
            <h3>${t3(lang, 'Cihaz İçi ONNX AI & 102 Bloklu Stüdyo', 'On-Device ONNX AI & 102-Block Studio', 'ذكاء اصطناعي محلي ONNX واستوديو 102 كتلة')}</h3>
            <p>${t3(lang, 'TO v0.6.1’de MODNet FP16 Web Worker, HaKING AI’da Gemini 3.8 / Groq akışı ve TUVAL v21.0’da 21 özel düzenleyicili sıfır bulut tasarım motoru.', 'MODNet FP16 Web Worker in TO v0.6.1, Gemini 3.8 / Groq routing in HaKING AI, and 21 custom inspectors in TUVAL v21.0.', 'إزالة خلفية الصور محلياً بنموذج MODNet FP16 في TO واستوديو التصميم المرئي TUVAL بـ 102 كتلة.')}</p>
          </div>
        </a>
        <a class="craft-card" href="proje-cs2studio.html" data-spotlight data-reveal>
          <div class="craft-media">
            <img src="${base}assets/images/posters/cs2-spray-arena-v3.webp?v=${site.assetVersion}" alt="CS2 Studio v0.20.0 & SPREAD v14.3.1" width="1200" height="675" loading="lazy" data-parallax>
            <span class="craft-badge mono" dir="ltr">03 · 25 LANGS · 15,496 PAGES &amp; QUANT</span>
          </div>
          <div class="craft-body">
            <h3>${t3(lang, '3D Spray v3.0, 25 Dil & V14 Quant', '3D Spray v3.0, 25 Languages & V14 Quant', 'ساحة 3D v3.0 بـ 25 لغة والتحليل الكمي V14')}</h3>
            <p>${t3(lang, 'CS2 Studio v0.20.0 (15.496 sayfa, 2.195 yerel poster, Map Veto 2027) ve SPREAD v14.3.1 (12 strateji, Knapsack DP, /cashout ve D1 backtest).', 'CS2 Studio v0.20.0 (15,496 pages, 2,195 posters, Map Veto 2027) and SPREAD v14.3.1 (12 strategies, Knapsack DP, /cashout & D1 backtests).', 'منصة CS2 Studio بـ 15,496 صفحة و25 لغة إلى جانب محرك المراجحة الكمي SPREAD v14.3.1.')}</p>
          </div>
        </a>
      </div>
    </section>

    <!-- Release Pulse Timeline -->
    <section class="section wrap" id="surumler" aria-label="${t3(lang, 'Son sürüm güncellemeleri', 'Latest releases', 'أحدث الإصدارات')}">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${t3(lang, '02 / CANLI SÜRÜM NABZI · OCAK 2027 YENİLİKLERİ', '02 / LIVE RELEASE PULSE · JANUARY 2027', '02 / نبض الإصدارات الحية · يناير 2027')}</div>
          <h2>${t3(lang, 'Tüm GitHub depolarından en son sürüm notları.', 'Latest verified releases across all GitHub repositories.', 'أحدث الإصدارات الموثّقة عبر جميع مستودعات GitHub.')}</h2>
          <p>${t3(lang, 'Her aktif projenin son güncelleme tarihi, yeni sürümü ve öne çıkan notu. <span class="mobile-swipe-label mono">Mobilde yana kaydır →</span>', 'Most recent version, date, and release highlights across the HaKING ecosystem. <span class="mobile-swipe-label mono">Swipe on mobile →</span>', 'أحدث إصدار وتاريخ وتحديث رئيسي لكل منتج نشط. <span class="mobile-swipe-label mono">اسحب على الجوال →</span>')}</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="durum.html">${t3(lang, 'Canlı Servis Ping Testi →', 'Live Service Ping →', 'فحص الحالة الحية →')}</a>
      </div>
      <div class="release-pulse-grid mobile-snap-row">
        ${recentUpdates
          .map(
            (p) => `<article class="release-pulse-card" data-spotlight data-reveal>
              <div class="release-pulse-top">
                <span class="tag tag-forest" dir="ltr">${esc(p.version)}</span>
                <span class="mono" dir="ltr" style="font-size:0.73rem;color:var(--ink-muted);">${esc(p.updated)}</span>
              </div>
              <h3><a href="${p.page}">${esc(p.name)}</a></h3>
              <p>${esc((p.whatsNew && p.whatsNew[0]) || p.tagline)}</p>
              <div class="release-pulse-foot">
                <button type="button" class="text-link" style="background:none;border:0;padding:0;font-size:0.82rem;" data-quickview="${esc(p.slug)}">${t3(lang, 'Önizle', 'Preview', 'معاينة')}</button>
                <a class="text-link" href="${esc(p.liveUrl || p.repoUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;">${t3(lang, 'Aç ↗', 'Open ↗', 'فتح ↗')}</a>
              </div>
            </article>`
          )
          .join('')}
      </div>
    </section>

    <!-- Full Interactive Projects Ecosystem -->
    <section class="section section-band-stone" id="projeler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${t3(lang, `03 / TÜM AÇIK KAYNAK EKOSİSTEMİ (${projects.length} AKTİF ÜRÜN)`, `03 / COMPLETE OPEN-SOURCE ECOSYSTEM (${projects.length} ACTIVE PRODUCTS)`, `03 / المنظومة المفتوحة الكاملة (${projects.length} منتجاً نشطاً)`)}</div>
            <h2>${t3(lang, 'Kategoriye, seviyeye veya teknoloji etiketine göre süzün.', 'Filter by domain, depth, or any technology tag.', 'صفّ حسب المجال أو المستوى أو أي تقنية.')}</h2>
            <p>${t3(lang, 'Kartlardaki herhangi bir teknoloji etiketine tıklayarak aynı yığını kullanan tüm HaKING projelerini anında filtreleyebilirsiniz.', 'Click any technology chip inside a project card to instantly filter every HaKING product built with that stack.', 'اضغط على أي وسم تقنية داخل البطاقات لتصفية جميع المشاريع المبنية بهذه التقنية فوراً.')}</p>
          </div>
          <a class="btn btn-secondary" href="projects.html">${t3(lang, 'Karşılaştırma Tablosu →', 'Side-by-Side Comparator →', 'مقارنة المنتجين →')}</a>
        </div>

        <div class="finder-strip" data-project-finder>
          <div class="finder-head">
            <span class="eyebrow" style="margin:0;">${t3(lang, 'AKILLI ÖNERİCİ · HANGİ İŞ İÇİN HANGİ ÜRÜN?', 'SMART RECOMMENDER · WHICH PRODUCT FOR WHICH TASK?', 'المُقترح الذكي · أي منتج يناسب مهمتك؟')}</span>
            <div class="finder-pills mobile-pill-scroll" role="group" aria-label="${t3(lang, 'Kullanım amacına göre proje önerisi', 'Recommend by goal', 'اقتراح حسب الهدف')}">
              <button type="button" class="finder-pill is-active" data-finder="sistem">${t3(lang, 'Masaüstü & Sistem', 'Desktop & Systems', 'سطح المكتب والأنظمة')}</button>
              <button type="button" class="finder-pill" data-finder="ai">${t3(lang, 'Yapay Zekâ & Prompt', 'AI & Prompts', 'الذكاء الاصطناعي')}</button>
              <button type="button" class="finder-pill" data-finder="web">${t3(lang, 'Web Tasarım & 3D', 'Web Design & 3D', 'التصميم والويب 3D')}</button>
              <button type="button" class="finder-pill" data-finder="cs2">${t3(lang, 'CS2 Ekonomi & 3D', 'CS2 Quant & 3D', 'اقتصاد CS2 و3D')}</button>
              <button type="button" class="finder-pill" data-finder="topluluk">${t3(lang, 'Sohbet & Oyun', 'Multiplayer & Games', 'ألعاب ودردشة')}</button>
              <button type="button" class="finder-pill" data-finder="arac">${t3(lang, 'Eklenti & Öğrenci', 'Extensions & Study', 'إضافات وأدوات')}</button>
            </div>
          </div>
          <div class="finder-results" data-finder-out></div>
        </div>

        <div class="filter-bar">
          <div class="filter-pills mobile-pill-scroll" role="group" aria-label="${t3(lang, 'Proje kategorisi', 'Project category', 'فئة المشروع')}">
            ${cats.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-project-filter data-filter="${esc(c.id)}">${esc(c.label)}</button>`).join('')}
          </div>
          <div class="filter-controls-right">
            <select id="project-level-filter" class="filter-select" aria-label="${t3(lang, 'Mühendislik seviyesi filtresi', 'Engineering level', 'المستوى الهندسي')}">
              ${levels.map((lv) => `<option value="${esc(lv.id)}">${esc(lv.label)}</option>`).join('')}
            </select>
            <div class="search-box" style="min-width:210px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <label for="project-search" class="sr-only">${t3(lang, 'Projelerde ara', 'Search projects', 'ابحث في المشاريع')}</label>
              <input id="project-search" type="search" placeholder="${t3(lang, 'Teknoloji veya proje ara...', 'Search tech or product...', 'ابحث عن منتج أو تقنية...')}">
            </div>
          </div>
        </div>
        <div class="filter-status-row">
          <p class="mono" id="project-count" style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${projects.length} ${t3(lang, 'proje', 'projects', 'مشروع')}</p>
          <button type="button" class="btn btn-secondary btn-sm" id="project-filter-reset" hidden>${t3(lang, 'Filtreyi Sıfırla ✕', 'Reset Filters ✕', 'إعادة الضبط ✕')}</button>
        </div>

        <div class="project-grid">
          ${projects.map((p) => renderProjectCard(p, lang)).join('')}
        </div>
        <p id="project-empty" hidden style="text-align:center;padding:28px;color:var(--ink-muted);">${t3(lang, 'Filtreyle eşleşen proje bulunamadı.', 'No matching projects found.', 'لا توجد مشاريع مطابقة للتصفية.')}</p>
      </div>
    </section>

    <!-- Built-In Interactive Engineering Tools Strip -->
    <section class="section-tight wrap" aria-label="${t3(lang, 'Yerleşik etkileşimli araçlar', 'Built-in interactive tools', 'الأدوات الهندسية المجانية')}">
      <div class="tools-strip" data-spotlight>
        <div class="tools-strip-head">
          <div>
            <div class="eyebrow" style="margin-bottom:4px;">${t3(lang, 'TARAYICI İÇİ 5 ÜCRETSİZ ARAÇ STÜDYOSU', '5 FREE CLIENT-SIDE ENGINEERING TOOLS', '5 أدوات هندسية مجانية داخل المتصفح')}</div>
            <h2 style="font-size:1.42rem;">${t3(lang, 'Sadece okumayın — doğrudan tarayıcıda hesaplayın ve test edin.', 'Don’t just read — calculate and benchmark right in your browser.', 'لا تكتفِ بالقراءة — احسب واختبر مباشرة داخل متصفحك.')}</h2>
          </div>
          <div class="actions">
            <a class="btn btn-accent btn-sm" href="araclar.html">${t3(lang, 'Tüm 5 Aracı Aç →', 'Open All 5 Tools →', 'افتح الأدوات الخمس →')}</a>
            <a class="btn btn-secondary btn-sm" href="durum.html">${t3(lang, 'Canlı Servis Durumu', 'Live Service Status', 'الحالة الحية')}</a>
          </div>
        </div>
        <div class="grid-5-tools mobile-snap-row" style="margin-top:18px;">
          <a class="mini-tool-card" href="araclar.html#arac-prompt" data-spotlight>
            <span class="tag tag-accent">AI · PROMPT</span>
            <strong>${t3(lang, 'Prompt Kurucu', 'Prompt Builder', 'منشئ برومبت AI')}</strong>
            <small>${t3(lang, 'Codex ve AI agentları için denetlenmiş görev promptu oluştur', 'Build structured audited prompts for Codex & AI coding agents', 'أنشئ برومبتات تقنية مدققة لوكلاء الذكاء الاصطناعي')}</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-valve" data-spotlight>
            <span class="tag tag-forest">CS2 · QUANT</span>
            <strong>${t3(lang, 'Valve Cent & Başa Baş', 'Valve Cent & Break-Even', 'حاسبة عمولة Valve')}</strong>
            <small>${t3(lang, 'Kuruş hassasiyetli Steam kesintisi, net kâr ve başa baş fiyatı', 'Exact cent-floor Steam fee solver, net profit & break-even price', 'حساب دقيق لرسوم Steam بالسنت وصافي الربح')}</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-renk" data-spotlight>
            <span class="tag tag-ochre">UI · WCAG</span>
            <strong>${t3(lang, 'OKLCH & Kontrast', 'OKLCH & Contrast', 'ألوان OKLCH وتباين')}</strong>
            <small>${t3(lang, 'HEX/RGB/HSL/OKLCH dönüşümü ve anlık WCAG 2.1 AA/AAA testi', 'HEX/RGB/HSL/OKLCH converter with live WCAG 2.1 AA/AAA checks', 'محول الألوان وفاحص تباين WCAG 2.1 AA/AAA')}</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-not" data-spotlight>
            <span class="tag">${t3(lang, 'EĞİTİM', 'STUDY', 'تعليم')}</span>
            <strong>${t3(lang, 'Hedef Final Aracı', 'Target Final Solver', 'حاسبة النهائي')}</strong>
            <small>${t3(lang, 'Vize ve ödev ağırlıklarıyla gereken minimum final notunu hesapla', 'Compute exact minimum final exam score from course weights', 'احسب الدرجة الدنيا المطلوبة في الامتحان النهائي')}</small>
          </a>
          <a class="mini-tool-card" href="araclar.html#arac-serp" data-spotlight>
            <span class="tag tag-forest">SEO · SERP</span>
            <strong>${t3(lang, 'Google SERP Testi', 'Google SERP Tester', 'معاينة Google SERP')}</strong>
            <small>${t3(lang, 'Başlık/meta uzunluk sayacı, arama sonucu önizleme ve okuma süresi', 'Live title/meta length meter, snippet preview & reading time', 'معاينة نتائج Google وحساب طول العنوان والوصف')}</small>
          </a>
        </div>
      </div>
    </section>

    ${
      isSub
        ? `<section class="section section-band" id="haberler">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${t3(lang, '', '04 / JANUARY 2027 ENGINEERING RELEASES & DEEP DIVES', '04 / إصدارات يناير 2027 والتحليلات المعمارية')}</div>
            <h2>${t3(lang, '', 'Latest release notes and architectural write-ups.', 'أحدث الإصدارات والملفات الهندسية.')}</h2>
            <p>${t3(lang, '', 'Full release summaries for Ritavo, CS2 Studio v0.20.0, TUVAL v21.0, and SPREAD v14.3.1.', 'ملخصات الإصدارات الكاملة لـ Ritavo وCS2 Studio v0.20.0 وTUVAL v21.0 وSPREAD v14.3.1.')}</p>
          </div>
          <a class="btn btn-secondary" href="haberler.html">${t3(lang, '', 'All Releases & Notes →', 'جميع الإصدارات ←')}</a>
        </div>
        <div class="article-grid">
          <article class="article-card" data-spotlight data-reveal>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-accent">NEW · C++20 / WIN32</span>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${t3(lang, '', 'Jan 1, 2027', '1 يناير 2027')}</span>
            </div>
            <h3><a href="proje-ritavo.html">${t3(lang, '', 'Ritavo v1.4.0 & Web v1.6.0: Why 473 KB Pure C++20 Beats Electron Wrappers', 'Ritavo v1.4.0: لماذا يتفوق ملف C++20 بحجم 473 KB على تطبيقات Electron')}</a></h3>
            <p>${t3(lang, '', 'Static-CRT Win32/GDI+ portable binary, 256 fixed coordinates, F7 zero-keylogging mouse macro, and Cloudflare D1 CSP-nonce web architecture.', 'ملف ويندوز محمول بـ Win32/GDI+، و256 نقطة ثابتة، ومسجل ماكرو F7 بدون تسجيل لوحة مفاتيح ومنصة Cloudflare D1.')}</p>
            <div class="article-card-foot"><span>Ritavo</span><a class="text-link" href="proje-ritavo.html">${t3(lang, '', 'Read Architecture →', 'اقرأ التفاصيل →')}</a></div>
          </article>
          <article class="article-card" data-spotlight data-reveal>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-ochre">CS2 STUDIO · v0.20.0</span>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${t3(lang, '', 'Dec 31, 2026', '31 ديسمبر 2026')}</span>
            </div>
            <h3><a href="proje-cs2studio.html">${t3(lang, '', 'Scaling CS2 Studio to 25 Languages, 15,496 Pages & 3D Spray Arena v3.0', 'توسيع CS2 Studio إلى 25 لغة و15,496 صفحة وساحة رماية 3D v3.0')}</a></h3>
            <p>${t3(lang, '', 'Inside the 2,195-poster pipeline, 3D Pro Range Bay, Premier Map Veto 2027, 35 smoke lineups, and 149+ Source 2 CVars.', 'بناء 2,195 ملصقاً محلياً، وميدان الرماية ثلاثي الأبعاد v3.0 ومحاكي Map Veto 2027 و35 خط قنابل.')}</p>
            <div class="article-card-foot"><span>CS2 Studio</span><a class="text-link" href="proje-cs2studio.html">${t3(lang, '', 'Read Architecture →', 'اقرأ التفاصيل →')}</a></div>
          </article>
          <article class="article-card" data-spotlight data-reveal>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-forest">TUVAL v21.0 &amp; SPREAD v14.3.1</span>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${t3(lang, '', 'Dec 29, 2026', '29 ديسمبر 2026')}</span>
            </div>
            <h3><a href="proje-spread.html">${t3(lang, '', '102-Block Visual Studio & V14 Knapsack DP Arbitrage + D1 Backtesting', 'استوديو 102 كتلة ومحرك المراجحة الكمي V14 مع اختبارات D1')}</a></h3>
            <p>${t3(lang, '', '21 bespoke widget inspectors, multi-page /s/ hosting in TUVAL v21.0, plus dedicated /cashout and 6-hour walk-forward backtests in SPREAD v14.3.1.', '21 محرراً مخصصاً واستضافة /s/ في TUVAL v21.0 إلى جانب صفحة /cashout واختبارات D1 في SPREAD v14.3.1.')}</p>
            <div class="article-card-foot"><span>TUVAL &amp; SPREAD</span><a class="text-link" href="proje-spread.html">${t3(lang, '', 'Read Architecture →', 'اقرأ التفاصيل →')}</a></div>
          </article>
        </div>
      </div>
    </section>`
        : `<!-- Magazine-Style Technology News & Deep Analyses (TR) -->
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
    <section class="section ${isSub ? 'wrap' : 'section-band'}" id="haking-nedir" aria-labelledby="home-faq-title">
      <div class="${isSub ? '' : 'wrap '}prose prose-wide">
        <div class="eyebrow">${t3(lang, 'HAKING (HAKING.TR) & HALİT GÜNEŞ · SIKÇA SORULANLAR', 'HAKING (HAKING.TR) & HALIT GUNES · FAQ', 'الأسئلة الشائعة حول HAKING وخالط غونيش')}</div>
        <h2 id="home-faq-title" style="margin-top:0;border:0;padding:0;">${t3(lang, 'HaKING nedir ve Halit Güneş kimdir?', 'What is HaKING & who is Halit Gunes?', 'ما هي HaKING وكيف أطلب مشروعي؟')}</h2>
        <div class="faq-list">
          ${homeFaqs
            .map((f, idx) => `<details class="faq-item"${idx < 2 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
            .join('')}
        </div>
      </div>
    </section>

    <!-- Prominent Commission / Order CTA Band -->
    <section class="section-tight wrap">
      <div class="cta-band cta-band-flagship" data-spotlight data-reveal>
        <div>
          <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'DOĞRUDAN SİPARİŞ · WEB SİTESİ & ÖZEL YAZILIM', 'DIRECT ORDER · WEBSITES, AI & CUSTOM SOFTWARE', 'طلب مباشر · تصميم مواقع وتطبيقات وذكاء اصطناعي')}</div>
          <h2>${t3(lang, 'Profesyonel web sitesi, yapay zekâ aracı veya özel yazılım mı yaptırmak istiyorsun?', 'Need a high-speed website, AI tool, or custom software product?', 'هل تبحث عن موقع فائق السرعة أو تطبيق مخصص أو أداة ذكاء اصطناعي؟')}</h2>
          <p>${t3(
            lang,
            'Doğrudan bu sayfadan 20 saniyede sipariş kartı oluştur, <strong>Bionluk</strong> güvencesiyle sipariş ver veya <strong>Halit Güneş</strong> ile hemen iletişime geç.',
            'Launch an instant order ticket in 20 seconds right here, order securely on <strong>Bionluk</strong>, or reach <strong>Halit Gunes</strong> directly.',
            'أنشئ بطاقة طلبك خلال 20 ثانية هنا، أو احجز بأمان عبر <strong>Bionluk</strong> أو تواصل مباشرة مع <strong>خالط غونيش</strong>.'
          )}</p>
          <div class="cta-trust-row mono">
            <span>${t3(lang, '✓ 100/100 Mobil & SEO', '✓ 100/100 Mobile & SEO', '✓ توافق كامل للجوال وSEO')}</span>
            <span>${t3(lang, '✓ %100 Kaynak Kod Teslimi', '✓ 100% Source Code Handover', '✓ تسليم الكود المصدري 100%')}</span>
            <span>${t3(lang, '✓ Ortalama Yanıt < 24 Saat', '✓ Avg. Response < 24h', '✓ متوسط الرد أقل من 24 ساعة')}</span>
          </div>
        </div>
        <div class="actions">
          <button type="button" class="btn btn-accent btn-magnetic" data-open-order>${t3(lang, '⚡ Hızlı Sipariş Başlat', '⚡ Start Quick Order', '⚡ ابدأ طلبك الآن')}</button>
          <a class="btn btn-forest btn-magnetic btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>${t3(lang, 'Bionluk’ta Sipariş Ver ↗', 'Order on Bionluk ↗', 'اطلب عبر Bionluk ↗')}</span></a>
          <a class="btn btn-secondary" href="proje-yaptir.html">${t3(lang, 'Paketler & Hesaplayıcı →', 'Packages & Estimator →', 'الباقات والحاسبة →')}</a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: site.fullTitle,
    description: t3(
      lang,
      `Halit Güneş (HaKING / HaKING06 / haking.tr) resmi yazılım geliştirici portföyü: Ritavo (C++20 / Win32 473 KB), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok), SPREAD v14.3.1, TO v0.6.1 ve HaKING AI dahil ${projects.length} açık kaynak proje.`,
      `Official software engineering portfolio of Halit Gunes (HaKING / HaKING06 / haking.tr): Ritavo (473 KB C++20/Win32), CS2 Studio v0.20.0 (25 languages · 15,496 pages), TUVAL v21.0 (102 blocks), SPREAD v14.3.1, TO v0.6.1 & ${projects.length} open-source products.`,
      `المحفظة الهندسية الرسمية لخالط غونيش (Halit Güneş · HaKING · haking.tr): ${projects.length} منتجاً مفتوح المصدر تشمل Ritavo وCS2 Studio v0.20.0 وTUVAL v21.0 وSPREAD v14.3.1 وتطوير المواقع والتطبيقات المخصصة.`
    ),
    canonicalPath: prefix,
    trPath: '',
    enPath: 'en/',
    arPath: 'ar/',
    activeNav: 'home',
    showSectionRail: true,
    ogImage: site.author.photoOg,
    secondaryOgImage: site.author.photoJpg,
    ogImageAlt: site.author.photoAlt,
    extraHead: `<link rel="image_src" href="${site.domain}/${site.author.photoJpg}">`,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${site.domain}/${prefix}#homepage`,
        name: site.fullTitle,
        url: `${site.domain}/${prefix}`,
        inLanguage: lang === 'ar' ? 'ar-SA' : lang === 'en' ? 'en-US' : 'tr-TR',
        description: site.tagline,
        isPartOf: { '@id': `${site.domain}/#website` },
        about: { '@id': `${site.domain}/#person` },
        primaryImageOfPage: { '@id': `${site.domain}/#halit-gunes-photo` },
        mainEntity: {
          '@type': 'ItemList',
          name: t3(lang, 'Halit Güneş (HaKING) Öne Çıkan Açık Kaynak Projeleri', 'Halit Gunes (HaKING) Featured Open-Source Projects', 'أبرز مشاريع خالط غونيش مفتوحة المصدر'),
          numberOfItems: projects.length,
          itemListElement: projects.slice(0, 8).map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.name} (${p.version})`,
            url: `${site.domain}/${prefix}${p.page}`,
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
