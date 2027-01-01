import { SITE } from '../data/site.mjs';
import { PROJECTS, PROJECT_CATEGORIES, PROJECT_LEVELS, LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { renderLayout, renderBreadcrumbs, renderAuthorBox, renderReadingControls, esc } from './layout.mjs';
import { renderProjectCard } from './home.mjs';
import { iconGitHub, iconExpand } from './icons.mjs';

export function renderProjectsCatalog() {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: `Açık Kaynak Projeler (${PROJECTS.length})` },
  ];

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> PUBLIC GITHUB PORTFOLYOSU · ${PROJECTS.length} AKTİF ÜRÜN · ${LIVE_SERVICES_COUNT} CANLI SERVİS</div>
        <h1>Halit Güneş Açık Kaynak Projeleri ve Canlı Web Servisleri.</h1>
        <p class="lead"><strong>github.com/HaKING06</strong> altında aktif geliştirilen, son sürümleri doğrulanan ve canlı <code>*.haking.tr</code> adresleriyle yayında olan <strong>${PROJECTS.length} büyük yazılım ürünü</strong>. Her projenin hangi teknolojiyle yazıldığını, mühendislik seviyesini ve ne amaçla kullanıldığını inceleyebilirsiniz.</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="filter-bar">
        <div class="filter-pills mobile-pill-scroll" role="group" aria-label="Kategori filtresi">
          ${PROJECT_CATEGORIES.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-project-filter data-filter="${esc(c.id)}">${esc(c.label)}${i === 0 ? ` (${PROJECTS.length})` : ''}</button>`).join('')}
        </div>
        <div class="filter-controls-right">
          <select id="project-level-filter" class="filter-select" aria-label="Mühendislik seviyesi filtresi">
            ${PROJECT_LEVELS.map((lv) => `<option value="${esc(lv.id)}">${esc(lv.label)}</option>`).join('')}
          </select>
          <select id="project-sort" class="filter-select" aria-label="Proje sıralaması">
            <option value="featured">Sırala: Öne Çıkanlar</option>
            <option value="newest">Sırala: En Yeni Güncelleme</option>
            <option value="name">Sırala: Ada Göre (A–Z)</option>
          </select>
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <label for="project-search" class="sr-only">Projelerde ara</label>
            <input id="project-search" type="search" placeholder="Proje, teknoloji veya amaç ara (ör. Three.js, Workers, AES, CS2)...">
          </div>
        </div>
      </div>

      <div class="filter-status-row">
        <p class="mono" id="project-count" style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${PROJECTS.length} proje</p>
        <button type="button" class="btn btn-secondary btn-sm" id="project-filter-reset" hidden>Filtreyi Sıfırla ✕</button>
      </div>

      <div class="project-grid" id="project-grid-root">
        ${PROJECTS.map(renderProjectCard).join('')}
      </div>
      <p id="project-empty" hidden style="text-align:center;padding:36px;color:var(--ink-muted);">Aramanızla eşleşen proje bulunamadı. Farklı bir anahtar kelime, seviye veya kategori deneyin.</p>
    </section>

    <section class="section wrap" id="karsilastir" aria-labelledby="compare-heading">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">ETKİLEŞİMLİ MİMARİ KARŞILAŞTIRICI</div>
          <h2 id="compare-heading">İki HaKING ürününü yan yana karşılaştırın.</h2>
          <p>İstediğiniz iki açık kaynak ürünü seçin; sürüm, mühendislik seviyesi, teknoloji yığını ve kullanım amacını anlık olarak kıyaslayın.</p>
        </div>
      </div>
      <div class="compare-shell" data-project-compare>
        <div class="compare-selectors">
          <div class="compare-select-box">
            <label for="compare-select-a" class="mono">ÜRÜN A</label>
            <select id="compare-select-a" class="filter-select" data-compare-a>
              ${PROJECTS.map((p, idx) => `<option value="${esc(p.slug)}"${idx === 0 ? ' selected' : ''}>${esc(p.name)} (${esc(p.version)})</option>`).join('')}
            </select>
          </div>
          <button type="button" class="btn btn-secondary btn-sm compare-swap-btn" data-compare-swap aria-label="Ürünleri yer değiştir">⇄ Değiştir</button>
          <div class="compare-select-box">
            <label for="compare-select-b" class="mono">ÜRÜN B</label>
            <select id="compare-select-b" class="filter-select" data-compare-b>
              ${PROJECTS.map((p, idx) => `<option value="${esc(p.slug)}"${idx === 1 ? ' selected' : ''}>${esc(p.name)} (${esc(p.version)})</option>`).join('')}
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
            <div class="eyebrow">KARŞILAŞTIRMALI MÜHENDİSLİK MATRİSİ</div>
            <h2>Hangi HaKING ürünü hangi iş için geliştirildi?</h2>
            <p>Tüm ${PROJECTS.length} açık kaynak ürünün güncel sürümü, mühendislik seviyesi, birincil teknolojisi, kullanım amacı ve canlı erişim tablosu.</p>
          </div>
          <a class="btn btn-secondary" href="github.html">GitHub Depo Tablosu →</a>
        </div>

        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Proje</th>
                <th>Sürüm</th>
                <th>Seviye &amp; Teknoloji</th>
                <th>Hangi İşler İçin Kullanılır?</th>
                <th>Erişim</th>
              </tr>
            </thead>
            <tbody>
              ${PROJECTS.map(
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
                    ${p.liveUrl ? `<a class="text-link" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı ↗</a><br>` : ''}
                    <a class="text-link" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem;color:var(--ink-muted);">GitHub ↗</a>
                  </td>
                </tr>`
              ).join('')}
            </tbody>
          </table>
        </div>

        <div class="prose prose-wide" style="margin-top:34px;">
          <h2>Mühendislik ve şeffaflık standartlarımız</h2>
          <p>HaKING ekosistemindeki her ürün, yayına alınmadan önce üç temel sorudan geçer: <strong>Kullanıcıdan gereksiz veri isteniyor mu?</strong>, <strong>hata ve sınır durumları açıkça yönetiliyor mu?</strong> ve <strong>kaynak kodu şeffaf biçimde incelenebilir mi?</strong></p>
          <p>Ritavo, TUVAL, SPREAD, CS2 Studio, VECTRA Gen-2, VOD Studio, CSELL, CopyHex, NotMatik, QR Scanner, ÇevirmenX ve TradeCalc gibi araçlar mümkün olan en yüksek oranda yerel (C++20 / Local-First / client-side) veya Cloudflare Edge/D1 üzerinde çalışır; böylece kullanıcılar hesap açmadan, beklemeden ve verilerini üçüncü taraf bulutlara hapsetmeden sonuç alır. Sunucu gerektiren HaKING AI, HaKING Forum, Haking Chat ve UTRZONE projelerinde ise ön yüz, API ve güvenlik sınırları kesin biçimde ayrıştırılır.</p>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `Açık Kaynak Projeler (${PROJECTS.length} Aktif Ürün) | Halit Güneş — HaKING`,
    description:
      `Halit Güneş tarafından geliştirilen ${PROJECTS.length} açık kaynak proje: Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok), SPREAD v14.3.1 (12 strateji · /cashout), TO by HaKING v0.6.1, HaKING AI v1.23.2, HaKING Forum v0.17.2 ve daha fazlası.`,
    keywords:
      'Halit Güneş projeler, HaKING açık kaynak, Ritavo C++20, TUVAL v21.0 web studio, HaKING AI, SPREAD v14.3.1 CS2, CS2 Studio v0.20.0, TO by HaKING, HaKING Forum, VECTRA Gen-2, VOD Studio Kick, CSELL, Haking Chat, UTRZONE, COSMIC, CopyHex, NotMatik',
    canonicalPath: 'projects.html',
    activeNav: 'projects',
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `Halit Güneş — HaKING Açık Kaynak Projeler Kataloğu (${PROJECTS.length} Ürün)`,
        url: `${SITE.domain}/projects.html`,
        inLanguage: 'tr-TR',
        author: { '@id': `${SITE.domain}/#person` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: PROJECTS.length,
          itemListElement: PROJECTS.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.name} (${p.version})`,
            url: `${SITE.domain}/${p.page}`,
          })),
        },
      },
    ],
  });
}

export function renderProjectDetail(project, allArticles) {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: 'Projeler', href: 'projects.html' },
    { name: project.name },
  ];

  const related = (project.relatedArticles || [])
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

  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug && p.category === project.category).slice(0, 3);

  const tocItems = [
    { id: 'genel-bakis', label: 'Genel Bakış & Kullanım Amacı' },
    ...(project.whatsNew?.length ? [{ id: 'son-surum', label: `Son Sürüm Yenilikleri (${project.version})` }] : []),
    { id: 'ozellikler', label: 'Öne Çıkan Yetenekler' },
    { id: 'mimari', label: 'Mimari & Teknik Kararlar' },
    { id: 'teknik-kimlik', label: 'Teknik Künye & Seviye' },
    { id: 'sinirlar', label: 'Bilinen Sınırlar & Şeffaflık' },
    ...(project.faqs?.length ? [{ id: 'sss', label: 'Sıkça Sorulan Sorular' }] : []),
    ...(related.length ? [{ id: 'ilgili-yazilar', label: 'İlgili Teknik Yazılar' }] : []),
  ];

  const primaryActionUrl = project.liveUrl || project.repoUrl;
  const primaryActionLabel = project.downloadLabel
    ? `${project.downloadLabel} ↗`
    : project.liveUrl
      ? 'Canlı Siteye Git ↗'
      : "GitHub'da İncele ↗";

  const mobileStickyBar = `<div class="mobile-sticky-bar" id="mobile-sticky-bar" aria-label="Hızlı proje erişimi" hidden>
    <div class="mobile-sticky-info">
      <strong>${esc(project.name)}</strong>
      <span class="mono">${esc(project.version)} · ${esc(project.status || 'Yayında')}</span>
    </div>
    <div class="mobile-sticky-actions">
      <a class="btn btn-accent btn-sm" href="${esc(primaryActionUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryActionLabel)}</a>
      <a class="btn btn-secondary btn-sm" href="#icerik" aria-label="Yukarı çık">↑</a>
    </div>
  </div>`;

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow">
          <span class="tag tag-accent">${esc(project.category)}</span>
          <span class="tag tag-forest">${esc(project.version)}</span>
          <span class="tag tag-ochre">${esc(project.level)}</span>
          <span>${esc(project.license)} AÇIK KAYNAK</span>
        </div>
        <h1>${esc(project.name)}</h1>
        <p class="lead">${esc(project.tagline)}</p>
        ${
          project.metrics?.length
            ? `<div class="spec-pills-row" style="margin-top:16px;">${project.metrics.map((m) => `<span class="spec-pill mono">${esc(m)}</span>`).join('')}</div>`
            : ''
        }
        <div class="actions" style="margin-top:22px;">
          ${project.liveUrl ? `<a class="btn btn-accent btn-magnetic" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryActionLabel)}</a>` : ''}
          ${project.secondaryLiveUrl ? `<a class="btn btn-forest" href="${esc(project.secondaryLiveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.secondaryLiveLabel)} ↗</a>` : ''}
          <a class="btn btn-secondary btn-icon social-btn-github" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${iconGitHub(15)}<span>GitHub Kaynak Kodu ↗</span></a>
          ${project.backendRepoUrl ? `<a class="btn btn-secondary" href="${esc(project.backendRepoUrl)}" target="_blank" rel="noopener noreferrer">Backend Deposu ↗</a>` : ''}
          <button type="button" class="btn btn-secondary btn-sm" data-bookmark-toggle data-url="${project.page}" data-title="${esc(project.name)}" data-type="Proje">☆ Okuma listesine ekle</button>
        </div>
        <div class="article-meta-bar">
          <a class="author-inline" href="hakkimda.html"><img class="author-avatar-sm" src="${SITE.author.photo}?v=${SITE.assetVersion}" alt="${esc(SITE.author.name)}" width="28" height="28">${esc(SITE.author.name)}</a>
          <span>Son güncelleme: <time datetime="${project.updated}">${esc(project.updated)}</time></span>
          <span>Dil: <strong>${esc(project.language)}</strong></span>
          <span>Depo: <code>HaKING06/${esc(project.repoName)}</code></span>
          <span>Durum: <strong style="color:var(--forest);">${esc(project.status || 'Aktif')}</strong></span>
        </div>
      </div>
    </header>

    <div class="wrap article-shell">
      <aside class="article-aside">
        <div class="toc-card sticky-launch-card">
          <div class="sticky-launch-head">
            <div>
              <span class="live-pill" style="font-size:0.7rem;">${esc(project.status || 'Canlı Servis Aktif')}</span>
              <strong class="sticky-launch-title">${esc(project.name)} <span class="mono" style="font-size:0.75rem;color:var(--ink-muted);">${esc(project.version)}</span></strong>
            </div>
          </div>
          <div class="sticky-launch-btns">
            <a class="btn btn-accent btn-sm" style="width:100%;" href="${esc(primaryActionUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryActionLabel)}</a>
            ${project.secondaryLiveUrl ? `<a class="btn btn-forest btn-sm" style="width:100%;" href="${esc(project.secondaryLiveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.secondaryLiveLabel)} ↗</a>` : ''}
            <a class="btn btn-secondary btn-sm btn-icon social-btn-github" style="width:100%;" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${iconGitHub(14)}<span>GitHub Kaynak Kodu ↗</span></a>
          </div>
          <div class="sticky-launch-mini">
            <button type="button" class="mini-util-btn" data-bookmark-toggle data-url="${project.page}" data-title="${esc(project.name)}" data-type="Proje">☆ Kaydet</button>
            <button type="button" class="mini-util-btn" data-copy-text="${SITE.domain}/${project.page}">Linki Kopyala</button>
          </div>
        </div>

        <nav class="toc-card" aria-label="Sayfa içi gezinti">
          <div class="toc-title">Bu Proje Sayfasında</div>
          <ul class="toc-list">
            ${tocItems.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('')}
          </ul>
        </nav>

        <div class="toc-card">
          <div class="toc-title">Teknoloji Yığını</div>
          <div class="chips">${project.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
        </div>

        ${renderReadingControls()}
      </aside>

      <article class="prose prose-wide">
        <details class="mobile-toc">
          <summary>İçindekiler</summary>
          <ul class="toc-list">${tocItems.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('')}</ul>
        </details>

        <figure class="detail-hero-figure" style="margin:0 0 28px;" data-lightbox-group="project-media">
          <div class="poster-media-wrap">
            <img src="${project.image}?v=${SITE.assetVersion}" alt="${esc(project.imageAlt)}" width="1200" height="675" style="border-radius:var(--radius-md);border:1px solid var(--border);box-shadow:var(--shadow-sm);">
            <button type="button" class="poster-zoom-btn" data-lightbox
              data-lb-src="${project.image}?v=${SITE.assetVersion}"
              data-lb-alt="${esc(project.imageAlt)}"
              data-lb-badge="${esc(project.category)} · ${esc(project.version)}"
              data-lb-title="${esc(project.name)}"
              data-lb-desc="${esc(project.tagline)}"
              data-lb-live="${esc(project.liveUrl || project.repoUrl)}"
              aria-label="${esc(project.name)} görselini tam ekran büyüt"
              title="Tam ekran büyüt">${iconExpand(14)}</button>
          </div>
          <figcaption style="margin-top:8px;font-size:0.84rem;color:var(--ink-muted);">${esc(project.name)} (${esc(project.version)}) — ${esc(SITE.author.name)} tarafından geliştirilen açık kaynak ürün vitrini.</figcaption>
        </figure>

        <h2 id="genel-bakis">Genel Bakış ve Kullanım Amacı</h2>
        <p>${esc(project.summary)}</p>

        <div class="grid-2" style="margin:22px 0;">
          <div class="panel" style="padding:20px;">
            <span class="tag tag-accent">HANGİ İŞLER İÇİN KULLANILIR?</span>
            <p style="margin:10px 0 0;font-size:0.93rem;">${esc(project.useCase)}</p>
          </div>
          <div class="panel" style="padding:20px;">
            <span class="tag tag-forest">KİMLER İÇİN &amp; SEVİYE</span>
            <p style="margin:10px 0 6px;font-size:0.93rem;"><strong>Seviye:</strong> ${esc(project.level)}</p>
            <p style="margin:0;font-size:0.9rem;"><strong>Hedef Kitle:</strong> ${esc(project.audience)}</p>
          </div>
        </div>

        ${
          project.slug === 'ritavo'
            ? `<div class="poster-mini-strip" style="margin:22px 0;">
                <figure><img src="assets/images/posters/ritavo-clicker.webp?v=${SITE.assetVersion}" alt="Ritavo v1.4.0 Windows otomatik tıklayıcı 1 ms-60 sn ve 256 nokta Türkçe koyu arayüzü" width="1200" height="675" loading="lazy"><figcaption>Otomatik Tıklayıcı — 1 ms–60 sn &amp; 256 Sabit Nokta</figcaption></figure>
                <figure><img src="assets/images/posters/ritavo-macro.webp?v=${SITE.assetVersion}" alt="Ritavo v1.4.0 F7 fare makro kaydedici ve 0.25x-4x oynatma zaman çizelgesi Türkçe arayüzü" width="1200" height="675" loading="lazy"><figcaption>F7 Fare Makro Kaydedici — 0,25×–4× Oynatma &amp; Sıfır Tuş Kaydı</figcaption></figure>
                <figure><img src="assets/images/posters/ritavo-settings.webp?v=${SITE.assetVersion}" alt="Ritavo v1.4.0 kısayollar, zamanlayıcı ve taşınabilir .ritavo profil ayarları Türkçe arayüzü" width="1200" height="675" loading="lazy"><figcaption>Kısayollar (F9 / Esc), Zamanlayıcılar &amp; .ritavo Profilleri</figcaption></figure>
              </div>`
            : project.slug === 'to-converter'
            ? `<div class="poster-mini-strip" style="margin:22px 0;">
                <figure><img src="assets/images/posters/to-remove-bg.webp?v=${SITE.assetVersion}" alt="TO by HaKING MODNet FP16 ONNX fotoğraf arka plan kaldırma afişi" width="1200" height="675" loading="lazy"><figcaption>Web Worker MODNet FP16 &amp; Fırça Maske Editörü</figcaption></figure>
                <figure><img src="assets/images/posters/to-pdf-studio.webp?v=${SITE.assetVersion}" alt="TO by HaKING tarayıcı içi görsel PDF oluşturma stüdyosu afişi" width="1200" height="675" loading="lazy"><figcaption>Sıfırdan Görsel PDF Stüdyosu &amp; Belge Dönüştürücü</figcaption></figure>
                <figure><img src="assets/images/posters/to-media-data.webp?v=${SITE.assetVersion}" alt="TO by HaKING medya, tablo ve arşiv araçları afişi" width="1200" height="675" loading="lazy"><figcaption>Medya (MP4/FLAC/GIF), Excel/JSON &amp; ZIP/TAR.GZ</figcaption></figure>
              </div>`
            : project.slug === 'cs2studio'
              ? `<div class="poster-mini-strip" style="margin:22px 0;">
                  <figure><img src="assets/images/posters/cs2-spray-arena-v3.webp?v=${SITE.assetVersion}" alt="CS2 Studio v0.20.0 3D Nişangâh ve Sprey Arenası v3.0 Pro Taktik Poligon ve Dust2 afişi" width="1200" height="675" loading="lazy"><figcaption>3D Spray Arena v3.0 — Pro Taktik Poligon, PBR Hedef &amp; 28 CC0 Ses</figcaption></figure>
                  <figure><img src="assets/images/posters/cs2-map-veto-2027.webp?v=${SITE.assetVersion}" alt="CS2 Studio v0.20.0 Premier Harita Veto ve Active Duty 2027 Simülatörü afişi" width="1200" height="675" loading="lazy"><figcaption>Premier Map Veto 2027 (Active Duty 7 Harita · BO3/BO5)</figcaption></figure>
                  <figure><img src="assets/images/posters/cs2-grenades-2027.webp?v=${SITE.assetVersion}" alt="CS2 Studio v0.20.0 35 Active Duty 2027 Smoke ve Utility Lineup kapağı" width="1200" height="675" loading="lazy"><figcaption>35 Active Duty 2027 Smoke/Utility Lineup &amp; 1-Tık prac.cfg</figcaption></figure>
                </div>`
              : ''
        }

        ${
          project.slug === 'haking-ai'
            ? `<div class="callout callout-forest"><span class="callout-title">v1.23.2 Güncellemesi — Prompt Modu &amp; Resmî Kaynaklı Çılgın Mod</span><p>HaKING AI artık AI uygulamalarını otomatik tanıyan <strong>Prompt Modu</strong>, resmî doküman taramalı <strong>Çılgın Mod</strong> ve Qt tabanlı <strong>Desktop v0.4.0</strong> indirmesiyle birlikte çalışıyor. <a class="text-link" href="haking-ai-prompt-modu.html">Prompt Modu incelemesini ve canlı karşılaştırıcıyı aç →</a></p></div>`
            : ''
        }

        ${
          project.whatsNew?.length
            ? `<h2 id="son-surum">Son Sürüm Yenilikleri (${esc(project.version)} · ${esc(project.updated)})</h2>
              <div class="callout callout-forest" style="margin-top:12px;">
                <span class="callout-title">GÜNCEL SÜRÜM DEĞİŞİKLİK ÖZETİ</span>
                <ul style="margin:8px 0 0;">
                  ${project.whatsNew.map((w) => `<li>${esc(w)}</li>`).join('')}
                </ul>
              </div>`
            : ''
        }

        <h2 id="ozellikler">Öne Çıkan Yetenekler</h2>
        <ul>
          ${project.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
        </ul>

        <h2 id="mimari">Mimari &amp; Teknik Kararlar</h2>
        ${project.architecture
          .map(
            (sec) => `<h3>${esc(sec.title)}</h3>
          <p>${esc(sec.body)}</p>`
          )
          .join('')}

        <h2 id="teknik-kimlik">Teknik Künye ve Mühendislik Seviyesi</h2>
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>Teknik Özellik</th><th>Değer</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Güncel Sürüm &amp; Tarih</strong></td><td class="mono">${esc(project.version)} (${esc(project.updated)})</td></tr>
              <tr><td><strong>Yayın Durumu</strong></td><td><strong style="color:var(--forest);">${esc(project.status || 'Aktif · Yayında')}</strong></td></tr>
              <tr><td><strong>Mühendislik Seviyesi</strong></td><td>${esc(project.level)}</td></tr>
              <tr><td><strong>Birincil Teknoloji</strong></td><td>${esc(project.language)}</td></tr>
              <tr><td><strong>Teknoloji Yığını</strong></td><td>${esc(project.stack.join(' · '))}</td></tr>
              <tr><td><strong>Açık Kaynak Lisansı</strong></td><td>${esc(project.license)}</td></tr>
              <tr><td><strong>GitHub Deposu</strong></td><td><a href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.repoUrl)}</a></td></tr>
              ${project.backendRepoUrl ? `<tr><td><strong>Backend Deposu</strong></td><td><a href="${esc(project.backendRepoUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.backendRepoUrl)}</a></td></tr>` : ''}
              ${project.liveUrl ? `<tr><td><strong>Canlı Yayın Adresi</strong></td><td><a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.liveUrl)}</a></td></tr>` : ''}
            </tbody>
          </table>
        </div>

        <h2 id="sinirlar">Bilinen Sınırlar &amp; Şeffaflık Notu</h2>
        <div class="callout callout-ochre">
          <span class="callout-title">Kapsam ve Kullanım Sınırları</span>
          <p>${esc(project.limitations)}</p>
        </div>

        ${
          project.faqs?.length
            ? `<h2 id="sss">Sıkça Sorulan Sorular</h2>
          <div class="faq-list">
            ${project.faqs
              .map(
                (f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
              )
              .join('')}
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

        ${
          otherProjects.length
            ? `<section style="margin-top:38px;">
                <h2 style="margin-top:0;">Aynı Kategorideki Diğer Projeler</h2>
                <div class="grid-3" style="margin-top:16px;">
                  ${otherProjects
                    .map(
                      (op) => `<article class="article-card" style="padding:16px;">
                        <span class="tag">${esc(op.version)}</span>
                        <h3 style="font-size:1.02rem;"><a href="${op.page}">${esc(op.name)}</a></h3>
                        <p style="font-size:0.84rem;">${esc(op.tagline)}</p>
                        <a class="text-link" href="${op.page}" style="margin-top:auto;">Projeyi incele →</a>
                      </article>`
                    )
                    .join('')}
                </div>
              </section>`
            : ''
        }

        ${renderAuthorBox()}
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
      applicationCategory: project.category,
      operatingSystem: project.slug === 'ai-desktop' ? 'Windows, macOS, Linux' : 'Web',
      url: project.liveUrl || `${SITE.domain}/${project.page}`,
      downloadUrl: project.liveUrl || project.repoUrl,
      image: `${SITE.domain}/${project.image}`,
      description: project.summary,
      featureList: project.highlights,
      author: { '@id': `${SITE.domain}/#person` },
      publisher: { '@id': `${SITE.domain}/#organization` },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: `${project.name} Kaynak Kodu`,
      codeRepository: project.repoUrl,
      programmingLanguage: project.language,
      version: project.version,
      license: project.license === 'GPL-3.0' ? 'https://www.gnu.org/licenses/gpl-3.0.html' : 'https://opensource.org/licenses/MIT',
      author: { '@id': `${SITE.domain}/#person` },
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
    title: `${project.name} (${project.version}) — Özellikler, Mimari & Canlı Erişim | Halit Güneş`,
    description: `${project.name} ${project.version}: ${project.tagline} Kullanım amacı, teknoloji yığını, son sürüm yenilikleri ve GitHub kaynak kodu.`,
    keywords: `${project.name}, ${project.version}, Halit Güneş, HaKING, ${project.stack.join(', ')}, ${project.category}`,
    canonicalPath: project.page,
    activeNav: 'projects',
    ogImage: project.image,
    ogImageAlt: project.imageAlt,
    breadcrumbs,
    showReadingBar: true,
    mobileStickyBar,
    bodyHtml,
    schemas,
  });
}
