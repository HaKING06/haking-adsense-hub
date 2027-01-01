import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects, getCategories, getLevels } from '../data/en.mjs';
import { renderLayout, renderBreadcrumbs, renderAuthorBox, renderReadingControls, esc } from './layout.mjs';
import { renderProjectCard } from './home.mjs';
import { iconGitHub, iconExpand } from './icons.mjs';

const CAT_TONE = {
  'Masaüstü & Sistem': '#2dd4bf',
  'Yapay Zekâ': '#ef6f48',
  'Tasarım & Web': '#3dd19b',
  'CS2 Ekonomi & Oyun': '#f2b94b',
  'Tarayıcı Eklentileri': '#5eb8e5',
  'Eğitim & Topluluk': '#e2a878',
};

export function renderProjectsCatalog(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const cats = getCategories(lang);
  const levels = getLevels(lang);

  const breadcrumbs = [
    { name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' },
    { name: isEn ? `Open-Source Projects (${projects.length})` : `Açık Kaynak Projeler (${projects.length})` },
  ];

  const bodyHtml = `
    <header class="page-intro catalog-hero-v2">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${isEn ? `PUBLIC GITHUB PORTFOLIO · ${projects.length} ACTIVE PRODUCTS · ${LIVE_SERVICES_COUNT} LIVE SERVICES` : `PUBLIC GITHUB PORTFOLYOSU · ${projects.length} AKTİF ÜRÜN · ${LIVE_SERVICES_COUNT} CANLI SERVİS`}</div>
        <h1>${isEn ? 'Halit Gunes Open-Source Products &amp; Live Services.' : 'Halit Güneş Açık Kaynak Projeleri ve Canlı Web Servisleri.'}</h1>
        <p class="lead">${
          isEn
            ? `<strong>${projects.length} production-grade open-source products</strong> actively maintained under <strong>github.com/HaKING06</strong> and live across <code>*.haking.tr</code>. Filter by category, engineering depth, or technology stack — or compare any two products side by side.`
            : `<strong>github.com/HaKING06</strong> altında aktif geliştirilen, son sürümleri doğrulanan ve canlı <code>*.haking.tr</code> adresleriyle yayında olan <strong>${projects.length} büyük yazılım ürünü</strong>. Kategoriye, mühendislik seviyesine veya teknolojiye göre süzün, iki ürünü yan yana karşılaştırın.`
        }</p>
        <div class="catalog-kpi-pills">
          <div class="catalog-kpi"><strong class="mono">${projects.length}</strong><span>${isEn ? 'Active Products' : 'Aktif Ürün'}</span></div>
          <div class="catalog-kpi"><strong class="mono">${LIVE_SERVICES_COUNT}</strong><span>${isEn ? 'Live *.haking.tr' : 'Canlı *.haking.tr'}</span></div>
          <div class="catalog-kpi"><strong class="mono">6</strong><span>${isEn ? 'Engineering Domains' : 'Mühendislik Alanı'}</span></div>
          <div class="catalog-kpi"><strong class="mono">MIT</strong><span>${isEn ? 'Auditable Source' : 'Açık Kaynak Kod'}</span></div>
        </div>
      </div>
    </header>

    <section class="section wrap">
      <div class="filter-bar">
        <div class="filter-pills mobile-pill-scroll" role="group" aria-label="${isEn ? 'Category filter' : 'Kategori filtresi'}">
          ${cats.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-project-filter data-filter="${esc(c.id)}">${esc(c.label)}${i === 0 ? ` (${projects.length})` : ''}</button>`).join('')}
        </div>
        <div class="filter-controls-right">
          <select id="project-level-filter" class="filter-select" aria-label="${isEn ? 'Engineering level filter' : 'Mühendislik seviyesi filtresi'}">
            ${levels.map((lv) => `<option value="${esc(lv.id)}">${esc(lv.label)}</option>`).join('')}
          </select>
          <select id="project-sort" class="filter-select" aria-label="${isEn ? 'Sort projects' : 'Proje sıralaması'}">
            <option value="featured">${isEn ? 'Sort: Featured' : 'Sırala: Öne Çıkanlar'}</option>
            <option value="newest">${isEn ? 'Sort: Latest Update' : 'Sırala: En Yeni Güncelleme'}</option>
            <option value="name">${isEn ? 'Sort: Name (A–Z)' : 'Sırala: Ada Göre (A–Z)'}</option>
          </select>
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <label for="project-search" class="sr-only">${isEn ? 'Search projects' : 'Projelerde ara'}</label>
            <input id="project-search" type="search" placeholder="${isEn ? 'Search product, tech or use case (e.g. C++20, Three.js, Workers, CS2)...' : 'Proje, teknoloji veya amaç ara (ör. C++20, Three.js, Workers, CS2)...'}">
          </div>
        </div>
      </div>

      <div class="filter-status-row">
        <p class="mono" id="project-count" style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${projects.length} ${isEn ? 'projects' : 'proje'}</p>
        <button type="button" class="btn btn-secondary btn-sm" id="project-filter-reset" hidden>${isEn ? 'Reset Filters ✕' : 'Filtreyi Sıfırla ✕'}</button>
      </div>

      <div class="project-grid" id="project-grid-root">
        ${projects.map((p) => renderProjectCard(p, lang)).join('')}
      </div>
      <p id="project-empty" hidden style="text-align:center;padding:36px;color:var(--ink-muted);">${isEn ? 'No matching projects found. Try a different keyword, level, or category.' : 'Aramanızla eşleşen proje bulunamadı. Farklı bir anahtar kelime, seviye veya kategori deneyin.'}</p>
    </section>

    <section class="section wrap" id="karsilastir" aria-labelledby="compare-heading">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${isEn ? 'INTERACTIVE ARCHITECTURE COMPARATOR' : 'ETKİLEŞİMLİ MİMARİ KARŞILAŞTIRICI'}</div>
          <h2 id="compare-heading">${isEn ? 'Compare any two HaKING products side by side.' : 'İki HaKING ürününü yan yana karşılaştırın.'}</h2>
          <p>${isEn ? 'Pick any two open-source products to inspect version, engineering tier, tech stack, and primary use case instantly.' : 'İstediğiniz iki açık kaynak ürünü seçin; sürüm, mühendislik seviyesi, teknoloji yığını ve kullanım amacını anlık olarak kıyaslayın.'}</p>
        </div>
      </div>
      <div class="compare-shell" data-project-compare>
        <div class="compare-selectors">
          <div class="compare-select-box">
            <label for="compare-select-a" class="mono">${isEn ? 'PRODUCT A' : 'ÜRÜN A'}</label>
            <select id="compare-select-a" class="filter-select" data-compare-a>
              ${projects.map((p, idx) => `<option value="${esc(p.slug)}"${idx === 0 ? ' selected' : ''}>${esc(p.name)} (${esc(p.version)})</option>`).join('')}
            </select>
          </div>
          <button type="button" class="btn btn-secondary btn-sm compare-swap-btn" data-compare-swap aria-label="${isEn ? 'Swap products' : 'Ürünleri yer değiştir'}">${isEn ? '⇄ Swap' : '⇄ Değiştir'}</button>
          <div class="compare-select-box">
            <label for="compare-select-b" class="mono">${isEn ? 'PRODUCT B' : 'ÜRÜN B'}</label>
            <select id="compare-select-b" class="filter-select" data-compare-b>
              ${projects.map((p, idx) => `<option value="${esc(p.slug)}"${idx === 1 ? ' selected' : ''}>${esc(p.name)} (${esc(p.version)})</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="compare-grid" data-compare-out></div>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">${isEn ? 'COMPARATIVE ENGINEERING MATRIX' : 'KARŞILAŞTIRMALI MÜHENDİSLİK MATRİSİ'}</div>
            <h2>${isEn ? 'Which HaKING product solves which problem?' : 'Hangi HaKING ürünü hangi iş için geliştirildi?'}</h2>
            <p>${isEn ? `Version, engineering depth, primary stack, use case, and live links for all ${projects.length} open-source products.` : `Tüm ${projects.length} açık kaynak ürünün güncel sürümü, mühendislik seviyesi, birincil teknolojisi, kullanım amacı ve canlı erişim tablosu.`}</p>
          </div>
          <a class="btn btn-secondary" href="github.html">${isEn ? 'GitHub Repo Matrix →' : 'GitHub Depo Tablosu →'}</a>
        </div>

        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>${isEn ? 'Product' : 'Proje'}</th>
                <th>${isEn ? 'Version' : 'Sürüm'}</th>
                <th>${isEn ? 'Level & Stack' : 'Seviye & Teknoloji'}</th>
                <th>${isEn ? 'Primary Use Case' : 'Hangi İşler İçin Kullanılır?'}</th>
                <th>${isEn ? 'Links' : 'Erişim'}</th>
              </tr>
            </thead>
            <tbody>
              ${projects
                .map(
                  (p) => `<tr>
                  <td>
                    <strong><a href="${p.page}">${esc(p.name)}</a></strong><br>
                    <small class="mono" style="color:var(--ink-muted);">${esc(p.updated)}</small>
                  </td>
                  <td class="mono">${esc(p.version)}</td>
                  <td>
                    <span class="tag" style="margin-bottom:4px;">${esc(p.level)}</span><br>
                    <small style="color:var(--ink-muted);">${esc(p.stack.slice(0, 3).join(' · '))}</small>
                  </td>
                  <td style="font-size:0.88rem;">${esc(p.useCase)}</td>
                  <td style="white-space:nowrap;">
                    ${p.liveUrl ? `<a class="text-link" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Live ↗' : 'Canlı ↗'}</a><br>` : ''}
                    <a class="text-link" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem;color:var(--ink-muted);">GitHub ↗</a>
                  </td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="prose prose-wide" style="margin-top:34px;">
          <h2>${isEn ? 'Engineering & Transparency Standards' : 'Mühendislik ve şeffaflık standartlarımız'}</h2>
          <p>${
            isEn
              ? 'Every product in the HaKING ecosystem passes three core engineering gates before shipping: <strong>Does it avoid collecting unnecessary user data?</strong>, <strong>are errors and edge limits handled honestly?</strong>, and <strong>is the source code transparently auditable on GitHub?</strong>'
              : 'HaKING ekosistemindeki her ürün, yayına alınmadan önce üç temel sorudan geçer: <strong>Kullanıcıdan gereksiz veri isteniyor mu?</strong>, <strong>hata ve sınır durumları açıkça yönetiliyor mu?</strong> ve <strong>kaynak kodu şeffaf biçimde incelenebilir mi?</strong>'
          }</p>
          <p>${
            isEn
              ? 'Products such as Ritavo, TUVAL, SPREAD, CS2 Studio, VECTRA Gen-2, VOD Studio, CSELL, CopyHex, NotMatik, QR Scanner, CevirmenX, and TradeCalc run natively (C++20 / Local-First / client-side) or on Cloudflare Workers/D1 so users get instant results without logins or cloud lock-in. Server-backed apps (HaKING AI, Haking Chat, UTRZONE) strictly isolate frontend, API, and credential boundaries.'
              : 'Ritavo, TUVAL, SPREAD, CS2 Studio, VECTRA Gen-2, VOD Studio, CSELL, CopyHex, NotMatik, QR Scanner, ÇevirmenX ve TradeCalc gibi araçlar mümkün olan en yüksek oranda yerel (C++20 / Local-First / client-side) veya Cloudflare Edge/D1 üzerinde çalışır; böylece kullanıcılar hesap açmadan, beklemeden ve verilerini üçüncü taraf bulutlara hapsetmeden sonuç alır. Sunucu gerektiren HaKING AI, Haking Chat ve UTRZONE projelerinde ise ön yüz, API ve güvenlik sınırları kesin biçimde ayrıştırılır.'
          }</p>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: isEn
      ? `Open-Source Projects (${projects.length} Active Products) | Halit Gunes — HaKING`
      : `Açık Kaynak Projeler (${projects.length} Aktif Ürün) | Halit Güneş — HaKING`,
    description: isEn
      ? `${projects.length} open-source products engineered by Halit Gunes: Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 langs · 15,496 pages), TUVAL v21.0 (102 blocks), SPREAD v14.3.1 (12 strategies · /cashout), TO v0.6.1, HaKING AI v1.23.2 & more.`
      : `Halit Güneş tarafından geliştirilen ${projects.length} açık kaynak proje: Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok), SPREAD v14.3.1 (12 strateji · /cashout), TO by HaKING v0.6.1, HaKING AI v1.23.2 ve daha fazlası.`,
    canonicalPath: isEn ? 'en/projects.html' : 'projects.html',
    trPath: 'projects.html',
    enPath: 'en/projects.html',
    activeNav: 'projects',
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: isEn
          ? `Halit Gunes — HaKING Open-Source Catalog (${projects.length} Products)`
          : `Halit Güneş — HaKING Açık Kaynak Projeler Kataloğu (${projects.length} Ürün)`,
        url: `${site.domain}/${isEn ? 'en/' : ''}projects.html`,
        inLanguage: isEn ? 'en-US' : 'tr-TR',
        author: { '@id': `${site.domain}/#person` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: projects.length,
          itemListElement: projects.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.name} (${p.version})`,
            url: `${site.domain}/${isEn ? 'en/' : ''}${p.page}`,
          })),
        },
      },
    ],
  });
}

function splitChangelogItem(str) {
  const idx = str.indexOf(': ');
  if (idx > 0 && idx < 92) {
    return { head: str.slice(0, idx), body: str.slice(idx + 2) };
  }
  return { head: '', body: str };
}

function splitFeatureItem(str) {
  const idx = str.indexOf(': ');
  if (idx > 0 && idx < 72) {
    return { head: str.slice(0, idx), body: str.slice(idx + 2) };
  }
  return { head: '', body: str };
}

export function renderProjectDetail(project, allArticles, lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const base = isEn ? '../' : '';
  const tone = CAT_TONE[project.category] || '#ef6f48';

  const curIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProj = curIdx > 0 ? projects[curIdx - 1] : projects[projects.length - 1];
  const nextProj = curIdx >= 0 && curIdx < projects.length - 1 ? projects[curIdx + 1] : projects[0];

  const breadcrumbs = [
    { name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' },
    { name: isEn ? 'Projects' : 'Projeler', href: 'projects.html' },
    { name: project.name },
  ];

  const related = isEn
    ? []
    : (project.relatedArticles || [])
        .map((f) => {
          if (f === 'haking-ai-prompt-modu.html') {
            return {
              file: 'haking-ai-prompt-modu.html',
              title: 'HaKING AI Prompt Modu (v1.23.2) — Kapsamlı Tanıtım ve Canlı Örnekler',
              shortDesc: 'Sohbetten yapılandırılmış görev kartı ve denetlenmiş AI agent promptu üretme rehberi.',
              kind: 'Özel İnceleme',
            };
          }
          return allArticles.find((a) => a.file === f);
        })
        .filter(Boolean);

  const otherProjects = projects.filter((p) => p.slug !== project.slug && p.category === project.category).slice(0, 3);

  const tocItems = [
    { id: 'genel-bakis', label: isEn ? 'Overview' : 'Genel Bakış' },
    ...(project.whatsNew?.length ? [{ id: 'son-surum', label: isEn ? "What's New" : 'Yenilikler' }] : []),
    { id: 'ozellikler', label: isEn ? 'Capabilities' : 'Yetenekler' },
    { id: 'mimari', label: isEn ? 'Architecture' : 'Mimari' },
    { id: 'teknik-kimlik', label: isEn ? 'Tech Specs' : 'Teknik Künye' },
    { id: 'sinirlar', label: isEn ? 'Limits' : 'Sınırlar' },
    ...(project.faqs?.length ? [{ id: 'sss', label: isEn ? 'FAQ' : 'SSS' }] : []),
    ...(related.length ? [{ id: 'ilgili-yazilar', label: 'İlgili Yazılar' }] : []),
  ];

  const primaryActionUrl = project.liveUrl || project.repoUrl;
  const primaryActionLabel = project.downloadLabel
    ? `${project.downloadLabel} ↗`
    : project.liveUrl
      ? isEn
        ? 'Launch Live App ↗'
        : 'Canlı Siteye Git ↗'
      : isEn
        ? 'Inspect on GitHub ↗'
        : "GitHub'da İncele ↗";

  const liveHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `github.com/HaKING06/${project.repoName}`;

  const canonicalFull = `${site.domain}/${isEn ? 'en/' : ''}${project.page}`;

  const mobileStickyBar = `<div class="mobile-sticky-bar" id="mobile-sticky-bar" aria-label="${isEn ? 'Quick project actions' : 'Hızlı proje erişimi'}" hidden>
    <div class="mobile-sticky-info">
      <strong>${esc(project.name)}</strong>
      <span class="mono">${esc(project.version)} · ${esc(project.status || (isEn ? 'Live' : 'Yayında'))}</span>
    </div>
    <div class="mobile-sticky-actions">
      <a class="btn btn-accent btn-sm" href="${esc(primaryActionUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryActionLabel)}</a>
      <a class="btn btn-secondary btn-sm" href="#icerik" aria-label="${isEn ? 'Back to top' : 'Yukarı çık'}">↑</a>
    </div>
  </div>`;

  const mediaGalleryHtml =
    project.slug === 'ritavo'
      ? `<div class="poster-mini-strip proj-gallery-v2" data-lightbox-group="proj-gallery">
          ${[
            { img: 'assets/images/posters/ritavo-clicker.webp', cap: isEn ? 'Auto Clicker — 1 ms–60 s & 256 Fixed Points' : 'Otomatik Tıklayıcı — 1 ms–60 sn & 256 Sabit Nokta' },
            { img: 'assets/images/posters/ritavo-macro.webp', cap: isEn ? 'F7 Mouse Macro Recorder — 0.25×–4× Replay & Zero Keylogging' : 'F7 Fare Makro Kaydedici — 0,25×–4× Oynatma & Sıfır Tuş Kaydı' },
            { img: 'assets/images/posters/ritavo-settings.webp', cap: isEn ? 'Global Hotkeys (F9 / Esc), Timers & Portable .ritavo Profiles' : 'Kısayollar (F9 / Esc), Zamanlayıcılar & .ritavo Profilleri' },
          ]
            .map(
              (g) => `<figure class="proj-shot-card" data-spotlight>
                <div class="poster-media-wrap">
                  <img src="${base}${g.img}?v=${site.assetVersion}" alt="${esc(project.name)} — ${esc(g.cap)}" width="1200" height="675" loading="lazy">
                  <button type="button" class="poster-zoom-btn" data-lightbox data-lb-src="${base}${g.img}?v=${site.assetVersion}" data-lb-alt="${esc(g.cap)}" data-lb-badge="${esc(project.name)} · ${esc(project.version)}" data-lb-title="${esc(g.cap)}" data-lb-desc="${esc(project.tagline)}" data-lb-live="${esc(primaryActionUrl)}" aria-label="${esc(g.cap)}">${iconExpand(14)}</button>
                </div>
                <figcaption>${esc(g.cap)}</figcaption>
              </figure>`
            )
            .join('')}
        </div>`
      : project.slug === 'to-converter'
        ? `<div class="poster-mini-strip proj-gallery-v2" data-lightbox-group="proj-gallery">
            ${[
              { img: 'assets/images/posters/to-remove-bg.webp', cap: isEn ? 'Web Worker MODNet FP16 & Zoomable Brush Mask Editor' : 'Web Worker MODNet FP16 & Fırça Maske Editörü' },
              { img: 'assets/images/posters/to-pdf-studio.webp', cap: isEn ? 'Visual PDF Builder From Scratch & Document Converter' : 'Sıfırdan Görsel PDF Stüdyosu & Belge Dönüştürücü' },
              { img: 'assets/images/posters/to-media-data.webp', cap: isEn ? 'Media (MP4/FLAC/GIF), Excel/JSON & ZIP/TAR.GZ Tools' : 'Medya (MP4/FLAC/GIF), Excel/JSON & ZIP/TAR.GZ' },
            ]
              .map(
                (g) => `<figure class="proj-shot-card" data-spotlight>
                  <div class="poster-media-wrap">
                    <img src="${base}${g.img}?v=${site.assetVersion}" alt="${esc(project.name)} — ${esc(g.cap)}" width="1200" height="675" loading="lazy">
                    <button type="button" class="poster-zoom-btn" data-lightbox data-lb-src="${base}${g.img}?v=${site.assetVersion}" data-lb-alt="${esc(g.cap)}" data-lb-badge="${esc(project.name)} · ${esc(project.version)}" data-lb-title="${esc(g.cap)}" data-lb-desc="${esc(project.tagline)}" data-lb-live="${esc(primaryActionUrl)}" aria-label="${esc(g.cap)}">${iconExpand(14)}</button>
                  </div>
                  <figcaption>${esc(g.cap)}</figcaption>
                </figure>`
              )
              .join('')}
          </div>`
        : project.slug === 'cs2studio'
          ? `<div class="poster-mini-strip proj-gallery-v2" data-lightbox-group="proj-gallery">
              ${[
                { img: 'assets/images/posters/cs2-spray-arena-v3.webp', cap: isEn ? '3D Spray Arena v3.0 — Pro Tactical Range, PBR Target & 28 CC0 SFX' : '3D Spray Arena v3.0 — Pro Taktik Poligon, PBR Hedef & 28 CC0 Ses' },
                { img: 'assets/images/posters/cs2-map-veto-2027.webp', cap: isEn ? 'Premier Map Veto 2027 (7-Map Active Duty · BO3/BO5)' : 'Premier Map Veto 2027 (Active Duty 7 Harita · BO3/BO5)' },
                { img: 'assets/images/posters/cs2-grenades-2027.webp', cap: isEn ? '35 Active Duty 2027 Smoke/Utility Lineups & 1-Click prac.cfg' : '35 Active Duty 2027 Smoke/Utility Lineup & 1-Tık prac.cfg' },
              ]
                .map(
                  (g) => `<figure class="proj-shot-card" data-spotlight>
                    <div class="poster-media-wrap">
                      <img src="${base}${g.img}?v=${site.assetVersion}" alt="${esc(project.name)} — ${esc(g.cap)}" width="1200" height="675" loading="lazy">
                      <button type="button" class="poster-zoom-btn" data-lightbox data-lb-src="${base}${g.img}?v=${site.assetVersion}" data-lb-alt="${esc(g.cap)}" data-lb-badge="${esc(project.name)} · ${esc(project.version)}" data-lb-title="${esc(g.cap)}" data-lb-desc="${esc(project.tagline)}" data-lb-live="${esc(primaryActionUrl)}" aria-label="${esc(g.cap)}">${iconExpand(14)}</button>
                    </div>
                    <figcaption>${esc(g.cap)}</figcaption>
                  </figure>`
                )
                .join('')}
            </div>`
          : '';

  const bodyHtml = `
    <!-- Ultra-Modern Split Flagship Project Hero -->
    <header class="proj-hero-v2" style="--proj-tone:${tone};">
      <div class="proj-hero-glow" aria-hidden="true"></div>
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}

        <div class="proj-hero-split">
          <div class="proj-hero-left">
            <div class="proj-badge-row">
              <span class="tag tag-accent">${esc(project.categoryLabel || project.category)}</span>
              <span class="tag tag-forest">${esc(project.version)}</span>
              <span class="live-pill mono" style="font-size:0.7rem;">${esc(project.status || (isEn ? 'Live' : 'Yayında'))}</span>
              <span class="proj-lic mono">${esc(project.license)}</span>
            </div>

            <h1 class="proj-hero-title">${esc(project.name)}</h1>
            <div class="proj-level-sub mono">${esc(project.level)}</div>
            <p class="lead proj-hero-lead">${esc(project.tagline)}</p>

            <div class="proj-cta-cluster">
              ${project.liveUrl ? `<a class="btn btn-accent btn-magnetic" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryActionLabel)}</a>` : ''}
              ${project.secondaryLiveUrl ? `<a class="btn btn-forest btn-magnetic" href="${esc(project.secondaryLiveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.secondaryLiveLabel)} ↗</a>` : ''}
              <a class="btn btn-secondary btn-icon social-btn-github" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${iconGitHub(15)}<span>${isEn ? 'GitHub Source ↗' : 'GitHub Kodu ↗'}</span></a>
              ${project.backendRepoUrl ? `<a class="btn btn-secondary btn-sm" href="${esc(project.backendRepoUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Backend Repo ↗' : 'Backend Deposu ↗'}</a>` : ''}
            </div>

            <div class="proj-hero-meta">
              <a class="author-inline" href="hakkimda.html"><img class="author-avatar-sm" src="${base}${site.author.photo}?v=${site.assetVersion}" alt="${esc(site.author.name)}" width="28" height="28">${esc(site.author.name)}</a>
              <span class="mono">${isEn ? 'Updated' : 'Güncelleme'}: <time datetime="${project.updated}">${esc(project.updated)}</time></span>
              <button type="button" class="proj-util-chip" data-bookmark-toggle data-url="${project.page}" data-title="${esc(project.name)}" data-type="${isEn ? 'Project' : 'Proje'}">${isEn ? '☆ Save' : '☆ Kaydet'}</button>
              <button type="button" class="proj-util-chip" data-copy-text="${esc(canonicalFull)}">${isEn ? 'Copy Link' : 'Linki Kopyala'}</button>
            </div>
          </div>

          <!-- Floating Glassmorphic Interactive Hero Preview Window -->
          <div class="proj-hero-right">
            <figure class="proj-stage-card" data-tilt data-lightbox-group="project-media">
              <div class="proj-stage-chrome">
                <div class="stage-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                <span class="proj-stage-host mono">${esc(liveHost)}</span>
                <button type="button" class="proj-stage-zoom" data-lightbox
                  data-lb-src="${base}${project.image}?v=${site.assetVersion}"
                  data-lb-alt="${esc(project.imageAlt)}"
                  data-lb-badge="${esc(project.categoryLabel || project.category)} · ${esc(project.version)}"
                  data-lb-title="${esc(project.name)}"
                  data-lb-desc="${esc(project.tagline)}"
                  data-lb-live="${esc(primaryActionUrl)}"
                  aria-label="${isEn ? `Expand ${project.name} artwork fullscreen` : `${project.name} görselini tam ekran büyüt`}"
                  title="${isEn ? 'Fullscreen preview' : 'Tam ekran büyüt'}">${iconExpand(14)}</button>
              </div>
              <div class="proj-stage-viewport">
                <img src="${base}${project.image}?v=${site.assetVersion}" alt="${esc(project.imageAlt)}" width="1200" height="675" fetchpriority="high">
              </div>
              <div class="proj-stage-foot">
                <div class="chips">${project.stack.slice(0, 4).map((s) => `<a class="chip" href="projects.html?q=${encodeURIComponent(s)}">${esc(s)}</a>`).join('')}</div>
              </div>
            </figure>
          </div>
        </div>

        <!-- 4-Tile Hardware-Grade Spec Bento Strip -->
        <div class="proj-kpi-strip" aria-label="${isEn ? 'Project specifications' : 'Proje teknik özeti'}">
          <div class="proj-kpi-tile" data-spotlight>
            <span class="mono proj-kpi-lbl">${isEn ? 'RELEASE & DATE' : 'SÜRÜM & TARİH'}</span>
            <strong>${esc(project.version)}</strong>
            <small class="mono">${esc(project.updated)}</small>
          </div>
          <div class="proj-kpi-tile" data-spotlight>
            <span class="mono proj-kpi-lbl">${isEn ? 'PRIMARY STACK' : 'BİRİNCİL YIĞIN'}</span>
            <strong>${esc(project.language)}</strong>
            <small>${esc(project.license)} ${isEn ? 'Open Source' : 'Açık Kaynak'}</small>
          </div>
          <div class="proj-kpi-tile" data-spotlight>
            <span class="mono proj-kpi-lbl">${isEn ? 'KEY METRIC' : 'ÖLÇÜLEBİLİR ÖLÇEK'}</span>
            <strong>${esc((project.metrics && project.metrics[0]) || project.version)}</strong>
            <small>${esc((project.metrics && project.metrics[1]) || project.status)}</small>
          </div>
          <div class="proj-kpi-tile" data-spotlight>
            <span class="mono proj-kpi-lbl">${isEn ? 'REPOSITORY' : 'KAYNAK DEPO'}</span>
            <strong class="mono">HaKING06/${esc(project.repoName)}</strong>
            <small><a class="text-link" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Inspect Source ↗' : 'Kodu İncele ↗'}</a></small>
          </div>
        </div>
      </div>
    </header>

    <!-- Sticky Glass Section Quick-Jump Bar -->
    <nav class="proj-jump-bar" aria-label="${isEn ? 'Project sections' : 'Proje bölümleri'}">
      <div class="wrap proj-jump-inner mobile-pill-scroll">
        ${tocItems.map((t, i) => `<a class="proj-jump-pill${i === 0 ? ' is-active' : ''}" href="#${t.id}">${esc(t.label)}</a>`).join('')}
      </div>
    </nav>

    <div class="wrap article-shell proj-shell-v2" style="--proj-tone:${tone};">
      <aside class="article-aside">
        <div class="toc-card sticky-launch-card">
          <div class="sticky-launch-head">
            <div>
              <span class="live-pill" style="font-size:0.7rem;">${esc(project.status || (isEn ? 'Live Service' : 'Canlı Servis Aktif'))}</span>
              <strong class="sticky-launch-title">${esc(project.name)} <span class="mono" style="font-size:0.75rem;color:var(--ink-muted);">${esc(project.version)}</span></strong>
            </div>
          </div>
          <div class="sticky-launch-btns">
            <a class="btn btn-accent btn-sm" style="width:100%;" href="${esc(primaryActionUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryActionLabel)}</a>
            ${project.secondaryLiveUrl ? `<a class="btn btn-forest btn-sm" style="width:100%;" href="${esc(project.secondaryLiveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.secondaryLiveLabel)} ↗</a>` : ''}
            <a class="btn btn-secondary btn-sm btn-icon social-btn-github" style="width:100%;" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${iconGitHub(14)}<span>${isEn ? 'GitHub Source ↗' : 'GitHub Kaynak Kodu ↗'}</span></a>
          </div>
          <div class="sticky-launch-mini">
            <button type="button" class="mini-util-btn" data-bookmark-toggle data-url="${project.page}" data-title="${esc(project.name)}" data-type="${isEn ? 'Project' : 'Proje'}">${isEn ? '☆ Save' : '☆ Kaydet'}</button>
            <button type="button" class="mini-util-btn" data-copy-text="${esc(canonicalFull)}">${isEn ? 'Copy Link' : 'Linki Kopyala'}</button>
          </div>
        </div>

        <nav class="toc-card" aria-label="${isEn ? 'On this page' : 'Sayfa içi gezinti'}">
          <div class="toc-title">${isEn ? 'On This Page' : 'Bu Proje Sayfasında'}</div>
          <ul class="toc-list">
            ${tocItems.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('')}
          </ul>
        </nav>

        <div class="toc-card">
          <div class="toc-title">${isEn ? 'Tech Stack (Click to Filter)' : 'Teknoloji Yığını (Filtrele)'}</div>
          <div class="chips">${project.stack.map((s) => `<a class="chip chip-interactive" href="projects.html?q=${encodeURIComponent(s)}">${esc(s)}</a>`).join('')}</div>
        </div>

        ${renderReadingControls(lang)}
      </aside>

      <article class="prose prose-wide">
        <h2 id="genel-bakis" style="margin-top:0;">${isEn ? 'Overview & Engineering Purpose' : 'Genel Bakış ve Kullanım Amacı'}</h2>
        <p>${esc(project.summary)}</p>

        <div class="proj-purpose-grid">
          <div class="proj-purpose-card" data-spotlight>
            <span class="tag tag-accent">${isEn ? 'WHAT IT SOLVES' : 'HANGİ İŞLER İÇİN KULLANILIR?'}</span>
            <p>${esc(project.useCase)}</p>
          </div>
          <div class="proj-purpose-card" data-spotlight>
            <span class="tag tag-forest">${isEn ? 'WHO IT IS FOR & DEPTH' : 'KİMLER İÇİN & SEVİYE'}</span>
            <p><strong>${isEn ? 'Tier:' : 'Seviye:'}</strong> ${esc(project.level)}</p>
            <p style="margin-top:6px;"><strong>${isEn ? 'Audience:' : 'Hedef Kitle:'}</strong> ${esc(project.audience)}</p>
          </div>
        </div>

        ${mediaGalleryHtml}

        ${
          project.slug === 'haking-ai' && !isEn
            ? `<div class="callout callout-forest"><span class="callout-title">v1.23.2 Güncellemesi — Prompt Modu &amp; Resmî Kaynaklı Çılgın Mod</span><p>HaKING AI artık AI uygulamalarını otomatik tanıyan <strong>Prompt Modu</strong>, resmî doküman taramalı <strong>Çılgın Mod</strong> ve Qt tabanlı <strong>Desktop v0.4.0</strong> indirmesiyle birlikte çalışıyor. <a class="text-link" href="haking-ai-prompt-modu.html">Prompt Modu incelemesini ve canlı karşılaştırıcıyı aç →</a></p></div>`
            : ''
        }

        ${
          project.whatsNew?.length
            ? `<h2 id="son-surum">${isEn ? `Latest Release Highlights (${project.version} · ${project.updated})` : `Son Sürüm Yenilikleri (${project.version} · ${project.updated})`}</h2>
              <div class="proj-release-cards">
                ${project.whatsNew
                  .map((w, idx) => {
                    const { head, body } = splitChangelogItem(w);
                    return `<div class="proj-release-item" data-spotlight>
                      <span class="proj-release-dot" aria-hidden="true"></span>
                      <div>
                        ${head ? `<div class="proj-release-head mono">${esc(head)}${idx === 0 ? ` <span class="tag tag-forest">${isEn ? 'LATEST' : 'SON'}</span>` : ''}</div>` : ''}
                        <p>${esc(body)}</p>
                      </div>
                    </div>`;
                  })
                  .join('')}
              </div>`
            : ''
        }

        <h2 id="ozellikler">${isEn ? 'Core Capabilities & Highlights' : 'Öne Çıkan Yetenekler'}</h2>
        <div class="proj-feature-bento">
          ${project.highlights
            .map((h, idx) => {
              const { head, body } = splitFeatureItem(h);
              return `<div class="proj-feature-card" data-spotlight>
                <span class="proj-feature-num mono">${String(idx + 1).padStart(2, '0')}</span>
                ${head ? `<h3>${esc(head)}</h3><p>${esc(body)}</p>` : `<p>${esc(body)}</p>`}
              </div>`;
            })
            .join('')}
        </div>

        <h2 id="mimari">${isEn ? 'System Architecture & Technical Decisions' : 'Mimari & Teknik Kararlar'}</h2>
        <div class="proj-arch-grid">
          ${project.architecture
            .map(
              (sec, idx) => `<div class="proj-arch-card" data-spotlight>
                <span class="mono proj-arch-layer">${isEn ? `ARCHITECTURE LAYER 0${idx + 1}` : `MİMARİ KATMAN 0${idx + 1}`}</span>
                <h3>${esc(sec.title)}</h3>
                <p>${esc(sec.body)}</p>
              </div>`
            )
            .join('')}
        </div>

        <h2 id="teknik-kimlik">${isEn ? 'Technical Identity & Specifications' : 'Teknik Künye ve Mühendislik Seviyesi'}</h2>
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>${isEn ? 'Specification' : 'Teknik Özellik'}</th><th>${isEn ? 'Details' : 'Değer'}</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>${isEn ? 'Version & Date' : 'Güncel Sürüm & Tarih'}</strong></td><td class="mono">${esc(project.version)} (${esc(project.updated)})</td></tr>
              <tr><td><strong>${isEn ? 'Release Status' : 'Yayın Durumu'}</strong></td><td><strong style="color:var(--forest);">${esc(project.status || (isEn ? 'Active · Live' : 'Aktif · Yayında'))}</strong></td></tr>
              <tr><td><strong>${isEn ? 'Engineering Tier' : 'Mühendislik Seviyesi'}</strong></td><td>${esc(project.level)}</td></tr>
              <tr><td><strong>${isEn ? 'Primary Language' : 'Birincil Teknoloji'}</strong></td><td>${esc(project.language)}</td></tr>
              <tr><td><strong>${isEn ? 'Technology Stack' : 'Teknoloji Yığını'}</strong></td><td>${esc(project.stack.join(' · '))}</td></tr>
              <tr><td><strong>${isEn ? 'License' : 'Açık Kaynak Lisansı'}</strong></td><td>${esc(project.license)}</td></tr>
              <tr><td><strong>${isEn ? 'GitHub Repository' : 'GitHub Deposu'}</strong></td><td><a href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.repoUrl)}</a></td></tr>
              ${project.backendRepoUrl ? `<tr><td><strong>${isEn ? 'Backend Repository' : 'Backend Deposu'}</strong></td><td><a href="${esc(project.backendRepoUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.backendRepoUrl)}</a></td></tr>` : ''}
              ${project.liveUrl ? `<tr><td><strong>${isEn ? 'Live Production URL' : 'Canlı Yayın Adresi'}</strong></td><td><a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.liveUrl)}</a></td></tr>` : ''}
            </tbody>
          </table>
        </div>

        <h2 id="sinirlar">${isEn ? 'Known Limits & Transparency' : 'Bilinen Sınırlar & Şeffaflık Notu'}</h2>
        <div class="callout callout-ochre">
          <span class="callout-title">${isEn ? 'Scope & Usage Boundaries' : 'Kapsam ve Kullanım Sınırları'}</span>
          <p>${esc(project.limitations)}</p>
        </div>

        ${
          project.faqs?.length
            ? `<h2 id="sss">${isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}</h2>
          <div class="faq-list">
            ${project.faqs.map((f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
          </div>`
            : ''
        }

        ${
          related.length
            ? `<h2 id="ilgili-yazilar">İlgili Teknik Yazılar ve Rehberler</h2>
          <div class="grid-2">
            ${related
              .map(
                (r) => `<article class="article-card" style="padding:18px;">
                  <span class="tag">${esc(r.kind || 'Rehber')}</span>
                  <h3 style="font-size:1.05rem;"><a href="${r.file}">${esc(r.title)}</a></h3>
                  <p style="font-size:0.86rem;">${esc(r.shortDesc)}</p>
                  <a class="text-link" href="${r.file}">İncele →</a>
                </article>`
              )
              .join('')}
          </div>`
            : ''
        }

        <!-- Cinematic Prev / Next Project Navigation Deck -->
        <nav class="proj-pager" aria-label="${isEn ? 'Explore adjacent projects' : 'Önceki ve sonraki projeler'}">
          <a class="proj-pager-card" href="${prevProj.page}" data-spotlight>
            <span class="mono proj-pager-dir">← ${isEn ? 'PREVIOUS PRODUCT' : 'ÖNCEKİ ÜRÜN'}</span>
            <strong>${esc(prevProj.name)} <small class="mono">${esc(prevProj.version)}</small></strong>
            <span>${esc(prevProj.categoryLabel || prevProj.category)}</span>
          </a>
          <a class="proj-pager-card is-next" href="${nextProj.page}" data-spotlight>
            <span class="mono proj-pager-dir">${isEn ? 'NEXT PRODUCT' : 'SONRAKİ ÜRÜN'} →</span>
            <strong>${esc(nextProj.name)} <small class="mono">${esc(nextProj.version)}</small></strong>
            <span>${esc(nextProj.categoryLabel || nextProj.category)}</span>
          </a>
        </nav>

        ${
          otherProjects.length
            ? `<section style="margin-top:34px;">
                <h2 style="margin-top:0;">${isEn ? 'More in This Domain' : 'Aynı Kategorideki Diğer Projeler'}</h2>
                <div class="grid-3" style="margin-top:16px;">
                  ${otherProjects
                    .map(
                      (op) => `<article class="article-card" style="padding:16px;" data-spotlight>
                        <span class="tag">${esc(op.version)}</span>
                        <h3 style="font-size:1.02rem;"><a href="${op.page}">${esc(op.name)}</a></h3>
                        <p style="font-size:0.84rem;">${esc(op.tagline)}</p>
                        <a class="text-link" href="${op.page}" style="margin-top:auto;">${isEn ? 'Inspect product →' : 'Projeyi incele →'}</a>
                      </article>`
                    )
                    .join('')}
                </div>
              </section>`
            : ''
        }

        ${renderAuthorBox(lang)}
      </article>
    </div>
  `;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: project.name,
      softwareVersion: project.version,
      dateModified: project.updated,
      applicationCategory: project.categoryLabel || project.category,
      operatingSystem:
        project.slug === 'ritavo'
          ? 'Windows 10, Windows 11 (x64)'
          : project.slug === 'ai-desktop'
            ? 'Windows, macOS, Linux'
            : 'Web',
      url: project.liveUrl || canonicalFull,
      downloadUrl: project.liveUrl || project.repoUrl,
      image: `${site.domain}/${project.image}`,
      description: project.summary,
      featureList: project.highlights,
      author: { '@id': `${site.domain}/#person` },
      publisher: { '@id': `${site.domain}/#organization` },
      offers: { '@type': 'Offer', price: '0', priceCurrency: isEn ? 'USD' : 'TRY' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: `${project.name} ${isEn ? 'Source Code' : 'Kaynak Kodu'}`,
      codeRepository: project.repoUrl,
      programmingLanguage: project.language,
      version: project.version,
      license: project.license === 'GPL-3.0' ? 'https://www.gnu.org/licenses/gpl-3.0.html' : 'https://opensource.org/licenses/MIT',
      author: { '@id': `${site.domain}/#person` },
    },
  ];
  if (project.faqs?.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: project.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return renderLayout({
    lang,
    title: isEn
      ? `${project.name} (${project.version}) — Architecture, Features & Live App | Halit Gunes`
      : `${project.name} (${project.version}) — Özellikler, Mimari & Canlı Erişim | Halit Güneş`,
    description: isEn
      ? `${project.name} ${project.version}: ${project.tagline} Architecture, tech stack, release highlights, and MIT open-source repository.`
      : `${project.name} ${project.version}: ${project.tagline} Kullanım amacı, teknoloji yığını, son sürüm yenilikleri ve GitHub kaynak kodu.`,
    keywords: `${project.name}, ${project.version}, Halit Gunes, Halit Güneş, HaKING, ${project.stack.join(', ')}, ${project.categoryLabel || project.category}`,
    canonicalPath: isEn ? `en/${project.page}` : project.page,
    trPath: project.page,
    enPath: `en/${project.page}`,
    activeNav: 'projects',
    ogImage: project.image,
    ogImageAlt: project.imageAlt,
    breadcrumbs,
    mobileStickyBar,
    bodyHtml,
    schemas,
  });
}
