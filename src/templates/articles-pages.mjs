import { SITE } from '../data/site.mjs';
import { getSite, getProjects, CAT_LABEL_EN, t3 } from '../data/en.mjs';
import { CAT_LABEL_AR } from '../data/ar.mjs';
import { renderLayout, renderBreadcrumbs, renderAuthorBox, renderReadingControls, esc } from './layout.mjs';

const ARTICLE_CATS = ['Tümü', 'Masaüstü & Sistem', 'Yapay Zekâ', 'CS2 Ekonomi & Oyun', 'Tasarım & Web', 'Tarayıcı Eklentileri', 'Eğitim & Topluluk'];

function catLabel(lang, c, idx) {
  if (idx === 0) return t3(lang, 'Tümü', 'All', 'الكل');
  if (lang === 'ar') return CAT_LABEL_AR[c] || c;
  if (lang === 'en') return CAT_LABEL_EN[c] || c;
  return c;
}

export function renderBlogArchive(allArticles, lang = 'tr') {
  const isSub = lang === 'en' || lang === 'ar';
  const prefix = isSub ? `${lang}/` : '';
  const site = getSite(lang);
  const base = isSub ? '../' : '';

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, 'Mühendislik Yazıları', 'Engineering Articles & Guides', 'المقالات والأدلة الهندسية') },
  ];

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow">${t3(lang, `MÜHENDİSLİK YAYINI · ${allArticles.length + 1} ÖZGÜN İÇERİK`, `ENGINEERING PUBLICATION · ${allArticles.length + 1} ORIGINAL ARTICLES`, `النشر الهندسي · ${allArticles.length + 1} مقالاً تقنياً`)}</div>
        <h1>${t3(lang, 'Mühendislik yazıları, vaka analizleri ve teknik rehberler.', 'Engineering articles, case studies &amp; technical guides.', 'المقالات الهندسية ودراسات الحالة والأدلة التقنية.')}</h1>
        <p class="lead">${t3(
          lang,
          'Gerçek yazılım projelerini geliştirirken karşılaştığım mimari kararlar, performans ölçümleri, güvenlik sınırları ve uygulanabilir Türkçe teknik kılavuzlar. Konuya göre süzün veya arayın.',
          'First-hand architectural notes, benchmarks, security boundaries, and tutorials written while building 20 open-source products. English deep-dive architecture specs are available on each <a href="projects.html">project page</a>; full Turkish editorial long-reads are indexed below.',
          'ملاحظات معمارية واقعية واختبارات أداء وأدلة عملية كُتبت أثناء بناء 20 منتجاً مفتوح المصدر. تتوفر تفاصيل المعمارية بالعربية في كل <a href="projects.html">صفحة مشروع</a>، بينما تجد أدناه الأرشيف الكامل للمقالات المطوّلة.'
        )}</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="filter-bar">
        <div class="filter-pills mobile-pill-scroll" role="group" aria-label="${t3(lang, 'Yazı kategorisi', 'Article category', 'تصنيف المقالات')}">
          ${ARTICLE_CATS.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-reading-filter data-filter="${i === 0 ? 'all' : esc(c)}">${esc(catLabel(lang, c, i))}</button>`).join('')}
        </div>
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <label for="reading-search" class="sr-only">${t3(lang, 'Yazılarda ara', 'Search articles', 'ابحث في المقالات')}</label>
          <input id="reading-search" type="search" placeholder="${t3(lang, 'Konu veya kavram ara (ör. SSE, CVaR, OKLCH, QR)...', 'Search topic (e.g. C++20, SSE, CVaR, OKLCH, QR)...', 'ابحث عن موضوع (مثل C++20 أو SSE أو OKLCH)...')}">
        </div>
      </div>

      <p class="mono" id="reading-count" style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:18px;">${allArticles.length + 1} ${t3(lang, 'yazı', 'articles', 'مقال')}</p>

      <div class="article-grid">
        <article class="article-card article-card-featured" data-reading-card data-category="Yapay Zekâ">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="tag tag-accent">${t3(lang, 'ÖZEL DOSYA · YAPAY ZEKÂ', 'FEATURED DOSSIER · AI (TR)', 'ملف مميز · ذكاء اصطناعي (TR)')}</span>
            <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${t3(lang, '11 dk okuma', '11 min read', '11 دقيقة قراءة')}</span>
          </div>
          <h3><a href="${base}haking-ai-prompt-modu.html">${t3(lang, 'HaKING AI Prompt Modu (v1.23.2): Fikirden Denetlenmiş AI Agent Promptuna', 'HaKING AI Prompt Mode (v1.23.2): From Raw Idea to Audited AI Agent Prompt', 'وضع البرومبت HaKING AI Prompt Mode (v1.23.2): من الفكرة إلى برومبت مدقّق')}</a></h3>
          <p>${t3(lang, 'Görev kartı (prompt_state), ücretsiz keşif soruları, bağımsız çelişki denetimi ve etkileşimli Öncesi/Sonrası prompt karşılaştırıcısı.', 'Task-card workflow, free discovery questions, independent auditing, and interactive Before/After prompt comparator.', 'ورشة بناء برومبتات ببطاقة مهام وأسئلة استكشاف مجانية وتدقيق تلقائي للتناقضات ومقارن تفاعلي.')}</p>
          <div class="article-card-foot">
            <span>${esc(site.author.name)} · ${t3(lang, '2 Aralık 2026', 'Dec 2, 2026', '2 ديسمبر 2026')}</span>
            <a class="text-link" href="${base}haking-ai-prompt-modu.html">${t3(lang, 'İncele →', 'Read (TR) →', 'اقرأ (TR) →')}</a>
          </div>
        </article>

        ${allArticles
          .map(
            (a) => `<article class="article-card" data-reading-card data-category="${esc(a.category)}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <span class="tag">${esc(catLabel(lang, a.category, 1))} · ${t3(lang, a.kind, 'TR Guide', 'مقال تركي')}</span>
                <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${esc(a.readTime)}</span>
              </div>
              <h3><a href="${base}${a.file}">${esc(a.title)}</a></h3>
              <p>${esc(a.shortDesc)}</p>
              <div class="chips">${a.tags.slice(0, 3).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
              <div class="article-card-foot">
                <span>${esc(a.date)}</span>
                <a class="text-link" href="${base}${a.file}">${t3(lang, 'Oku →', 'Read (TR) →', 'قراءة (TR) →')}</a>
              </div>
            </article>`
          )
          .join('')}
      </div>
      <p id="reading-empty" hidden style="text-align:center;padding:36px;color:var(--ink-muted);">${t3(lang, 'Aramanızla eşleşen yazı bulunamadı.', 'No matching articles found.', 'لم يتم العثور على مقالات مطابقة.')}</p>
    </section>
  `;

  return renderLayout({
    lang,
    title: t3(
      lang,
      `Mühendislik Yazıları ve Teknik Rehberler (${allArticles.length + 1} Yazı) | HaKING`,
      `Engineering Articles & Technical Guides (${allArticles.length + 1}) | HaKING`,
      `المقالات الهندسية والأدلة التقنية (${allArticles.length + 1}) | HaKING`
    ),
    description: t3(
      lang,
      'SSE akışlı yapay zekâ sistemleri, CS2 arbitraj matematiği, Three.js WebGL sahneleri, Manifest V3 güvenliği, OKLCH renk sistemleri ve hibrit arama üzerine özgün yazılar.',
      'Original engineering case studies, architecture write-ups, and practical technical guides from Halit Gunes (HaKING).',
      'دراسات حالة هندسية وأدلة تقنية أصلية حول الذكاء الاصطناعي وWebGL وأداء الويب من خالط غونيش (HaKING).'
    ),
    canonicalPath: `${prefix}blog.html`,
    trPath: 'blog.html',
    enPath: 'en/blog.html',
    arPath: 'ar/blog.html',
    activeNav: 'blog',
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: t3(lang, 'HaKING Mühendislik Yazıları', 'HaKING Engineering Articles', 'مقالات HaKING الهندسية'),
        url: `${site.domain}/${prefix}blog.html`,
        inLanguage: lang === 'ar' ? 'ar-SA' : lang === 'en' ? 'en-US' : 'tr-TR',
        author: { '@id': `${site.domain}/#person` },
      },
    ],
  });
}

export function renderNewsHub(allArticles, newsArticles, lang = 'tr') {
  const isSub = lang === 'en' || lang === 'ar';
  const prefix = isSub ? `${lang}/` : '';
  const site = getSite(lang);
  const base = isSub ? '../' : '';

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, 'Teknoloji Haberleri & Sürümler', 'Releases & Tech News', 'الإصدارات والأخبار التقنية') },
  ];

  const releases =
    lang === 'ar'
      ? [
          { date: '1 يناير 2027', product: 'Ritavo (الإصدار v1.4.0 · الويب v1.6.0 — جديد)', note: 'تطبيق ويندوز محمول بحجم 473 كيلوبايت بلغة C++20/Win32 للنقرات التلقائية وتسجيل ماكرو الماوس F7 (256 نقطة، بدون تسجيل لوحة مفاتيح، توثيق SHA-256) + منصة Cloudflare D1.', href: 'proje-ritavo.html' },
          { date: '31 ديسمبر 2026', product: 'CS2 Studio v0.20.0 (25 لغة · 15,496 صفحة)', note: '+5 لغات جديدة، ساحة 3D Spray Arena v3.0 التكتيكية بـ 28 صوت CC0، محاكي Map Veto 2027، 35 خط Smoke/Utility مع prac.cfg و2,195 ملصقاً محلياً.', href: 'proje-cs2studio.html' },
          { date: '29 ديسمبر 2026', product: 'SPREAD v14.3.1 (التحليل الكمي V14 و/cashout)', note: 'مُحسّن Knapsack DP، 12 استراتيجية، صفحة Steam Cashout (/cashout) المستقلة، حماية ضد التلاعب واختبارات D1 تاريخية كل 6 ساعات.', href: 'proje-spread.html' },
          { date: '21 ديسمبر 2026', product: 'TUVAL Web Studio v21.0 (102 كتلة · 21 محرراً)', note: '102 كتلة تفاعلية، 21 محرراً ذكياً، استوديو حركات Hover/Parallax/Spotlight واستضافة /s/ متعددة الصفحات.', href: 'proje-tuval.html' },
          { date: '15 ديسمبر 2026', product: 'VOD Studio v2.0.7 وHaKING 3D Vault v2.6.2', note: 'استئناف موثّق لتسجيلات Kick ومزامنة Steam اليومية مع تحسينات الجوال في المتحف ثلاثي الأبعاد.', href: 'proje-vod-studio.html' },
          { date: '12 ديسمبر 2026', product: 'TO by HaKING v0.6.1 وVECTRA Gen-2 v2.1', note: 'محوّل من 74 أداة مع إزالة خلفية MODNet FP16 ONNX داخل المتصفح وتحكم جوال حي بـ Durable Objects في VECTRA.', href: 'proje-to.html' },
          { date: '8 ديسمبر 2026', product: 'UTRZONE v0.11.7 وHaKING AI v1.23.2', note: 'ترقية React 19.2 + Vite 7.2 في UTRZONE وتوجيه Gemini 3.8 Flash / Groq في HaKING AI.', href: 'proje-haking-ai.html' },
        ]
      : lang === 'en'
        ? [
            { date: 'Jan 1, 2027', product: 'Ritavo (Binary v1.4.0 · Web v1.6.0 — NEW)', note: '473 KB native C++20/Win32 portable Windows auto clicker & F7 mouse macro recorder (256 points, zero keylogging, SHA-256 provenance) + 3D mechanical 4-key Cloudflare D1 web platform.', href: 'proje-ritavo.html' },
            { date: 'Dec 31, 2026', product: 'CS2 Studio v0.20.0 (25 Languages · 15,496 Pages)', note: '+5 new languages (id/vi/th/hi/hu), 3D Spray Arena v3.0 (Pro Range Bay & 28 CC0 SFX), Premier Map Veto 2027, 35 Smoke/Utility Lineups + prac.cfg, Launch Options Myth Buster, 149+ CVars & 2,195 localized posters.', href: 'proje-cs2studio.html' },
            { date: 'Dec 29, 2026', product: 'SPREAD v14.3.1 (V14 Quant & /cashout)', note: 'Joint Two-Leg Knapsack DP optimizer, 12 strategy profiles, dedicated Steam Cashout (/cashout) page, interactive Active Cycle Editor, 10-flag manipulation guard & Cloudflare D1 isolated 6-hour backtesting.', href: 'proje-spread.html' },
            { date: 'Dec 21, 2026', product: 'TUVAL Web Studio v21.0 (102 Blocks · 21 Inspectors)', note: '102 interactive blocks, 21 bespoke widget inspectors, Framer-grade Hover/Parallax/Spotlight studio, inline RTE pill & read-only multi-page web.haking.tr/s/ hosting.', href: 'proje-tuval.html' },
            { date: 'Dec 15, 2026', product: 'VOD Studio v2.0.7 & HaKING 3D Vault v2.6.2', note: 'Verified timestamp resume with retry protection for Kick VODs and daily automated Steam telemetry + 390px/768px visual polish in 3D Vault.', href: 'proje-vod-studio.html' },
            { date: 'Dec 12, 2026', product: 'TO by HaKING v0.6.1 & VECTRA Gen-2 v2.1', note: '74-tool universal converter with Web Worker MODNet FP16 ONNX (93.8% less UI freeze) + mask brush editor, and Cloudflare Durable Object synced mobile remote in VECTRA.', href: 'proje-to.html' },
            { date: 'Dec 8, 2026', product: 'UTRZONE v0.11.7 & HaKING AI v1.23.2', note: 'React 19.2 + Vite 7.2 Edge Worker UTRZONE update, Gemini 3.8 Flash / Groq GPT-OSS-120B routing in HaKING AI, and offline Qt Desktop v0.4.0.', href: 'proje-haking-ai.html' },
          ]
        : [
            { date: '1 Ocak 2027', product: 'Ritavo (Binary v1.4.0 · Web v1.6.0 — YENİ)', note: '473 KB saf C++20/Win32 taşınabilir Windows otomatik tıklayıcı ve F7 fare makro kaydedici (256 nokta, sıfır tuş kaydı, SHA-256 provenance) + 3D mekanik 4-tuşlu Cloudflare D1 web sitesi.', href: 'proje-ritavo.html' },
            { date: '31 Aralık 2026', product: 'CS2 Studio v0.20.0 (25 Dil · 15.496 Sayfa)', note: '+5 yeni dil (id/vi/th/hi/hu), 3D Spray Arena v3.0 (Pro Poligon & 28 CC0 ses), Premier Map Veto 2027, 35 Smoke/Utility Lineup + prac.cfg, Launch Options Mit Avcısı, 149+ CVar ve 2.195 yerel poster.', href: 'proje-cs2studio.html' },
            { date: '29 Aralık 2026', product: 'SPREAD v14.3.1 (V14 Zekâ & /cashout)', note: 'İki Bacaklı Knapsack DP optimizatör, 12 strateji profili, ayrılmış Steam Cashout (/cashout) sayfası, Aktif Döngü Editörü, manipülasyon kalkanı ve Cloudflare D1 yalıtılmış 6 saatlik backtest.', href: 'proje-spread.html' },
            { date: '21 Aralık 2026', product: 'TUVAL Web Studio v21.0 (102 Blok · 21 Düzenleyici)', note: '102 profesyonel interaktif blok, 21 bileşene özel akıllı düzenleyici, Framer düzeyinde Hover/Parallax/Spotlight stüdyosu, satır içi RTE çubuğu ve salt-okunur çok sayfalı web.haking.tr/s/ yayını.', href: 'proje-tuval.html' },
            { date: '15 Aralık 2026', product: 'VOD Studio v2.0.7 & HaKING 3D Vault v2.6.2', note: 'Kick oynatıcıda doğrulamalı saniye devamı ve 3D Vault günlük 2027 Steam senkronizasyonu ile portre/mobil yenilemesi.', href: 'proje-vod-studio.html' },
            { date: '12 Aralık 2026', product: 'TO by HaKING v0.6.1 & VECTRA Gen-2 v2.1', note: '74 araçlı evrensel dönüştürücüde Web Worker MODNet FP16 ONNX (%93,8 akıcı UI) + fırça maske editörü ve VECTRA Cloudflare Durable Object mobil sunum kumandası.', href: 'proje-to.html' },
            { date: '8 Aralık 2026', product: 'UTRZONE v0.11.7 & HaKING AI v1.23.2', note: 'React 19.2 + Vite 7.2 Edge Worker UTRZONE yükseltmesi, Gemini 3.8 Flash / Groq GPT-OSS-120B yönlendirmeli HaKING AI ve Qt Desktop v0.4.0.', href: 'proje-haking-ai.html' },
          ];

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow">${t3(lang, 'TEKNOLOJİ HABERLERİ, ANALİZLER & SÜRÜM GÜNLÜĞÜ', 'ENGINEERING RELEASES, ANALYSIS & CHANGELOG', 'سجل الإصدارات والتحليلات الهندسية')}</div>
        <h1>${t3(lang, 'Teknoloji gündemi, derin analizler ve ürün güncellemeleri.', 'Release notes, architecture deep dives &amp; updates.', 'سجل الإصدارات والتحليلات المعمارية وآخر التحديثات.')}</h1>
        <p class="lead">${t3(
          lang,
          'Yapay zekâ agentları, C++20 masaüstü mühendisliği, web performansı, bulut/kenar dağıtımı, CS2 pazar ekonomisi ve HaKING ekosistemindeki tüm yeni sürümler üzerine özgün Türkçe teknoloji haberleri.',
          'Verified 2027 product releases across the HaKING ecosystem — from native C++20/Win32 desktop engineering to 25-language Astro MPAs and Cloudflare D1 systems.',
          'إصدارات 2027 الموثّقة عبر منظومة HaKING — من هندسة سطح المكتب C++20/Win32 إلى مواقع Astro بـ 25 لغة وأنظمة Cloudflare D1.'
        )}</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${t3(lang, 'ÜRÜN SÜRÜM GÜNLÜĞÜ', 'PRODUCT RELEASE TIMELINE', 'الخط الزمني للإصدارات')}</div>
          <h2>${t3(lang, 'Aralık 2026 – Ocak 2027 canlı sürüm notları', 'December 2026 – January 2027 live release log', 'سجل الإصدارات الحية (ديسمبر 2026 – يناير 2027)')}</h2>
        </div>
        <a class="btn btn-secondary btn-sm" href="projects.html">${t3(lang, 'Tüm 20 Proje →', 'All 20 Products →', 'جميع المشاريع (20) →')}</a>
      </div>
      <div class="timeline">
        ${releases
          .map(
            (r) => `<div class="timeline-item">
              <div class="timeline-date">${esc(r.date)}</div>
              <h3 style="margin:4px 0 6px;"><a href="${r.href}" style="text-decoration:none;">${esc(r.product)}</a></h3>
              <p style="font-size:0.94rem;">${esc(r.note)} <a class="text-link" href="${r.href}">${t3(lang, 'İncele →', 'Inspect →', 'التفاصيل →')}</a></p>
            </div>`
          )
          .join('')}
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap">
        <div class="filter-bar">
          <div class="filter-pills mobile-pill-scroll" role="group" aria-label="${t3(lang, 'Haber kategorisi', 'News category', 'تصنيف الأخبار')}">
            ${ARTICLE_CATS.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-reading-filter data-filter="${i === 0 ? 'all' : esc(c)}">${esc(catLabel(lang, c, i))}</button>`).join('')}
          </div>
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <label for="reading-search" class="sr-only">${t3(lang, 'Haberlerde ara', 'Search news', 'بحث في الأخبار')}</label>
            <input id="reading-search" type="search" placeholder="${t3(lang, 'Haber veya konu ara (ör. Ritavo, Workers, CS2, Neon)...', 'Search topic (Ritavo, Workers, CS2, Neon)...', 'ابحث عن موضوع (Ritavo أو Workers أو CS2)...')}">
          </div>
        </div>

        <p class="mono" id="reading-count" style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:18px;">${newsArticles.length + 1} ${t3(lang, 'haber', 'dossiers', 'تقرير')}</p>

        <div class="article-grid">
          <article class="article-card article-card-featured" data-reading-card data-category="Yapay Zekâ">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-accent">${t3(lang, 'ÖNE ÇIKAN DOSYA · YENİ ÖZELLİK', 'FEATURED · AI (TR)', 'ملف مميز · ذكاء اصطناعي (TR)')}</span>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">2026-12-02 · 11 min</span>
            </div>
            <h3><a href="${base}haking-ai-prompt-modu.html">${t3(lang, 'HaKING AI Prompt Modu (v1.23.2): Fikrinden Denetlenmiş AI Agent Promptuna', 'HaKING AI Prompt Mode (v1.23.2): Task-Card Prompt Workshop', 'وضع البرومبت HaKING AI Prompt Mode (v1.23.2)')}</a></h3>
            <p>${t3(lang, 'Kod, sunum, video, görsel ve araştırma işleri için görev kartlı Türkçe prompt atölyesi, bağımsız çelişki denetimi ve etkileşimli öncesi/sonrası karşılaştırıcı.', 'Structured prompt workshop with contradiction auditing and live Before/After prompt comparator.', 'ورشة بناء برومبتات مهيكلة ببطاقة مهام وتدقيق تلقائي ومقارن تفاعلي حي.')}</p>
            <div class="article-card-foot">
              <span>${esc(site.author.name)}</span>
              <a class="text-link" href="${base}haking-ai-prompt-modu.html">${t3(lang, 'Dosyayı incele →', 'Open (TR) →', 'عرض (TR) →')}</a>
            </div>
          </article>

          ${newsArticles
            .map(
              (n) => `<article class="article-card" data-reading-card data-category="${esc(n.category)}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <span class="tag">${esc(catLabel(lang, n.category, 1))} · ${t3(lang, n.kind, 'TR Dossier', 'تقرير تركي')}</span>
                  <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${esc(n.readTime)}</span>
                </div>
                <h3><a href="${base}${n.file}">${esc(n.title)}</a></h3>
                <p>${esc(n.shortDesc)}</p>
                <div class="chips">${n.tags.slice(0, 3).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
                <div class="article-card-foot">
                  <span>${esc(n.date)}</span>
                  <a class="text-link" href="${base}${n.file}">${t3(lang, 'Oku →', 'Read (TR) →', 'قراءة (TR) →')}</a>
                </div>
              </article>`
            )
            .join('')}
        </div>
        <p id="reading-empty" hidden style="text-align:center;padding:36px;color:var(--ink-muted);">${t3(lang, 'Aramanızla eşleşen haber bulunamadı.', 'No matching items found.', 'لا توجد عناصر مطابقة لبحثك.')}</p>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: t3(
      lang,
      'Teknoloji Haberleri, Analizler ve Sürüm Günlüğü | HaKING',
      'Releases, Engineering News & Changelog | HaKING',
      'الإصدارات والأخبار التقنية وسجل التحديثات | HaKING'
    ),
    description: t3(
      lang,
      'Yapay zekâ agentları, C++20 masaüstü yazılımı, Cloudflare Workers/D1, CS2 ekonomisi, Core Web Vitals ve HaKING ekosistemindeki güncel sürüm haberleri.',
      '2027 release log and engineering dossiers across Ritavo, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, and the HaKING open-source ecosystem.',
      'سجل إصدارات 2027 وأخبار منظومة HaKING المفتوحة المصدر.'
    ),
    canonicalPath: `${prefix}haberler.html`,
    trPath: 'haberler.html',
    enPath: 'en/haberler.html',
    arPath: 'ar/haberler.html',
    activeNav: 'news',
    breadcrumbs,
    bodyHtml,
  });
}

export function renderArticlePage(article, allArticles) {
  const projects = getProjects('tr');
  const project = projects.find((p) => p.slug === article.projectSlug);
  const isNews = article.file.startsWith('haber-');
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: isNews ? 'Teknoloji Haberleri' : 'Mühendislik Yazıları', href: isNews ? 'haberler.html' : 'blog.html' },
    { name: article.title },
  ];

  const tocItems = [
    ...article.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(article.faqs?.length ? [{ id: 'sss', label: 'Sıkça Sorulan Sorular' }] : []),
  ];

  const related = allArticles
    .filter((a) => a.slug !== article.slug && (a.category === article.category || a.projectSlug === article.projectSlug))
    .slice(0, 3);

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow">
          <span class="tag tag-accent">${esc(article.category)}</span>
          <span class="tag">${esc(article.kind)}</span>
          <span>${esc(article.readTime)}</span>
        </div>
        <h1>${esc(article.title)}</h1>
        <p class="lead">${esc(article.shortDesc)}</p>
        <div class="article-meta-bar">
          <a class="author-inline" href="hakkimda.html"><img class="author-avatar-sm" src="${SITE.author.photo}?v=${SITE.assetVersion}" alt="${esc(SITE.author.name)}" width="28" height="28">${esc(SITE.author.name)}</a>
          <span>Yayın: <time datetime="${article.date}">${esc(article.dateDisplay)}</time></span>
          <span>${esc(article.readTime)}</span>
          ${project ? `<span>İlgili ürün: <a href="${project.page}"><strong>${esc(project.name)} (${esc(project.version)})</strong></a></span>` : ''}
        </div>
        <div class="actions" style="margin-top:18px;">
          <button type="button" class="btn btn-secondary btn-sm" data-bookmark-toggle data-url="${article.file}" data-title="${esc(article.title)}" data-type="${esc(article.kind)}">☆ Okuma listesine ekle</button>
          <button type="button" class="btn btn-secondary btn-sm" data-copy-text="${SITE.domain}/${article.file}">Bağlantıyı Kopyala</button>
          ${project?.liveUrl ? `<a class="btn btn-accent btn-sm" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.name)} Canlı Aç ↗</a>` : ''}
        </div>
      </div>
    </header>

    <div class="wrap article-shell">
      <aside class="article-aside">
        <nav class="toc-card" aria-label="İçindekiler">
          <div class="toc-title">Bu Yazıda</div>
          <ul class="toc-list">
            ${tocItems.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('')}
          </ul>
        </nav>

        ${
          project
            ? `<div class="toc-card">
                <div class="toc-title">İlgili Açık Kaynak Ürün</div>
                <strong style="display:block;font-size:0.96rem;margin-bottom:4px;">${esc(project.name)} <span class="mono" style="font-size:0.75rem;color:var(--forest);">${esc(project.version)}</span></strong>
                <p style="font-size:0.83rem;margin:0 0 12px;">${esc(project.tagline)}</p>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  <a class="btn btn-sm" href="${project.page}">Proje İncelemesi →</a>
                  ${project.liveUrl ? `<a class="btn btn-secondary btn-sm" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı Site ↗</a>` : ''}
                </div>
              </div>`
            : ''
        }

        ${renderReadingControls('tr')}
      </aside>

      <article class="prose prose-wide">
        <details class="mobile-toc">
          <summary>İçindekiler</summary>
          <ul class="toc-list">${tocItems.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('')}</ul>
        </details>

        ${
          article.image
            ? `<figure style="margin:0 0 26px;">
                <img src="${article.image}?v=${SITE.assetVersion}" alt="${esc(article.title)}" width="1200" height="675" style="border-radius:var(--radius-md);border:1px solid var(--border);box-shadow:var(--shadow-sm);">
              </figure>`
            : ''
        }

        ${article.sections
          .map(
            (s) => `<section>
          <h2 id="${s.id}">${esc(s.heading)}</h2>
          ${s.html}
        </section>`
          )
          .join('\n')}

        ${
          article.faqs?.length
            ? `<section>
          <h2 id="sss">Sıkça Sorulan Sorular</h2>
          <div class="faq-list">
            ${article.faqs.map((f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
          </div>
        </section>`
            : ''
        }

        ${
          related.length
            ? `<section style="margin-top:36px;">
                <h2 style="margin-top:0;">İlgili Diğer Yazılar</h2>
                <div class="grid-3" style="margin-top:16px;">
                  ${related
                    .map(
                      (r) => `<article class="article-card" style="padding:16px;">
                        <span class="tag">${esc(r.kind)}</span>
                        <h3 style="font-size:1.02rem;"><a href="${r.file}">${esc(r.title)}</a></h3>
                        <p style="font-size:0.84rem;">${esc(r.shortDesc)}</p>
                        <a class="text-link" href="${r.file}" style="margin-top:auto;">Oku →</a>
                      </article>`
                    )
                    .join('')}
                </div>
              </section>`
            : ''
        }

        ${renderAuthorBox('tr')}
      </article>
    </div>
  `;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': isNews ? 'TechArticle' : 'Article',
      headline: article.title,
      description: article.shortDesc,
      image: article.image ? `${SITE.domain}/${article.image}` : `${SITE.domain}/${SITE.author.studioOg}`,
      datePublished: article.date,
      dateModified: article.date,
      inLanguage: 'tr-TR',
      author: { '@id': `${SITE.domain}/#person` },
      publisher: { '@id': `${SITE.domain}/#organization` },
      mainEntityOfPage: `${SITE.domain}/${article.file}`,
      keywords: article.tags.join(', '),
    },
  ];
  if (article.faqs?.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return renderLayout({
    lang: 'tr',
    title: `${article.title} | HaKING`,
    description: article.shortDesc,
    keywords: `${article.tags.join(', ')}, Halit Güneş, HaKING, haking.tr`,
    canonicalPath: article.file,
    trPath: false,
    enPath: false,
    arPath: false,
    altLangHref: isNews ? 'en/haberler.html' : 'en/blog.html',
    altArHref: isNews ? 'ar/haberler.html' : 'ar/blog.html',
    activeNav: isNews ? 'news' : 'blog',
    ogType: 'article',
    ogImage: article.image || SITE.author.studioOg,
    ogImageAlt: article.title,
    breadcrumbs,
    bodyHtml,
    schemas,
  });
}
