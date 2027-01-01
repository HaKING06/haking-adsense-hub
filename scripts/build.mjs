import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/data/site.mjs';
import { PROJECTS, LIVE_SERVICES_COUNT } from '../src/data/projects.mjs';
import { getSite, getProjects } from '../src/data/en.mjs';
import { CORE_ARTICLES } from '../src/data/articles-core.mjs';
import { NEWS_ARTICLES } from '../src/data/articles-news.mjs';
import { GUIDES_A } from '../src/data/articles-guides-a.mjs';
import { GUIDES_B } from '../src/data/articles-guides-b.mjs';
import { renderHomePage } from '../src/templates/home.mjs';
import { renderProjectsCatalog, renderProjectDetail } from '../src/templates/projects-page.mjs';
import { renderPromptModePage } from '../src/templates/prompt-mode-page.mjs';
import { renderBlogArchive, renderNewsHub, renderArticlePage } from '../src/templates/articles-pages.mjs';
import { renderAboutPage, renderGitHubPage, renderHirePage, renderContactPage } from '../src/templates/studio-pages.mjs';
import { renderToolsStudioPage } from '../src/templates/tools-studio-page.mjs';
import { renderStatusPage } from '../src/templates/status-page.mjs';
import {
  renderEditorialPolicy,
  renderPrivacyPolicy,
  renderCookiePolicy,
  renderTermsPage,
  renderHtmlSitemap,
  render404Page,
} from '../src/templates/legal-pages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const ALL_ARTICLES = [...NEWS_ARTICLES, ...CORE_ARTICLES, ...GUIDES_A, ...GUIDES_B].sort((a, b) => b.date.localeCompare(a.date));
const PROJECTS_EN = getProjects('en');
const SITE_EN = getSite('en');
const PROJECTS_AR = getProjects('ar');
const SITE_AR = getSite('ar');

function writeOut(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

function xmlEsc(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function getExtraProjectImages(slug, lang = 'tr') {
  const isEn = lang === 'en';
  if (slug === 'ritavo') {
    return [
      { loc: 'assets/images/posters/ritavo-clicker.webp', title: isEn ? 'Ritavo v1.4.0 — Windows Auto Clicker 1 ms–60 s & 256 Fixed Points UI' : 'Ritavo v1.4.0 — Windows Otomatik Tıklayıcı 1 ms–60 sn & 256 Nokta Arayüzü' },
      { loc: 'assets/images/posters/ritavo-macro.webp', title: isEn ? 'Ritavo v1.4.0 — F7 Mouse Macro Recorder & 0.25x–4x Replay UI' : 'Ritavo v1.4.0 — F7 Fare Makro Kaydedici & 0,25×–4× Oynatma Arayüzü' },
      { loc: 'assets/images/posters/ritavo-settings.webp', title: isEn ? 'Ritavo v1.4.0 — Global Hotkeys, Timers & Portable .ritavo Profiles' : 'Ritavo v1.4.0 — Kısayollar, Zamanlayıcılar & Taşınabilir .ritavo Profilleri' },
    ];
  }
  if (slug === 'to-converter') {
    return [
      { loc: 'assets/images/posters/to-remove-bg.webp', title: isEn ? 'TO by HaKING — MODNet FP16 ONNX Photo Background Removal' : 'TO by HaKING — MODNet FP16 ONNX Fotoğraf Arka Plan Kaldırma Afişi' },
      { loc: 'assets/images/posters/to-pdf-studio.webp', title: isEn ? 'TO by HaKING — Visual PDF Builder From Scratch' : 'TO by HaKING — Sıfırdan Görsel PDF Oluşturucu Afişi' },
      { loc: 'assets/images/posters/to-media-data.webp', title: isEn ? 'TO by HaKING — Media, Spreadsheet & Archive Converter' : 'TO by HaKING — Medya, Tablo ve Arşiv Dönüştürücü Afişi' },
    ];
  }
  if (slug === 'cs2studio') {
    return [
      { loc: 'assets/images/posters/cs2-spray-arena-v3.webp', title: isEn ? 'CS2 Studio v0.20.0 — 3D Spray Arena v3.0 Pro Tactical Range & Dust2' : 'CS2 Studio v0.20.0 — 3D Spray Arena v3.0 Pro Taktik Poligon & Dust2 Kapağı' },
      { loc: 'assets/images/posters/cs2-map-veto-2027.webp', title: isEn ? 'CS2 Studio v0.20.0 — Premier Map Veto 2027 Active Duty Simulator' : 'CS2 Studio v0.20.0 — Premier Map Veto 2027 Active Duty Simülatörü Kapağı' },
      { loc: 'assets/images/posters/cs2-grenades-2027.webp', title: isEn ? 'CS2 Studio v0.20.0 — 35 Active Duty 2027 Smoke/Utility Lineups' : 'CS2 Studio v0.20.0 — 35 Active Duty 2027 Smoke/Utility Lineup Kapağı' },
    ];
  }
  return [];
}

// 1. Render all Turkish (TR) HTML pages
const pages = [
  {
    file: 'index.html',
    urlPath: '',
    html: renderHomePage(ALL_ARTICLES, NEWS_ARTICLES, 'tr'),
    lastmod: SITE.buildDate,
    priority: '1.0',
    changefreq: 'weekly',
    images: [
      { loc: SITE.author.photo, title: 'Halit Güneş (HaKING) — Yazılım Geliştirici ve haking.tr Kurucusu', caption: SITE.author.photoAlt },
      { loc: SITE.author.photoJpg, title: 'Halit Güneş — Resmî Profil Fotoğrafı (HaKING06 · İstanbul)', caption: 'Halit Güneş (Halit · HaKING · HaKING06) — Full-Stack Yazılım Geliştirici ve İstanbul Kültür Üniversitesi Bilgisayar Programcılığı öğrencisi' },
      { loc: SITE.author.photoOg, title: 'Halit Güneş (HaKING) — Yazılım Geliştirici Profil Kartı', caption: 'Halit Güneş (HaKING / HaKING06 / halitguns06) resmî OpenGraph profil görseli' },
      { loc: SITE.author.studioOg, title: 'Halit Güneş (HaKING) — Yazılım Stüdyosu Afişi', caption: `Halit Güneş bağımsız yazılım stüdyosu ve ${PROJECTS.length} açık kaynak ürün ekosistemi` },
      ...SITE.posters.map((ps) => ({ loc: ps.image, title: `${ps.title} — Halit Güneş (HaKING)`, caption: ps.alt })),
      { loc: 'assets/images/posters/to-wasm-engine.webp', title: 'TO by HaKING — Cihaz İçi ONNX WebAssembly Dönüştürme Motoru Afişi' },
      { loc: 'assets/images/brand/ai-routing-prism.webp', title: 'HaKING AI — Gemini 3.8 Flash & Groq Yönlendirme Afişi' },
      { loc: 'assets/images/brand/spatial-geodesic.webp', title: 'Halit Güneş — 3D WebGL ve Uzamsal Mühendislik Stüdyosu' },
    ],
  },
  {
    file: 'hakkimda.html',
    urlPath: 'hakkimda.html',
    html: renderAboutPage('tr'),
    lastmod: SITE.buildDate,
    priority: '0.98',
    changefreq: 'weekly',
    images: [
      { loc: SITE.author.photo, title: 'Halit Güneş — Yazılım Geliştirici, Bilgisayar Programcılığı Öğrencisi', caption: SITE.author.photoAlt },
      { loc: SITE.author.photoJpg, title: 'Halit Güneş — Resmî Portre Fotoğrafı (JPG)', caption: 'Halit Güneş (HaKING / HaKING06 / halitguns06) resmî profil fotoğrafı' },
      { loc: SITE.author.photoOg, title: 'Halit Güneş Profil Kartı — haking.tr', caption: 'Halit Güneş (HaKING / HaKING06 / halitguns06) resmi portfolyo kartı' },
      { loc: SITE.author.studioOg, title: 'Halit Güneş — HaKING Yazılım Stüdyosu Afişi' },
      { loc: 'assets/images/projects/ritavo.webp', title: 'Ritavo v1.4.0 — Halit Güneş 473 KB C++20 Windows Otomatik Tıklayıcı Afişi' },
      { loc: 'assets/images/posters/cs2-spray-arena-v3.webp', title: 'CS2 Studio v0.20.0 — 25 Dil 3D Spray Arena v3.0 Kapağı (Halit Güneş)' },
    ],
  },
  { file: 'projects.html', urlPath: 'projects.html', html: renderProjectsCatalog('tr'), lastmod: SITE.buildDate, priority: '0.95', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: `Halit Güneş — ${PROJECTS.length} Açık Kaynak Proje` }, { loc: 'assets/images/projects/ritavo.webp', title: 'Ritavo v1.4.0 — C++20 Win32 Windows Otomatik Tıklayıcı & Fare Makro' }] },
  { file: 'araclar.html', urlPath: 'araclar.html', html: renderToolsStudioPage('tr'), lastmod: SITE.buildDate, priority: '0.95', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'HaKING Online Mühendislik Araçları Stüdyosu' }] },
  { file: 'durum.html', urlPath: 'durum.html', html: renderStatusPage('tr'), lastmod: SITE.buildDate, priority: '0.88', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'HaKING Canlı Ekosistem Durumu' }] },
  { file: 'haking-ai-prompt-modu.html', urlPath: 'haking-ai-prompt-modu.html', html: renderPromptModePage(), lastmod: SITE.buildDate, priority: '0.95', changefreq: 'weekly', images: [{ loc: 'assets/images/projects/prompt-mode.webp', title: 'HaKING AI Prompt Modu v1.23.2' }, { loc: 'assets/images/brand/ai-routing-prism.webp', title: 'HaKING AI Gemini 3.8 Flash & Groq Prompt Mimarisi' }] },
  { file: 'blog.html', urlPath: 'blog.html', html: renderBlogArchive(ALL_ARTICLES, 'tr'), lastmod: SITE.buildDate, priority: '0.90', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'HaKING Mühendislik Yazıları' }] },
  { file: 'haberler.html', urlPath: 'haberler.html', html: renderNewsHub(ALL_ARTICLES, NEWS_ARTICLES, 'tr'), lastmod: SITE.buildDate, priority: '0.90', changefreq: 'weekly', images: [{ loc: 'assets/images/projects/ritavo.webp', title: 'Ritavo, CS2 Studio v0.20.0 ve HaKING Teknoloji Haberleri' }] },
  { file: 'github.html', urlPath: 'github.html', html: renderGitHubPage('tr'), lastmod: SITE.buildDate, priority: '0.88', changefreq: 'weekly', images: [{ loc: SITE.author.photoJpg, title: 'Halit Güneş (HaKING06) GitHub Açık Kaynak Profili' }] },
  { file: 'proje-yaptir.html', urlPath: 'proje-yaptir.html', html: renderHirePage('tr'), lastmod: SITE.buildDate, priority: '0.96', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'Web Sitesi Yaptır & Özel Yazılım — Halit Güneş (HaKING)' }, { loc: SITE.author.photoOg, title: 'Halit Güneş ile Site Yaptır — Bionluk & Özel Yazılım' }] },
  { file: 'iletisim.html', urlPath: 'iletisim.html', html: renderContactPage('tr'), lastmod: SITE.buildDate, priority: '0.86', changefreq: 'monthly', images: [{ loc: SITE.author.photoJpg, title: 'Halit Güneş İletişime Geç — LinkedIn, Bionluk, E-posta' }] },
  { file: 'yayin-ilkeleri.html', urlPath: 'yayin-ilkeleri.html', html: renderEditorialPolicy('tr'), lastmod: SITE.buildDate, priority: '0.65', changefreq: 'yearly', images: [] },
  { file: 'gizlilik-politikasi.html', urlPath: 'gizlilik-politikasi.html', html: renderPrivacyPolicy('tr'), lastmod: SITE.buildDate, priority: '0.60', changefreq: 'yearly', images: [] },
  { file: 'cerez-politikasi.html', urlPath: 'cerez-politikasi.html', html: renderCookiePolicy('tr'), lastmod: SITE.buildDate, priority: '0.60', changefreq: 'yearly', images: [] },
  { file: 'terms.html', urlPath: 'terms.html', html: renderTermsPage('tr'), lastmod: SITE.buildDate, priority: '0.60', changefreq: 'yearly', images: [] },
  { file: 'site-haritasi.html', urlPath: 'site-haritasi.html', html: renderHtmlSitemap(ALL_ARTICLES, 'tr'), lastmod: SITE.buildDate, priority: '0.65', changefreq: 'weekly', images: [] },
  { file: '404.html', urlPath: '404.html', html: render404Page(), lastmod: SITE.buildDate, priority: null, changefreq: null, images: [], excludeSitemap: true },
];

for (const p of PROJECTS) {
  pages.push({
    file: p.page,
    urlPath: p.page,
    html: renderProjectDetail(p, ALL_ARTICLES, 'tr'),
    lastmod: p.updated,
    priority: p.featured ? '0.92' : '0.86',
    changefreq: 'weekly',
    images: [{ loc: p.image, title: `${p.name} (${p.version}) — Halit Güneş`, caption: p.imageAlt }, ...getExtraProjectImages(p.slug, 'tr')],
  });
}

for (const a of ALL_ARTICLES) {
  pages.push({
    file: a.file,
    urlPath: a.file,
    html: renderArticlePage(a, ALL_ARTICLES),
    lastmod: a.date,
    priority: a.featured ? '0.90' : '0.80',
    changefreq: 'monthly',
    images: a.image ? [{ loc: a.image, title: a.title }] : [],
  });
}

// 1b. Render all English (EN) & Arabic (AR) static pages under /en/ and /ar/
for (const [langCode, siteObj, projList] of [
  ['en', SITE_EN, PROJECTS_EN],
  ['ar', SITE_AR, PROJECTS_AR],
]) {
  pages.push(
    { file: `${langCode}/index.html`, urlPath: `${langCode}/`, html: renderHomePage(ALL_ARTICLES, NEWS_ARTICLES, langCode), lastmod: SITE.buildDate, priority: '0.98', changefreq: 'weekly', images: [{ loc: SITE.author.photo, title: siteObj.fullTitle, caption: siteObj.author.photoAlt }, { loc: SITE.author.studioOg, title: siteObj.fullTitle }] },
    { file: `${langCode}/hakkimda.html`, urlPath: `${langCode}/hakkimda.html`, html: renderAboutPage(langCode), lastmod: SITE.buildDate, priority: '0.95', changefreq: 'weekly', images: [{ loc: SITE.author.photo, title: siteObj.author.name, caption: siteObj.author.photoAlt }] },
    { file: `${langCode}/projects.html`, urlPath: `${langCode}/projects.html`, html: renderProjectsCatalog(langCode), lastmod: SITE.buildDate, priority: '0.94', changefreq: 'weekly', images: [] },
    { file: `${langCode}/araclar.html`, urlPath: `${langCode}/araclar.html`, html: renderToolsStudioPage(langCode), lastmod: SITE.buildDate, priority: '0.92', changefreq: 'weekly', images: [] },
    { file: `${langCode}/durum.html`, urlPath: `${langCode}/durum.html`, html: renderStatusPage(langCode), lastmod: SITE.buildDate, priority: '0.85', changefreq: 'weekly', images: [] },
    { file: `${langCode}/blog.html`, urlPath: `${langCode}/blog.html`, html: renderBlogArchive(ALL_ARTICLES, langCode), lastmod: SITE.buildDate, priority: '0.86', changefreq: 'weekly', images: [] },
    { file: `${langCode}/haberler.html`, urlPath: `${langCode}/haberler.html`, html: renderNewsHub(ALL_ARTICLES, NEWS_ARTICLES, langCode), lastmod: SITE.buildDate, priority: '0.86', changefreq: 'weekly', images: [] },
    { file: `${langCode}/github.html`, urlPath: `${langCode}/github.html`, html: renderGitHubPage(langCode), lastmod: SITE.buildDate, priority: '0.86', changefreq: 'weekly', images: [] },
    { file: `${langCode}/proje-yaptir.html`, urlPath: `${langCode}/proje-yaptir.html`, html: renderHirePage(langCode), lastmod: SITE.buildDate, priority: '0.94', changefreq: 'weekly', images: [] },
    { file: `${langCode}/iletisim.html`, urlPath: `${langCode}/iletisim.html`, html: renderContactPage(langCode), lastmod: SITE.buildDate, priority: '0.84', changefreq: 'monthly', images: [] },
    { file: `${langCode}/yayin-ilkeleri.html`, urlPath: `${langCode}/yayin-ilkeleri.html`, html: renderEditorialPolicy(langCode), lastmod: SITE.buildDate, priority: '0.58', changefreq: 'yearly', images: [] },
    { file: `${langCode}/gizlilik-politikasi.html`, urlPath: `${langCode}/gizlilik-politikasi.html`, html: renderPrivacyPolicy(langCode), lastmod: SITE.buildDate, priority: '0.55', changefreq: 'yearly', images: [] },
    { file: `${langCode}/cerez-politikasi.html`, urlPath: `${langCode}/cerez-politikasi.html`, html: renderCookiePolicy(langCode), lastmod: SITE.buildDate, priority: '0.55', changefreq: 'yearly', images: [] },
    { file: `${langCode}/terms.html`, urlPath: `${langCode}/terms.html`, html: renderTermsPage(langCode), lastmod: SITE.buildDate, priority: '0.55', changefreq: 'yearly', images: [] },
    { file: `${langCode}/site-haritasi.html`, urlPath: `${langCode}/site-haritasi.html`, html: renderHtmlSitemap(ALL_ARTICLES, langCode), lastmod: SITE.buildDate, priority: '0.60', changefreq: 'weekly', images: [] }
  );

  for (const proj of projList) {
    pages.push({
      file: `${langCode}/${proj.page}`,
      urlPath: `${langCode}/${proj.page}`,
      html: renderProjectDetail(proj, ALL_ARTICLES, langCode),
      lastmod: proj.updated,
      priority: proj.featured ? '0.90' : '0.84',
      changefreq: 'weekly',
      images: [{ loc: proj.image, title: `${proj.name} (${proj.version}) — Halit Gunes`, caption: proj.imageAlt }],
    });
  }
}

for (const pg of pages) {
  writeOut(pg.file, pg.html);
}

// 2. Generate sitemap.xml & sitemap-images.xml
const sitemapEntries = pages
  .filter((p) => !p.excludeSitemap)
  .map((p) => {
    const loc = p.urlPath ? `${SITE.domain}/${p.urlPath}` : `${SITE.domain}/`;
    const imgBlock = (p.images || [])
      .map((img) => {
        const titleTag = img.title ? `<image:title>${xmlEsc(img.title)}</image:title>` : '';
        const capTag = img.caption ? `<image:caption>${xmlEsc(img.caption)}</image:caption>` : '';
        return `\n    <image:image><image:loc>${xmlEsc(`${SITE.domain}/${img.loc}`)}</image:loc>${titleTag}${capTag}</image:image>`;
      })
      .join('');
    return `  <url>
    <loc>${xmlEsc(loc)}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>${imgBlock}
  </url>`;
  })
  .join('\n');

writeOut(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries}
</urlset>
`
);

const imageSitemapEntries = pages
  .filter((p) => !p.excludeSitemap && (p.images || []).length > 0)
  .map((p) => {
    const loc = p.urlPath ? `${SITE.domain}/${p.urlPath}` : `${SITE.domain}/`;
    const seen = new Set();
    const imgBlock = (p.images || [])
      .filter((img) => {
        if (!img.loc || seen.has(img.loc)) return false;
        seen.add(img.loc);
        return true;
      })
      .map((img) => {
        const titleTag = img.title ? `<image:title>${xmlEsc(img.title)}</image:title>` : '';
        const capTag = img.caption ? `<image:caption>${xmlEsc(img.caption)}</image:caption>` : '';
        return `\n    <image:image><image:loc>${xmlEsc(`${SITE.domain}/${img.loc}`)}</image:loc>${titleTag}${capTag}</image:image>`;
      })
      .join('');
    return `  <url>
    <loc>${xmlEsc(loc)}</loc>${imgBlock}
  </url>`;
  })
  .join('\n');

writeOut(
  'sitemap-images.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imageSitemapEntries}
</urlset>
`
);

// 2c. vCard & security.txt
writeOut(
  SITE.author.vcard,
  [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Güneş;Halit;;;',
    'FN:Halit Güneş (HaKING)',
    'NICKNAME:HaKING,HaKING06,halitguns06',
    'ORG:HaKING Yazılım Stüdyosu (haking.tr)',
    'TITLE:Full-Stack Yazılım Geliştirici & AI Ürün Mimarı',
    `EMAIL;TYPE=INTERNET,PREF:${SITE.author.email}`,
    `URL:${SITE.domain}/`,
    `URL;TYPE=PROFILE:${SITE.domain}/hakkimda.html`,
    `URL;TYPE=GITHUB:${SITE.author.github}`,
    `URL;TYPE=GOOGLE-DEV:${SITE.author.googleDev}`,
    `URL;TYPE=LINKEDIN:${SITE.author.linkedin}`,
    `URL;TYPE=FREELANCE:${SITE.author.bionluk}`,
    'ADR;TYPE=WORK:;;İstanbul;;İstanbul;;Türkiye',
    `PHOTO;VALUE=URI;TYPE=JPEG:${SITE.domain}/${SITE.author.photoJpg}`,
    `NOTE:Halit Güneş (HaKING / HaKING06) — İstanbul Kültür Üniversitesi Bilgisayar Programcılığı · ${PROJECTS.length} Açık Kaynak Proje · ${LIVE_SERVICES_COUNT} Canlı *.haking.tr Servisi`,
    `REV:${SITE.buildDate}T12:00:00Z`,
    'END:VCARD',
    '',
  ].join('\r\n')
);

writeOut(
  '.well-known/security.txt',
  `Contact: mailto:${SITE.author.email}
Canonical: ${SITE.domain}/.well-known/security.txt
Policy: ${SITE.domain}/iletisim.html
Preferred-Languages: tr, en, ar
Expires: 2028-12-31T23:59:59.000Z
`
);

// 3. rss.xml
const rssItems = [
  {
    title: 'HaKING AI v1.23.2 & Prompt Modu: AI Uygulamalarını Tanıyan Görev Kartı ve Resmî Kaynaklı Çılgın Mod',
    link: `${SITE.domain}/haking-ai-prompt-modu.html`,
    desc: 'Görev kartı (prompt_state), ücretsiz keşif soruları, 7+ görev türü, resmî doküman taraması ve canlı öncesi/sonrası prompt karşılaştırıcısı.',
    date: 'Mon, 07 Dec 2026 10:00:00 +0300',
    category: 'Yapay Zekâ',
  },
  ...ALL_ARTICLES.map((a) => ({
    title: a.title,
    link: `${SITE.domain}/${a.file}`,
    desc: a.shortDesc,
    date: new Date(`${a.date}T12:00:00+03:00`).toUTCString(),
    category: a.category,
  })),
];

writeOut(
  'rss.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEsc(SITE.fullTitle)}</title>
    <link>${SITE.domain}/</link>
    <description>${xmlEsc(SITE.tagline)}</description>
    <language>tr-tr</language>
    <lastBuildDate>${new Date(`${SITE.buildDate}T14:00:00+03:00`).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE.domain}/rss.xml" rel="self" type="application/rss+xml"/>
${rssItems
  .map(
    (it) => `    <item>
      <title>${xmlEsc(it.title)}</title>
      <link>${xmlEsc(it.link)}</link>
      <guid isPermaLink="true">${xmlEsc(it.link)}</guid>
      <pubDate>${it.date}</pubDate>
      <category>${xmlEsc(it.category)}</category>
      <description>${xmlEsc(it.desc)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`
);

// 4. Generate search-index.json (TR + EN + AR)
const searchIndex = [
  { title: `HaKING (haking.tr) — Halit Güneş Yazılım Stüdyosu & ${PROJECTS.length} Açık Kaynak Proje`, desc: `HaKING / haking.tr ana merkezi: ${PROJECTS.length} açık kaynak proje ve ${LIVE_SERVICES_COUNT} canlı servis.`, url: 'index.html', type: 'HaKING', tags: ['haking', 'haking.tr', 'haking06', 'halit', 'halit güneş', 'ritavo', 'sipariş'] },
  { title: 'Halit Güneş (HaKING) Kimdir? — Yazılım Geliştirici, Google Dev (24 Rozet) & Özgeçmiş', desc: `İstanbul Kültür Üniversitesi Bilgisayar Programcılığı, Google Developer Program Premium (${SITE.googleDevBadges.length} rozet), LinkedIn, Bionluk & GitHub.`, url: 'hakkimda.html', type: 'Halit Güneş', tags: ['halit', 'halit güneş', 'kimdir', 'google developer', 'rozet', 'linkedin', 'bionluk'] },
  { title: `Açık Kaynak Projeler Kataloğu (${PROJECTS.length} Ürün)`, desc: 'Ritavo (C++20 / Win32), CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO v0.6.1, HaKING AI v1.23.2 ve daha fazlası.', url: 'projects.html', type: 'Katalog', tags: ['projeler', 'açık kaynak', 'github', 'ritavo', 'c++20', 'to'] },
  { title: 'Online Mühendislik Araçları Stüdyosu (5 Araç)', desc: 'AI Prompt Kurucu, CS2 Valve Cent & Başa Baş, OKLCH/WCAG Kontrast, Not Hesaplayıcı ve Google SERP Testi.', url: 'araclar.html', type: 'Online Araç', tags: ['araçlar', 'wcag', 'oklch', 'valve cent', 'serp'] },
  { title: `Canlı Ekosistem Durumu & Mimari Harita (${LIVE_SERVICES_COUNT + 1} Servis)`, desc: 'Tüm aktif *.haking.tr servislerinin sürüm, altyapı ve canlı ping panosu.', url: 'durum.html', type: 'Durum', tags: ['durum', 'status', 'ping', 'cloudflare'] },
  { title: 'HaKING AI Prompt Modu (v1.23.2)', desc: 'AI agentları için görev kartlı Türkçe prompt atölyesi ve canlı karşılaştırıcı.', url: 'haking-ai-prompt-modu.html', type: 'Yeni Özellik', tags: ['prompt modu', 'codex', 'agent', 'haking ai'] },
  { title: 'Web Sitesi Yaptır, Özel Yazılım & Hızlı Sipariş (Bionluk)', desc: 'Halit Güneş ile web sitesi, SaaS, AI aracı, 3D vitrin veya tarayıcı eklentisi siparişi verin.', url: 'proje-yaptir.html', type: 'Sipariş', tags: ['site yaptır', 'sipariş', 'teklif', 'freelance', 'bionluk', 'iş ver'] },
  { title: `GitHub Sayfam (github.com/HaKING06 · ${PROJECTS.length} Ürün)`, desc: `${PROJECTS.length} büyük public GitHub deposu ve canlı API doğrulaması.`, url: 'github.html', type: 'Açık Kaynak', tags: ['github', 'açık kaynak', 'mit', 'haking06'] },
  { title: 'İletişim — LinkedIn, Bionluk & merhaba@haking.tr', desc: 'Halit Güneş resmi iletişim kanalları ve hızlı mesaj oluşturucu.', url: 'iletisim.html', type: 'İletişim', tags: ['iletişim', 'eposta', 'linkedin', 'bionluk'] },
  ...PROJECTS.map((p) => ({ title: `${p.name} (${p.version})`, desc: p.tagline, url: p.page, type: 'Proje', tags: [p.category, p.language, p.level, ...p.stack, p.repoName] })),
  ...ALL_ARTICLES.map((a) => ({ title: a.title, desc: a.shortDesc, url: a.file, type: a.kind, tags: [a.category, ...a.tags] })),
];
writeOut('search-index.json', JSON.stringify(searchIndex, null, 2));

const searchIndexEn = [
  { title: `HaKING (haking.tr) — Halit Gunes Software Studio & ${PROJECTS_EN.length} Open-Source Products`, desc: `${PROJECTS_EN.length} open-source products and ${LIVE_SERVICES_COUNT} live *.haking.tr services.`, url: 'index.html', type: 'Studio', tags: ['haking', 'halit gunes', 'studio', 'ritavo', 'order'] },
  { title: 'About Halit Gunes (HaKING) — Software Engineer & Google Dev (24 Badges)', desc: 'Full biography, Istanbul Kultur University, Google Dev Premium, LinkedIn & Bionluk.', url: 'hakkimda.html', type: 'About', tags: ['halit', 'about', 'cv', 'google developer', 'badges', 'bionluk'] },
  { title: `Open-Source Projects Catalog (${PROJECTS_EN.length} Products)`, desc: 'Ritavo, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO v0.6.1 & more.', url: 'projects.html', type: 'Catalog', tags: ['projects', 'catalog', 'open source', 'github', 'c++20'] },
  { title: 'Free Online Engineering Tools Studio (5 Tools)', desc: 'AI Prompt Builder, CS2 Valve Cent, OKLCH/WCAG, Grade Simulator & Google SERP.', url: 'araclar.html', type: 'Tools', tags: ['tools', 'wcag', 'oklch', 'serp'] },
  { title: `Live Ecosystem Status (${LIVE_SERVICES_COUNT + 1} Services)`, desc: 'Live version inventory and browser RTT ping dashboard.', url: 'durum.html', type: 'Status', tags: ['status', 'ping', 'cloudflare'] },
  { title: 'Hire Halit Gunes — Order a Custom Website, AI App or Software', desc: 'Transparent packages, scope estimator, Bionluk escrow & direct order.', url: 'proje-yaptir.html', type: 'Order', tags: ['hire', 'order', 'freelance', 'website', 'bionluk'] },
  { title: `GitHub Open-Source Matrix (${PROJECTS_EN.length} Products)`, desc: 'Public GitHub repositories and live API verification.', url: 'github.html', type: 'GitHub', tags: ['github', 'open source', 'mit'] },
  { title: 'Contact Halit Gunes — Email, Bionluk & LinkedIn', desc: 'Official direct contact channels and message composer.', url: 'iletisim.html', type: 'Contact', tags: ['contact', 'email', 'linkedin', 'bionluk'] },
  ...PROJECTS_EN.map((p) => ({ title: `${p.name} (${p.version})`, desc: p.tagline, url: p.page, type: 'Product', tags: [p.categoryLabel || p.category, p.language, p.level, ...p.stack, p.repoName] })),
  ...ALL_ARTICLES.slice(0, 12).map((a) => ({ title: `${a.title} (TR)`, desc: a.shortDesc, url: `../${a.file}`, type: 'TR Article', tags: [a.category, ...a.tags] })),
];
writeOut('en/search-index.json', JSON.stringify(searchIndexEn, null, 2));

const searchIndexAr = [
  { title: `HaKING (haking.tr) — استوديو خالط غونيش و${PROJECTS_AR.length} منتجاً مفتوح المصدر`, desc: `${PROJECTS_AR.length} منتجاً مفتوح المصدر و${LIVE_SERVICES_COUNT} خدمة حية وتطوير مواقع وتطبيقات مخصصة.`, url: 'index.html', type: 'الاستوديو', tags: ['haking', 'خالط غونيش', 'halit', 'ritavo', 'طلب'] },
  { title: 'عن خالط غونيش (Halit Güneş) — مهندس برمجيات و24 شارة Google Dev', desc: 'السيرة الذاتية والمهارات وعضوية Google Developer Premium وLinkedIn وBionluk.', url: 'hakkimda.html', type: 'عنّي', tags: ['خالط', 'سيرة', 'google', 'شارات', 'linkedin'] },
  { title: `كتالوج المشاريع المفتوحة (${PROJECTS_AR.length} منتجاً)`, desc: 'Ritavo وCS2 Studio v0.20.0 وTUVAL v21.0 وSPREAD v14.3.1 وTO وHaKING AI.', url: 'projects.html', type: 'كتالوج', tags: ['مشاريع', 'مفتوح المصدر', 'github', 'ritavo'] },
  { title: 'استوديو الأدوات الهندسية المجانية (5 أدوات)', desc: 'منشئ برومبت AI، حاسبة Valve Cent، تباين WCAG/OKLCH، حاسبة الدرجات ومعاينة SERP.', url: 'araclar.html', type: 'أدوات', tags: ['أدوات', 'wcag', 'oklch', 'serp'] },
  { title: `الحالة الحية للمنظومة (${LIVE_SERVICES_COUNT + 1} خدمة)`, desc: 'فحص حي لزمن الاستجابة RTT لجميع خدمات *.haking.tr.', url: 'durum.html', type: 'الحالة', tags: ['حالة', 'ping', 'cloudflare'] },
  { title: 'اطلب مشروعك أو موقعك المخصص — خالط غونيش (Bionluk & طلب مباشر)', desc: 'حاسبة نطاق تفاعلية، 3 باقات شفافة وطلب مباشر عبر الموقع أو Bionluk.', url: 'proje-yaptir.html', type: 'اطلب مشروعك', tags: ['طلب', 'موقع', 'تطبيق', 'bionluk', 'توظيف'] },
  { title: `صفحة GitHub المفتوحة (${PROJECTS_AR.length} مستودعاً)`, desc: 'جدول المستودعات المفتوحة والتحقق المباشر عبر GitHub API.', url: 'github.html', type: 'GitHub', tags: ['github', 'مصدر مفتوح', 'mit'] },
  { title: 'تواصل مع خالط غونيش — البريد الإلكتروني وBionluk وLinkedIn', desc: 'قنوات التواصل المباشر ومنشئ الرسائل السريع.', url: 'iletisim.html', type: 'تواصل', tags: ['تواصل', 'بريد', 'linkedin', 'bionluk'] },
  ...PROJECTS_AR.map((p) => ({ title: `${p.name} (${p.version})`, desc: p.tagline, url: p.page, type: 'Product', tags: [p.categoryLabel || p.category, p.language, p.level, ...p.stack, p.repoName] })),
];
writeOut('ar/search-index.json', JSON.stringify(searchIndexAr, null, 2));

// 5. Generate quick-inspect JSON payloads (TR + EN + AR)
const toQuickView = (list, imgPrefix = '') =>
  list.map((p) => ({
    slug: p.slug,
    page: p.page,
    name: p.name,
    version: p.version,
    updated: p.updated,
    status: p.status,
    category: p.categoryLabel || p.category,
    categoryId: p.category,
    level: p.level,
    levelCode: p.levelCode,
    language: p.language,
    license: p.license,
    image: `${imgPrefix}${p.image}`,
    imageAlt: p.imageAlt,
    liveUrl: p.liveUrl,
    secondaryLiveUrl: p.secondaryLiveUrl || '',
    secondaryLiveLabel: p.secondaryLiveLabel || '',
    repoUrl: p.repoUrl,
    backendRepoUrl: p.backendRepoUrl || '',
    downloadLabel: p.downloadLabel || '',
    tagline: p.tagline,
    useCase: p.useCase,
    audience: p.audience,
    metrics: p.metrics || [],
    stack: p.stack || [],
    whatsNew: p.whatsNew || [],
  }));

writeOut('projects-quickview.json', JSON.stringify(toQuickView(PROJECTS, '')));
writeOut('en/projects-quickview.json', JSON.stringify(toQuickView(PROJECTS_EN, '../')));
writeOut('ar/projects-quickview.json', JSON.stringify(toQuickView(PROJECTS_AR, '../')));

// 6. robots.txt
writeOut(
  'robots.txt',
  `# HaKING (haking.tr) — Halit Güneş | Multi-Search Engine, Image & AI Crawler Policy
User-agent: *
Allow: /
Disallow: /src/
Disallow: /scripts/

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /assets/images/

User-agent: YandexImages
Allow: /assets/images/

User-agent: Bingbot
Allow: /

User-agent: Yandex
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Mediapartners-Google
Allow: /

User-agent: AdsBot-Google
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
Sitemap: ${SITE.domain}/sitemap-images.xml
Host: haking.tr
`
);

// 7. llms.txt & llms-full.txt
const llmsTxt = `# Halit Güneş — HaKING (haking.tr)

> **HaKING** (haking / HAKING / HaKING06 / haking.tr), **Halit Güneş** tarafından kurulan üç dilli (TR / EN / AR) bağımsız yazılım stüdyosu, ${PROJECTS.length} açık kaynak projelik ürün ekosistemi ve özel yazılım sipariş platformudur. English: ${SITE.domain}/en/ | العربية: ${SITE.domain}/ar/

## Kurucu & İletişim / Sipariş
- Kurucu: ${SITE.author.name} (${SITE.author.altHandles.join(', ')})
- Ünvan: ${SITE.author.role}
- E-posta: ${SITE.author.email}
- Bionluk Sipariş: ${SITE.author.bionluk}
- LinkedIn: ${SITE.author.linkedin}
- GitHub: ${SITE.author.github}
- Google Developer (${SITE.googleDevBadges.length} Rozet): ${SITE.author.googleDev}

## Öne Çıkan Sayfalar (TR · EN · AR)
- Ana Sayfa: ${SITE.domain}/ | ${SITE.domain}/en/ | ${SITE.domain}/ar/
- Hakkımda: ${SITE.domain}/hakkimda.html | ${SITE.domain}/en/hakkimda.html | ${SITE.domain}/ar/hakkimda.html
- Projeler (${PROJECTS.length}): ${SITE.domain}/projects.html | ${SITE.domain}/en/projects.html | ${SITE.domain}/ar/projects.html
- Sipariş & Proje Yaptır: ${SITE.domain}/proje-yaptir.html | ${SITE.domain}/en/proje-yaptir.html | ${SITE.domain}/ar/proje-yaptir.html

## ${PROJECTS.length} Aktif Açık Kaynak Ürün
${PROJECTS.map((p) => `- [${p.name} (${p.version})](${SITE.domain}/${p.page}) [EN](${SITE.domain}/en/${p.page}) [AR](${SITE.domain}/ar/${p.page}): ${p.tagline}`).join('\n')}
`;
writeOut('llms.txt', llmsTxt);
writeOut('llms-full.txt', llmsTxt);

// 8. manifest.webmanifest, browserconfig.xml, humans.txt, opensearch.xml, _headers, ads.txt
writeOut(
  'manifest.webmanifest',
  JSON.stringify(
    {
      name: 'Halit Güneş — HaKING Yazılım Stüdyosu & Yayın',
      short_name: 'HaKING',
      description: SITE.tagline,
      lang: 'tr-TR',
      dir: 'ltr',
      id: '/',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      orientation: 'any',
      background_color: '#121415',
      theme_color: '#b83b1a',
      categories: ['developer', 'education', 'productivity', 'utilities'],
      icons: [
        { src: 'assets/images/brand/logo-64.png', sizes: '64x64', type: 'image/png' },
        { src: 'assets/images/brand/logo-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
        { src: 'assets/images/brand/logo-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
      ],
      shortcuts: [
        { name: 'Sipariş & Proje Yaptır', short_name: 'Sipariş', url: '/proje-yaptir.html' },
        { name: `Projeler (${PROJECTS.length})`, short_name: 'Projeler', url: '/projects.html' },
        { name: 'English Version', short_name: 'English', url: '/en/' },
        { name: 'النسخة العربية', short_name: 'العربية', url: '/ar/' },
      ],
    },
    null,
    2
  )
);

writeOut(
  'browserconfig.xml',
  `<?xml version="1.0" encoding="utf-8"?>
<browserconfig>
  <msapplication>
    <tile>
      <square150x150logo src="assets/images/brand/logo-192.png"/>
      <square310x310logo src="assets/images/brand/logo-512.png"/>
      <TileColor>#121415</TileColor>
    </tile>
  </msapplication>
</browserconfig>
`
);

writeOut(
  'humans.txt',
  `/* TEAM */
Founder & Lead Developer: Halit Güneş (HaKING06 / halitguns06)
Site: https://haking.tr
English: https://haking.tr/en/
Arabic: https://haking.tr/ar/
Contact: merhaba@haking.tr
Bionluk: https://bionluk.com/halitguns06
LinkedIn: https://www.linkedin.com/in/halitg%C3%BCne%C5%9F06/
GitHub: https://github.com/HaKING06
Google Developer: https://g.dev/halitgunes

/* SITE */
Last update: ${SITE.buildDate}
Languages: Turkish (tr-TR), English (en-US), Arabic (ar-SA · RTL)
Architecture: Zero-Dependency Modular Node.js SSG (${pages.length} HTML pages: TR + EN + AR)
`
);

writeOut(
  'opensearch.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<OpenSearchDescription xmlns="http://a9.com/-/spec/opensearch/1.1/">
  <ShortName>HaKING</ShortName>
  <Description>Halit Güneş (haking.tr) açık kaynak projeler ve mühendislik yazıları araması</Description>
  <InputEncoding>UTF-8</InputEncoding>
  <Image width="64" height="64" type="image/png">${SITE.domain}/assets/images/brand/logo-64.png</Image>
  <Url type="text/html" method="get" template="${SITE.domain}/haberler.html?q={searchTerms}"/>
</OpenSearchDescription>
`
);

writeOut(
  '_headers',
  `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/images/*
  Cache-Control: public, max-age=31536000, immutable

/assets/*
  Cache-Control: public, max-age=604800

/sitemap.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: public, max-age=3600

/sitemap-images.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: public, max-age=3600

/halit-gunes.vcf
  Content-Type: text/vcard; charset=utf-8
  Content-Disposition: attachment; filename="Halit-Gunes-HaKING.vcf"
  Cache-Control: public, max-age=86400

/.well-known/security.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=86400

/rss.xml
  Content-Type: application/rss+xml; charset=utf-8
  Cache-Control: public, max-age=3600

/manifest.webmanifest
  Content-Type: application/manifest+json; charset=utf-8
`
);

writeOut('ads.txt', `${SITE.adsTxtLine}\n`);

console.log(`BUILD COMPLETE: ${pages.length} HTML pages (TR + EN + AR) + sitemaps + search/quickview JSON (TR/EN/AR)`);
