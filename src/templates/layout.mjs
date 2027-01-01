import { getSite, t3 } from '../data/en.mjs';
import { PROJECTS, LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import {
  iconGitHub,
  iconLinkedIn,
  iconBionluk,
  iconYouTube,
  iconSteam,
  iconCoffee,
  iconVCard,
  iconSound,
  iconGoogleDev,
} from './icons.mjs';

export function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function iconGlobe(size = 15) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.8 12h18.4"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z"/></svg>`;
}

function iconChevronDown(size = 11) {
  return `<svg class="lang-chev" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
}

export function renderLayout({
  lang = 'tr',
  title,
  description,
  keywords,
  canonicalPath = '',
  altLangHref = '',
  altArHref = '',
  trPath = null,
  enPath = null,
  arPath = null,
  activeNav = '',
  ogImage = 'assets/images/brand/haking-studio-og.jpg',
  ogImageAlt,
  ogImageWidth = 1200,
  ogImageHeight = 630,
  secondaryOgImage = '',
  ogType = 'website',
  extraHead = '',
  schemas = [],
  breadcrumbs = [],
  showReadingBar = true,
  showSectionRail = false,
  noindex = false,
  disableAds = false,
  mobileStickyBar = '',
  bodyHtml = '',
}) {
  const isEn = lang === 'en';
  const isAr = lang === 'ar';
  const isSub = isEn || isAr;
  const dir = isAr ? 'rtl' : 'ltr';
  const site = getSite(lang);
  const base = isSub ? '../' : '';
  const cleanCanon = canonicalPath.replace(/^\/+/, '');
  const canonicalUrl = cleanCanon ? `${site.domain}/${cleanCanon}` : `${site.domain}/`;

  // Normalize core page slug across TR / EN / AR for scroll-preserving language swap
  const stripped = cleanCanon.replace(/^(en|ar)\/?/, '');
  const pageFile = stripped || 'index.html';
  const isTrilingual = trPath !== false && enPath !== false && arPath !== false;

  const trRel = typeof trPath === 'string' ? trPath : stripped;
  const enRel = typeof enPath === 'string' ? enPath : stripped ? `en/${stripped}` : 'en/';
  const arRel = typeof arPath === 'string' ? arPath : stripped ? `ar/${stripped}` : 'ar/';

  const trAbsUrl = trRel ? `${site.domain}/${trRel}` : `${site.domain}/`;
  const enAbsUrl = enRel ? `${site.domain}/${enRel}` : `${site.domain}/en/`;
  const arAbsUrl = arRel ? `${site.domain}/${arRel}` : `${site.domain}/ar/`;

  const toLocalFile = (rel) => (!rel || rel.endsWith('/') ? `${rel || ''}index.html` : rel);

  let hrefTr, hrefEn, hrefAr;
  let keyTr = pageFile;
  let keyEn = pageFile;
  let keyAr = pageFile;

  if (isTrilingual) {
    const trFile = toLocalFile(trRel);
    const enFile = toLocalFile(enRel);
    const arFile = toLocalFile(arRel);
    hrefTr = isSub ? `../${trFile}` : trFile;
    hrefEn = isEn ? trFile : isSub ? `../${enFile}` : enFile;
    hrefAr = isAr ? trFile : isSub ? `../${arFile}` : arFile;
  } else {
    hrefTr = isSub ? `../${pageFile}` : pageFile;
    hrefEn = altLangHref || 'en/index.html';
    hrefAr = altArHref || (altLangHref ? altLangHref.replace(/^en\//, 'ar/') : 'ar/index.html');
    keyEn = hrefEn.replace(/^(\.\.\/)?(en|ar)\//, '') || 'index.html';
    keyAr = hrefAr.replace(/^(\.\.\/)?(en|ar)\//, '') || 'index.html';
  }

  const defaultKeywords = t3(
    lang,
    'Halit Güneş, Halit Gunes, Halit, HaKING, haking, HAKING, HaKING06, haking06, halitguns06, haking.tr, Ritavo, ritavo.haking.tr, C++20 Win32, TO by HaKING, to.haking.tr, yazılım geliştirici, web sitesi yaptır, özel yazılım sipariş, full-stack web geliştirici, açık kaynak projeler, yapay zekâ, CS2 Studio v0.20.0, SPREAD v14.3.1, TUVAL v21.0, Three.js, Cloudflare Workers D1',
    'Halit Gunes, Halit Güneş, HaKING, haking, HaKING06, halitguns06, haking.tr, Ritavo, C++20 Win32 auto clicker, TO by HaKING, CS2 Studio, SPREAD CS2, TUVAL web studio, HaKING AI, hire software engineer, custom web app, full-stack developer, open source, Three.js, Cloudflare Workers D1',
    'خالط غونيش, Halit Gunes, Halit Güneş, HaKING, haking.tr, HaKING06, مطور برمجيات, تصميم مواقع, تطوير تطبيقات ويب, ذكاء اصطناعي, Ritavo, CS2 Studio, TUVAL, SPREAD, TO by HaKING, Three.js, Cloudflare Workers'
  );
  const metaKeywords = keywords || defaultKeywords;

  const metaOgAlt =
    ogImageAlt ||
    t3(
      lang,
      `Halit Güneş (HaKING) — Yazılım Stüdyosu, ${PROJECTS.length} Açık Kaynak Proje ve haking.tr Ekosistemi`,
      `Halit Gunes (HaKING) — Independent Software Studio, ${PROJECTS.length} Open-Source Products & haking.tr Ecosystem`,
      `خالط غونيش (HaKING) — استوديو البرمجيات المستقل و${PROJECTS.length} منتجاً مفتوح المصدر`
    );

  const absOgImage = ogImage.startsWith('http') ? ogImage : `${site.domain}/${ogImage.replace(/^\/+/, '')}`;
  const ogImgType = absOgImage.endsWith('.png') ? 'image/png' : absOgImage.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
  const absSecondaryOg = secondaryOgImage
    ? secondaryOgImage.startsWith('http')
      ? secondaryOgImage
      : `${site.domain}/${secondaryOgImage.replace(/^\/+/, '')}`
    : '';

  const absPortrait = `${site.domain}/${site.author.photo}`;
  const absPortraitJpg = `${site.domain}/${site.author.photoJpg}`;
  const absPortraitOg = `${site.domain}/${site.author.photoOg}`;
  const absStudioOg = `${site.domain}/${site.author.studioOg}`;
  const robotsContent = noindex
    ? 'noindex, follow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  const langPrefix = isEn ? 'en/' : isAr ? 'ar/' : '';
  const inLanguageCode = isEn ? 'en-US' : isAr ? 'ar-SA' : 'tr-TR';

  const baseSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${site.domain}/#website`,
      name: 'HaKING (haking.tr)',
      alternateName: ['haking.tr', 'HaKING'],
      url: `${site.domain}/${langPrefix}`,
      inLanguage: inLanguageCode,
      description: site.tagline,
      publisher: { '@id': `${site.domain}/#organization` },
      author: { '@id': `${site.domain}/#person` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${site.domain}/${langPrefix}haberler.html?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${site.domain}/#organization`,
      name: 'HaKING',
      legalName: t3(lang, 'HaKING Yazılım Stüdyosu — Halit Güneş', 'HaKING Software Studio — Halit Gunes', 'استوديو HaKING للبرمجيات — خالط غونيش'),
      alternateName: site.brandAliases,
      url: `${site.domain}/`,
      description: site.tagline,
      logo: {
        '@type': 'ImageObject',
        url: `${site.domain}/assets/images/brand/logo-512.png`,
        width: 512,
        height: 512,
      },
      brand: {
        '@type': 'Brand',
        name: 'HaKING',
        alternateName: ['haking', 'HAKING', 'HaKING06', 'haking.tr'],
        logo: `${site.domain}/assets/images/brand/logo-512.png`,
        url: `${site.domain}/`,
      },
      founder: { '@id': `${site.domain}/#person` },
      contactPoint: {
        '@type': 'ContactPoint',
        email: site.author.email,
        contactType: 'sales and technical support',
        availableLanguage: ['Turkish', 'English', 'Arabic'],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${site.domain}/#person`,
      name: site.author.name,
      givenName: site.author.givenName,
      familyName: site.author.familyName,
      alternateName: site.author.altHandles,
      identifier: 'HaKING06',
      disambiguatingDescription: t3(
        lang,
        'Halit Güneş (HaKING / HaKING06 / halitguns06), İstanbul merkezli bağımsız full-stack ve sistem yazılım geliştiricisi, İstanbul Kültür Üniversitesi Bilgisayar Programcılığı öğrencisi, haking.tr kurucusu ve 20 açık kaynak ürünün geliştiricisidir.',
        'Halit Gunes (HaKING / HaKING06 / halitguns06) is an Istanbul-based independent full-stack and systems software engineer, Computer Programming student at Istanbul Kultur University, founder of haking.tr, and creator of 20 open-source products.',
        'خالط غونيش (Halit Güneş / HaKING06) مهندس برمجيات Full-Stack والأنظمة في إسطنبول ومؤسس استوديو haking.tr ومطوّر 20 منتجاً مفتوح المصدر.'
      ),
      url: `${site.domain}/${langPrefix}hakkimda.html`,
      mainEntityOfPage: { '@id': `${site.domain}/${langPrefix}hakkimda.html#profile` },
      image: [
        {
          '@type': 'ImageObject',
          '@id': `${site.domain}/#halit-gunes-photo`,
          url: absPortrait,
          contentUrl: absPortrait,
          encodingFormat: 'image/webp',
          width: 900,
          height: 900,
          representativeOfPage: true,
          caption: site.author.photoAlt,
          creditText: 'Halit Güneş (HaKING)',
          copyrightNotice: '© 2027 Halit Güneş (haking.tr)',
          creator: { '@id': `${site.domain}/#person` },
          acquireLicensePage: `${site.domain}/hakkimda.html`,
        },
        {
          '@type': 'ImageObject',
          url: absPortraitJpg,
          contentUrl: absPortraitJpg,
          encodingFormat: 'image/jpeg',
          width: 900,
          height: 900,
          caption: 'Halit Güneş — Yazılım Geliştirici ve HaKING Kurucusu Portresi',
          creditText: 'Halit Güneş (HaKING)',
          copyrightNotice: '© 2027 Halit Güneş (haking.tr)',
          creator: { '@id': `${site.domain}/#person` },
          acquireLicensePage: `${site.domain}/hakkimda.html`,
        },
        {
          '@type': 'ImageObject',
          url: absPortraitOg,
          contentUrl: absPortraitOg,
          encodingFormat: 'image/jpeg',
          width: 1200,
          height: 630,
          caption: 'Halit Güneş (HaKING / HaKING06) — Official Profile Card',
          creditText: 'Halit Güneş (HaKING)',
          copyrightNotice: '© 2027 Halit Güneş (haking.tr)',
          creator: { '@id': `${site.domain}/#person` },
        },
        {
          '@type': 'ImageObject',
          url: absStudioOg,
          contentUrl: absStudioOg,
          encodingFormat: 'image/jpeg',
          width: 1200,
          height: 630,
          caption: 'Halit Güneş — HaKING Software Studio (haking.tr)',
          creditText: 'Halit Güneş (HaKING)',
          copyrightNotice: '© 2027 Halit Güneş (haking.tr)',
          creator: { '@id': `${site.domain}/#person` },
        },
      ],
      jobTitle: site.author.role,
      hasOccupation: {
        '@type': 'Occupation',
        name: t3(lang, 'Full-Stack Yazılım Geliştirici & Sistem/AI Ürün Mimarı', 'Full-Stack, Systems & AI Software Engineer', 'مهندس برمجيات Full-Stack والأنظمة والذكاء الاصطناعي'),
        occupationLocation: { '@type': 'City', name: 'İstanbul' },
        skills: site.author.skills.slice(0, 10).join(', '),
      },
      description: site.author.bioShort,
      email: `mailto:${site.author.email}`,
      nationality: { '@type': 'Country', name: 'Türkiye' },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'İstanbul',
        addressRegion: 'İstanbul',
        addressCountry: 'TR',
      },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: site.author.university, sameAs: 'https://www.iku.edu.tr/' },
        { '@type': 'HighSchool', name: site.author.highSchoolName, sameAs: 'https://ismailerez.meb.k12.tr/' },
      ],
      worksFor: { '@id': `${site.domain}/#organization` },
      memberOf: [
        { '@type': 'Organization', name: 'Google Developer Program (Premium Tier)', url: site.author.googleDev },
        { '@type': 'Organization', name: 'GDG Istanbul (Google Developer Group Istanbul)', url: 'https://gdg.community.dev/gdg-istanbul/' },
        { '@type': 'Organization', name: 'Google Cloud & NVIDIA Community' },
      ],
      makesOffer: {
        '@type': 'Offer',
        name: t3(
          lang,
          'Özel Web Uygulaması, Yapay Zekâ Arayüzü, 3D WebGL & Tarayıcı Eklentisi Geliştirme',
          'Custom Web Applications, AI Engineering, 3D WebGL & Browser Extensions',
          'تطوير مواقع مخصصة، تطبيقات ويب، ذكاء اصطناعي، WebGL 3D وإضافات متصفح'
        ),
        url: `${site.domain}/${langPrefix}proje-yaptir.html`,
        seller: { '@id': `${site.domain}/#person` },
      },
      knowsAbout: site.author.skills,
      knowsLanguage: ['tr', 'en', 'ar'],
      sameAs: site.sameAs,
    },
  ];

  if (breadcrumbs.length) {
    const bcPrefix = `${site.domain}/${langPrefix}`;
    baseSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: b.href
          ? b.href.startsWith('http')
            ? b.href
            : `${bcPrefix}${b.href.replace(/^\/+/, '')}`
          : canonicalUrl,
      })),
    });
  }

  const allSchemas = [...baseSchemas, ...schemas];
  const schemaScripts = allSchemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n  ');

  const navHtml = site.nav
    .map((item) => {
      const classes = [];
      if (item.cta) classes.push('nav-cta');
      if (item.id === 'github') classes.push('nav-brand-link');
      const cls = classes.length ? ` class="${classes.join(' ')}"` : '';
      const cur = activeNav === item.id ? ' aria-current="page"' : '';
      const inner =
        item.id === 'github' ? `${iconGitHub(15)}<span>${esc(item.label)}</span>` : esc(item.label);
      return `<a href="${item.href}"${cls}${cur}>${inner}</a>`;
    })
    .join('');

  const adsScript = disableAds
    ? ''
    : `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}" crossorigin="anonymous"></script>`;

  const dockActive = (id) => (activeNav === id ? ' is-active' : '');

  const hreflangTags = isTrilingual
    ? `<link rel="alternate" hreflang="tr-TR" href="${esc(trAbsUrl)}">
  <link rel="alternate" hreflang="tr" href="${esc(trAbsUrl)}">
  <link rel="alternate" hreflang="en" href="${esc(enAbsUrl)}">
  <link rel="alternate" hreflang="ar" href="${esc(arAbsUrl)}">
  <link rel="alternate" hreflang="x-default" href="${esc(trAbsUrl)}">`
    : `<link rel="alternate" hreflang="tr-TR" href="${esc(canonicalUrl)}">
  <link rel="alternate" hreflang="tr" href="${esc(canonicalUrl)}">
  <link rel="alternate" hreflang="x-default" href="${esc(canonicalUrl)}">`;

  const fontsUrl = isAr
    ? 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Inter:opsz,wght@14..32,400..800&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap'
    : 'https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap&subset=latin,latin-ext';

  const langSwitcherHtml = `<div class="lang-menu" data-lang-menu>
          <button type="button" class="icon-btn lang-trigger" data-lang-trigger aria-haspopup="menu" aria-expanded="false" aria-label="${t3(lang, 'Dil değiştir (Türkçe, English, العربية)', 'Switch language (Turkish, English, Arabic)', 'تغيير اللغة (العربية، الإنجليزية، التركية)')}" title="${t3(lang, 'Dil Seçimi', 'Language', 'اللغة')}">
            ${iconGlobe(15)}
            <span class="lang-code mono">${lang.toUpperCase()}</span>
            ${iconChevronDown(11)}
          </button>
          <div class="lang-popover" data-lang-popover role="menu" hidden>
            <div class="lang-popover-head mono">${t3(lang, 'DİL SEÇİMİ', 'LANGUAGE', 'اللغة')}</div>
            <a role="menuitem" class="lang-choice${lang === 'tr' ? ' is-active' : ''}" href="${esc(hrefTr)}" hreflang="tr" data-lang-choice="tr" data-target-key="${esc(keyTr)}">
              <span class="lang-choice-tag mono">TR</span>
              <span class="lang-choice-name">Türkçe</span>
              ${lang === 'tr' ? '<span class="lang-check" aria-hidden="true">✓</span>' : ''}
            </a>
            <a role="menuitem" class="lang-choice${lang === 'en' ? ' is-active' : ''}" href="${esc(hrefEn)}" hreflang="en" data-lang-choice="en" data-target-key="${esc(keyEn)}">
              <span class="lang-choice-tag mono">EN</span>
              <span class="lang-choice-name">English</span>
              ${lang === 'en' ? '<span class="lang-check" aria-hidden="true">✓</span>' : ''}
            </a>
            <a role="menuitem" class="lang-choice${lang === 'ar' ? ' is-active' : ''}" href="${esc(hrefAr)}" hreflang="ar" data-lang-choice="ar" data-target-key="${esc(keyAr)}">
              <span class="lang-choice-tag mono">AR</span>
              <span class="lang-choice-name" dir="rtl">العربية</span>
              ${lang === 'ar' ? '<span class="lang-check" aria-hidden="true">✓</span>' : ''}
            </a>
          </div>
        </div>`;

  const orderServiceOptions = [
    { id: 'kurumsal', label: t3(lang, 'Kurumsal / Portfolyo Web Sitesi', 'Corporate / Portfolio Website', 'موقع تعريفي / شركة'), eta: t3(lang, '5–9 Gün', '5–9 Days', '5–9 أيام') },
    { id: 'webapp', label: t3(lang, 'Özel Web Uygulaması / SaaS', 'Custom Web App / SaaS', 'تطبيق ويب مخصص / SaaS'), eta: t3(lang, '2–4 Hafta', '2–4 Weeks', '2–4 أسابيع') },
    { id: 'ai', label: t3(lang, 'Yapay Zekâ / Chatbot / ONNX', 'AI Assistant / LLM / ONNX', 'ذكاء اصطناعي / بوت محادثة'), eta: t3(lang, '1–3 Hafta', '1–3 Weeks', '1–3 أسابيع') },
    { id: '3d', label: t3(lang, '3D WebGL & İnteraktif Vitrin', '3D WebGL & Interactive Launch', 'موقع ثلاثي الأبعاد WebGL'), eta: t3(lang, '2–3 Hafta', '2–3 Weeks', '2–3 أسابيع') },
    { id: 'extension', label: t3(lang, 'Tarayıcı Eklentisi (MV3)', 'Browser Extension (MV3)', 'إضافة متصفح Chrome/Edge'), eta: t3(lang, '1–2 Hafta', '1–2 Weeks', '1–2 أسبوع') },
    { id: 'revamp', label: t3(lang, 'Mevcut Site Yenileme & SEO', 'Site Redesign & Speed/SEO', 'تحديث موقع وتحسين SEO'), eta: t3(lang, '4–8 Gün', '4–8 Days', '4–8 أيام') },
  ];

  const orderBudgetOptions = [
    { id: 'starter', label: t3(lang, 'Başlangıç Paketi (Hızlı Teslim)', 'Starter Package (Fast Launch)', 'باقة البداية (تسليم سريع)') },
    { id: 'pro', label: t3(lang, 'Profesyonel Özel Proje', 'Pro Custom Product', 'مشروع احترافي متكامل') },
    { id: 'custom', label: t3(lang, 'Kapsamlı / Kurumsal Teklif', 'Enterprise / Custom Quote', 'عرض مخصص / متقدم') },
  ];

  const orderTimelineOptions = [
    { id: 'urgent', label: t3(lang, 'Acil (1 Hafta)', 'Urgent (1 Week)', 'عاجل (أسبوع)') },
    { id: 'standard', label: t3(lang, 'Standart (2–3 Hafta)', 'Standard (2–3 Weeks)', 'قياسي (2–3 أسابيع)') },
    { id: 'flexible', label: t3(lang, 'Esnek Takvim', 'Flexible Timeline', 'جدول مرن') },
  ];

  return `<!doctype html>
<html lang="${lang}" dir="${dir}" data-page-key="${esc(pageFile)}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="keywords" content="${esc(metaKeywords)}">
  <meta name="author" content="Halit Güneş (HaKING / HaKING06)">
  <meta name="creator" content="Halit Güneş (HaKING06)">
  <meta name="publisher" content="HaKING — Halit Güneş">
  <meta name="copyright" content="Halit Güneş (HaKING / haking.tr)">
  <meta name="owner" content="Halit Güneş">
  <meta name="designer" content="Halit Güneş (HaKING06)">
  <meta name="reply-to" content="${site.author.email}">
  <meta name="application-name" content="HaKING">
  <meta name="msapplication-tooltip" content="Halit Güneş (HaKING) — ${PROJECTS.length} ${t3(lang, 'Açık Kaynak Proje', 'Open-Source Projects', 'منتجاً مفتوح المصدر')}">
  <meta name="subject" content="${t3(lang, 'Halit Güneş (HaKING) — Yazılım Geliştirme, Açık Kaynak Projeler & Özel Sipariş', 'Halit Gunes (HaKING) — Software Engineering, Open-Source Products & Custom Development', 'خالط غونيش (HaKING) — هندسة البرمجيات والمشاريع المفتوحة وتطوير المواقع')}">
  <meta name="classification" content="Software Engineering, Portfolio, Open Source, C++20, AI, Web Development, ONNX, 3D WebGL">
  <meta name="coverage" content="Worldwide">
  <meta name="distribution" content="Global">
  <meta name="revisit-after" content="3 days">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="rating" content="general">
  <meta name="pinterest-rich-pin" content="true">
  <meta name="DC.title" content="${esc(title)}">
  <meta name="DC.creator" content="Halit Güneş (HaKING06)">
  <meta name="DC.subject" content="Halit Güneş, HaKING, Ritavo C++20, CS2 Studio, TUVAL, SPREAD, TO by HaKING, AI">
  <meta name="DC.description" content="${esc(description)}">
  <meta name="DC.publisher" content="HaKING (haking.tr)">
  <meta name="DC.language" content="${inLanguageCode}">
  <meta name="DC.identifier" content="${esc(canonicalUrl)}">
  <meta name="DC.rights" content="© 2027 Halit Güneş (haking.tr)">
  <meta name="geo.region" content="TR-34">
  <meta name="geo.placename" content="İstanbul">
  <meta name="geo.position" content="41.0082;28.9784">
  <meta name="ICBM" content="41.0082, 28.9784">
  <meta name="robots" content="${robotsContent}">
  <meta name="googlebot" content="${robotsContent}">
  <meta name="bingbot" content="${robotsContent}">
  <meta name="yandex" content="${noindex ? 'noindex, follow' : 'index, follow'}">
  <meta name="color-scheme" content="dark light">
  <meta name="theme-color" content="#f5f2eb" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0d0f11" media="(prefers-color-scheme: dark)">
  <meta name="theme-color" content="#0d0f11" id="meta-theme-color">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="HaKING">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="msapplication-TileColor" content="#0d0f11">
  <meta name="msapplication-config" content="${base}browserconfig.xml">
  <meta name="format-detection" content="telephone=no">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  ${hreflangTags}
  <link rel="alternate" type="application/rss+xml" title="HaKING — Halit Güneş RSS Feed" href="${site.domain}/rss.xml">
  <link rel="search" type="application/opensearchdescription+xml" title="HaKING Search" href="${site.domain}/opensearch.xml">
  <link rel="author" href="${site.domain}/${langPrefix}hakkimda.html">
  <link rel="me" href="${site.author.github}">
  <link rel="me" href="${site.author.googleDev}">
  <link rel="me" href="${site.author.linkedin}">
  <link rel="me" href="${site.author.bionluk}">
  <link rel="manifest" href="${base}manifest.webmanifest">
  <link rel="icon" href="${base}favicon.ico?v=${site.assetVersion}" sizes="any">
  <link rel="icon" type="image/png" href="${base}assets/images/brand/logo-64.png?v=${site.assetVersion}" sizes="64x64">
  <link rel="icon" type="image/png" href="${base}assets/images/brand/logo-192.png?v=${site.assetVersion}" sizes="192x192">
  <link rel="apple-touch-icon" sizes="180x180" href="${base}assets/images/brand/apple-touch-icon.png?v=${site.assetVersion}">
  <meta property="og:site_name" content="${t3(lang, 'HaKING — Halit Güneş (haking.tr)', 'HaKING — Halit Gunes (haking.tr)', 'HaKING — خالط غونيش (haking.tr)')}">
  <meta property="og:locale" content="${site.locale}">
  ${lang !== 'tr' ? '<meta property="og:locale:alternate" content="tr_TR">' : ''}
  ${lang !== 'en' ? '<meta property="og:locale:alternate" content="en_US">' : ''}
  ${lang !== 'ar' ? '<meta property="og:locale:alternate" content="ar_SA">' : ''}
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(absOgImage)}">
  <meta property="og:image:secure_url" content="${esc(absOgImage)}">
  <meta property="og:image:type" content="${ogImgType}">
  <meta property="og:image:alt" content="${esc(metaOgAlt)}">
  <meta property="og:image:width" content="${ogImageWidth}">
  <meta property="og:image:height" content="${ogImageHeight}">
  ${absSecondaryOg ? `<meta property="og:image" content="${esc(absSecondaryOg)}">\n  <meta property="og:image:alt" content="Halit Güneş (HaKING) Software Studio">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@HaKING06">
  <meta name="twitter:creator" content="@HaKING06">
  <meta name="twitter:domain" content="haking.tr">
  <meta name="twitter:url" content="${esc(canonicalUrl)}">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(absOgImage)}">
  <meta name="twitter:image:alt" content="${esc(metaOgAlt)}">
  <meta name="twitter:label1" content="${t3(lang, 'Geliştirici', 'Engineer', 'المطوّر')}">
  <meta name="twitter:data1" content="${t3(lang, 'Halit Güneş (HaKING06)', 'Halit Gunes (HaKING06)', 'خالط غونيش (HaKING06)')}">
  <meta name="twitter:label2" content="${t3(lang, 'Ekosistem', 'Ecosystem', 'المنظومة')}">
  <meta name="twitter:data2" content="${PROJECTS.length} ${t3(lang, 'Açık Kaynak Proje', 'Open-Source Projects', 'مشروع مفتوح')} · ${LIVE_SERVICES_COUNT} ${t3(lang, 'Canlı Servis', 'Live Services', 'خدمة حية')}">
  ${extraHead}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${fontsUrl}" rel="stylesheet">
  <script>(function(){try{var t=localStorage.getItem('haking_theme_v2');if(!t)t=window.matchMedia('(prefers-color-scheme:light)').matches?'light':'dark';if(t==='dark')document.documentElement.setAttribute('data-theme','dark');var fs=localStorage.getItem('haking_font_scale');if(fs)document.documentElement.style.setProperty('--prose-scale',fs);var ls=sessionStorage.getItem('haking_lang_scroll_v1');if(ls){var d=JSON.parse(ls);if(d&&Date.now()-d.ts<8000&&d.pageKey===document.documentElement.dataset.pageKey){if('scrollRestoration' in history)history.scrollRestoration='manual';document.documentElement.classList.add('lang-restoring');}}}catch(e){}})();</script>
  <link rel="stylesheet" href="${base}assets/style.css?v=${site.assetVersion}">
  <script defer src="${base}assets/vendor/gsap.min.js?v=${site.assetVersion}"></script>
  <script defer src="${base}assets/vendor/ScrollTrigger.min.js?v=${site.assetVersion}"></script>
  <script defer src="${base}assets/vendor/lenis.min.js?v=${site.assetVersion}"></script>
  <script defer src="${base}assets/site.js?v=${site.assetVersion}"></script>
  ${adsScript}
  ${schemaScripts}
</head>
<body>
  <a class="skip-link" href="#icerik">${t3(lang, 'İçeriğe geç', 'Skip to main content', 'انتقل إلى المحتوى الرئيسي')}</a>
  ${showReadingBar ? '<div class="reading-progress" aria-hidden="true"></div>' : ''}
  <header class="site-header" data-site-header>
    <nav class="nav wrap" aria-label="${t3(lang, 'Ana gezinme', 'Primary navigation', 'التنقل الرئيسي')}">
      <a class="brand" href="index.html" aria-label="${t3(lang, 'HaKING — Halit Güneş ana sayfa', 'HaKING — Halit Gunes home', 'HaKING — الصفحة الرئيسية')}">
        <img class="brand-mark" src="${base}assets/images/brand/logo-64.png?v=${site.assetVersion}" alt="HaKING HK emblem" width="38" height="38">
        <span class="brand-text">
          <span class="brand-name" dir="ltr">HaKING<span class="brand-dot">.tr</span></span>
          <span class="brand-sub">${t3(lang, 'Halit Güneş · Stüdyo', 'Halit Gunes · Studio', 'خالط غونيش · استوديو')}</span>
        </span>
      </a>
      <div class="nav-links" id="nav-links" data-lenis-prevent>
        ${navHtml}
        <div class="mobile-drawer-extras">
          <button type="button" class="btn btn-accent" style="width:100%;" data-open-order>${t3(lang, '⚡ Hızlı Proje Siparişi & İletişim', '⚡ Quick Project Order & Contact', '⚡ اطلب مشروعك وتواصل فوراً')}</button>
          <div class="mobile-drawer-divider mono">${t3(lang, 'DİL SEÇİMİ · KALDIĞIN YERDEN DEVAM ET', 'LANGUAGE · KEEPS SCROLL POSITION', 'اللغة · يحفظ موضع القراءة')}</div>
          <div class="drawer-lang-row">
            <a class="drawer-lang-btn${lang === 'tr' ? ' is-active' : ''}" href="${esc(hrefTr)}" data-lang-choice="tr" data-target-key="${esc(keyTr)}">TR · Türkçe</a>
            <a class="drawer-lang-btn${lang === 'en' ? ' is-active' : ''}" href="${esc(hrefEn)}" data-lang-choice="en" data-target-key="${esc(keyEn)}">EN · English</a>
            <a class="drawer-lang-btn${lang === 'ar' ? ' is-active' : ''}" href="${esc(hrefAr)}" data-lang-choice="ar" data-target-key="${esc(keyAr)}" dir="rtl">AR · العربية</a>
          </div>
          <div class="mobile-drawer-divider mono">${t3(lang, 'DOĞRUDAN KANALLAR', 'DIRECT CHANNELS', 'القنوات المباشرة')}</div>
          <div class="social-pills">
            <a class="social-pill social-bionluk" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk</span></a>
            <a class="social-pill social-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn</span></a>
            <a class="social-pill social-github" href="${site.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub</span></a>
            <a class="social-pill social-gdev" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(15)}<span>g.dev</span></a>
            <a class="social-pill" href="iletisim.html"><span>${t3(lang, 'İletişim →', 'Contact →', 'تواصل معنا →')}</span></a>
          </div>
        </div>
      </div>
      <div class="nav-tools">
        ${langSwitcherHtml}
        <button type="button" class="icon-btn" data-open-search aria-label="${t3(lang, 'Site içinde ara (Ctrl+K)', 'Search site (Ctrl+K)', 'بحث في الموقع (Ctrl+K)')}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <span class="search-btn-label">${t3(lang, 'Ara', 'Search', 'بحث')}</span>
          <kbd dir="ltr">Ctrl K</kbd>
        </button>
        <button type="button" class="icon-btn nav-sound-btn" data-sound-toggle aria-label="${t3(lang, 'Etkileşimli mikro ses efektlerini aç/kapat', 'Toggle subtle UI audio feedback', 'تبديل المؤثرات الصوتية الخفيفة')}" aria-pressed="false" title="${t3(lang, 'Web Audio Mikro Ses Efektleri', 'Web Audio Micro-Synth', 'مؤثرات صوتية خفيفة')}">
          ${iconSound(15)}
        </button>
        <button type="button" class="icon-btn" data-open-bookmarks aria-label="${t3(lang, 'Okuma listem', 'Reading list', 'قائمة القراءة')}">
          <span aria-hidden="true">★</span>
          <span class="bookmark-count" data-bookmark-count hidden>0</span>
        </button>
        <button type="button" class="icon-btn" data-theme-toggle aria-label="${t3(lang, 'Temayı değiştir', 'Toggle theme', 'تبديل المظهر')}" aria-pressed="false">
          <span data-theme-icon aria-hidden="true">☾</span>
        </button>
        <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-links">${t3(lang, 'Menü', 'Menu', 'القائمة')}</button>
      </div>
    </nav>
  </header>

  ${
    showSectionRail
      ? `<nav class="section-rail" aria-label="${t3(lang, 'Bölüm gezintisi', 'Section navigation', 'التنقل بين الأقسام')}" data-section-rail>
    <a href="#giris" data-rail-link="giris" aria-label="${t3(lang, 'Giriş', 'Intro', 'البداية')}"><span>${t3(lang, 'Giriş', 'Intro', 'البداية')}</span></a>
    <a href="#halit-gunes" data-rail-link="halit-gunes" aria-label="${t3(lang, 'Halit Güneş', 'Halit Gunes', 'خالط غونيش')}"><span>${t3(lang, 'Halit Güneş', 'Halit Gunes', 'خالط غونيش')}</span></a>
    <a href="#hikaye-akis" data-rail-link="hikaye-akis" aria-label="Scroll Cinema"><span>${t3(lang, 'Akış', 'Story', 'القصة')}</span></a>
    <a href="#afisler" data-rail-link="afisler" aria-label="${t3(lang, 'Öne Çıkan Afişler', 'Posters', 'الملصقات')}"><span>${t3(lang, 'Afişler', 'Posters', 'الملصقات')}</span></a>
    <a href="#amiral" data-rail-link="amiral" aria-label="${t3(lang, 'Amiral Ürünler', 'Flagships', 'الأبرز')}"><span>${t3(lang, 'Amiral', 'Flagships', 'الأبرز')}</span></a>
    <a href="#ekosistem-3d" data-rail-link="ekosistem-3d" aria-label="${t3(lang, '3D Harita', '3D Map', 'خريطة 3D')}"><span>${t3(lang, '3D Harita', '3D Map', 'خريطة 3D')}</span></a>
    <a href="#surumler" data-rail-link="surumler" aria-label="${t3(lang, 'Son Sürümler', 'Releases', 'الإصدارات')}"><span>${t3(lang, 'Sürümler', 'Releases', 'الإصدارات')}</span></a>
    <a href="#projeler" data-rail-link="projeler" aria-label="${PROJECTS.length} ${t3(lang, 'Proje', 'Projects', 'مشروع')}"><span>${t3(lang, 'Projeler', 'Projects', 'المشاريع')}</span></a>
    <a href="#haberler" data-rail-link="haberler" aria-label="${t3(lang, 'Haberler', 'News', 'الأخبار')}"><span>${t3(lang, 'Haberler', 'News', 'الأخبار')}</span></a>
    <a href="#haking-nedir" data-rail-link="haking-nedir" aria-label="HaKING & FAQ"><span>HaKING</span></a>
  </nav>`
      : ''
  }

  <main id="icerik">
${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <!-- Prominent Studio Direct Order / Contact Ribbon above Footer Columns -->
      <div class="footer-order-banner" data-spotlight>
        <div>
          <div class="eyebrow" style="margin-bottom:6px;"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'YENİ PROJELER İÇİN MÜSAİT · 24 SAAT İÇİNDE YANIT', 'AVAILABLE FOR NEW PROJECTS · <24H REPLY', 'متاح للمشاريع الجديدة · رد خلال 24 ساعة')}</div>
          <h3>${t3(lang, 'Web sitesi, özel yazılım veya AI projesi mi yaptırmak istiyorsunuz?', 'Ready to commission a high-speed website, custom app, or AI tool?', 'هل ترغب في طلب موقع ويب سريع، تطبيق مخصص أو أداة ذكاء اصطناعي؟')}</h3>
          <p>${t3(lang, 'Doğrudan bu siteden 20 saniyede sipariş kartınızı oluşturabilir, Bionluk güvencesiyle sipariş verebilir veya e-posta/LinkedIn üzerinden hemen iletişime geçebilirsiniz.', 'Create your order card right here in 20 seconds, book safely via Bionluk escrow, or reach out directly via email or LinkedIn.', 'أنشئ بطاقة طلبك هنا خلال 20 ثانية، أو احجز بأمان عبر Bionluk أو تواصل مباشرة عبر البريد الإلكتروني أو LinkedIn.')}</p>
        </div>
        <div class="actions">
          <button type="button" class="btn btn-accent btn-magnetic" data-open-order>${t3(lang, '⚡ Hızlı Sipariş Oluştur', '⚡ Start Quick Order', '⚡ ابدأ طلبك الآن')}</button>
          <a class="btn btn-forest btn-icon" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>${t3(lang, 'Bionluk Sipariş ↗', 'Order on Bionluk ↗', 'اطلب عبر Bionluk ↗')}</span></a>
          <a class="btn btn-secondary" href="iletisim.html">${t3(lang, 'İletişim →', 'Contact →', 'تواصل →')}</a>
        </div>
      </div>

      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            <img class="brand-mark" src="${base}assets/images/brand/logo-64.png?v=${site.assetVersion}" alt="HaKING HK emblem" width="38" height="38" loading="lazy">
            <span class="brand-text">
              <span class="brand-name" dir="ltr">HaKING<span class="brand-dot">.tr</span></span>
              <span class="brand-sub">${t3(lang, 'Halit Güneş · HaKING06', 'Halit Gunes · HaKING06', 'خالط غونيش · HaKING06')}</span>
            </span>
          </a>
          <p>${t3(
            lang,
            `<strong>Halit Güneş (HaKING)</strong> bağımsız yazılım stüdyosu ve teknoloji yayını. ${PROJECTS.length} açık kaynak GitHub projesi, ${LIVE_SERVICES_COUNT} canlı <code>*.haking.tr</code> servisi ve özel yazılım geliştirme.`,
            `Independent software studio &amp; engineering publication by <strong>Halit Gunes (HaKING)</strong>. ${PROJECTS.length} open-source GitHub products, ${LIVE_SERVICES_COUNT} live <code>*.haking.tr</code> services, and bespoke web engineering.`,
            `استوديو البرمجيات المستقل لـ <strong>خالط غونيش (HaKING)</strong>. ${PROJECTS.length} مشروعاً مفتوح المصدر، ${LIVE_SERVICES_COUNT} خدمة حية على <code>*.haking.tr</code> وتطوير مواقع وتطبيقات مخصصة.`
          )}</p>
          <div class="social-pills" style="margin-top:16px;">
            <a class="social-pill social-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn</span></a>
            <a class="social-pill social-bionluk" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk</span></a>
            <a class="social-pill social-github" href="${site.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub</span></a>
            <a class="social-pill social-gdev" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(15)}<span>g.dev</span></a>
            <a class="social-pill social-youtube" href="${site.author.youtube}" target="_blank" rel="noopener noreferrer">${iconYouTube(15)}<span>YouTube</span></a>
            <a class="social-pill social-steam" href="${site.author.steam}" target="_blank" rel="noopener noreferrer">${iconSteam(15)}<span>Steam</span></a>
            <a class="social-pill social-coffee" href="${site.author.support}" target="_blank" rel="noopener noreferrer">${iconCoffee(15)}<span>${t3(lang, 'Destek', 'Support', 'دعم')}</span></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>${t3(lang, 'Amiral Ürünler', 'Flagship Products', 'المنتجات الرائدة')}</h4>
          <ul>
            <li><a href="proje-ritavo.html">Ritavo (C++20 · v1.4.0)</a></li>
            <li><a href="proje-cs2studio.html">CS2 Studio (v0.20.0)</a></li>
            <li><a href="proje-tuval.html">TUVAL Web Studio (v21.0)</a></li>
            <li><a href="proje-spread.html">SPREAD (v14.3.1)</a></li>
            <li><a href="proje-to.html">TO by HaKING (v0.6.1)</a></li>
            <li><a href="projects.html">${t3(lang, `Tüm ${PROJECTS.length} Proje →`, `All ${PROJECTS.length} Projects →`, `جميع المشاريع (${PROJECTS.length}) →`)}</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>${t3(lang, 'Araçlar & Yayın', 'Tools & Editorial', 'الأدوات والمقالات')}</h4>
          <ul>
            <li><a href="araclar.html">${t3(lang, 'Online Araçlar (5 Araç)', 'Online Tools (5 Free)', 'أدوات مجانية (5 أدوات)')}</a></li>
            <li><a href="durum.html">${t3(lang, `Canlı Durum (${LIVE_SERVICES_COUNT + 1} Servis)`, `Live Status (${LIVE_SERVICES_COUNT + 1} Services)`, `الحالة الحية (${LIVE_SERVICES_COUNT + 1} خدمة)`)}</a></li>
            <li><a href="haberler.html">${t3(lang, 'Teknoloji Haberleri', 'Releases & News', 'الأخبار والإصدارات')}</a></li>
            <li><a href="blog.html">${t3(lang, 'Mühendislik Yazıları', 'Engineering Articles', 'المقالات الهندسية')}</a></li>
            <li><a href="${isSub ? '../haking-ai-prompt-modu.html' : 'haking-ai-prompt-modu.html'}">${t3(lang, 'HaKING Prompt Modu', 'HaKING Prompt Mode (TR)', 'وضع البرومبت Prompt Mode')}</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>${t3(lang, 'Halit Güneş & Sipariş', 'Halit Gunes & Orders', 'خالط غونيش والطلبات')}</h4>
          <ul>
            <li><a href="hakkimda.html">${t3(lang, 'Halit Güneş Kimdir?', 'About Halit Gunes', 'عن خالط غونيش')}</a></li>
            <li><a href="hakkimda.html#google-developer">${t3(lang, `Google Dev (${site.googleDevBadges.length} Rozet)`, `Google Dev (${site.googleDevBadges.length} Badges)`, `مطورو Google (${site.googleDevBadges.length} شارة)`)}</a></li>
            <li><a href="github.html">GitHub (${PROJECTS.length})</a></li>
            <li><a href="proje-yaptir.html">${t3(lang, 'Web Sitesi & Proje Yaptır', 'Hire / Build a Website', 'اطلب موقعاً أو تطبيقاً')}</a></li>
            <li><a href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Bionluk Sipariş ↗', 'Bionluk Escrow ↗', 'اطلب عبر Bionluk ↗')}</a></li>
            <li><a href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer">${t3(lang, 'LinkedIn Profili ↗', 'LinkedIn Profile ↗', 'حساب LinkedIn ↗')}</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>${t3(lang, 'Güven & İletişim', 'Trust & Contact', 'الثقة والتواصل')}</h4>
          <ul>
            <li><a href="iletisim.html">${t3(lang, 'İletişim', 'Contact', 'اتصل بنا')}</a></li>
            <li><a href="yayin-ilkeleri.html">${t3(lang, 'Yayın İlkeleri', 'Editorial Policy', 'سياسة النشر')}</a></li>
            <li><a href="gizlilik-politikasi.html">${t3(lang, 'Gizlilik Politikası', 'Privacy Policy', 'سياسة الخصوصية')}</a></li>
            <li><a href="cerez-politikasi.html">${t3(lang, 'Çerez Politikası', 'Cookie Policy', 'سياسة ملفات الارتباط')}</a></li>
            <li><a href="terms.html">${t3(lang, 'Kullanım Koşulları', 'Terms of Use', 'شروط الاستخدام')}</a></li>
            <li><a href="site-haritasi.html">${t3(lang, 'Site Haritası', 'Sitemap', 'خريطة الموقع')}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span data-year>2027</span> HaKING (haking.tr) · ${esc(site.author.name)} (${esc(site.author.handle)}) · ${esc(site.author.city)}</span>
        <div class="footer-bottom-links">
          <a href="${esc(hrefTr)}" data-lang-choice="tr" data-target-key="${esc(keyTr)}"${lang === 'tr' ? ' aria-current="true"' : ''}>Türkçe</a>
          <a href="${esc(hrefEn)}" data-lang-choice="en" data-target-key="${esc(keyEn)}"${lang === 'en' ? ' aria-current="true"' : ''}>English</a>
          <a href="${esc(hrefAr)}" data-lang-choice="ar" data-target-key="${esc(keyAr)}"${lang === 'ar' ? ' aria-current="true"' : ''}>العربية</a>
          <button type="button" data-open-cookie-settings class="footer-link-btn">${t3(lang, 'Çerez Tercihleri', 'Cookie Settings', 'إعدادات الكوكيز')}</button>
          <a href="#icerik">${t3(lang, 'Yukarı ↑', 'Top ↑', 'للأعلى ↑')}</a>
        </div>
      </div>
    </div>
  </footer>

  ${mobileStickyBar}

  <!-- Floating Desktop Quick-Order & Direct Contact Availability Pill -->
  <button type="button" class="quick-order-fab" id="quick-order-fab" data-open-order aria-label="${t3(lang, 'Hızlı proje siparişi ve iletişim', 'Start quick project order or contact', 'ابدأ طلب مشروعك أو تواصل معنا')}">
    <span class="qof-dot" aria-hidden="true"></span>
    <span class="qof-label">${t3(lang, 'Sipariş Ver · İletişim', 'Order · Contact', 'اطلب مشروعك · تواصل')}</span>
  </button>

  <!-- Dedicated Native-Style Mobile Bottom Navigation Dock (<= 880px) -->
  <nav class="mobile-app-dock" aria-label="${t3(lang, 'Mobil hızlı gezinme', 'Mobile quick navigation', 'التنقل السريع للجوال')}">
    <a class="dock-item${dockActive('home')}" href="index.html">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>
      <span>${t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية')}</span>
    </a>
    <a class="dock-item${dockActive('projects')}" href="projects.html">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
      <span>${t3(lang, 'Projeler', 'Projects', 'المشاريع')}</span>
    </a>
    <button type="button" class="dock-item dock-search-pill" data-open-search aria-label="${t3(lang, 'Ara', 'Search', 'بحث')}">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg>
      <span>${t3(lang, 'Ara', 'Search', 'بحث')}</span>
    </button>
    <a class="dock-item${dockActive('about')}" href="hakkimda.html">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.8 4.8-5.5 8-5.5s6.4 1.7 8 5.5"/></svg>
      <span>${t3(lang, 'Halit', 'Halit', 'عنّي')}</span>
    </a>
    <button type="button" class="dock-item dock-order-item${dockActive('hire')}" data-open-order aria-label="${t3(lang, 'Hızlı Sipariş Ver', 'Order Project', 'اطلب مشروعك')}">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>
      <span>${t3(lang, 'Sipariş', 'Order', 'اطلب')}</span>
    </button>
  </nav>

  <button type="button" class="back-to-top" id="back-to-top" aria-label="${t3(lang, 'Yukarı çık', 'Back to top', 'العودة للأعلى')}" hidden>↑</button>

  <!-- Live Toast Feedback Stack -->
  <div class="toast-stack" id="toast-stack" role="status" aria-live="polite" aria-atomic="true"></div>

  <!-- Global Quick Order & Direct Contact Modal (Available on Every Page in TR / EN / AR!) -->
  <div class="modal-backdrop quickview-backdrop sheet-backdrop" id="order-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="order-modal-title" hidden>
    <div class="modal-box quickview-box order-modal-box sheet-box" data-lenis-prevent>
      <div class="sheet-handle" aria-hidden="true"><span></span></div>
      <div class="quickview-head order-modal-head">
        <div class="quickview-badges">
          <span class="live-pill mono" style="font-size:0.7rem;">${t3(lang, 'Müsait · 24 Saat Yanıt', 'Available · <24h Reply', 'متاح · رد خلال 24 ساعة')}</span>
          <strong id="order-modal-title">${t3(lang, 'Hızlı Proje Siparişi & Doğrudan İletişim', 'Quick Project Order & Direct Contact', 'طلب مشروع سريع والتواصل المباشر')}</strong>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-close-order aria-label="${t3(lang, 'Kapat', 'Close', 'إغلاق')}">${t3(lang, 'Kapat ✕', 'Close ✕', 'إغلاق ✕')}</button>
      </div>

      <form class="quickview-body order-modal-body" id="quick-order-form" data-lenis-prevent>
        <p class="order-intro-note">${t3(
          lang,
          'İhtiyacınızı 20 saniyede seçin; sistem anında yapılandırılmış sipariş kartınızı oluştursun. Tek tıkla <strong>Bionluk</strong> güvencesiyle sipariş verebilir, <strong>e-posta</strong> gönderebilir veya <strong>LinkedIn</strong>’den iletebilirsiniz.',
          'Pick your scope in 20 seconds to generate an instant structured order ticket. Submit via <strong>Bionluk escrow</strong>, prefilled <strong>Email</strong>, or <strong>LinkedIn</strong> in one click.',
          'اختر تفاصيل مشروعك في 20 ثانية لتوليد بطاقة طلب منظمة فوراً، ثم أرسلها بنقرة واحدة عبر <strong>Bionluk</strong> أو <strong>البريد الإلكتروني</strong> أو <strong>LinkedIn</strong>.'
        )}</p>

        <div class="order-step-block">
          <span class="order-step-label mono">01 · ${t3(lang, 'NE YAPTIRMAK İSTİYORSUNUZ?', 'WHAT ARE WE BUILDING?', 'ما المشروع الذي تريد تنفيذه؟')}</span>
          <div class="order-pill-grid" role="radiogroup" aria-label="${t3(lang, 'Hizmet türü', 'Service type', 'نوع الخدمة')}">
            ${orderServiceOptions
              .map(
                (s, idx) => `<button type="button" class="order-choice-btn${idx === 0 ? ' is-active' : ''}" data-order-service="${esc(s.id)}" data-order-label="${esc(s.label)}" data-order-eta="${esc(s.eta)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">
                  <strong>${esc(s.label)}</strong>
                  <small class="mono">${esc(s.eta)}</small>
                </button>`
              )
              .join('')}
          </div>
        </div>

        <div class="grid-2" style="gap:12px;">
          <div class="form-row">
            <label for="qo-budget">${t3(lang, '02 · Paket / Bütçe Seviyesi', '02 · Package / Tier', '02 · الباقة / مستوى الميزانية')}</label>
            <select id="qo-budget" name="budget">
              ${orderBudgetOptions.map((o) => `<option value="${esc(o.label)}">${esc(o.label)}</option>`).join('')}
            </select>
          </div>
          <div class="form-row">
            <label for="qo-timeline">${t3(lang, '03 · Hedef Teslim Süresi', '03 · Target Timeline', '03 · مدة التسليم المطلوبة')}</label>
            <select id="qo-timeline" name="timeline">
              ${orderTimelineOptions.map((o, idx) => `<option value="${esc(o.label)}"${idx === 1 ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="grid-2" style="gap:12px;">
          <div class="form-row">
            <label for="qo-name">${t3(lang, 'Adınız / Markanız', 'Your Name / Brand', 'الاسم أو العلامة التجارية')}</label>
            <input id="qo-name" name="name" type="text" placeholder="${t3(lang, 'Örn. Ahmet Yılmaz / Stüdyo', 'e.g. Alex Morgan / Studio', 'مثال: أحمد علي / شركة')}">
          </div>
          <div class="form-row">
            <label for="qo-contact">${t3(lang, 'E-posta veya İletişim Kanalı', 'Email or Contact Handle', 'البريد الإلكتروني أو وسيلة التواصل')}</label>
            <input id="qo-contact" name="contact" type="text" placeholder="${t3(lang, 'ornek@mail.com veya @kullanici', 'you@domain.com or @handle', 'name@domain.com أو حسابك')}">
          </div>
        </div>

        <div class="form-row">
          <label for="qo-notes">${t3(lang, 'Proje Özeti & Beklentiler (İsteğe bağlı)', 'Project Summary & Goals (Optional)', 'ملخص المشروع والأهداف (اختياري)')}</label>
          <textarea id="qo-notes" name="notes" style="min-height:76px;" placeholder="${t3(lang, 'Örn. Mevcut markamız için çok dilli, çok hızlı açılan modern bir web sitesi ve iletişim akışı istiyoruz...', 'e.g. Looking for a fast multilingual landing page or custom dashboard with clean SEO...', 'مثال: أرغب في تصميم موقع سريع متعدد اللغات أو تطبيق ويب مخصص...')}"></textarea>
        </div>

        <div class="order-ticket-preview">
          <div class="order-ticket-top">
            <span class="mono" id="qo-ticket-id">TICKET #HK-2027</span>
            <button type="button" class="mini-util-btn" id="qo-copy-btn">${t3(lang, 'Sipariş Özeti Kopyala', 'Copy Order Summary', 'نسخ ملخص الطلب')}</button>
          </div>
          <pre id="qo-preview" class="mono"></pre>
        </div>

        <p id="qo-status" class="mono" style="margin:0;font-size:0.78rem;color:var(--forest);" aria-live="polite"></p>
      </form>

      <div class="quickview-foot order-modal-foot">
        <a class="btn btn-forest btn-sm btn-icon" id="qo-bionluk-btn" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>${t3(lang, 'Kopyala & Bionluk’ta Sipariş Ver ↗', 'Copy & Order on Bionluk ↗', 'نسخ والطلب عبر Bionluk ↗')}</span></a>
        <a class="btn btn-accent btn-sm" id="qo-mailto-btn" href="mailto:${site.author.email}">${t3(lang, 'E-posta ile Gönder ↗', 'Send via Email ↗', 'إرسال عبر البريد ↗')}</a>
        <a class="btn btn-secondary btn-sm btn-icon" id="qo-linkedin-btn" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(14)}<span>${t3(lang, 'LinkedIn Mesaj ↗', 'LinkedIn DM ↗', 'رسالة LinkedIn ↗')}</span></a>
        <a class="text-link" href="proje-yaptir.html" style="margin-inline-start:auto;font-size:0.82rem;">${t3(lang, 'Tam Paketler & Hesaplayıcı →', 'Full Packages & Estimator →', 'الباقات والحاسبة الكاملة →')}</a>
      </div>
    </div>
  </div>

  <!-- Apple-Style Glassmorphism Artwork & Poster Lightbox Viewer -->
  <div class="modal-backdrop lightbox-backdrop" id="lightbox-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="lightbox-title" hidden>
    <div class="lightbox-box">
      <div class="lightbox-head">
        <div class="lightbox-meta">
          <span class="tag tag-accent" id="lightbox-badge">${t3(lang, 'VİTRİN', 'SHOWCASE', 'معرض')}</span>
          <strong id="lightbox-title">${t3(lang, 'Görsel Önizleme', 'Visual Preview', 'معاينة مرئية')}</strong>
        </div>
        <div class="lightbox-controls">
          <button type="button" class="btn btn-secondary btn-sm" id="lightbox-prev" aria-label="${t3(lang, 'Önceki görsel', 'Previous image', 'الصورة السابقة')}">←</button>
          <span class="mono lightbox-counter" id="lightbox-counter">1 / 1</span>
          <button type="button" class="btn btn-secondary btn-sm" id="lightbox-next" aria-label="${t3(lang, 'Sonraki görsel', 'Next image', 'الصورة التالية')}">→</button>
          <button type="button" class="btn btn-secondary btn-sm" data-close-lightbox aria-label="${t3(lang, 'Kapat', 'Close', 'إغلاق')}">✕</button>
        </div>
      </div>
      <figure class="lightbox-stage" id="lightbox-stage">
        <img id="lightbox-img" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="" width="1200" height="675" loading="lazy">
      </figure>
      <div class="lightbox-foot">
        <p id="lightbox-desc"></p>
        <div class="lightbox-actions" id="lightbox-actions"></div>
      </div>
    </div>
  </div>

  <!-- Global Search Command Modal (Desktop Palette / Mobile Bottom Sheet) -->
  <div class="modal-backdrop sheet-backdrop" id="search-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="search-modal-title" hidden>
    <div class="modal-box sheet-box">
      <div class="sheet-handle" aria-hidden="true"><span></span></div>
      <div class="modal-search-bar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <label for="global-search-input" id="search-modal-title" class="sr-only">${t3(lang, 'Site içinde ara', 'Search site', 'بحث في الموقع')}</label>
        <input id="global-search-input" type="search" placeholder="${t3(lang, 'Halit Güneş, Ritavo, CS2 Studio, TUVAL, SPREAD, TO, HaKING AI...', 'Halit Gunes, Ritavo, CS2 Studio, TUVAL, SPREAD, TO, HaKING AI...', 'ابحث عن مشروع، أداة، Ritavo، CS2 Studio، TUVAL أو اطلب موقعاً...')}" autocomplete="off">
        <button type="button" class="btn btn-secondary btn-sm" data-close-search>${t3(lang, 'Kapat', 'Close', 'إغلاق')}</button>
      </div>
      <div class="cmd-scope-bar" role="tablist" aria-label="${t3(lang, 'Arama kapsamı', 'Search scope', 'نطاق البحث')}">
        <button type="button" class="cmd-scope is-active" data-cmd-scope="all">${t3(lang, 'Tümü', 'All', 'الكل')}</button>
        <button type="button" class="cmd-scope" data-cmd-scope="Proje">${t3(lang, 'Projeler', 'Projects', 'المشاريع')}</button>
        <button type="button" class="cmd-scope" data-cmd-scope="yazi">${t3(lang, 'Yazılar', 'Articles', 'المقالات')}</button>
        <button type="button" class="cmd-scope" data-cmd-scope="action">${t3(lang, 'Hızlı Komutlar', 'Commands', 'أوامر سريعة')}</button>
      </div>
      <div class="modal-results" id="global-search-results"></div>
      <div class="modal-foot">
        <span id="global-search-count">${t3(lang, 'Hazır', 'Ready', 'جاهز')}</span>
        <span>${t3(lang, '↑↓ Gezin · Enter Aç · T Tema · Esc Kapat', '↑↓ Navigate · Enter Open · T Theme · Esc Close', '↑↓ تنقّل · Enter فتح · T مظهر · Esc إغلاق')}</span>
      </div>
    </div>
  </div>

  <!-- Reading List / Bookmarks Modal -->
  <div class="modal-backdrop sheet-backdrop" id="bookmarks-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="bookmarks-modal-title" hidden>
    <div class="modal-box sheet-box">
      <div class="sheet-handle" aria-hidden="true"><span></span></div>
      <div class="modal-search-bar">
        <strong id="bookmarks-modal-title" style="flex:1;">${t3(lang, 'Okuma Listem (Yerel Kayıt)', 'Saved Reading List (Local)', 'قائمة المحفوظات (محلياً)')}</strong>
        <button type="button" class="btn btn-secondary btn-sm" data-close-bookmarks>${t3(lang, 'Kapat', 'Close', 'إغلاق')}</button>
      </div>
      <div class="modal-results" id="bookmarks-list"></div>
      <div class="modal-foot">
        <span>${t3(lang, 'Kayıtlar yalnızca bu tarayıcıda saklanır.', 'Saved entries remain strictly in your local browser.', 'تبقى محفوظاتك داخل متصفحك فقط.')}</span>
      </div>
    </div>
  </div>

  <!-- Interactive Project Quick-Inspect Drawer / Mobile Bottom Sheet -->
  <div class="modal-backdrop quickview-backdrop sheet-backdrop" id="project-quickview-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="qv-title" hidden>
    <div class="modal-box quickview-box sheet-box" data-lenis-prevent>
      <div class="sheet-handle" aria-hidden="true"><span></span></div>
      <div class="quickview-head">
        <div class="quickview-badges" id="qv-badges"></div>
        <button type="button" class="btn btn-secondary btn-sm" data-close-quickview aria-label="${t3(lang, 'Hızlı önizlemeyi kapat', 'Close quick preview', 'إغلاق المعاينة السريعة')}">${t3(lang, 'Kapat ✕', 'Close ✕', 'إغلاق ✕')}</button>
      </div>
      <div class="quickview-body" id="qv-body" data-lenis-prevent></div>
      <div class="quickview-foot" id="qv-foot"></div>
    </div>
  </div>

  <!-- Cookie & Storage Notice -->
  <aside class="cookie-bar" id="cookie-bar" aria-label="${t3(lang, 'Çerez ve depolama bildirimi', 'Cookie and storage notice', 'إشعار ملفات الارتباط والتخزين')}" hidden>
    <h4>${t3(lang, 'Çerezler ve Yerel Depolama', 'Cookies & Local Storage', 'ملفات الارتباط والتخزين المحلي')}</h4>
    <p>${t3(
      lang,
      'haking.tr tema ve okuma listesi için yerel depolama kullanır. Google AdSense reklamları etkin olduğunda üçüncü taraf reklam çerezleri kullanılabilir. <a href="cerez-politikasi.html">Çerez Politikası</a> · <a href="gizlilik-politikasi.html">Gizlilik</a>',
      'haking.tr stores theme and reading-list preferences locally. When Google AdSense ads are active, third-party ad cookies may be used. <a href="cerez-politikasi.html">Cookie Policy</a> · <a href="gizlilik-politikasi.html">Privacy</a>',
      'يستخدم haking.tr التخزين المحلي لحفظ المظهر وقائمة المحفوظات. عند تفعيل Google AdSense قد تُستخدم ملفات ارتباط إعلانية. <a href="cerez-politikasi.html">سياسة الكوكيز</a> · <a href="gizlilik-politikasi.html">الخصوصية</a>'
    )}</p>
    <div class="cookie-actions">
      <button type="button" class="btn btn-sm" data-cookie-choice="accepted">${t3(lang, 'Anladım', 'Got it', 'حسناً')}</button>
      <button type="button" class="btn btn-secondary btn-sm" data-cookie-choice="essential">${t3(lang, 'Yalnızca Temel', 'Essential only', 'الأساسي فقط')}</button>
      <a class="text-link" href="cerez-politikasi.html" style="font-size:0.82rem;margin-inline-start:auto;">${t3(lang, 'Ayrıntılar →', 'Details →', 'التفاصيل →')}</a>
    </div>
  </aside>
</body>
</html>
`;
}

export function renderBreadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
    ${items
      .map((it, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast) return `<span aria-current="page">${esc(it.name)}</span>`;
        return `<a href="${it.href}">${esc(it.name)}</a><span aria-hidden="true">/</span>`;
      })
      .join('')}
  </nav>`;
}

export function renderHoloPass({ eager = false, lang = 'tr' } = {}) {
  const isSub = lang === 'en' || lang === 'ar';
  const site = getSite(lang);
  const base = isSub ? '../' : '';
  return `<div class="holo-card-scene" data-holo-card role="button" tabindex="0" aria-pressed="false" aria-label="${t3(lang, 'Halit Güneş 3D holografik kimlik kartını çevir', 'Flip Halit Gunes 3D holographic developer card', 'اقلب بطاقة المطور ثلاثية الأبعاد')}">
    <div class="holo-card">
      <div class="holo-face holo-face-front">
        <span class="holo-foil" aria-hidden="true"></span>
        <span class="holo-glare" aria-hidden="true"></span>
        <div class="holo-top-bar">
          <span class="holo-serial mono" dir="ltr">ID // HAKING-06</span>
          <span class="live-pill holo-live">${t3(lang, 'İş Birliği Açık', 'Open to Work', 'متاح للعمل')}</span>
        </div>
        <figure class="holo-photo-wrap">
          <img src="${base}${site.author.photo}" alt="${esc(site.author.photoAlt)}" width="900" height="900" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''}>
          <figcaption class="holo-caption">
            <div>
              <strong>${esc(site.author.name)}</strong>
              <span class="mono">${t3(lang, 'Full-Stack, C++20 & AI · İstanbul', 'Full-Stack, C++20 & AI · Istanbul', 'Full-Stack وC++20 وAI · إسطنبول')}</span>
            </div>
            <span class="holo-flip-cue mono">${t3(lang, '↻ Çevir', '↻ Flip', '↻ اقلب')}</span>
          </figcaption>
        </figure>
      </div>
      <div class="holo-face holo-face-back">
        <span class="holo-foil" aria-hidden="true"></span>
        <span class="holo-glare" aria-hidden="true"></span>
        <div class="holo-top-bar">
          <span class="holo-serial mono">${t3(lang, 'HALİT GÜNEŞ · KİMLİK', 'HALIT GUNES · PASS', 'خالط غونيش · بطاقة')}</span>
          <span class="holo-flip-cue mono">${t3(lang, '↻ Ön Yüz', '↻ Front', '↻ الوجه الأمامي')}</span>
        </div>
        <div class="holo-back-body">
          <div class="holo-back-eyebrow mono">${t3(lang, 'HAKING.TR · KURUCU KARTI', 'HAKING.TR · FOUNDER PASS', 'HAKING.TR · بطاقة المؤسس')}</div>
          <h3>${esc(site.author.name)}</h3>
          <p class="holo-back-role">${t3(lang, 'Yazılım Geliştirici & Full-Stack / AI Ürün Mimarı', 'Full-Stack, Systems & AI Product Engineer', 'مهندس برمجيات Full-Stack والأنظمة والذكاء الاصطناعي')}</p>
          <dl class="holo-back-specs">
            <div><dt class="mono">${t3(lang, 'Üniversite', 'University', 'الجامعة')}</dt><dd>${t3(lang, 'İstanbul Kültür Üni. · Bilgisayar Prog.', 'Istanbul Kultur Uni. · Comp. Prog.', 'جامعة إسطنبول كولتور · برمجة')}</dd></div>
            <div><dt class="mono">${t3(lang, 'Ekosistem', 'Ecosystem', 'المنظومة')}</dt><dd>${PROJECTS.length} ${t3(lang, 'Açık Kaynak', 'Open-Source', 'مفتوح المصدر')} · ${LIVE_SERVICES_COUNT} ${t3(lang, 'Canlı Servis', 'Live', 'خدمة حية')}</dd></div>
            <div><dt class="mono">${t3(lang, 'Yığın', 'Core Stack', 'التقنيات')}</dt><dd dir="ltr">C++20, JS/TS, ONNX AI, FastAPI, Three.js, D1</dd></div>
            <div><dt class="mono">${t3(lang, 'E-posta', 'Email', 'البريد')}</dt><dd class="mono" dir="ltr">${site.author.email}</dd></div>
          </dl>
          <div class="holo-back-socials" data-holo-stop>
            <a class="social-pill social-github" href="${site.author.github}" target="_blank" rel="noopener noreferrer me" aria-label="Halit Gunes GitHub">${iconGitHub(14)}<span>GitHub</span></a>
            <a class="social-pill social-gdev" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me" aria-label="Halit Gunes Google Developer">${iconGoogleDev(14)}<span>g.dev</span></a>
            <a class="social-pill social-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me" aria-label="Halit Gunes LinkedIn">${iconLinkedIn(14)}<span>LinkedIn</span></a>
            <a class="social-pill social-bionluk" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me" aria-label="Halit Gunes Bionluk">${iconBionluk(14)}<span>Bionluk</span></a>
          </div>
          <a class="btn btn-accent btn-sm btn-icon holo-vcard-btn" href="${base}${site.author.vcard}" download="Halit-Gunes-HaKING.vcf" data-holo-stop>${iconVCard(15)}<span>${t3(lang, 'Rehbere Kaydet (.vcf)', 'Save Contact (.vcf)', 'حفظ جهة الاتصال (.vcf)')}</span></a>
        </div>
      </div>
    </div>
  </div>`;
}

export function renderAuthorBox(lang = 'tr') {
  const isSub = lang === 'en' || lang === 'ar';
  const site = getSite(lang);
  const base = isSub ? '../' : '';
  return `<section class="author-card" aria-label="${t3(lang, 'Yazar Halit Güneş (HaKING) hakkında', 'About author Halit Gunes (HaKING)', 'عن المطوّر خالط غونيش (HaKING)')}">
    <img src="${base}${site.author.photo}" alt="${esc(site.author.photoAlt)}" width="84" height="84" loading="lazy">
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">${t3(lang, 'YAZAR & GELİŞTİRİCİ · HAKING KURUCUSU', 'AUTHOR & ENGINEER · FOUNDER OF HAKING', 'المطوّر والمؤسس · HAKING')}</div>
      <h3>${esc(site.author.name)} (${esc(site.author.handle)})</h3>
      <p>${esc(site.author.bioShort)}</p>
      <div class="social-pills" style="margin-top:12px;">
        <button type="button" class="social-pill social-order-pill" data-open-order><span>${t3(lang, '⚡ Sipariş / Teklif Al', '⚡ Order / Hire', '⚡ اطلب مشروعك')}</span></button>
        <a class="social-pill" href="hakkimda.html"><span>${t3(lang, 'Halit Güneş Kimdir? →', 'About Halit Gunes →', 'عن خالط غونيش →')}</span></a>
        <a class="social-pill social-gdev" href="${site.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(14)}<span>g.dev (${site.googleDevBadges.length})</span></a>
        <a class="social-pill social-linkedin" href="${site.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(14)}<span>LinkedIn</span></a>
        <a class="social-pill social-bionluk" href="${site.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(14)}<span>Bionluk</span></a>
        <a class="social-pill social-github" href="${site.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(14)}<span>GitHub</span></a>
      </div>
    </div>
  </section>`;
}

export function renderReadingControls(lang = 'tr') {
  return `<div class="toc-card reading-controls-card">
    <div class="toc-title">${t3(lang, 'Okuma Konforu', 'Reading Comfort', 'راحة القراءة')}</div>
    <div style="display:flex;align-items:center;gap:6px;">
      <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-font-dec aria-label="${t3(lang, 'Yazıyı küçült', 'Decrease font size', 'تصغير الخط')}">A−</button>
      <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-font-reset aria-label="${t3(lang, 'Varsayılan boyut', 'Reset font size', 'الحجم الافتراضي')}">100%</button>
      <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-font-inc aria-label="${t3(lang, 'Yazıyı büyüt', 'Increase font size', 'تكبير الخط')}">A+</button>
    </div>
  </div>`;
}
