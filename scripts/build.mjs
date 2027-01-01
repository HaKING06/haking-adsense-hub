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

function writeOut(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

function xmlEsc(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function getExtraProjectImages(slug, isEn = false) {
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
    images: [{ loc: p.image, title: `${p.name} (${p.version}) — Halit Güneş`, caption: p.imageAlt }, ...getExtraProjectImages(p.slug, false)],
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

// 1b. Render all English (EN) static pages under /en/
const enCorePages = [
  {
    file: 'en/index.html',
    urlPath: 'en/',
    html: renderHomePage(ALL_ARTICLES, NEWS_ARTICLES, 'en'),
    lastmod: SITE.buildDate,
    priority: '0.98',
    changefreq: 'weekly',
    images: [
      { loc: SITE.author.photo, title: 'Halit Gunes (HaKING) — Software Engineer & Founder of haking.tr', caption: SITE_EN.author.photoAlt },
      { loc: SITE.author.studioOg, title: 'Halit Gunes — HaKING Software Studio (English)', caption: `${PROJECTS_EN.length} open-source products and ${LIVE_SERVICES_COUNT} live *.haking.tr services` },
    ],
  },
  {
    file: 'en/hakkimda.html',
    urlPath: 'en/hakkimda.html',
    html: renderAboutPage('en'),
    lastmod: SITE.buildDate,
    priority: '0.95',
    changefreq: 'weekly',
    images: [
      { loc: SITE.author.photo, title: 'Halit Gunes — Full-Stack & Systems Software Engineer', caption: SITE_EN.author.photoAlt },
      { loc: SITE.author.photoOg, title: 'Halit Gunes (HaKING06) — Official Developer Card' },
    ],
  },
  { file: 'en/projects.html', urlPath: 'en/projects.html', html: renderProjectsCatalog('en'), lastmod: SITE.buildDate, priority: '0.94', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: `Halit Gunes — ${PROJECTS_EN.length} Open-Source Projects` }] },
  { file: 'en/araclar.html', urlPath: 'en/araclar.html', html: renderToolsStudioPage('en'), lastmod: SITE.buildDate, priority: '0.92', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'HaKING Free Online Engineering Tools Studio' }] },
  { file: 'en/durum.html', urlPath: 'en/durum.html', html: renderStatusPage('en'), lastmod: SITE.buildDate, priority: '0.85', changefreq: 'weekly', images: [] },
  { file: 'en/blog.html', urlPath: 'en/blog.html', html: renderBlogArchive(ALL_ARTICLES, 'en'), lastmod: SITE.buildDate, priority: '0.86', changefreq: 'weekly', images: [] },
  { file: 'en/haberler.html', urlPath: 'en/haberler.html', html: renderNewsHub(ALL_ARTICLES, NEWS_ARTICLES, 'en'), lastmod: SITE.buildDate, priority: '0.86', changefreq: 'weekly', images: [] },
  { file: 'en/github.html', urlPath: 'en/github.html', html: renderGitHubPage('en'), lastmod: SITE.buildDate, priority: '0.86', changefreq: 'weekly', images: [] },
  { file: 'en/proje-yaptir.html', urlPath: 'en/proje-yaptir.html', html: renderHirePage('en'), lastmod: SITE.buildDate, priority: '0.94', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'Hire Halit Gunes — Custom Web & AI Engineering' }] },
  { file: 'en/iletisim.html', urlPath: 'en/iletisim.html', html: renderContactPage('en'), lastmod: SITE.buildDate, priority: '0.84', changefreq: 'monthly', images: [] },
  { file: 'en/yayin-ilkeleri.html', urlPath: 'en/yayin-ilkeleri.html', html: renderEditorialPolicy('en'), lastmod: SITE.buildDate, priority: '0.58', changefreq: 'yearly', images: [] },
  { file: 'en/gizlilik-politikasi.html', urlPath: 'en/gizlilik-politikasi.html', html: renderPrivacyPolicy('en'), lastmod: SITE.buildDate, priority: '0.55', changefreq: 'yearly', images: [] },
  { file: 'en/cerez-politikasi.html', urlPath: 'en/cerez-politikasi.html', html: renderCookiePolicy('en'), lastmod: SITE.buildDate, priority: '0.55', changefreq: 'yearly', images: [] },
  { file: 'en/terms.html', urlPath: 'en/terms.html', html: renderTermsPage('en'), lastmod: SITE.buildDate, priority: '0.55', changefreq: 'yearly', images: [] },
  { file: 'en/site-haritasi.html', urlPath: 'en/site-haritasi.html', html: renderHtmlSitemap(ALL_ARTICLES, 'en'), lastmod: SITE.buildDate, priority: '0.60', changefreq: 'weekly', images: [] },
];

pages.push(...enCorePages);

for (const pEn of PROJECTS_EN) {
  pages.push({
    file: `en/${pEn.page}`,
    urlPath: `en/${pEn.page}`,
    html: renderProjectDetail(pEn, ALL_ARTICLES, 'en'),
    lastmod: pEn.updated,
    priority: pEn.featured ? '0.90' : '0.84',
    changefreq: 'weekly',
    images: [{ loc: pEn.image, title: `${pEn.name} (${pEn.version}) — Halit Gunes`, caption: pEn.imageAlt }, ...getExtraProjectImages(pEn.slug, true)],
  });
}

for (const pg of pages) {
  writeOut(pg.file, pg.html);
}

// 2. Generate rich sitemap.xml (with Google/Bing/Yandex Image Sitemap title & caption tags)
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

// 2b. Generate dedicated Google Images Sitemap (sitemap-images.xml)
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

// 2c. Generate Halit Güneş Digital Contact vCard (halit-gunes.vcf) & .well-known/security.txt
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
Preferred-Languages: tr, en
Expires: 2028-12-31T23:59:59.000Z
`
);

// 3. Generate rss.xml (RSS 2.0 + Atom self link)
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

// 4. Generate search-index.json (TR) + en/search-index.json (EN)
const searchIndex = [
  { title: `HaKING (haking.tr) — Halit Güneş Yazılım Stüdyosu & ${PROJECTS.length} Açık Kaynak Proje`, desc: `HaKING / haking.tr ana merkezi: Halit Güneş tarafından geliştirilen ${PROJECTS.length} açık kaynak proje (Ritavo C++20, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO v0.6.1, HaKING AI) ve ${LIVE_SERVICES_COUNT} canlı servis.`, url: 'index.html', type: 'HaKING', tags: ['haking', 'haking.tr', 'haking06', 'halit', 'halit güneş', 'halit gunes', 'stüdyo', 'ana sayfa', 'ritavo', 'to', 'afişler'] },
  { title: 'Halit Güneş (HaKING) Kimdir? — Yazılım Geliştirici, Google Dev (24 Rozet) & Özgeçmiş', desc: `Halit Güneş (HaKING / HaKING06 / halitguns06): İstanbul Kültür Üniversitesi Bilgisayar Programcılığı, Google Developer Program Premium (${SITE.googleDevBadges.length} rozet · g.dev/halitgunes), GDG Istanbul, C++20/Win32, Full-Stack & ${PROJECTS.length} açık kaynak proje.`, url: 'hakkimda.html', type: 'Halit Güneş', tags: ['halit', 'halit güneş', 'halit gunes', 'haking', 'haking06', 'kimdir', 'hakkımda', 'google developer', 'g.dev', 'gdg istanbul', 'rozet', 'rozetler', 'c++20', 'linkedin', 'bionluk', 'halitguns06', 'özgeçmiş', 'eğitim'] },
  { title: `Açık Kaynak Projeler Kataloğu (${PROJECTS.length} Ürün)`, desc: 'Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok · 21 düzenleyici), SPREAD v14.3.1 (12 strateji · /cashout), TO v0.6.1, HaKING AI v1.23.2 ve daha fazlası.', url: 'projects.html', type: 'Katalog', tags: ['projeler', 'tüm projeler', 'açık kaynak', 'github', 'ritavo', 'c++20', 'to', 'modnet', 'spray arena', 'map veto'] },
  { title: 'Online Mühendislik Araçları Stüdyosu (5 Araç)', desc: 'AI Prompt Kurucu, CS2 Valve Cent & Başa Baş, OKLCH/WCAG Kontrast, Not Hesaplayıcı ve Google SERP Testi.', url: 'araclar.html', type: 'Online Araç', tags: ['araçlar', 'wcag', 'oklch', 'valve cent', 'serp', 'prompt kurucu', 'not hesaplama'] },
  { title: `Canlı Ekosistem Durumu & Mimari Harita (${LIVE_SERVICES_COUNT + 1} Servis)`, desc: 'Tüm aktif *.haking.tr web servislerinin sürüm, altyapı ve tarayıcı içi canlı erişim (RTT) panosu.', url: 'durum.html', type: 'Durum', tags: ['durum', 'status', 'canlı servis', 'ping', 'cloudflare'] },
  { title: 'HaKING AI Prompt Modu (v1.23.2)', desc: 'AI agentları için görev kartlı Türkçe prompt atölyesi, AI uygulama tanıma, 7+ görev türü ve canlı karşılaştırıcı.', url: 'haking-ai-prompt-modu.html', type: 'Yeni Özellik', tags: ['prompt modu', 'codex', 'agent', 'haking ai', 'çılgın mod'] },
  { title: 'Web Sitesi Yaptır, Özel Yazılım & Bionluk (İş Ver)', desc: 'Halit Güneş ile hızlı, mobil uyumlu ve teknik SEO’lu kurumsal web sitesi, özel web uygulaması, AI arayüzü, 3D vitrin ve tarayıcı eklentisi yaptırın (bionluk.com/halitguns06).', url: 'proje-yaptir.html', type: 'Site Yaptır', tags: ['site yaptır', 'web sitesi yaptır', 'site yaptırt', 'proje yaptır', 'iş ver', 'kurumsal web sitesi', 'teklif', 'iş birliği', 'freelance', 'yazılımcı', 'bionluk', 'halitguns06'] },
  { title: `GitHub Sayfam (github.com/HaKING06 · ${PROJECTS.length} Ürün)`, desc: `${PROJECTS.length} büyük public açık kaynak GitHub deposu, son sürümleri ve canlı GitHub API doğrulaması.`, url: 'github.html', type: 'Açık Kaynak', tags: ['github', 'açık kaynak', 'mit', 'repolar', 'haking06'] },
  { title: 'İletişim — LinkedIn, Bionluk & merhaba@haking.tr', desc: 'Halit Güneş resmi iletişim kanalları: e-posta, LinkedIn, Bionluk, GitHub ve hızlı mesaj taslağı.', url: 'iletisim.html', type: 'İletişim', tags: ['iletişim', 'eposta', 'linkedin', 'bionluk', 'destek'] },
  ...PROJECTS.map((p) => ({
    title: `${p.name} (${p.version})`,
    desc: p.tagline,
    url: p.page,
    type: 'Proje',
    tags: [p.category, p.language, p.level, ...p.stack, p.repoName],
  })),
  ...ALL_ARTICLES.map((a) => ({
    title: a.title,
    desc: a.shortDesc,
    url: a.file,
    type: a.kind,
    tags: [a.category, ...a.tags],
  })),
];
writeOut('search-index.json', JSON.stringify(searchIndex, null, 2));

const searchIndexEn = [
  { title: `HaKING (haking.tr) — Halit Gunes Software Studio & ${PROJECTS_EN.length} Open-Source Products`, desc: `Flagship hub of Halit Gunes (HaKING06): ${PROJECTS_EN.length} open-source products (Ritavo C++20, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO v0.6.1, HaKING AI) and ${LIVE_SERVICES_COUNT} live services.`, url: 'index.html', type: 'Studio', tags: ['haking', 'haking.tr', 'haking06', 'halit', 'halit gunes', 'studio', 'home', 'ritavo', 'to'] },
  { title: 'About Halit Gunes (HaKING) — Software Engineer, Google Dev (24 Badges) & CV', desc: `Full biography, Istanbul Kultur University education, Google Developer Program Premium (${SITE.googleDevBadges.length} badges · g.dev/halitgunes), GDG Istanbul, C++20/Win32, Full-Stack & ${PROJECTS_EN.length} open-source repos.`, url: 'hakkimda.html', type: 'About', tags: ['halit', 'halit gunes', 'haking', 'haking06', 'about', 'cv', 'google developer', 'g.dev', 'gdg istanbul', 'badges', 'linkedin', 'bionluk'] },
  { title: `Open-Source Projects Catalog (${PROJECTS_EN.length} Products)`, desc: 'Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 langs · 15,496 pages), TUVAL v21.0 (102 blocks), SPREAD v14.3.1 (12 strategies · /cashout), TO v0.6.1, HaKING AI v1.23.2 & more.', url: 'projects.html', type: 'Catalog', tags: ['projects', 'catalog', 'open source', 'github', 'ritavo', 'c++20', 'to', 'spray arena', 'map veto'] },
  { title: 'Free Online Engineering Tools Studio (5 Tools)', desc: 'AI Prompt Builder, CS2 Valve Cent & Break-Even, OKLCH/WCAG Contrast Studio, Weighted Grade Simulator, and Google SERP Previewer.', url: 'araclar.html', type: 'Tools', tags: ['tools', 'wcag', 'oklch', 'valve cent', 'serp', 'prompt builder', 'grade calculator'] },
  { title: `Live Ecosystem Status & Architecture Map (${LIVE_SERVICES_COUNT + 1} Services)`, desc: 'Live version inventory, infrastructure map, and in-browser RTT reachability checker for every active *.haking.tr service.', url: 'durum.html', type: 'Status', tags: ['status', 'live', 'ping', 'cloudflare', 'uptime'] },
  { title: 'Hire Halit Gunes — Custom Web, AI & Software Development', desc: 'Commission fast websites, SaaS/AI web apps, 3D WebGL showcases, and browser extensions with transparent scope estimates and Bionluk escrow.', url: 'proje-yaptir.html', type: 'Hire', tags: ['hire', 'freelance', 'custom website', 'web app', 'saas', 'bionluk', 'quote'] },
  { title: `GitHub Open-Source Matrix (github.com/HaKING06 · ${PROJECTS_EN.length} Products)`, desc: `${PROJECTS_EN.length} public GitHub repositories, live stars/commits telemetry, and license transparency.`, url: 'github.html', type: 'GitHub', tags: ['github', 'open source', 'mit', 'repositories', 'haking06'] },
  { title: 'Contact Halit Gunes — LinkedIn, Bionluk & merhaba@haking.tr', desc: 'Official channels, instant mail composer, and digital vCard download.', url: 'iletisim.html', type: 'Contact', tags: ['contact', 'email', 'linkedin', 'bionluk', 'support'] },
  ...PROJECTS_EN.map((p) => ({
    title: `${p.name} (${p.version})`,
    desc: p.tagline,
    url: p.page,
    type: 'Product',
    tags: [p.categoryLabel || p.category, p.language, p.level, ...p.stack, p.repoName],
  })),
  ...ALL_ARTICLES.slice(0, 12).map((a) => ({
    title: `${a.title} (TR)`,
    desc: a.shortDesc,
    url: `../${a.file}`,
    type: 'TR Article',
    tags: [a.category, ...a.tags],
  })),
];
writeOut('en/search-index.json', JSON.stringify(searchIndexEn, null, 2));

// 5. Generate lightweight project quick-inspect JSON payload (TR + EN)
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

// 6. Generate robots.txt (All major search engines + Image bots + AI Search bots)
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

// 7. Generate llms.txt & llms-full.txt (GEO / AI Search discoverability for "Halit Güneş" & "HaKING")
const llmsTxt = `# Halit Güneş — HaKING (haking.tr)

> **HaKING** (haking / HAKING / HaKING06 / haking.tr), **Halit Güneş** (Halit Gunes / halitguns06) tarafından kurulan bağımsız Türkçe ve İngilizce yazılım stüdyosu, ${PROJECTS.length} açık kaynak projelik ürün ekosistemi ve mühendislik yayınıdır. English portal: ${SITE.domain}/en/

## HaKING Nedir & Halit Güneş Kimdir?
- Marka / Stüdyo Adları: ${SITE.brandAliases.join(', ')}
- Kurucu & Geliştirici: ${SITE.author.name} (${SITE.author.altHandles.join(', ')})
- Ünvan: ${SITE.author.role}
- Konum: ${SITE.author.city}
- Üniversite (Devam Ediyor): ${SITE.author.education}
- Lise (Mezun): ${SITE.author.highSchool}
- Portre Görseli: ${SITE.domain}/${SITE.author.photoJpg}
- E-posta: ${SITE.author.email}
- LinkedIn: ${SITE.author.linkedin} (${SITE.author.linkedinDisplay})
- Bionluk (Freelance / İş Alımı): ${SITE.author.bionluk} (${SITE.author.bionlukDisplay})
- GitHub: ${SITE.author.github}
- Google Developer Program (${SITE.googleDevBadges.length} Rozet · Premium Tier · GDG Istanbul): ${SITE.author.googleDev}
- YouTube: ${SITE.author.youtube}

## Öne Çıkan Sayfalar (TR & EN)
- [Ana Sayfa — Halit Güneş & HaKING](${SITE.domain}/) | [English Home](${SITE.domain}/en/)
- [Halit Güneş Kimdir? (Hakkımda & Özgeçmiş)](${SITE.domain}/hakkimda.html) | [About Halit Gunes (EN)](${SITE.domain}/en/hakkimda.html)
- [Açık Kaynak Projeler (${PROJECTS.length} Ürün)](${SITE.domain}/projects.html) | [Open-Source Projects (EN)](${SITE.domain}/en/projects.html)
- [Online Mühendislik Araçları (5 Araç)](${SITE.domain}/araclar.html) | [Online Tools Studio (EN)](${SITE.domain}/en/araclar.html)
- [Canlı Ekosistem Durumu (${LIVE_SERVICES_COUNT + 1} Servis)](${SITE.domain}/durum.html) | [Live Status (EN)](${SITE.domain}/en/durum.html)
- [HaKING AI Prompt Modu (v1.23.2)](${SITE.domain}/haking-ai-prompt-modu.html)
- [Web Sitesi Yaptır & Özel Yazılım (Site Yaptır / Bionluk)](${SITE.domain}/proje-yaptir.html) | [Hire Halit Gunes (EN)](${SITE.domain}/en/proje-yaptir.html)

## ${PROJECTS.length} Aktif Açık Kaynak Ürün (${LIVE_SERVICES_COUNT} Canlı *.haking.tr Alt Alan Adı)
${PROJECTS.map((p) => `- [${p.name} (${p.version})](${SITE.domain}/${p.page}) [EN](${SITE.domain}/en/${p.page}) [${p.level}]: ${p.tagline} | Kullanım: ${p.useCase}${p.liveUrl ? ` | Canlı: ${p.liveUrl}` : ''} | Repo: ${p.repoUrl}`).join('\n')}

## Mühendislik Yazıları ve Teknik Rehberler
${ALL_ARTICLES.map((a) => `- [${a.title}](${SITE.domain}/${a.file}): ${a.shortDesc}`).join('\n')}
`;
writeOut('llms.txt', llmsTxt);

const llmsFull = `${llmsTxt}\n\n---\n## Ayrıntılı Proje Teknik Özetleri\n\n${PROJECTS.map(
  (p) => `### ${p.name} (${p.version}) — Güncelleme: ${p.updated}
- Kategori: ${p.category} | Seviye: ${p.level} | Dil: ${p.language} | Lisans: ${p.license}
- Canlı URL: ${p.liveUrl || 'Masaüstü uygulama (GitHub)'}
- GitHub: ${p.repoUrl}${p.backendRepoUrl ? ` · Backend: ${p.backendRepoUrl}` : ''}
- Hangi İşler İçin Kullanılır: ${p.useCase}
- Kimler İçin: ${p.audience}
- Özet: ${p.summary}
- Son Sürüm Yenilikleri:
${(p.whatsNew || []).map((w) => `  - ${w}`).join('\n')}
- Öne Çıkanlar:
${p.highlights.map((h) => `  - ${h}`).join('\n')}
- Bilinen Sınırlar: ${p.limitations}
`
).join('\n')}`;
writeOut('llms-full.txt', llmsFull);

// 8. Generate manifest.webmanifest, browserconfig.xml, humans.txt, opensearch.xml, _headers, ads.txt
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
        { name: 'Halit Güneş Kimdir?', short_name: 'Hakkımda', url: '/hakkimda.html' },
        { name: `Projeler (${PROJECTS.length})`, short_name: 'Projeler', url: '/projects.html' },
        { name: 'English Version', short_name: 'English', url: '/en/' },
        { name: 'Online Araçlar', short_name: 'Araçlar', url: '/araclar.html' },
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
About: https://haking.tr/hakkimda.html
GitHub: https://github.com/HaKING06
Google Developer: https://g.dev/halitgunes
LinkedIn: https://www.linkedin.com/in/halitg%C3%BCne%C5%9F06/
Bionluk: https://bionluk.com/halitguns06
Contact: merhaba@haking.tr
Location: Istanbul, Turkey
Education: Istanbul Kultur University — Computer Programming

/* SITE */
Last update: ${SITE.buildDate}
Languages: Turkish (tr-TR), English (en-US)
Standards: HTML5, CSS3, ES2024, Schema.org JSON-LD, hreflang, WCAG 2.1 AA, OpenGraph, PWA
Architecture: Zero-Dependency Modular Node.js Static Site Generator (${pages.length} HTML pages: TR + EN)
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

console.log(`BUILD COMPLETE: ${pages.length} HTML pages (TR + EN) + sitemap.xml + sitemap-images.xml + halit-gunes.vcf + .well-known/security.txt + rss.xml + llms.txt + llms-full.txt + search-index.json + en/search-index.json + projects-quickview.json + en/projects-quickview.json + robots.txt + manifest + browserconfig.xml + humans.txt + opensearch + _headers + ads.txt`);
