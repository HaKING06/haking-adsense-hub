import { SITE } from '../data/site.mjs';
import { getSite, getProjects, CAT_LABEL_EN } from '../data/en.mjs';
import { renderLayout, renderBreadcrumbs, renderAuthorBox, renderReadingControls, esc } from './layout.mjs';

const ARTICLE_CATS = ['Tümü', 'Masaüstü & Sistem', 'Yapay Zekâ', 'CS2 Ekonomi & Oyun', 'Tasarım & Web', 'Tarayıcı Eklentileri', 'Eğitim & Topluluk'];

export function renderBlogArchive(allArticles, lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const base = isEn ? '../' : '';

  const breadcrumbs = [
    { name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' },
    { name: isEn ? 'Engineering Articles & Guides' : 'Mühendislik Yazıları' },
  ];

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow">${isEn ? `ENGINEERING PUBLICATION · ${allArticles.length + 1} ORIGINAL ARTICLES` : `MÜHENDİSLİK YAYINI · ${allArticles.length + 1} ÖZGÜN İÇERİK`}</div>
        <h1>${isEn ? 'Engineering articles, case studies &amp; technical guides.' : 'Mühendislik yazıları, vaka analizleri ve teknik rehberler.'}</h1>
        <p class="lead">${
          isEn
            ? 'First-hand architectural notes, benchmarks, security boundaries, and tutorials written while building 20 open-source products. English deep-dive architecture specs are available on each <a href="projects.html">project page</a>; full Turkish editorial long-reads are indexed below.'
            : 'Gerçek yazılım projelerini geliştirirken karşılaştığım mimari kararlar, performans ölçümleri, güvenlik sınırları ve uygulanabilir Türkçe teknik kılavuzlar. Konuya göre süzün veya arayın.'
        }</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="filter-bar">
        <div class="filter-pills mobile-pill-scroll" role="group" aria-label="${isEn ? 'Article category' : 'Yazı kategorisi'}">
          ${ARTICLE_CATS.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-reading-filter data-filter="${i === 0 ? 'all' : esc(c)}">${esc(isEn ? (i === 0 ? 'All' : CAT_LABEL_EN[c] || c) : c)}</button>`).join('')}
        </div>
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <label for="reading-search" class="sr-only">${isEn ? 'Search articles' : 'Yazılarda ara'}</label>
          <input id="reading-search" type="search" placeholder="${isEn ? 'Search topic (e.g. C++20, SSE, CVaR, OKLCH, QR)...' : 'Konu veya kavram ara (ör. SSE, CVaR, OKLCH, QR)...'}">
        </div>
      </div>

      <p class="mono" id="reading-count" style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:18px;">${allArticles.length + 1} ${isEn ? 'articles' : 'yazı'}</p>

      <div class="article-grid">
        <article class="article-card article-card-featured" data-reading-card data-category="Yapay Zekâ">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="tag tag-accent">${isEn ? 'FEATURED DOSSIER · AI (TR)' : 'ÖZEL DOSYA · YAPAY ZEKÂ'}</span>
            <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${isEn ? '11 min read' : '11 dk okuma'}</span>
          </div>
          <h3><a href="${base}haking-ai-prompt-modu.html">${isEn ? 'HaKING AI Prompt Mode (v1.23.2): From Raw Idea to Audited AI Agent Prompt' : 'HaKING AI Prompt Modu (v1.23.2): Fikirden Denetlenmiş AI Agent Promptuna'}</a></h3>
          <p>${isEn ? 'Task-card workflow, free discovery questions, independent auditing, and interactive Before/After prompt comparator.' : 'Görev kartı (prompt_state), ücretsiz keşif soruları, bağımsız çelişki denetimi ve etkileşimli Öncesi/Sonrası prompt karşılaştırıcısı.'}</p>
          <div class="article-card-foot">
            <span>${esc(site.author.name)} · ${isEn ? 'Dec 2, 2026' : '2 Aralık 2026'}</span>
            <a class="text-link" href="${base}haking-ai-prompt-modu.html">${isEn ? 'Read (TR) →' : 'İncele →'}</a>
          </div>
        </article>

        ${allArticles
          .map(
            (a) => `<article class="article-card" data-reading-card data-category="${esc(a.category)}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <span class="tag">${esc(isEn ? CAT_LABEL_EN[a.category] || a.category : a.category)} · ${isEn ? 'TR Guide' : esc(a.kind)}</span>
                <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${esc(a.readTime)}</span>
              </div>
              <h3><a href="${base}${a.file}">${esc(a.title)}</a></h3>
              <p>${esc(a.shortDesc)}</p>
              <div class="chips">${a.tags.slice(0, 3).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
              <div class="article-card-foot">
                <span>${esc(a.date)}</span>
                <a class="text-link" href="${base}${a.file}">${isEn ? 'Read (TR) →' : 'Oku →'}</a>
              </div>
            </article>`
          )
          .join('')}
      </div>
      <p id="reading-empty" hidden style="text-align:center;padding:36px;color:var(--ink-muted);">${isEn ? 'No matching articles found.' : 'Aramanızla eşleşen yazı bulunamadı.'}</p>
    </section>
  `;

  return renderLayout({
    lang,
    title: isEn
      ? `Engineering Articles & Technical Guides (${allArticles.length + 1}) | HaKING`
      : `Mühendislik Yazıları ve Teknik Rehberler (${allArticles.length + 1} Yazı) | HaKING`,
    description: isEn
      ? 'Original engineering case studies, architecture write-ups, and practical technical guides from Halit Gunes (HaKING).'
      : 'SSE akışlı yapay zekâ sistemleri, CS2 arbitraj matematiği, Three.js WebGL sahneleri, Manifest V3 güvenliği, OKLCH renk sistemleri ve hibrit arama üzerine özgün yazılar.',
    canonicalPath: isEn ? 'en/blog.html' : 'blog.html',
    trPath: 'blog.html',
    enPath: 'en/blog.html',
    activeNav: 'blog',
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: isEn ? 'HaKING Engineering Articles' : 'HaKING Mühendislik Yazıları',
        url: `${site.domain}/${isEn ? 'en/' : ''}blog.html`,
        inLanguage: isEn ? 'en-US' : 'tr-TR',
        author: { '@id': `${site.domain}/#person` },
      },
    ],
  });
}

export function renderNewsHub(allArticles, newsArticles, lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const base = isEn ? '../' : '';

  const breadcrumbs = [
    { name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' },
    { name: isEn ? 'Releases & Tech News' : 'Teknoloji Haberleri & Sürümler' },
  ];

  const releases = isEn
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
        <div class="eyebrow">${isEn ? 'ENGINEERING RELEASES, ANALYSIS & CHANGELOG' : 'TEKNOLOJİ HABERLERİ, ANALİZLER & SÜRÜM GÜNLÜĞÜ'}</div>
        <h1>${isEn ? 'Release notes, architecture deep dives &amp; updates.' : 'Teknoloji gündemi, derin analizler ve ürün güncellemeleri.'}</h1>
        <p class="lead">${
          isEn
            ? 'Verified 2027 product releases across the HaKING ecosystem — from native C++20/Win32 desktop engineering to 25-language Astro MPAs and Cloudflare D1 systems.'
            : 'Yapay zekâ agentları, C++20 masaüstü mühendisliği, web performansı, bulut/kenar dağıtımı, CS2 pazar ekonomisi ve HaKING ekosistemindeki tüm yeni sürümler üzerine özgün Türkçe teknoloji haberleri.'
        }</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${isEn ? 'PRODUCT RELEASE TIMELINE' : 'ÜRÜN SÜRÜM GÜNLÜĞÜ'}</div>
          <h2>${isEn ? 'December 2026 – January 2027 live release log' : 'Aralık 2026 – Ocak 2027 canlı sürüm notları'}</h2>
        </div>
        <a class="btn btn-secondary btn-sm" href="projects.html">${isEn ? 'All 20 Products →' : 'Tüm 20 Proje →'}</a>
      </div>
      <div class="timeline">
        ${releases
          .map(
            (r) => `<div class="timeline-item">
              <div class="timeline-date">${esc(r.date)}</div>
              <h3 style="margin:4px 0 6px;"><a href="${r.href}" style="text-decoration:none;">${esc(r.product)}</a></h3>
              <p style="font-size:0.94rem;">${esc(r.note)} <a class="text-link" href="${r.href}">${isEn ? 'Inspect →' : 'İncele →'}</a></p>
            </div>`
          )
          .join('')}
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap">
        <div class="filter-bar">
          <div class="filter-pills mobile-pill-scroll" role="group" aria-label="${isEn ? 'News category' : 'Haber kategorisi'}">
            ${ARTICLE_CATS.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-reading-filter data-filter="${i === 0 ? 'all' : esc(c)}">${esc(isEn ? (i === 0 ? 'All' : CAT_LABEL_EN[c] || c) : c)}</button>`).join('')}
          </div>
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <label for="reading-search" class="sr-only">${isEn ? 'Search news' : 'Haberlerde ara'}</label>
            <input id="reading-search" type="search" placeholder="${isEn ? 'Search topic (Ritavo, Workers, CS2, Neon)...' : 'Haber veya konu ara (ör. Ritavo, Workers, CS2, Neon)...'}">
          </div>
        </div>

        <p class="mono" id="reading-count" style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:18px;">${newsArticles.length + 1} ${isEn ? 'dossiers (Turkish long-reads)' : 'haber'}</p>

        <div class="article-grid">
          <article class="article-card article-card-featured" data-reading-card data-category="Yapay Zekâ">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span class="tag tag-accent">${isEn ? 'FEATURED · AI (TR)' : 'ÖNE ÇIKAN DOSYA · YENİ ÖZELLİK'}</span>
              <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">2026-12-02 · 11 min</span>
            </div>
            <h3><a href="${base}haking-ai-prompt-modu.html">${isEn ? 'HaKING AI Prompt Mode (v1.23.2): Task-Card Prompt Workshop' : 'HaKING AI Prompt Modu (v1.23.2): Fikrinden Denetlenmiş AI Agent Promptuna'}</a></h3>
            <p>${isEn ? 'Structured prompt workshop with contradiction auditing and live Before/After prompt comparator.' : 'Kod, sunum, video, görsel ve araştırma işleri için görev kartlı Türkçe prompt atölyesi, bağımsız çelişki denetimi ve etkileşimli öncesi/sonrası karşılaştırıcı.'}</p>
            <div class="article-card-foot">
              <span>${esc(site.author.name)}</span>
              <a class="text-link" href="${base}haking-ai-prompt-modu.html">${isEn ? 'Open (TR) →' : 'Dosyayı incele →'}</a>
            </div>
          </article>

          ${newsArticles
            .map(
              (n) => `<article class="article-card" data-reading-card data-category="${esc(n.category)}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <span class="tag">${esc(isEn ? CAT_LABEL_EN[n.category] || n.category : n.category)} · ${isEn ? 'TR Dossier' : esc(n.kind)}</span>
                  <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${esc(n.readTime)}</span>
                </div>
                <h3><a href="${base}${n.file}">${esc(n.title)}</a></h3>
                <p>${esc(n.shortDesc)}</p>
                <div class="chips">${n.tags.slice(0, 3).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
                <div class="article-card-foot">
                  <span>${esc(n.date)}</span>
                  <a class="text-link" href="${base}${n.file}">${isEn ? 'Read (TR) →' : 'Oku →'}</a>
                </div>
              </article>`
            )
            .join('')}
        </div>
        <p id="reading-empty" hidden style="text-align:center;padding:36px;color:var(--ink-muted);">${isEn ? 'No matching items found.' : 'Aramanızla eşleşen haber bulunamadı.'}</p>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: isEn
      ? 'Releases, Engineering News & Changelog | HaKING'
      : 'Teknoloji Haberleri, Analizler ve Sürüm Günlüğü | HaKING',
    description: isEn
      ? '2027 release log and engineering dossiers across Ritavo, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, and the HaKING open-source ecosystem.'
      : 'Yapay zekâ agentları, C++20 masaüstü yazılımı, Cloudflare Workers/D1, CS2 ekonomisi, Core Web Vitals ve HaKING ekosistemindeki güncel sürüm haberleri.',
    canonicalPath: isEn ? 'en/haberler.html' : 'haberler.html',
    trPath: 'haberler.html',
    enPath: 'en/haberler.html',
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
    altLangHref: isNews ? 'en/haberler.html' : 'en/blog.html',
    activeNav: isNews ? 'news' : 'blog',
    ogType: 'article',
    ogImage: article.image || SITE.author.studioOg,
    ogImageAlt: article.title,
    breadcrumbs,
    bodyHtml,
    schemas,
  });
}
