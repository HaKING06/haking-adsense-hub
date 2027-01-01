import { SITE } from '../data/site.mjs';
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

export function renderLayout({
  title,
  description,
  keywords = 'Halit Güneş, Halit Gunes, Halit, HaKING, haking, HAKING, HaKING06, haking06, halitguns06, haking.tr, Ritavo, ritavo.haking.tr, C++20 Win32, TO by HaKING, to.haking.tr, yazılım geliştirici, full-stack web geliştirici, açık kaynak projeler, yapay zekâ, MODNet ONNX, CS2 Studio v0.20.0, SPREAD v14.3.1, TUVAL v21.0, Three.js, Cloudflare Workers D1, İstanbul Kültür Üniversitesi Bilgisayar Programcılığı',
  canonicalPath = '',
  activeNav = '',
  ogImage = 'assets/images/brand/haking-studio-og.jpg',
  ogImageAlt = 'Halit Güneş (HaKING) — Yazılım Stüdyosu, 21 Açık Kaynak Proje ve haking.tr Ekosistemi',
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
  const canonicalUrl = canonicalPath
    ? `${SITE.domain}/${canonicalPath.replace(/^\/+/, '')}`
    : `${SITE.domain}/`;
  const absOgImage = ogImage.startsWith('http') ? ogImage : `${SITE.domain}/${ogImage.replace(/^\/+/, '')}`;
  const ogImgType = absOgImage.endsWith('.png') ? 'image/png' : absOgImage.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
  const absSecondaryOg = secondaryOgImage
    ? (secondaryOgImage.startsWith('http') ? secondaryOgImage : `${SITE.domain}/${secondaryOgImage.replace(/^\/+/, '')}`)
    : '';
  const absPortrait = `${SITE.domain}/${SITE.author.photo}`;
  const absPortraitJpg = `${SITE.domain}/${SITE.author.photoJpg}`;
  const absPortraitOg = `${SITE.domain}/${SITE.author.photoOg}`;
  const absStudioOg = `${SITE.domain}/${SITE.author.studioOg}`;
  const robotsContent = noindex
    ? 'noindex, follow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  const baseSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.domain}/#website`,
      name: 'HaKING (haking.tr)',
      alternateName: ['haking.tr', 'HaKING'],
      url: `${SITE.domain}/`,
      inLanguage: 'tr-TR',
      description: SITE.tagline,
      publisher: { '@id': `${SITE.domain}/#organization` },
      author: { '@id': `${SITE.domain}/#person` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE.domain}/haberler.html?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE.domain}/#organization`,
      name: 'HaKING',
      legalName: 'HaKING Yazılım Stüdyosu — Halit Güneş',
      alternateName: SITE.brandAliases,
      url: `${SITE.domain}/`,
      description: SITE.tagline,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.domain}/assets/images/brand/logo-512.png`,
        width: 512,
        height: 512,
      },
      brand: {
        '@type': 'Brand',
        name: 'HaKING',
        alternateName: ['haking', 'HAKING', 'HaKING06', 'haking.tr'],
        logo: `${SITE.domain}/assets/images/brand/logo-512.png`,
        url: `${SITE.domain}/`,
      },
      founder: { '@id': `${SITE.domain}/#person` },
      contactPoint: {
        '@type': 'ContactPoint',
        email: SITE.author.email,
        contactType: 'technical support',
        availableLanguage: ['Turkish', 'English'],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${SITE.domain}/#person`,
      name: SITE.author.name,
      givenName: SITE.author.givenName,
      familyName: SITE.author.familyName,
      alternateName: SITE.author.altHandles,
      identifier: 'HaKING06',
      disambiguatingDescription:
        'Halit Güneş (HaKING / HaKING06 / halitguns06), İstanbul merkezli bağımsız full-stack ve sistem yazılım geliştiricisi, İstanbul Kültür Üniversitesi Bilgisayar Programcılığı öğrencisi, haking.tr kurucusu ve Ritavo (C++20/Win32), CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO ile HaKING AI açık kaynak ürünlerinin geliştiricisidir.',
      url: `${SITE.domain}/hakkimda.html`,
      mainEntityOfPage: { '@id': `${SITE.domain}/hakkimda.html#profile` },
      image: [
        {
          '@type': 'ImageObject',
          '@id': `${SITE.domain}/#halit-gunes-photo`,
          url: absPortrait,
          contentUrl: absPortrait,
          encodingFormat: 'image/webp',
          width: 900,
          height: 900,
          representativeOfPage: true,
          caption: SITE.author.photoAlt,
          creditText: 'Halit Güneş (HaKING)',
          copyrightNotice: '© 2027 Halit Güneş (haking.tr)',
          creator: { '@id': `${SITE.domain}/#person` },
          acquireLicensePage: `${SITE.domain}/hakkimda.html`,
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
          creator: { '@id': `${SITE.domain}/#person` },
          acquireLicensePage: `${SITE.domain}/hakkimda.html`,
        },
        {
          '@type': 'ImageObject',
          url: absPortraitOg,
          contentUrl: absPortraitOg,
          encodingFormat: 'image/jpeg',
          width: 1200,
          height: 630,
          caption: 'Halit Güneş (HaKING / HaKING06) — Yazılım Geliştirici Resmî Profil Kartı',
          creditText: 'Halit Güneş (HaKING)',
          copyrightNotice: '© 2027 Halit Güneş (haking.tr)',
          creator: { '@id': `${SITE.domain}/#person` },
          acquireLicensePage: `${SITE.domain}/hakkimda.html`,
        },
        {
          '@type': 'ImageObject',
          url: absStudioOg,
          contentUrl: absStudioOg,
          encodingFormat: 'image/jpeg',
          width: 1200,
          height: 630,
          caption: 'Halit Güneş — HaKING Yazılım Stüdyosu (haking.tr) Afişi',
          creditText: 'Halit Güneş (HaKING)',
          copyrightNotice: '© 2027 Halit Güneş (haking.tr)',
          creator: { '@id': `${SITE.domain}/#person` },
        },
      ],
      jobTitle: SITE.author.role,
      hasOccupation: {
        '@type': 'Occupation',
        name: 'Full-Stack Yazılım Geliştirici & Web/AI Ürün Mimarı',
        occupationLocation: { '@type': 'City', name: 'İstanbul' },
        skills: SITE.author.skills.slice(0, 10).join(', '),
      },
      description: SITE.author.bioShort,
      email: `mailto:${SITE.author.email}`,
      nationality: { '@type': 'Country', name: 'Türkiye' },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'İstanbul',
        addressRegion: 'İstanbul',
        addressCountry: 'TR',
      },
      alumniOf: [
        {
          '@type': 'CollegeOrUniversity',
          name: SITE.author.university,
          sameAs: 'https://www.iku.edu.tr/',
        },
        {
          '@type': 'HighSchool',
          name: SITE.author.highSchoolName,
          sameAs: 'https://ismailerez.meb.k12.tr/',
        },
      ],
      worksFor: { '@id': `${SITE.domain}/#organization` },
      memberOf: [
        { '@type': 'Organization', name: 'Google Developer Program (Premium Tier)', url: SITE.author.googleDev },
        { '@type': 'Organization', name: 'GDG Istanbul (Google Developer Group Istanbul)', url: 'https://gdg.community.dev/gdg-istanbul/' },
        { '@type': 'Organization', name: 'Google Cloud & NVIDIA Community' },
      ],
      makesOffer: {
        '@type': 'Offer',
        name: 'Özel Web Uygulaması, Yapay Zekâ Arayüzü, 3D WebGL & Tarayıcı Eklentisi Geliştirme',
        url: `${SITE.domain}/proje-yaptir.html`,
        seller: { '@id': `${SITE.domain}/#person` },
      },
      knowsAbout: SITE.author.skills,
      knowsLanguage: ['tr', 'en'],
      sameAs: SITE.sameAs,
    },
  ];

  if (breadcrumbs.length) {
    baseSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: b.href ? `${SITE.domain}/${b.href.replace(/^\/+/, '')}` : canonicalUrl,
      })),
    });
  }

  const allSchemas = [...baseSchemas, ...schemas];
  const schemaScripts = allSchemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join('\n  ');

  const navHtml = SITE.nav
    .map((item) => {
      const classes = [];
      if (item.cta) classes.push('nav-cta');
      if (item.id === 'github') classes.push('nav-brand-link');
      const cls = classes.length ? ` class="${classes.join(' ')}"` : '';
      const cur = activeNav === item.id ? ' aria-current="page"' : '';
      const inner = item.id === 'github'
        ? `${iconGitHub(15)}<span>${esc(item.label)}</span>`
        : esc(item.label);
      return `<a href="${item.href}"${cls}${cur}>${inner}</a>`;
    })
    .join('');

  const adsScript = disableAds
    ? ''
    : `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseClient}" crossorigin="anonymous"></script>`;

  const dockActive = (id) => (activeNav === id ? ' is-active' : '');

  return `<!doctype html>
<html lang="tr" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="keywords" content="${esc(keywords)}">
  <meta name="author" content="Halit Güneş (HaKING / HaKING06)">
  <meta name="creator" content="Halit Güneş (HaKING06)">
  <meta name="publisher" content="HaKING — Halit Güneş">
  <meta name="copyright" content="Halit Güneş (HaKING / haking.tr)">
  <meta name="owner" content="Halit Güneş">
  <meta name="designer" content="Halit Güneş (HaKING06)">
  <meta name="reply-to" content="${SITE.author.email}">
  <meta name="application-name" content="HaKING">
  <meta name="msapplication-tooltip" content="Halit Güneş (HaKING) — Yazılım Stüdyosu & ${PROJECTS.length} Açık Kaynak Proje">
  <meta name="subject" content="Halit Güneş (HaKING) — Yazılım Geliştirme, Açık Kaynak Projeler, TO, AI ve Teknoloji Yayını">
  <meta name="classification" content="Software Engineering, Portfolio, Open Source, AI, Web Development, ONNX, 3D WebGL">
  <meta name="coverage" content="Worldwide">
  <meta name="distribution" content="Global">
  <meta name="revisit-after" content="3 days">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="rating" content="general">
  <meta name="pinterest-rich-pin" content="true">
  <meta name="DC.title" content="${esc(title)}">
  <meta name="DC.creator" content="Halit Güneş (HaKING06)">
  <meta name="DC.subject" content="Halit Güneş, HaKING, Yazılım Geliştirme, Açık Kaynak Projeler, Ritavo C++20, CS2 Studio, TUVAL, SPREAD, TO by HaKING, Yapay Zekâ">
  <meta name="DC.description" content="${esc(description)}">
  <meta name="DC.publisher" content="HaKING (haking.tr)">
  <meta name="DC.language" content="tr-TR">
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
  <meta name="msapplication-config" content="browserconfig.xml">
  <meta name="format-detection" content="telephone=no">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <link rel="alternate" hreflang="tr-TR" href="${esc(canonicalUrl)}">
  <link rel="alternate" hreflang="tr" href="${esc(canonicalUrl)}">
  <link rel="alternate" hreflang="x-default" href="${esc(canonicalUrl)}">
  <link rel="alternate" type="application/rss+xml" title="HaKING — Halit Güneş Haberler ve Mühendislik Yazıları" href="${SITE.domain}/rss.xml">
  <link rel="search" type="application/opensearchdescription+xml" title="HaKING Arama" href="${SITE.domain}/opensearch.xml">
  <link rel="author" href="${SITE.domain}/hakkimda.html">
  <link rel="me" href="${SITE.author.github}">
  <link rel="me" href="${SITE.author.googleDev}">
  <link rel="me" href="${SITE.author.linkedin}">
  <link rel="me" href="${SITE.author.bionluk}">
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="icon" href="favicon.ico?v=${SITE.assetVersion}" sizes="any">
  <link rel="icon" type="image/png" href="assets/images/brand/logo-64.png?v=${SITE.assetVersion}" sizes="64x64">
  <link rel="icon" type="image/png" href="assets/images/brand/logo-192.png?v=${SITE.assetVersion}" sizes="192x192">
  <link rel="apple-touch-icon" sizes="180x180" href="assets/images/brand/apple-touch-icon.png?v=${SITE.assetVersion}">
  <meta property="og:site_name" content="HaKING — Halit Güneş (haking.tr)">
  <meta property="og:locale" content="${SITE.locale}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${esc(absOgImage)}">
  <meta property="og:image:secure_url" content="${esc(absOgImage)}">
  <meta property="og:image:type" content="${ogImgType}">
  <meta property="og:image:alt" content="${esc(ogImageAlt)}">
  <meta property="og:image:width" content="${ogImageWidth}">
  <meta property="og:image:height" content="${ogImageHeight}">
  ${absSecondaryOg ? `<meta property="og:image" content="${esc(absSecondaryOg)}">\n  <meta property="og:image:alt" content="Halit Güneş (HaKING) Yazılım Stüdyosu Afişi">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@HaKING06">
  <meta name="twitter:creator" content="@HaKING06">
  <meta name="twitter:domain" content="haking.tr">
  <meta name="twitter:url" content="${esc(canonicalUrl)}">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(absOgImage)}">
  <meta name="twitter:image:alt" content="${esc(ogImageAlt)}">
  <meta name="twitter:label1" content="Geliştirici">
  <meta name="twitter:data1" content="Halit Güneş (HaKING06)">
  <meta name="twitter:label2" content="Ekosistem">
  <meta name="twitter:data2" content="${PROJECTS.length} Açık Kaynak Proje · ${LIVE_SERVICES_COUNT} Canlı Servis">
  ${extraHead}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap&subset=latin,latin-ext" rel="stylesheet">
  <script>(function(){try{var t=localStorage.getItem('haking_theme_v2');if(!t)t=window.matchMedia('(prefers-color-scheme:light)').matches?'light':'dark';if(t==='dark')document.documentElement.setAttribute('data-theme','dark');var fs=localStorage.getItem('haking_font_scale');if(fs)document.documentElement.style.setProperty('--prose-scale',fs);}catch(e){}})();</script>
  <link rel="stylesheet" href="assets/style.css?v=${SITE.assetVersion}">
  <script defer src="assets/vendor/gsap.min.js?v=${SITE.assetVersion}"></script>
  <script defer src="assets/vendor/ScrollTrigger.min.js?v=${SITE.assetVersion}"></script>
  <script defer src="assets/vendor/lenis.min.js?v=${SITE.assetVersion}"></script>
  <script defer src="assets/site.js?v=${SITE.assetVersion}"></script>
  ${adsScript}
  ${schemaScripts}
</head>
<body>
  <a class="skip-link" href="#icerik">İçeriğe geç</a>
  ${showReadingBar ? '<div class="reading-progress" aria-hidden="true"></div>' : ''}
  <header class="site-header" data-site-header>
    <nav class="nav wrap" aria-label="Ana gezinme">
      <a class="brand" href="index.html" aria-label="HaKING — Halit Güneş ana sayfa">
        <img class="brand-mark" src="assets/images/brand/logo-64.png?v=${SITE.assetVersion}" alt="HaKING HK taç amblemi" width="38" height="38">
        <span class="brand-text">
          <span class="brand-name">HaKING<span class="brand-dot">.tr</span></span>
          <span class="brand-sub">Halit Güneş · Stüdyo</span>
        </span>
      </a>
      <div class="nav-links" id="nav-links" data-lenis-prevent>
        ${navHtml}
        <div class="mobile-drawer-extras">
          <div class="mobile-drawer-divider mono">HIZLI KANALLAR &amp; TERCİHLER</div>
          <div class="social-pills">
            <a class="social-pill social-bionluk" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk</span></a>
            <a class="social-pill social-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn</span></a>
            <a class="social-pill social-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub</span></a>
            <a class="social-pill social-gdev" href="${SITE.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(15)}<span>g.dev</span></a>
            <a class="social-pill" href="iletisim.html"><span>İletişime Geç →</span></a>
          </div>
        </div>
      </div>
      <div class="nav-tools">
        <button type="button" class="icon-btn" data-open-search aria-label="Site içinde ara (Ctrl+K)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <span class="search-btn-label">Ara</span>
          <kbd>Ctrl K</kbd>
        </button>
        <button type="button" class="icon-btn nav-sound-btn" data-sound-toggle aria-label="Etkileşimli mikro ses efektlerini aç/kapat" aria-pressed="false" title="Web Audio Mikro Ses Efektleri">
          ${iconSound(15)}
        </button>
        <button type="button" class="icon-btn" data-open-bookmarks aria-label="Okuma listem">
          <span aria-hidden="true">★</span>
          <span class="bookmark-count" data-bookmark-count hidden>0</span>
        </button>
        <button type="button" class="icon-btn" data-theme-toggle aria-label="Temayı değiştir" aria-pressed="false">
          <span data-theme-icon aria-hidden="true">☾</span>
        </button>
        <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-links">Menü</button>
      </div>
    </nav>
  </header>

  ${
    showSectionRail
      ? `<nav class="section-rail" aria-label="Bölüm gezintisi" data-section-rail>
    <a href="#giris" data-rail-link="giris" aria-label="Giriş"><span>Giriş</span></a>
    <a href="#halit-gunes" data-rail-link="halit-gunes" aria-label="Halit Güneş"><span>Halit Güneş</span></a>
    <a href="#hikaye-akis" data-rail-link="hikaye-akis" aria-label="Scroll Cinema"><span>Akış</span></a>
    <a href="#afisler" data-rail-link="afisler" aria-label="Öne Çıkan Afişler"><span>Afişler</span></a>
    <a href="#amiral" data-rail-link="amiral" aria-label="Amiral Ürünler"><span>Amiral</span></a>
    <a href="#ekosistem-3d" data-rail-link="ekosistem-3d" aria-label="3D Ekosistem Haritası"><span>3D Harita</span></a>
    <a href="#surumler" data-rail-link="surumler" aria-label="Son Sürümler"><span>Sürümler</span></a>
    <a href="#projeler" data-rail-link="projeler" aria-label="${PROJECTS.length} Proje"><span>Projeler</span></a>
    <a href="#haberler" data-rail-link="haberler" aria-label="Haberler"><span>Haberler</span></a>
    <a href="#haking-nedir" data-rail-link="haking-nedir" aria-label="HaKING & SSS"><span>HaKING</span></a>
  </nav>`
      : ''
  }

  <main id="icerik">
${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            <img class="brand-mark" src="assets/images/brand/logo-64.png?v=${SITE.assetVersion}" alt="HaKING HK taç amblemi" width="38" height="38" loading="lazy">
            <span class="brand-text">
              <span class="brand-name">HaKING<span class="brand-dot">.tr</span></span>
              <span class="brand-sub">Halit Güneş · HaKING06</span>
            </span>
          </a>
          <p><strong>Halit Güneş (HaKING)</strong> bağımsız yazılım stüdyosu ve Türkçe teknoloji yayını. ${PROJECTS.length} açık kaynak GitHub projesi, ${LIVE_SERVICES_COUNT} canlı <code>*.haking.tr</code> servisi ve derin mühendislik analizleri.</p>
          <div class="social-pills" style="margin-top:16px;">
            <a class="social-pill social-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn</span></a>
            <a class="social-pill social-bionluk" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk</span></a>
            <a class="social-pill social-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub</span></a>
            <a class="social-pill social-gdev" href="${SITE.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(15)}<span>g.dev</span></a>
            <a class="social-pill social-youtube" href="${SITE.author.youtube}" target="_blank" rel="noopener noreferrer">${iconYouTube(15)}<span>YouTube</span></a>
            <a class="social-pill social-steam" href="${SITE.author.steam}" target="_blank" rel="noopener noreferrer">${iconSteam(15)}<span>Steam</span></a>
            <a class="social-pill social-coffee" href="${SITE.author.support}" target="_blank" rel="noopener noreferrer">${iconCoffee(15)}<span>Destek</span></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Amiral Ürünler</h4>
          <ul>
            <li><a href="proje-ritavo.html">Ritavo (C++20 · v1.4.0)</a></li>
            <li><a href="proje-cs2studio.html">CS2 Studio (v0.20.0)</a></li>
            <li><a href="proje-tuval.html">TUVAL Web Studio (v21.0)</a></li>
            <li><a href="proje-spread.html">SPREAD (v14.3.1)</a></li>
            <li><a href="proje-to.html">TO by HaKING (v0.6.1)</a></li>
            <li><a href="projects.html">Tüm ${PROJECTS.length} Proje →</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Araçlar &amp; Yayın</h4>
          <ul>
            <li><a href="araclar.html">Online Araçlar (5 Araç)</a></li>
            <li><a href="durum.html">Canlı Durum (${LIVE_SERVICES_COUNT + 1} Servis)</a></li>
            <li><a href="haberler.html">Teknoloji Haberleri</a></li>
            <li><a href="blog.html">Mühendislik Yazıları</a></li>
            <li><a href="haking-ai-prompt-modu.html">HaKING Prompt Modu</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Halit Güneş</h4>
          <ul>
            <li><a href="hakkimda.html">Halit Güneş Kimdir?</a></li>
            <li><a href="hakkimda.html#google-developer">Google Dev (${SITE.googleDevBadges.length} Rozet)</a></li>
            <li><a href="github.html">GitHub (${PROJECTS.length} Depo)</a></li>
            <li><a href="proje-yaptir.html">Web Sitesi &amp; Proje Yaptır</a></li>
            <li><a href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk Freelance ↗</a></li>
            <li><a href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn Profili ↗</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Güven &amp; İletişim</h4>
          <ul>
            <li><a href="iletisim.html">İletişim</a></li>
            <li><a href="yayin-ilkeleri.html">Yayın İlkeleri</a></li>
            <li><a href="gizlilik-politikasi.html">Gizlilik Politikası</a></li>
            <li><a href="cerez-politikasi.html">Çerez Politikası</a></li>
            <li><a href="terms.html">Kullanım Koşulları</a></li>
            <li><a href="site-haritasi.html">Site Haritası</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span data-year>2027</span> HaKING (haking.tr) · ${esc(SITE.author.name)} (${esc(SITE.author.handle)}) · ${esc(SITE.author.city)}</span>
        <div class="footer-bottom-links">
          <a href="hakkimda.html">Halit Güneş</a>
          <a href="site-haritasi.html">Site Haritası</a>
          <a href="yayin-ilkeleri.html">Yayın İlkeleri</a>
          <button type="button" data-open-cookie-settings class="footer-link-btn">Çerez Tercihleri</button>
          <a href="#icerik">Yukarı Çık ↑</a>
        </div>
      </div>
    </div>
  </footer>

  ${mobileStickyBar}

  <!-- Dedicated Native-Style Mobile Bottom Navigation Dock (<= 880px) -->
  <nav class="mobile-app-dock" aria-label="Mobil hızlı gezinme">
    <a class="dock-item${dockActive('home')}" href="index.html">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>
      <span>Ana Sayfa</span>
    </a>
    <a class="dock-item${dockActive('projects')}" href="projects.html">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
      <span>Projeler</span>
    </a>
    <button type="button" class="dock-item dock-search-pill" data-open-search aria-label="Ara">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg>
      <span>Ara</span>
    </button>
    <a class="dock-item${dockActive('about')}" href="hakkimda.html">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.8 4.8-5.5 8-5.5s6.4 1.7 8 5.5"/></svg>
      <span>Halit</span>
    </a>
    <a class="dock-item${dockActive('hire')}" href="proje-yaptir.html">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>
      <span>İş Ver</span>
    </a>
  </nav>

  <button type="button" class="back-to-top" id="back-to-top" aria-label="Yukarı çık" hidden>↑</button>

  <!-- Live Toast Feedback Stack -->
  <div class="toast-stack" id="toast-stack" role="status" aria-live="polite" aria-atomic="true"></div>

  <!-- Apple-Style Glassmorphism Artwork & Poster Lightbox Viewer -->
  <div class="modal-backdrop lightbox-backdrop" id="lightbox-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="lightbox-title" hidden>
    <div class="lightbox-box">
      <div class="lightbox-head">
        <div class="lightbox-meta">
          <span class="tag tag-accent" id="lightbox-badge">VİTRİN</span>
          <strong id="lightbox-title">Görsel Önizleme</strong>
        </div>
        <div class="lightbox-controls">
          <button type="button" class="btn btn-secondary btn-sm" id="lightbox-prev" aria-label="Önceki görsel">←</button>
          <span class="mono lightbox-counter" id="lightbox-counter">1 / 1</span>
          <button type="button" class="btn btn-secondary btn-sm" id="lightbox-next" aria-label="Sonraki görsel">→</button>
          <button type="button" class="btn btn-secondary btn-sm" data-close-lightbox aria-label="Kapat">✕</button>
        </div>
      </div>
      <figure class="lightbox-stage" id="lightbox-stage">
        <img id="lightbox-img" src="" alt="" width="1200" height="675">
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
        <label for="global-search-input" id="search-modal-title" class="sr-only">Site içinde ara</label>
        <input id="global-search-input" type="search" placeholder="Halit Güneş, Ritavo, CS2 Studio, TUVAL, SPREAD, TO, HaKING AI..." autocomplete="off">
        <button type="button" class="btn btn-secondary btn-sm" data-close-search>Kapat</button>
      </div>
      <div class="cmd-scope-bar" role="tablist" aria-label="Arama kapsamı">
        <button type="button" class="cmd-scope is-active" data-cmd-scope="all">Tümü</button>
        <button type="button" class="cmd-scope" data-cmd-scope="Proje">Projeler</button>
        <button type="button" class="cmd-scope" data-cmd-scope="yazi">Yazılar</button>
        <button type="button" class="cmd-scope" data-cmd-scope="action">Hızlı Komutlar</button>
      </div>
      <div class="modal-results" id="global-search-results"></div>
      <div class="modal-foot">
        <span id="global-search-count">Hazır</span>
        <span>↑↓ Gezin · Enter Aç · T Tema · Esc Kapat</span>
      </div>
    </div>
  </div>

  <!-- Reading List / Bookmarks Modal -->
  <div class="modal-backdrop sheet-backdrop" id="bookmarks-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="bookmarks-modal-title" hidden>
    <div class="modal-box sheet-box">
      <div class="sheet-handle" aria-hidden="true"><span></span></div>
      <div class="modal-search-bar">
        <strong id="bookmarks-modal-title" style="flex:1;">Okuma Listem (Yerel Kayıt)</strong>
        <button type="button" class="btn btn-secondary btn-sm" data-close-bookmarks>Kapat</button>
      </div>
      <div class="modal-results" id="bookmarks-list"></div>
      <div class="modal-foot">
        <span>Kayıtlar yalnızca bu tarayıcıda saklanır.</span>
      </div>
    </div>
  </div>

  <!-- Interactive Project Quick-Inspect Drawer / Mobile Bottom Sheet -->
  <div class="modal-backdrop quickview-backdrop sheet-backdrop" id="project-quickview-modal" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="qv-title" hidden>
    <div class="modal-box quickview-box sheet-box" data-lenis-prevent>
      <div class="sheet-handle" aria-hidden="true"><span></span></div>
      <div class="quickview-head">
        <div class="quickview-badges" id="qv-badges"></div>
        <button type="button" class="btn btn-secondary btn-sm" data-close-quickview aria-label="Hızlı önizlemeyi kapat">Kapat ✕</button>
      </div>
      <div class="quickview-body" id="qv-body" data-lenis-prevent></div>
      <div class="quickview-foot" id="qv-foot"></div>
    </div>
  </div>

  <!-- Cookie & Storage Notice -->
  <aside class="cookie-bar" id="cookie-bar" aria-label="Çerez ve depolama bildirimi" hidden>
    <h4>Çerezler ve Yerel Depolama</h4>
    <p>haking.tr tema ve okuma listesi için yerel depolama kullanır. Google AdSense reklamları etkin olduğunda üçüncü taraf reklam çerezleri kullanılabilir. <a href="cerez-politikasi.html">Çerez Politikası</a> · <a href="gizlilik-politikasi.html">Gizlilik</a></p>
    <div class="cookie-actions">
      <button type="button" class="btn btn-sm" data-cookie-choice="accepted">Anladım</button>
      <button type="button" class="btn btn-secondary btn-sm" data-cookie-choice="essential">Yalnızca Temel</button>
      <a class="text-link" href="cerez-politikasi.html" style="font-size:0.82rem;margin-left:auto;">Ayrıntılar →</a>
    </div>
  </aside>
</body>
</html>
`;
}

export function renderBreadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Sayfa yolu">
    ${items
      .map((it, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast) return `<span aria-current="page">${esc(it.name)}</span>`;
        return `<a href="${it.href}">${esc(it.name)}</a><span aria-hidden="true">/</span>`;
      })
      .join('')}
  </nav>`;
}

export function renderHoloPass({ eager = false } = {}) {
  return `<div class="holo-card-scene" data-holo-card role="button" tabindex="0" aria-pressed="false" aria-label="Halit Güneş 3D holografik kimlik kartını çevir">
    <div class="holo-card">
      <div class="holo-face holo-face-front">
        <span class="holo-foil" aria-hidden="true"></span>
        <span class="holo-glare" aria-hidden="true"></span>
        <div class="holo-top-bar">
          <span class="holo-serial mono">ID // HAKING-06</span>
          <span class="live-pill holo-live">İş Birliği Açık</span>
        </div>
        <figure class="holo-photo-wrap">
          <img src="${SITE.author.photo}" alt="${esc(SITE.author.photoAlt)}" width="900" height="900" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''}>
          <figcaption class="holo-caption">
            <div>
              <strong>Halit Güneş</strong>
              <span class="mono">Full-Stack &amp; AI · İstanbul</span>
            </div>
            <span class="holo-flip-cue mono">↻ Çevir</span>
          </figcaption>
        </figure>
      </div>
      <div class="holo-face holo-face-back">
        <span class="holo-foil" aria-hidden="true"></span>
        <span class="holo-glare" aria-hidden="true"></span>
        <div class="holo-top-bar">
          <span class="holo-serial mono">HALİT GÜNEŞ · KİMLİK</span>
          <span class="holo-flip-cue mono">↻ Ön Yüz</span>
        </div>
        <div class="holo-back-body">
          <div class="holo-back-eyebrow mono">HAKING.TR · KURUCU KARTI</div>
          <h3>${esc(SITE.author.name)}</h3>
          <p class="holo-back-role">Yazılım Geliştirici &amp; Full-Stack / AI Ürün Mimarı</p>
          <dl class="holo-back-specs">
            <div><dt class="mono">Üniversite</dt><dd>İstanbul Kültür Üni. · Bilgisayar Prog.</dd></div>
            <div><dt class="mono">Ekosistem</dt><dd>${PROJECTS.length} Açık Kaynak · ${LIVE_SERVICES_COUNT} Canlı Servis</dd></div>
            <div><dt class="mono">Yığın</dt><dd>C++20, JS/TS, ONNX AI, FastAPI, Three.js, D1/Workers</dd></div>
            <div><dt class="mono">E-posta</dt><dd class="mono">${SITE.author.email}</dd></div>
          </dl>
          <div class="holo-back-socials" data-holo-stop>
            <a class="social-pill social-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me" aria-label="Halit Güneş GitHub">${iconGitHub(14)}<span>GitHub</span></a>
            <a class="social-pill social-gdev" href="${SITE.author.googleDev}" target="_blank" rel="noopener noreferrer me" aria-label="Halit Güneş Google Developer">${iconGoogleDev(14)}<span>g.dev</span></a>
            <a class="social-pill social-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me" aria-label="Halit Güneş LinkedIn">${iconLinkedIn(14)}<span>LinkedIn</span></a>
            <a class="social-pill social-bionluk" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me" aria-label="Halit Güneş Bionluk">${iconBionluk(14)}<span>Bionluk</span></a>
          </div>
          <a class="btn btn-accent btn-sm btn-icon holo-vcard-btn" href="${SITE.author.vcard}" download="Halit-Gunes-HaKING.vcf" data-holo-stop>${iconVCard(15)}<span>Rehbere Kaydet (.vcf)</span></a>
        </div>
      </div>
    </div>
  </div>`;
}

export function renderAuthorBox() {
  return `<section class="author-card" aria-label="Yazar Halit Güneş (HaKING) hakkında">
    <img src="${SITE.author.photo}" alt="${esc(SITE.author.photoAlt)}" width="84" height="84" loading="lazy">
    <div>
      <div class="eyebrow" style="margin-bottom:4px;">YAZAR &amp; GELİŞTİRİCİ · HAKING KURUCUSU</div>
      <h3>${esc(SITE.author.name)} (${esc(SITE.author.handle)})</h3>
      <p>${esc(SITE.author.bioShort)}</p>
      <div class="social-pills" style="margin-top:12px;">
        <a class="social-pill" href="hakkimda.html"><span>Halit Güneş Kimdir? →</span></a>
        <a class="social-pill social-gdev" href="${SITE.author.googleDev}" target="_blank" rel="noopener noreferrer me">${iconGoogleDev(14)}<span>g.dev (${SITE.googleDevBadges.length} Rozet)</span></a>
        <a class="social-pill social-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(14)}<span>LinkedIn</span></a>
        <a class="social-pill social-bionluk" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(14)}<span>Bionluk</span></a>
        <a class="social-pill social-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(14)}<span>GitHub</span></a>
        <a class="social-pill" href="${SITE.author.vcard}" download="Halit-Gunes-HaKING.vcf">${iconVCard(14)}<span>vCard</span></a>
      </div>
    </div>
  </section>`;
}

export function renderReadingControls() {
  return `<div class="toc-card reading-controls-card">
    <div class="toc-title">Okuma Konforu</div>
    <div style="display:flex;align-items:center;gap:6px;">
      <button type="button" class="btn btn-secondary btn-sm" data-font-dec aria-label="Yazı boyutunu küçült" style="flex:1;">A−</button>
      <button type="button" class="btn btn-secondary btn-sm" data-font-reset aria-label="Varsayılan yazı boyutu">100%</button>
      <button type="button" class="btn btn-secondary btn-sm" data-font-inc aria-label="Yazı boyutunu büyüt" style="flex:1;">A+</button>
    </div>
  </div>`;
}
