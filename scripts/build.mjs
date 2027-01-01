import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/data/site.mjs';
import { PROJECTS, LIVE_SERVICES_COUNT } from '../src/data/projects.mjs';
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

function writeOut(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

function xmlEsc(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 1. Render all HTML pages
const pages = [
  {
    file: 'index.html',
    urlPath: '',
    html: renderHomePage(ALL_ARTICLES, NEWS_ARTICLES),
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
    html: renderAboutPage(),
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
  { file: 'projects.html', urlPath: 'projects.html', html: renderProjectsCatalog(), lastmod: SITE.buildDate, priority: '0.95', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: `Halit Güneş — ${PROJECTS.length} Açık Kaynak Proje` }, { loc: 'assets/images/projects/ritavo.webp', title: 'Ritavo v1.4.0 — C++20 Win32 Windows Otomatik Tıklayıcı & Fare Makro' }] },
  { file: 'araclar.html', urlPath: 'araclar.html', html: renderToolsStudioPage(), lastmod: SITE.buildDate, priority: '0.95', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'HaKING Online Mühendislik Araçları Stüdyosu' }] },
  { file: 'durum.html', urlPath: 'durum.html', html: renderStatusPage(), lastmod: SITE.buildDate, priority: '0.88', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'HaKING Canlı Ekosistem Durumu' }] },
  { file: 'haking-ai-prompt-modu.html', urlPath: 'haking-ai-prompt-modu.html', html: renderPromptModePage(), lastmod: SITE.buildDate, priority: '0.95', changefreq: 'weekly', images: [{ loc: 'assets/images/projects/prompt-mode.webp', title: 'HaKING AI Prompt Modu v1.23.2' }, { loc: 'assets/images/brand/ai-routing-prism.webp', title: 'HaKING AI Gemini 3.8 Flash & Groq Prompt Mimarisi' }] },
  { file: 'blog.html', urlPath: 'blog.html', html: renderBlogArchive(ALL_ARTICLES), lastmod: SITE.buildDate, priority: '0.90', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'HaKING Mühendislik Yazıları' }] },
  { file: 'haberler.html', urlPath: 'haberler.html', html: renderNewsHub(ALL_ARTICLES, NEWS_ARTICLES), lastmod: SITE.buildDate, priority: '0.90', changefreq: 'weekly', images: [{ loc: 'assets/images/projects/ritavo.webp', title: 'Ritavo, CS2 Studio v0.20.0 ve HaKING Teknoloji Haberleri' }] },
  { file: 'github.html', urlPath: 'github.html', html: renderGitHubPage(), lastmod: SITE.buildDate, priority: '0.88', changefreq: 'weekly', images: [{ loc: SITE.author.photoJpg, title: 'Halit Güneş (HaKING06) GitHub Açık Kaynak Profili' }] },
  { file: 'proje-yaptir.html', urlPath: 'proje-yaptir.html', html: renderHirePage(), lastmod: SITE.buildDate, priority: '0.96', changefreq: 'weekly', images: [{ loc: SITE.author.studioOg, title: 'Web Sitesi Yaptır & Özel Yazılım — Halit Güneş (HaKING)' }, { loc: SITE.author.photoOg, title: 'Halit Güneş ile Site Yaptır — Bionluk & Özel Yazılım' }] },
  { file: 'iletisim.html', urlPath: 'iletisim.html', html: renderContactPage(), lastmod: SITE.buildDate, priority: '0.86', changefreq: 'monthly', images: [{ loc: SITE.author.photoJpg, title: 'Halit Güneş İletişime Geç — LinkedIn, Bionluk, E-posta' }] },
  { file: 'yayin-ilkeleri.html', urlPath: 'yayin-ilkeleri.html', html: renderEditorialPolicy(), lastmod: SITE.buildDate, priority: '0.65', changefreq: 'yearly', images: [] },
  { file: 'gizlilik-politikasi.html', urlPath: 'gizlilik-politikasi.html', html: renderPrivacyPolicy(), lastmod: SITE.buildDate, priority: '0.60', changefreq: 'yearly', images: [] },
  { file: 'cerez-politikasi.html', urlPath: 'cerez-politikasi.html', html: renderCookiePolicy(), lastmod: SITE.buildDate, priority: '0.60', changefreq: 'yearly', images: [] },
  { file: 'terms.html', urlPath: 'terms.html', html: renderTermsPage(), lastmod: SITE.buildDate, priority: '0.60', changefreq: 'yearly', images: [] },
  { file: 'site-haritasi.html', urlPath: 'site-haritasi.html', html: renderHtmlSitemap(ALL_ARTICLES), lastmod: SITE.buildDate, priority: '0.65', changefreq: 'weekly', images: [] },
  { file: '404.html', urlPath: '404.html', html: render404Page(), lastmod: SITE.buildDate, priority: null, changefreq: null, images: [], excludeSitemap: true },
];

for (const p of PROJECTS) {
  const extraImages =
    p.slug === 'ritavo'
      ? [
          { loc: 'assets/images/posters/ritavo-clicker.webp', title: 'Ritavo v1.4.0 — Windows Otomatik Tıklayıcı 1 ms–60 sn & 256 Nokta Arayüzü' },
          { loc: 'assets/images/posters/ritavo-macro.webp', title: 'Ritavo v1.4.0 — F7 Fare Makro Kaydedici & 0,25×–4× Oynatma Arayüzü' },
          { loc: 'assets/images/posters/ritavo-settings.webp', title: 'Ritavo v1.4.0 — Kısayollar, Zamanlayıcılar & Taşınabilir .ritavo Profilleri' },
        ]
      : p.slug === 'to-converter'
      ? [
          { loc: 'assets/images/posters/to-remove-bg.webp', title: 'TO by HaKING — MODNet FP16 ONNX Fotoğraf Arka Plan Kaldırma Afişi' },
          { loc: 'assets/images/posters/to-pdf-studio.webp', title: 'TO by HaKING — Sıfırdan Görsel PDF Oluşturucu Afişi' },
          { loc: 'assets/images/posters/to-media-data.webp', title: 'TO by HaKING — Medya, Tablo ve Arşiv Dönüştürücü Afişi' },
        ]
      : p.slug === 'cs2studio'
        ? [
            { loc: 'assets/images/posters/cs2-spray-arena-v3.webp', title: 'CS2 Studio v0.20.0 — 3D Spray Arena v3.0 Pro Taktik Poligon & Dust2 Kapağı' },
            { loc: 'assets/images/posters/cs2-map-veto-2027.webp', title: 'CS2 Studio v0.20.0 — Premier Map Veto 2027 Active Duty Simülatörü Kapağı' },
            { loc: 'assets/images/posters/cs2-grenades-2027.webp', title: 'CS2 Studio v0.20.0 — 35 Active Duty 2027 Smoke/Utility Lineup Kapağı' },
          ]
        : [];
  pages.push({
    file: p.page,
    urlPath: p.page,
    html: renderProjectDetail(p, ALL_ARTICLES),
    lastmod: p.updated,
    priority: p.featured ? '0.92' : '0.86',
    changefreq: 'weekly',
    images: [{ loc: p.image, title: `${p.name} (${p.version}) — Halit Güneş`, caption: p.imageAlt }, ...extraImages],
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

// 4. Generate search-index.json (powers instant Ctrl+K command palette)
const searchIndex = [
  { title: `HaKING (haking.tr) — Halit Güneş Yazılım Stüdyosu & ${PROJECTS.length} Açık Kaynak Proje`, desc: `HaKING / haking.tr ana merkezi: Halit Güneş tarafından geliştirilen ${PROJECTS.length} açık kaynak proje (Ritavo C++20, CS2 Studio v0.20.0, TUVAL v21.0, SPREAD v14.3.1, TO v0.6.1, HaKING AI) ve ${LIVE_SERVICES_COUNT} canlı servis.`, url: 'index.html', type: 'HaKING', tags: ['haking', 'haking.tr', 'haking06', 'halit', 'halit güneş', 'halit gunes', 'stüdyo', 'ana sayfa', 'ritavo', 'to', 'afişler'] },
  { title: 'Halit Güneş (HaKING) Kimdir? — Yazılım Geliştirici, Google Dev (24 Rozet) & Özgeçmiş', desc: `Halit Güneş (HaKING / HaKING06 / halitguns06): İstanbul Kültür Üniversitesi Bilgisayar Programcılığı, Google Developer Program Premium (${SITE.googleDevBadges.length} rozet · g.dev/halitgunes), GDG Istanbul, C++20/Win32, Full-Stack & ${PROJECTS.length} açık kaynak proje.`, url: 'hakkimda.html', type: 'Halit Güneş', tags: ['halit', 'halit güneş', 'halit gunes', 'haking', 'haking06', 'kimdir', 'hakkımda', 'google developer', 'g.dev', 'gdg istanbul', 'rozet', 'rozetler', 'c++20', 'linkedin', 'bionluk', 'halitguns06', 'özgeçmiş', 'eğitim'] },
  { title: `Açık Kaynak Projeler Kataloğu (${PROJECTS.length} Ürün)`, desc: 'Ritavo (C++20 / Win32), CS2 Studio v0.20.0 (25 dil · 15.496 sayfa), TUVAL v21.0 (102 blok · 21 düzenleyici), SPREAD v14.3.1 (12 strateji · /cashout), TO v0.6.1, HaKING AI v1.23.2, HaKING Forum v0.17.2 ve daha fazlası.', url: 'projects.html', type: 'Katalog', tags: ['projeler', 'tüm projeler', 'açık kaynak', 'github', 'ritavo', 'c++20', 'to', 'modnet', 'spray arena', 'map veto'] },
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

// 5. Generate lightweight project quick-inspect JSON payload (for instant JS QuickView Drawer!)
const quickViewPayload = PROJECTS.map((p) => ({
  slug: p.slug,
  page: p.page,
  name: p.name,
  version: p.version,
  updated: p.updated,
  status: p.status,
  category: p.category,
  level: p.level,
  levelCode: p.levelCode,
  language: p.language,
  license: p.license,
  image: p.image,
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
writeOut('projects-quickview.json', JSON.stringify(quickViewPayload));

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

> **HaKING** (haking / HAKING / HaKING06 / haking.tr), **Halit Güneş** (Halit Gunes / halitguns06) tarafından kurulan bağımsız Türkçe yazılım stüdyosu, ${PROJECTS.length} açık kaynak projelik ürün ekosistemi ve mühendislik yayınıdır.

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

## Öne Çıkan Sayfalar
- [Ana Sayfa — Halit Güneş & HaKING](${SITE.domain}/): Stüdyo özeti, canlı etkileşimli ürün vitrini ve mühendislik yazıları.
- [Halit Güneş Kimdir? (Hakkımda & Özgeçmiş)](${SITE.domain}/hakkimda.html): Tam biyografi, eğitim geçmişi, teknik yetkinlik matrisi, LinkedIn/Bionluk bağlantıları ve kronoloji.
- [Açık Kaynak Projeler (${PROJECTS.length} Ürün)](${SITE.domain}/projects.html): Tüm aktif projelerin son sürümleri, kullanım alanları, seviyeleri ve canlı adresleri.
- [Online Mühendislik Araçları (5 Araç)](${SITE.domain}/araclar.html): Prompt Kurucu, CS2 Valve Cent & Başa Baş, OKLCH/WCAG Kontrast, Not Hesaplayıcı ve Google SERP Önizleyici.
- [Canlı Ekosistem Durumu (${LIVE_SERVICES_COUNT + 1} Servis)](${SITE.domain}/durum.html): Tüm aktif *.haking.tr servislerinin mimari haritası ve tarayıcı erişim testi.
- [HaKING AI Prompt Modu (v1.23.2)](${SITE.domain}/haking-ai-prompt-modu.html): Codex ve AI agentları için görev kartlı Türkçe prompt atölyesi.
- [Web Sitesi Yaptır & Özel Yazılım (Site Yaptır / Bionluk)](${SITE.domain}/proje-yaptir.html): Kurumsal/portfolyo web sitesi yaptırma, özel SaaS/AI/3D geliştirme, kapsam-süre hesaplayıcı, 3 şeffaf hizmet paketi ve Bionluk (bionluk.com/halitguns06) güvenli sipariş.

## ${PROJECTS.length} Aktif Açık Kaynak Ürün (${LIVE_SERVICES_COUNT} Canlı *.haking.tr Alt Alan Adı)
${PROJECTS.map((p) => `- [${p.name} (${p.version})](${SITE.domain}/${p.page}) [${p.level}]: ${p.tagline} | Kullanım: ${p.useCase}${p.liveUrl ? ` | Canlı: ${p.liveUrl}` : ''} | Repo: ${p.repoUrl}`).join('\n')}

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
        { name: 'Online Araçlar', short_name: 'Araçlar', url: '/araclar.html' },
        { name: 'Canlı Durum', short_name: 'Durum', url: '/durum.html' },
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
Language: Turkish (tr-TR)
Standards: HTML5, CSS3, ES2024, Schema.org JSON-LD, WCAG 2.1 AA, OpenGraph, PWA
Architecture: Zero-Dependency Modular Node.js Static Site Generator (${pages.length} HTML pages)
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

console.log(`BUILD COMPLETE: ${pages.length} HTML pages + sitemap.xml + sitemap-images.xml + halit-gunes.vcf + .well-known/security.txt + rss.xml + llms.txt + llms-full.txt + search-index.json + projects-quickview.json + robots.txt + manifest + browserconfig.xml + humans.txt + opensearch + _headers + ads.txt`);
