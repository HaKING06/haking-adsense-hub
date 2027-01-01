import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects, getCategories, getLevels, t3 } from '../data/en.mjs';
import { renderLayout, renderBreadcrumbs, renderAuthorBox, renderReadingControls, esc } from './layout.mjs';
import { renderProjectCard } from './home.mjs';
import { iconGitHub, iconExpand, iconBionluk } from './icons.mjs';

const CAT_TONE = {
  'Masaüstü & Sistem': '#2dd4bf',
  'Yapay Zekâ': '#ef6f48',
  'Tasarım & Web': '#3dd19b',
  'CS2 Ekonomi & Oyun': '#f2b94b',
  'Tarayıcı Eklentileri': '#5eb8e5',
  'Eğitim & Topluluk': '#e2a878',
};

export function renderProjectsCatalog(lang = 'tr') {
  const isSub = lang === 'en' || lang === 'ar';
  const prefix = isSub ? `${lang}/` : '';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const cats = getCategories(lang);
  const levels = getLevels(lang);

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, `Açık Kaynak Projeler (${projects.length})`, `Open-Source Projects (${projects.length})`, `المشاريع المفتوحة (${projects.length})`) },
  ];

  const bodyHtml = `
    <header class="page-intro catalog-hero-v2">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${t3(
          lang,
          `PUBLIC GITHUB PORTFOLYOSU · ${projects.length} AKTİF ÜRÜN · ${LIVE_SERVICES_COUNT} CANLI SERVİS`,
          `PUBLIC GITHUB PORTFOLIO · ${projects.length} ACTIVE PRODUCTS · ${LIVE_SERVICES_COUNT} LIVE SERVICES`,
          `محفظة GITHUB المفتوحة · ${projects.length} منتجاً نشطاً · ${LIVE_SERVICES_COUNT} خدمة حية`
        )}</div>
        <h1>${t3(lang, 'Halit Güneş Açık Kaynak Projeleri ve Canlı Web Servisleri.', 'Halit Gunes Open-Source Products &amp; Live Services.', 'مشاريع خالط غونيش مفتوحة المصدر والخدمات الحية.')}</h1>
        <p class="lead">${t3(
          lang,
          `<strong>github.com/HaKING06</strong> altında aktif geliştirilen, son sürümleri doğrulanan ve canlı <code>*.haking.tr</code> adresleriyle yayında olan <strong>${projects.length} büyük yazılım ürünü</strong>. Kategoriye, mühendislik seviyesine veya teknolojiye göre süzün, iki ürünü yan yana karşılaştırın.`,
          `<strong>${projects.length} production-grade open-source products</strong> actively maintained under <strong>github.com/HaKING06</strong> and live across <code>*.haking.tr</code>. Filter by category, engineering depth, or technology stack — or compare any two products side by side.`,
          `<strong>${projects.length} منتجاً برمجياً مفتوح المصدر</strong> قيد التطوير المستمر تحت <strong>github.com/HaKING06</strong> ويعمل مباشرة على <code>*.haking.tr</code>. صفّ المشاريع حسب المجال أو التقنية أو قارن أي منتجين جنباً إلى جنب.`
        )}</p>
        <div class="catalog-kpi-pills">
          <div class="catalog-kpi"><strong class="mono">${projects.length}</strong><span>${t3(lang, 'Aktif Ürün', 'Active Products', 'منتج نشط')}</span></div>
          <div class="catalog-kpi"><strong class="mono">${LIVE_SERVICES_COUNT}</strong><span>${t3(lang, 'Canlı *.haking.tr', 'Live *.haking.tr', 'خدمة حية')}</span></div>
          <div class="catalog-kpi"><strong class="mono">6</strong><span>${t3(lang, 'Mühendislik Alanı', 'Engineering Domains', 'مجالات هندسية')}</span></div>
          <div class="catalog-kpi"><strong class="mono">MIT</strong><span>${t3(lang, 'Açık Kaynak Kod', 'Auditable Source', 'كود مفتوح المصدر')}</span></div>
        </div>
        <div class="actions" style="margin-top:20px;">
          <button type="button" class="btn btn-accent btn-sm btn-magnetic" data-open-order>${t3(lang, '⚡ Benzer Özel Proje Sipariş Et', '⚡ Commission a Similar Project', '⚡ اطلب مشروعاً مخصصاً مشابهاً')}</button>
          <a class="btn btn-secondary btn-sm" href="#karsilastir">${t3(lang, 'İki Ürünü Karşılaştır ↓', 'Compare Two Products ↓', 'قارن منتجين ↓')}</a>
        </div>
      </div>
    </header>

    <section class="section wrap">
      <div class="filter-bar">
        <div class="filter-pills mobile-pill-scroll" role="group" aria-label="${t3(lang, 'Kategori filtresi', 'Category filter', 'تصفية حسب الفئة')}">
          ${cats.map((c, i) => `<button type="button" class="filter-pill${i === 0 ? ' is-active' : ''}" data-project-filter data-filter="${esc(c.id)}">${esc(c.label)}${i === 0 ? ` (${projects.length})` : ''}</button>`).join('')}
        </div>
        <div class="filter-controls-right">
          <select id="project-level-filter" class="filter-select" aria-label="${t3(lang, 'Mühendislik seviyesi filtresi', 'Engineering level filter', 'تصفية حسب المستوى')}">
            ${levels.map((lv) => `<option value="${esc(lv.id)}">${esc(lv.label)}</option>`).join('')}
          </select>
          <select id="project-sort" class="filter-select" aria-label="${t3(lang, 'Proje sıralaması', 'Sort projects', 'ترتيب المشاريع')}">
            <option value="featured">${t3(lang, 'Sırala: Öne Çıkanlar', 'Sort: Featured', 'الترتيب: الأبرز')}</option>
            <option value="newest">${t3(lang, 'Sırala: En Yeni Güncelleme', 'Sort: Latest Update', 'الترتيب: الأحدث')}</option>
            <option value="name">${t3(lang, 'Sırala: Ada Göre (A–Z)', 'Sort: Name (A–Z)', 'الترتيب: الاسم')}</option>
          </select>
          <div class="search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <label for="project-search" class="sr-only">${t3(lang, 'Projelerde ara', 'Search projects', 'ابحث في المشاريع')}</label>
            <input id="project-search" type="search" placeholder="${t3(lang, 'Proje, teknoloji veya amaç ara (ör. C++20, Three.js, Workers)...', 'Search product, tech or use case (e.g. C++20, Three.js, Workers)...', 'ابحث عن منتج أو تقنية (C++20 أو Three.js أو Workers)...')}">
          </div>
        </div>
      </div>

      <div class="filter-status-row">
        <p class="mono" id="project-count" style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${projects.length} ${t3(lang, 'proje', 'projects', 'مشروع')}</p>
        <button type="button" class="btn btn-secondary btn-sm" id="project-filter-reset" hidden>${t3(lang, 'Filtreyi Sıfırla ✕', 'Reset Filters ✕', 'إعادة الضبط ✕')}</button>
      </div>

      <div class="project-grid" id="project-grid-root">
        ${projects.map((p) => renderProjectCard(p, lang)).join('')}
      </div>
      <p id="project-empty" hidden style="text-align:center;padding:36px;color:var(--ink-muted);">${t3(lang, 'Aramanızla eşleşen proje bulunamadı. Farklı bir anahtar kelime, seviye veya kategori deneyin.', 'No matching projects found. Try a different keyword, level, or category.', 'لم يتم العثور على مشاريع مطابقة. جرّب كلمة بحث أو فئة أخرى.')}</p>
    </section>

    <section class="section wrap" id="karsilastir" aria-labelledby="compare-heading">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">${t3(lang, 'ETKİLEŞİMLİ MİMARİ KARŞILAŞTIRICI', 'INTERACTIVE ARCHITECTURE COMPARATOR', 'مقارن المعمارية التفاعلي')}</div>
          <h2 id="compare-heading">${t3(lang, 'İki HaKING ürününü yan yana karşılaştırın.', 'Compare any two HaKING products side by side.', 'قارن أي منتجين من HaKING جنباً إلى جنب.')}</h2>
          <p>${t3(lang, 'İstediğiniz iki açık kaynak ürünü seçin; sürüm, mühendislik seviyesi, teknoloji yığını ve kullanım amacını anlık olarak kıyaslayın.', 'Pick any two open-source products to inspect version, engineering tier, tech stack, and primary use case instantly.', 'اختر أي منتجين لمقارنة الإصدار والمستوى الهندسي والتقنيات وحالة الاستخدام فوراً.')}</p>
        </div>
      </div>
      <div class="compare-shell" data-project-compare>
        <div class="compare-selectors">
          <div class="compare-select-box">
            <label for="compare-select-a" class="mono">${t3(lang, 'ÜRÜN A', 'PRODUCT A', 'المنتج أ')}</label>
            <select id="compare-select-a" class="filter-select" data-compare-a>
              ${projects.map((p, idx) => `<option value="${esc(p.slug)}"${idx === 0 ? ' selected' : ''}>${esc(p.name)} (${esc(p.version)})</option>`).join('')}
            </select>
          </div>
          <button type="button" class="btn btn-secondary btn-sm compare-swap-btn" data-compare-swap aria-label="${t3(lang, 'Ürünleri yer değiştir', 'Swap products', 'تبديل المنتجين')}">${t3(lang, '⇄ Değiştir', '⇄ Swap', '⇄ تبديل')}</button>
          <div class="compare-select-box">
            <label for="compare-select-b" class="mono">${t3(lang, 'ÜRÜN B', 'PRODUCT B', 'المنتج ب')}</label>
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
            <div class="eyebrow">${t3(lang, 'KARŞILAŞTIRMALI MÜHENDİSLİK MATRİSİ', 'COMPARATIVE ENGINEERING MATRIX', 'مصفوفة المقارنة الهندسية')}</div>
            <h2>${t3(lang, 'Hangi HaKING ürünü hangi iş için geliştirildi?', 'Which HaKING product solves which problem?', 'أي منتج من HaKING يحل أي مشكلة؟')}</h2>
            <p>${t3(lang, `Tüm ${projects.length} açık kaynak ürünün güncel sürümü, mühendislik seviyesi, birincil teknolojisi ve canlı erişim tablosu.`, `Version, engineering depth, primary stack, use case, and live links for all ${projects.length} open-source products.`, `الإصدار والمستوى والتقنية الأساسية وروابط الوصول الحية لجميع المنتجات الـ ${projects.length}.`)}</p>
          </div>
          <a class="btn btn-secondary" href="github.html">${t3(lang, 'GitHub Depo Tablosu →', 'GitHub Repo Matrix →', 'جدول مستودعات GitHub →')}</a>
        </div>

        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>${t3(lang, 'Proje', 'Product', 'المنتج')}</th>
                <th>${t3(lang, 'Sürüm', 'Version', 'الإصدار')}</th>
                <th>${t3(lang, 'Seviye & Teknoloji', 'Level & Stack', 'المستوى والتقنية')}</th>
                <th>${t3(lang, 'Hangi İşler İçin Kullanılır?', 'Primary Use Case', 'الاستخدام الأساسي')}</th>
                <th>${t3(lang, 'Erişim', 'Links', 'الروابط')}</th>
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
                  <td class="mono" dir="ltr">${esc(p.version)}</td>
                  <td>
                    <span class="tag" style="margin-bottom:4px;">${esc(p.level)}</span><br>
                    <small style="color:var(--ink-muted);">${esc(p.stack.slice(0, 3).join(' · '))}</small>
                  </td>
                  <td style="font-size:0.88rem;">${esc(p.useCase)}</td>
                  <td style="white-space:nowrap;">
                    ${p.liveUrl ? `<a class="text-link" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Canlı ↗', 'Live ↗', 'مباشر ↗')}</a><br>` : ''}
                    <a class="text-link" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem;color:var(--ink-muted);">GitHub ↗</a>
                  </td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div class="prose prose-wide" style="margin-top:34px;">
          <h2>${t3(lang, 'Mühendislik ve şeffaflık standartlarımız', 'Engineering & Transparency Standards', 'معايير الهندسة والشفافية لدينا')}</h2>
          <p>${t3(
            lang,
            'HaKING ekosistemindeki her ürün, yayına alınmadan önce üç temel sorudan geçer: <strong>Kullanıcıdan gereksiz veri isteniyor mu?</strong>, <strong>hata ve sınır durumları açıkça yönetiliyor mu?</strong> ve <strong>kaynak kodu şeffaf biçimde incelenebilir mi?</strong>',
            'Every product in the HaKING ecosystem passes three core engineering gates before shipping: <strong>Does it avoid collecting unnecessary user data?</strong>, <strong>are errors and edge limits handled honestly?</strong>, and <strong>is the source code transparently auditable on GitHub?</strong>',
            'يمر كل منتج في منظومة HaKING بثلاث بوابات هندسية صارمة قبل النشر: <strong>عدم جمع بيانات غير ضرورية</strong>، <strong>إدارة واضحة وصادقة للحدود والأخطاء</strong>، و<strong>إتاحة الكود للمراجعة بشفافية على GitHub</strong>.'
          )}</p>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: t3(
      lang,
      `Açık Kaynak Projeler (${projects.length} Aktif Ürün) | Halit Güneş — HaKING`,
      `Open-Source Projects (${projects.length} Active Products) | Halit Gunes — HaKING`,
      `المشاريع المفتوحة (${projects.length} منتجاً نشطاً) | خالط غونيش — HaKING`
    ),
    description: t3(
      lang,
      `Halit Güneş tarafından geliştirilen ${projects.length} açık kaynak proje: Ritavo (C++20 / Win32), CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO v0.6.1, HaKING AI ve daha fazlası.`,
      `${projects.length} open-source products engineered by Halit Gunes: Ritavo (C++20 / Win32), CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO v0.6.1, HaKING AI & more.`,
      `${projects.length} منتجاً مفتوح المصدر من تطوير خالط غونيش: Ritavo وCS2 Studio v0.20.0 وTUVAL v21.0 وSPREAD v14.3.1 وTO وHaKING AI والمزيد.`
    ),
    canonicalPath: `${prefix}projects.html`,
    trPath: 'projects.html',
    enPath: 'en/projects.html',
    arPath: 'ar/projects.html',
    activeNav: 'projects',
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: t3(lang, `Halit Güneş — HaKING Açık Kaynak Projeler Kataloğu (${projects.length} Ürün)`, `Halit Gunes — HaKING Open-Source Catalog (${projects.length} Products)`, `خالط غونيش — كتالوج مشاريع HaKING (${projects.length} منتجاً)`),
        url: `${site.domain}/${prefix}projects.html`,
        inLanguage: lang === 'ar' ? 'ar-SA' : lang === 'en' ? 'en-US' : 'tr-TR',
        author: { '@id': `${site.domain}/#person` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: projects.length,
          itemListElement: projects.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.name} (${p.version})`,
            url: `${site.domain}/${prefix}${p.page}`,
          })),
        },
      },
    ],
  });
}

function splitChangelogItem(str) {
  const idx = str.indexOf(': ');
  if (idx > 0 && idx < 96) {
    return { head: str.slice(0, idx), body: str.slice(idx + 2) };
  }
  return { head: '', body: str };
}

function splitFeatureItem(str) {
  const idx = str.indexOf(': ');
  if (idx > 0 && idx < 80) {
    return { head: str.slice(0, idx), body: str.slice(idx + 2) };
  }
  return { head: '', body: str };
}

export function renderProjectDetail(project, allArticles, lang = 'tr') {
  const isSub = lang === 'en' || lang === 'ar';
  const prefix = isSub ? `${lang}/` : '';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const base = isSub ? '../' : '';
  const tone = CAT_TONE[project.category] || '#ef6f48';

  const curIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProj = curIdx > 0 ? projects[curIdx - 1] : projects[projects.length - 1];
  const nextProj = curIdx >= 0 && curIdx < projects.length - 1 ? projects[curIdx + 1] : projects[0];

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, 'Projeler', 'Projects', 'المشاريع'), href: 'projects.html' },
    { name: project.name },
  ];

  const related = isSub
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
    { id: 'genel-bakis', label: t3(lang, 'Genel Bakış', 'Overview', 'نظرة عامة') },
    ...(project.whatsNew?.length ? [{ id: 'son-surum', label: t3(lang, 'Yenilikler', "What's New", 'الجديد') }] : []),
    { id: 'ozellikler', label: t3(lang, 'Yetenekler', 'Capabilities', 'الميزات') },
    { id: 'mimari', label: t3(lang, 'Mimari', 'Architecture', 'المعمارية') },
    { id: 'teknik-kimlik', label: t3(lang, 'Teknik Künye', 'Tech Specs', 'المواصفات') },
    { id: 'sinirlar', label: t3(lang, 'Sınırlar', 'Limits', 'الحدود') },
    ...(project.faqs?.length ? [{ id: 'sss', label: t3(lang, 'SSS', 'FAQ', 'الأسئلة') }] : []),
    ...(related.length ? [{ id: 'ilgili-yazilar', label: 'İlgili Yazılar' }] : []),
  ];

  const primaryActionUrl = project.liveUrl || project.repoUrl;
  const primaryActionLabel = project.downloadLabel
    ? `${project.downloadLabel} ↗`
    : project.liveUrl
      ? t3(lang, 'Canlı Siteye Git ↗', 'Launch Live App ↗', 'فتح التطبيق الحي ↗')
      : t3(lang, "GitHub'da İncele ↗", 'Inspect on GitHub ↗', 'عرض على GitHub ↗');

  const liveHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `github.com/HaKING06/${project.repoName}`;

  const canonicalFull = `${site.domain}/${prefix}${project.page}`;

  const mobileStickyBar = `<div class="mobile-sticky-bar" id="mobile-sticky-bar" aria-label="${t3(lang, 'Hızlı proje erişimi', 'Quick project actions', 'وصول سريع للمشروع')}" hidden>
    <div class="mobile-sticky-info">
      <strong>${esc(project.name)}</strong>
      <span class="mono" dir="ltr">${esc(project.version)}</span>
    </div>
    <div class="mobile-sticky-actions">
      <a class="btn btn-accent btn-sm" href="${esc(primaryActionUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryActionLabel)}</a>
      <button type="button" class="btn btn-forest btn-sm" data-open-order data-order-ref="${esc(project.name)}">${t3(lang, 'Sipariş', 'Order', 'اطلب')}</button>
    </div>
  </div>`;

  const mediaGalleryHtml =
    project.slug === 'ritavo'
      ? `<div class="poster-mini-strip proj-gallery-v2" data-lightbox-group="proj-gallery">
          ${[
            { img: 'assets/images/posters/ritavo-clicker.webp', cap: t3(lang, 'Otomatik Tıklayıcı — 1 ms–60 sn & 256 Sabit Nokta', 'Auto Clicker — 1 ms–60 s & 256 Fixed Points', 'النقر التلقائي — 1 ms–60 s و256 نقطة ثابتة') },
            { img: 'assets/images/posters/ritavo-macro.webp', cap: t3(lang, 'F7 Fare Makro Kaydedici — 0,25×–4× Oynatma & Sıfır Tuş Kaydı', 'F7 Mouse Macro Recorder — 0.25×–4× Replay & Zero Keylogging', 'مسجل ماكرو الماوس F7 — تشغيل 0.25×–4× بدون تسجيل مفاتيح') },
            { img: 'assets/images/posters/ritavo-settings.webp', cap: t3(lang, 'Kısayollar (F9 / Esc), Zamanlayıcılar & .ritavo Profilleri', 'Global Hotkeys (F9 / Esc), Timers & Portable .ritavo Profiles', 'الاختصارات (F9 / Esc) والمؤقتات وملفات .ritavo المحمولة') },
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
              { img: 'assets/images/posters/to-remove-bg.webp', cap: t3(lang, 'Web Worker MODNet FP16 & Fırça Maske Editörü', 'Web Worker MODNet FP16 & Zoomable Brush Mask Editor', 'إزالة الخلفية MODNet FP16 ومحرر قناع الفرشاة') },
              { img: 'assets/images/posters/to-pdf-studio.webp', cap: t3(lang, 'Sıfırdan Görsel PDF Stüdyosu & Belge Dönüştürücü', 'Visual PDF Builder From Scratch & Document Converter', 'استوديو إنشاء PDF المرئي ومحوّل المستندات') },
              { img: 'assets/images/posters/to-media-data.webp', cap: t3(lang, 'Medya (MP4/FLAC/GIF), Excel/JSON & ZIP/TAR.GZ', 'Media (MP4/FLAC/GIF), Excel/JSON & ZIP/TAR.GZ Tools', 'الوسائط (MP4/FLAC/GIF) والجداول والأرشيف ZIP') },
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
                { img: 'assets/images/posters/cs2-spray-arena-v3.webp', cap: t3(lang, '3D Spray Arena v3.0 — Pro Taktik Poligon, PBR Hedef & 28 CC0 Ses', '3D Spray Arena v3.0 — Pro Tactical Range, PBR Target & 28 CC0 SFX', 'ساحة التدريب 3D Spray Arena v3.0 و28 صوت CC0') },
                { img: 'assets/images/posters/cs2-map-veto-2027.webp', cap: t3(lang, 'Premier Map Veto 2027 (Active Duty 7 Harita · BO3/BO5)', 'Premier Map Veto 2027 (7-Map Active Duty · BO3/BO5)', 'محاكي خرائط Premier Map Veto 2027') },
                { img: 'assets/images/posters/cs2-grenades-2027.webp', cap: t3(lang, '35 Active Duty 2027 Smoke/Utility Lineup & 1-Tık prac.cfg', '35 Active Duty 2027 Smoke/Utility Lineups & 1-Click prac.cfg', '35 خط Smoke/Utility وتصدير prac.cfg بنقرة واحدة') },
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
              <span class="tag tag-forest" dir="ltr">${esc(project.version)}</span>
              <span class="live-pill mono" style="font-size:0.7rem;">${esc(project.status || t3(lang, 'Yayında', 'Live', 'نشط'))}</span>
              <span class="proj-lic mono" dir="ltr">${esc(project.license)}</span>
            </div>

            <h1 class="proj-hero-title">${esc(project.name)}</h1>
            <div class="proj-level-sub mono">${esc(project.level)}</div>
            <p class="lead proj-hero-lead">${esc(project.tagline)}</p>

            <div class="proj-cta-cluster">
              ${project.liveUrl ? `<a class="btn btn-accent btn-magnetic" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryActionLabel)}</a>` : ''}
              ${project.secondaryLiveUrl ? `<a class="btn btn-forest btn-magnetic" href="${esc(project.secondaryLiveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.secondaryLiveLabel)} ↗</a>` : ''}
              <a class="btn btn-secondary btn-icon social-btn-github" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${iconGitHub(15)}<span>${t3(lang, 'GitHub Kodu ↗', 'GitHub Source ↗', 'الكود على GitHub ↗')}</span></a>
              ${project.backendRepoUrl ? `<a class="btn btn-secondary btn-sm" href="${esc(project.backendRepoUrl)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Backend Deposu ↗', 'Backend Repo ↗', 'مستودع الخادم ↗')}</a>` : ''}
            </div>

            <div class="proj-hero-meta">
              <a class="author-inline" href="hakkimda.html"><img class="author-avatar-sm" src="${base}${site.author.photo}?v=${site.assetVersion}" alt="${esc(site.author.name)}" width="28" height="28">${esc(site.author.name)}</a>
              <span class="mono">${t3(lang, 'Güncelleme', 'Updated', 'آخر تحديث')}: <time datetime="${project.updated}" dir="ltr">${esc(project.updated)}</time></span>
              <button type="button" class="proj-util-chip" data-bookmark-toggle data-url="${project.page}" data-title="${esc(project.name)}" data-type="${t3(lang, 'Proje', 'Project', 'مشروع')}">${t3(lang, '☆ Kaydet', '☆ Save', '☆ حفظ')}</button>
              <button type="button" class="proj-util-chip" data-copy-text="${esc(canonicalFull)}">${t3(lang, 'Linki Kopyala', 'Copy Link', 'نسخ الرابط')}</button>
            </div>
          </div>

          <div class="proj-hero-right">
            <figure class="proj-stage-card" data-tilt data-lightbox-group="project-media">
              <div class="proj-stage-chrome" dir="ltr">
                <div class="stage-dots" aria-hidden="true"><i></i><i></i><i></i></div>
                <span class="proj-stage-host mono">${esc(liveHost)}</span>
                <button type="button" class="proj-stage-zoom" data-lightbox
                  data-lb-src="${base}${project.image}?v=${site.assetVersion}"
                  data-lb-alt="${esc(project.imageAlt)}"
                  data-lb-badge="${esc(project.categoryLabel || project.category)} · ${esc(project.version)}"
                  data-lb-title="${esc(project.name)}"
                  data-lb-desc="${esc(project.tagline)}"
                  data-lb-live="${esc(primaryActionUrl)}"
                  aria-label="${esc(project.name)}"
                  title="${t3(lang, 'Tam ekran büyüt', 'Fullscreen preview', 'معاينة بملء الشاشة')}">${iconExpand(14)}</button>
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

        <div class="proj-kpi-strip" aria-label="${t3(lang, 'Proje teknik özeti', 'Project specifications', 'ملخص المواصفات')}">
          <div class="proj-kpi-tile" data-spotlight>
            <span class="mono proj-kpi-lbl">${t3(lang, 'SÜRÜM & TARİH', 'RELEASE & DATE', 'الإصدار والتاريخ')}</span>
            <strong dir="ltr">${esc(project.version)}</strong>
            <small class="mono" dir="ltr">${esc(project.updated)}</small>
          </div>
          <div class="proj-kpi-tile" data-spotlight>
            <span class="mono proj-kpi-lbl">${t3(lang, 'BİRİNCİL YIĞIN', 'PRIMARY STACK', 'التقنية الأساسية')}</span>
            <strong>${esc(project.language)}</strong>
            <small>${esc(project.license)} ${t3(lang, 'Açık Kaynak', 'Open Source', 'مفتوح المصدر')}</small>
          </div>
          <div class="proj-kpi-tile" data-spotlight>
            <span class="mono proj-kpi-lbl">${t3(lang, 'ÖLÇÜLEBİLİR ÖLÇEK', 'KEY METRIC', 'النطاق والمقياس')}</span>
            <strong>${esc((project.metrics && project.metrics[0]) || project.version)}</strong>
            <small>${esc((project.metrics && project.metrics[1]) || project.status)}</small>
          </div>
          <div class="proj-kpi-tile" data-spotlight>
            <span class="mono proj-kpi-lbl">${t3(lang, 'KAYNAK DEPO', 'REPOSITORY', 'المستودع')}</span>
            <strong class="mono" dir="ltr">HaKING06/${esc(project.repoName)}</strong>
            <small><a class="text-link" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Kodu İncele ↗', 'Inspect Source ↗', 'عرض الكود ↗')}</a></small>
          </div>
        </div>
      </div>
    </header>

    <nav class="proj-jump-bar" aria-label="${t3(lang, 'Proje bölümleri', 'Project sections', 'أقسام المشروع')}">
      <div class="wrap proj-jump-inner mobile-pill-scroll">
        ${tocItems.map((t, i) => `<a class="proj-jump-pill${i === 0 ? ' is-active' : ''}" href="#${t.id}">${esc(t.label)}</a>`).join('')}
      </div>
    </nav>

    <div class="wrap article-shell proj-shell-v2" style="--proj-tone:${tone};">
      <aside class="article-aside">
        <div class="toc-card sticky-launch-card">
          <div class="sticky-launch-head">
            <div>
              <span class="live-pill" style="font-size:0.7rem;">${esc(project.status || t3(lang, 'Canlı Servis Aktif', 'Live Service', 'خدمة نشطة'))}</span>
              <strong class="sticky-launch-title">${esc(project.name)} <span class="mono" dir="ltr" style="font-size:0.75rem;color:var(--ink-muted);">${esc(project.version)}</span></strong>
            </div>
          </div>
          <div class="sticky-launch-btns">
            <a class="btn btn-accent btn-sm" style="width:100%;" href="${esc(primaryActionUrl)}" target="_blank" rel="noopener noreferrer">${esc(primaryActionLabel)}</a>
            ${project.secondaryLiveUrl ? `<a class="btn btn-forest btn-sm" style="width:100%;" href="${esc(project.secondaryLiveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.secondaryLiveLabel)} ↗</a>` : ''}
            <a class="btn btn-secondary btn-sm btn-icon social-btn-github" style="width:100%;" href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${iconGitHub(14)}<span>${t3(lang, 'GitHub Kaynak Kodu ↗', 'GitHub Source ↗', 'كود GitHub ↗')}</span></a>
            <button type="button" class="btn btn-secondary btn-sm" style="width:100%;border-color:var(--forest);color:var(--forest);" data-open-order data-order-ref="${esc(project.name)}">${t3(lang, '⚡ Benzer Proje Sipariş Et', '⚡ Order Similar Project', '⚡ اطلب مشروعاً مشابهاً')}</button>
          </div>
          <div class="sticky-launch-mini">
            <button type="button" class="mini-util-btn" data-bookmark-toggle data-url="${project.page}" data-title="${esc(project.name)}" data-type="${t3(lang, 'Proje', 'Project', 'مشروع')}">${t3(lang, '☆ Kaydet', '☆ Save', '☆ حفظ')}</button>
            <button type="button" class="mini-util-btn" data-copy-text="${esc(canonicalFull)}">${t3(lang, 'Linki Kopyala', 'Copy Link', 'نسخ الرابط')}</button>
          </div>
        </div>

        <nav class="toc-card" aria-label="${t3(lang, 'Sayfa içi gezinti', 'On this page', 'في هذه الصفحة')}">
          <div class="toc-title">${t3(lang, 'Bu Proje Sayfasında', 'On This Page', 'أقسام الصفحة')}</div>
          <ul class="toc-list">
            ${tocItems.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('')}
          </ul>
        </nav>

        <div class="toc-card">
          <div class="toc-title">${t3(lang, 'Teknoloji Yığını (Filtrele)', 'Tech Stack (Click to Filter)', 'التقنيات المستخدمة')}</div>
          <div class="chips">${project.stack.map((s) => `<a class="chip chip-interactive" href="projects.html?q=${encodeURIComponent(s)}">${esc(s)}</a>`).join('')}</div>
        </div>

        ${renderReadingControls(lang)}
      </aside>

      <article class="prose prose-wide">
        <h2 id="genel-bakis" style="margin-top:0;">${t3(lang, 'Genel Bakış ve Kullanım Amacı', 'Overview & Engineering Purpose', 'نظرة عامة والغرض الهندسي')}</h2>
        <p>${esc(project.summary)}</p>

        <div class="proj-purpose-grid">
          <div class="proj-purpose-card" data-spotlight>
            <span class="tag tag-accent">${t3(lang, 'HANGİ İŞLER İÇİN KULLANILIR?', 'WHAT IT SOLVES', 'ما المشكلة التي يحلها؟')}</span>
            <p>${esc(project.useCase)}</p>
          </div>
          <div class="proj-purpose-card" data-spotlight>
            <span class="tag tag-forest">${t3(lang, 'KİMLER İÇİN & SEVİYE', 'WHO IT IS FOR & DEPTH', 'الفئة المستهدفة والمستوى')}</span>
            <p><strong>${t3(lang, 'Seviye:', 'Tier:', 'المستوى:')}</strong> ${esc(project.level)}</p>
            <p style="margin-top:6px;"><strong>${t3(lang, 'Hedef Kitle:', 'Audience:', 'الجمهور:')}</strong> ${esc(project.audience)}</p>
          </div>
        </div>

        ${mediaGalleryHtml}

        ${
          project.slug === 'haking-ai' && !isSub
            ? `<div class="callout callout-forest"><span class="callout-title">v1.23.2 Güncellemesi — Prompt Modu &amp; Resmî Kaynaklı Çılgın Mod</span><p>HaKING AI artık AI uygulamalarını otomatik tanıyan <strong>Prompt Modu</strong>, resmî doküman taramalı <strong>Çılgın Mod</strong> ve Qt tabanlı <strong>Desktop v0.4.0</strong> indirmesiyle birlikte çalışıyor. <a class="text-link" href="haking-ai-prompt-modu.html">Prompt Modu incelemesini ve canlı karşılaştırıcıyı aç →</a></p></div>`
            : ''
        }

        ${
          project.whatsNew?.length
            ? `<h2 id="son-surum">${t3(lang, `Son Sürüm Yenilikleri (${project.version} · ${project.updated})`, `Latest Release Highlights (${project.version} · ${project.updated})`, `أبرز تحديثات الإصدار (${project.version})`)}</h2>
              <div class="proj-release-cards">
                ${project.whatsNew
                  .map((w, idx) => {
                    const { head, body } = splitChangelogItem(w);
                    return `<div class="proj-release-item" data-spotlight>
                      <span class="proj-release-dot" aria-hidden="true"></span>
                      <div>
                        ${head ? `<div class="proj-release-head mono">${esc(head)}${idx === 0 ? ` <span class="tag tag-forest">${t3(lang, 'SON', 'LATEST', 'الأحدث')}</span>` : ''}</div>` : ''}
                        <p>${esc(body)}</p>
                      </div>
                    </div>`;
                  })
                  .join('')}
              </div>`
            : ''
        }

        <h2 id="ozellikler">${t3(lang, 'Öne Çıkan Yetenekler', 'Core Capabilities & Highlights', 'الميزات والقدرات الأساسية')}</h2>
        <div class="proj-feature-bento">
          ${project.highlights
            .map((h, idx) => {
              const { head, body } = splitFeatureItem(h);
              return `<div class="proj-feature-card" data-spotlight>
                <span class="proj-feature-num mono" dir="ltr">${String(idx + 1).padStart(2, '0')}</span>
                ${head ? `<h3>${esc(head)}</h3><p>${esc(body)}</p>` : `<p>${esc(body)}</p>`}
              </div>`;
            })
            .join('')}
        </div>

        <h2 id="mimari">${t3(lang, 'Mimari & Teknik Kararlar', 'System Architecture & Technical Decisions', 'المعمارية والقرارات التقنية')}</h2>
        <div class="proj-arch-grid">
          ${project.architecture
            .map(
              (sec, idx) => `<div class="proj-arch-card" data-spotlight>
                <span class="mono proj-arch-layer">${t3(lang, `MİMARİ KATMAN 0${idx + 1}`, `ARCHITECTURE LAYER 0${idx + 1}`, `طبقة معمارية 0${idx + 1}`)}</span>
                <h3>${esc(sec.title)}</h3>
                <p>${esc(sec.body)}</p>
              </div>`
            )
            .join('')}
        </div>

        <h2 id="teknik-kimlik">${t3(lang, 'Teknik Künye ve Mühendislik Seviyesi', 'Technical Identity & Specifications', 'الهوية التقنية والمواصفات')}</h2>
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>${t3(lang, 'Teknik Özellik', 'Specification', 'المعيار')}</th><th>${t3(lang, 'Değer', 'Details', 'القيمة')}</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>${t3(lang, 'Güncel Sürüm & Tarih', 'Version & Date', 'الإصدار والتاريخ')}</strong></td><td class="mono" dir="ltr">${esc(project.version)} (${esc(project.updated)})</td></tr>
              <tr><td><strong>${t3(lang, 'Yayın Durumu', 'Release Status', 'الحالة')}</strong></td><td><strong style="color:var(--forest);">${esc(project.status || t3(lang, 'Aktif · Yayında', 'Active · Live', 'نشط'))}</strong></td></tr>
              <tr><td><strong>${t3(lang, 'Mühendislik Seviyesi', 'Engineering Tier', 'المستوى الهندسي')}</strong></td><td>${esc(project.level)}</td></tr>
              <tr><td><strong>${t3(lang, 'Birincil Teknoloji', 'Primary Language', 'اللغة الأساسية')}</strong></td><td>${esc(project.language)}</td></tr>
              <tr><td><strong>${t3(lang, 'Teknoloji Yığını', 'Technology Stack', 'حزمة التقنيات')}</strong></td><td>${esc(project.stack.join(' · '))}</td></tr>
              <tr><td><strong>${t3(lang, 'Açık Kaynak Lisansı', 'License', 'الترخيص')}</strong></td><td>${esc(project.license)}</td></tr>
              <tr><td><strong>${t3(lang, 'GitHub Deposu', 'GitHub Repository', 'مستودع GitHub')}</strong></td><td dir="ltr"><a href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.repoUrl)}</a></td></tr>
              ${project.backendRepoUrl ? `<tr><td><strong>${t3(lang, 'Backend Deposu', 'Backend Repository', 'مستودع الخادم')}</strong></td><td dir="ltr"><a href="${esc(project.backendRepoUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.backendRepoUrl)}</a></td></tr>` : ''}
              ${project.liveUrl ? `<tr><td><strong>${t3(lang, 'Canlı Yayın Adresi', 'Live Production URL', 'الرابط الحي')}</strong></td><td dir="ltr"><a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(project.liveUrl)}</a></td></tr>` : ''}
            </tbody>
          </table>
        </div>

        <h2 id="sinirlar">${t3(lang, 'Bilinen Sınırlar & Şeffaflık Notu', 'Known Limits & Transparency', 'الحدود المعروفة وملاحظات الشفافية')}</h2>
        <div class="callout callout-ochre">
          <span class="callout-title">${t3(lang, 'Kapsam ve Kullanım Sınırları', 'Scope & Usage Boundaries', 'نطاق الاستخدام والحدود')}</span>
          <p>${esc(project.limitations)}</p>
        </div>

        ${
          project.faqs?.length
            ? `<h2 id="sss">${t3(lang, 'Sıkça Sorulan Sorular', 'Frequently Asked Questions', 'الأسئلة الشائعة')}</h2>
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

        <!-- Direct Commission / Similar Project Order Banner -->
        <section class="proj-order-callout" data-spotlight>
          <div>
            <div class="eyebrow" style="margin-bottom:6px;"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'ÖZEL PROJE SİPARİŞİ · DOĞRUDAN İLETİŞİM', 'CUSTOM PROJECT ORDER · DIRECT HIRE', 'اطلب مشروعاً مشابهاً · تواصل مباشر')}</div>
            <h3>${t3(lang, `${project.name} kalitesinde kendi ürününüzü mü yaptırmak istiyorsunuz?`, `Want a custom product built to ${project.name}'s engineering standard?`, `هل تريد بناء منتج خاص بك بجودة ${project.name}؟`)}</h3>
            <p>${t3(lang, 'Markanıza özel yüksek hızlı web sitesi, SaaS aracı, yapay zekâ entegrasyonu veya tarayıcı eklentisi için hemen sipariş kartınızı oluşturun — 24 saat içinde net planla dönüş yapayım.', 'Commission a high-speed website, SaaS web app, AI workflow, or browser extension — generate an order brief in 20 seconds for a clear plan within 24 hours.', 'اطلب موقعاً فائق السرعة، تطبيق SaaS، أو أداة ذكاء اصطناعي — أنشئ بطاقة طلبك في 20 ثانية وسأرد عليك بخطة واضحة خلال 24 ساعة.')}</p>
          </div>
          <div class="actions">
            <button type="button" class="btn btn-accent btn-magnetic" data-open-order data-order-ref="${esc(project.name)}">${t3(lang, '⚡ Hızlı Sipariş Oluştur', '⚡ Start Quick Order', '⚡ ابدأ طلبك الآن')}</button>
            <a class="btn btn-forest btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>${t3(lang, 'Bionluk Sipariş ↗', 'Order on Bionluk ↗', 'اطلب عبر Bionluk ↗')}</span></a>
            <a class="btn btn-secondary" href="iletisim.html">${t3(lang, 'İletişime Geç →', 'Contact →', 'تواصل →')}</a>
          </div>
        </section>

        <!-- Cinematic Prev / Next Project Navigation Deck -->
        <nav class="proj-pager" aria-label="${t3(lang, 'Önceki ve sonraki projeler', 'Explore adjacent projects', 'تصفح المشاريع المجاورة')}">
          <a class="proj-pager-card" href="${prevProj.page}" data-spotlight>
            <span class="mono proj-pager-dir">← ${t3(lang, 'ÖNCEKİ ÜRÜN', 'PREVIOUS PRODUCT', 'المنتج السابق')}</span>
            <strong>${esc(prevProj.name)} <small class="mono" dir="ltr">${esc(prevProj.version)}</small></strong>
            <span>${esc(prevProj.categoryLabel || prevProj.category)}</span>
          </a>
          <a class="proj-pager-card is-next" href="${nextProj.page}" data-spotlight>
            <span class="mono proj-pager-dir">${t3(lang, 'SONRAKİ ÜRÜN', 'NEXT PRODUCT', 'المنتج التالي')} →</span>
            <strong>${esc(nextProj.name)} <small class="mono" dir="ltr">${esc(nextProj.version)}</small></strong>
            <span>${esc(nextProj.categoryLabel || nextProj.category)}</span>
          </a>
        </nav>

        ${
          otherProjects.length
            ? `<section style="margin-top:34px;">
                <h2 style="margin-top:0;">${t3(lang, 'Aynı Kategorideki Diğer Projeler', 'More in This Domain', 'المزيد في نفس المجال')}</h2>
                <div class="grid-3" style="margin-top:16px;">
                  ${otherProjects
                    .map(
                      (op) => `<article class="article-card" style="padding:16px;" data-spotlight>
                        <span class="tag" dir="ltr">${esc(op.version)}</span>
                        <h3 style="font-size:1.02rem;"><a href="${op.page}">${esc(op.name)}</a></h3>
                        <p style="font-size:0.84rem;">${esc(op.tagline)}</p>
                        <a class="text-link" href="${op.page}" style="margin-top:auto;">${t3(lang, 'Projeyi incele →', 'Inspect product →', 'استكشف المنتج →')}</a>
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
      offers: { '@type': 'Offer', price: '0', priceCurrency: lang === 'tr' ? 'TRY' : 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: `${project.name} ${t3(lang, 'Kaynak Kodu', 'Source Code', 'الكود المصدري')}`,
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
    title: t3(
      lang,
      `${project.name} (${project.version}) — Özellikler, Mimari & Canlı Erişim | Halit Güneş`,
      `${project.name} (${project.version}) — Architecture, Features & Live App | Halit Gunes`,
      `${project.name} (${project.version}) — المعمارية والميزات والتجربة الحية | خالط غونيش`
    ),
    description: t3(
      lang,
      `${project.name} ${project.version}: ${project.tagline} Kullanım amacı, teknoloji yığını, son sürüm yenilikleri ve GitHub kaynak kodu.`,
      `${project.name} ${project.version}: ${project.tagline} Architecture, tech stack, release highlights, and MIT open-source repository.`,
      `${project.name} ${project.version}: ${project.tagline} المعمارية والتقنيات والمستودع المفتوح على GitHub.`
    ),
    keywords: `${project.name}, ${project.version}, Halit Gunes, Halit Güneş, HaKING, ${project.stack.join(', ')}, ${project.categoryLabel || project.category}`,
    canonicalPath: `${prefix}${project.page}`,
    trPath: project.page,
    enPath: `en/${project.page}`,
    arPath: `ar/${project.page}`,
    activeNav: 'projects',
    ogImage: project.image,
    ogImageAlt: project.imageAlt,
    breadcrumbs,
    mobileStickyBar,
    bodyHtml,
    schemas,
  });
}
