import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects } from '../data/en.mjs';
import { renderLayout, renderBreadcrumbs, esc } from './layout.mjs';

function legalShell({ lang = 'tr', title, description, canonicalPath, trPath, enPath, eyebrow, heading, lead, breadcrumbs, contentHtml, noindex = false, disableAds = false }) {
  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow">${esc(eyebrow)}</div>
        <h1>${esc(heading)}</h1>
        <p class="lead">${esc(lead)}</p>
      </div>
    </header>
    <section class="section wrap">
      <article class="prose prose-wide">
        ${contentHtml}
      </article>
    </section>
  `;
  return renderLayout({
    lang,
    title: `${title} | HaKING`,
    description,
    canonicalPath,
    trPath,
    enPath,
    breadcrumbs,
    noindex,
    disableAds,
    bodyHtml,
  });
}

export function renderEditorialPolicy(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  return legalShell({
    lang,
    title: isEn ? 'Editorial & Corrections Policy' : 'Yayın ve Düzeltme İlkeleri',
    description: isEn
      ? 'Authorship, source verification, corrections, and advertising independence standards for HaKING (haking.tr).'
      : 'HaKING (haking.tr) teknik makale ve proje incelemelerinin yazarlık, kaynak doğrulama, düzeltme ve reklam bağımsızlığı standartları.',
    canonicalPath: isEn ? 'en/yayin-ilkeleri.html' : 'yayin-ilkeleri.html',
    trPath: 'yayin-ilkeleri.html',
    enPath: 'en/yayin-ilkeleri.html',
    eyebrow: isEn ? 'EDITORIAL TRANSPARENCY · E-E-A-T' : 'EDİTORYAL ŞEFFAFLIK · E-E-A-T',
    heading: isEn ? 'Editorial & Corrections Policy' : 'Yayın ve Düzeltme İlkeleri',
    lead: isEn
      ? `How project write-ups and technical documentation on haking.tr are verified, authored, and corrected. Last updated: ${site.buildDateDisplay}.`
      : `haking.tr üzerinde bir makale veya proje analizinin nasıl hazırlandığını, teknik iddiaların nasıl doğrulandığını ve düzeltmelerin nasıl yönetildiğini şeffaf biçimde açıklıyoruz. Son güncelleme: ${site.buildDateDisplay}.`,
    breadcrumbs: [{ name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' }, { name: isEn ? 'Editorial Policy' : 'Yayın İlkeleri' }],
    contentHtml: isEn
      ? `
      <h2>1. First-Hand Authorship</h2>
      <p><strong>haking.tr</strong> is authored and maintained by <a href="hakkimda.html">Halit Gunes</a>. Every project architecture review is grounded directly in live open-source repositories published under <code>github.com/HaKING06</code>.</p>
      <h2>2. Verification & Honest Boundaries</h2>
      <p>All metrics, version numbers, and benchmarks reflect verifiable repository releases. CS2 analytics tools (SPREAD, CSELL, TradeCalc) provide quantitative math only and never financial advice; Ritavo and CS2 Studio document platform scope and safety constraints transparently.</p>
      <h2>3. Corrections & Advertising Independence</h2>
      <p>Report inaccuracies or outdated details via <a href="iletisim.html">Contact</a> or <a href="mailto:${site.author.email}">${site.author.email}</a>. Google AdSense placements are strictly separated from editorial links and never influence technical coverage.</p>
    `
      : `
      <h2>1. Yayın Sorumlusu ve Birinci El Deneyim</h2>
      <p><strong>haking.tr</strong> üzerindeki içeriklerin yayın sorumlusu ve ana yazarı <a href="hakkimda.html">Halit Güneş</a>’tir. Proje incelemeleri ve mühendislik vaka analizleri doğrudan geliştirilen ve GitHub üzerinde yayımlanan gerçek yazılımlara dayanır. Sitede yer alan her projenin canlı adresi, sürümü ve kaynak kodu bağlantısı yayın öncesinde kontrol edilir.</p>
      <h2>2. İçerik Türlerinin Açık Ayrımı</h2>
      <ul>
        <li><strong>Proje İncelemeleri (<code>proje-*.html</code>):</strong> Bir açık kaynak ürünün ne yaptığını, teknik mimarisini ve bilinen sınırlarını anlatır.</li>
        <li><strong>Vaka Analizleri (<code>makale-*.html</code>):</strong> Belirli bir mühendislik probleminin çözüm sürecini, veri akışını ve mimari takaslarını derinlemesine inceler.</li>
        <li><strong>Teknik Rehberler (<code>rehber-*.html</code>, <code>yazi-*.html</code>):</strong> Okuyucunun kendi projesinde veya günlük kullanımında uygulayabileceği somut adımlar, tablolar ve kod örnekleri sunar.</li>
      </ul>
      <h2>3. Doğrulama, Kaynaklandırma ve Ölçüm Dürüstlüğü</h2>
      <p>Teknik açıklamalarda ilgili resmî dokümantasyon ve gerçek depo verileri esas alınır. Ölçülmemiş hız artışı veya finansal getiri vaadi sunulmaz. CS2 ekonomi araçları (SPREAD, CSELL, TradeCalc) yalnızca matematiksel analiz sunar; yatırım tavsiyesi değildir.</p>
      <h2>4. Düzeltme Politikası ve Reklam Bağımsızlığı</h2>
      <p>Hata veya güncel olmayan sürüm bilgisi için <a href="iletisim.html">iletişim sayfası</a> ya da <a href="mailto:${site.author.email}">${site.author.email}</a> üzerinden bildirimde bulunabilirsiniz. Google AdSense reklamları içerikten açıkça ayrılır ve editoryal bağımsızlığı etkilemez.</p>
    `,
  });
}

export function renderPrivacyPolicy(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  return legalShell({
    lang,
    title: isEn ? 'Privacy Policy' : 'Gizlilik Politikası',
    description: isEn
      ? 'HaKING (haking.tr) privacy policy: hosting logs, local browser storage, static contact drafts, and Google AdSense disclosures.'
      : 'HaKING (haking.tr) gizlilik politikası: barındırma günlükleri, iletişim verileri, tarayıcı depolaması, KVKK bilgilendirmesi ve Google AdSense DoubleClick çerez açıklamaları.',
    canonicalPath: isEn ? 'en/gizlilik-politikasi.html' : 'gizlilik-politikasi.html',
    trPath: 'gizlilik-politikasi.html',
    enPath: 'en/gizlilik-politikasi.html',
    eyebrow: isEn ? 'LEGAL · PRIVACY & ADSENSE' : 'YASAL BİLGİLENDİRME · KVKK & ADSENSE',
    heading: isEn ? 'Privacy Policy' : 'Gizlilik Politikası',
    lead: isEn
      ? `How haking.tr handles hosting access logs, client-side localStorage preferences, and Google AdSense advertising cookies. Last updated: ${site.buildDateDisplay}.`
      : `haking.tr alan adını ziyaret ettiğinizde hangi verilerin işlenebileceğini, yerel tarayıcı depolamasının kapsamını ve Google AdSense reklam teknolojilerini açıklar. Son güncelleme: ${site.buildDateDisplay}.`,
    breadcrumbs: [{ name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' }, { name: isEn ? 'Privacy Policy' : 'Gizlilik Politikası' }],
    contentHtml: isEn
      ? `
      <h2>1. Data Controller & Zero Account Collection</h2>
      <p><strong>HaKING</strong> (<code>https://haking.tr</code>) is a static personal software portfolio operated by Halit Gunes. <code>haking.tr</code> maintains zero user accounts, zero login databases, and zero form-submission backends.</p>
      <h2>2. Static Contact & Brief Forms</h2>
      <p>Forms on <a href="iletisim.html">Contact</a> and <a href="proje-yaptir.html">Hire Me</a> execute 100% locally in your browser to compose a <code>mailto:</code> draft or clipboard copy — nothing is stored on our servers.</p>
      <h2>3. Browser Local Storage</h2>
      <p>Only client-side UI preferences are saved locally (<code>haking_theme_v2</code>, <code>haking_font_scale</code>, <code>haking_bookmarks_v2</code>, <code>haking_cookie_pref_v2</code>). See the <a href="cerez-politikasi.html">Cookie Policy</a> for details.</p>
      <h2>4. Google AdSense & Third-Party Ads</h2>
      <p>This site integrates Google AdSense (<code>pub-2827419116684137</code>). Google and authorized ad partners may use cookies for ad delivery and measurement. Manage preferences via <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</p>
      <h2>5. Contact</h2>
      <p>For privacy inquiries, email <a href="mailto:${site.author.email}">${site.author.email}</a>.</p>
    `
      : `
      <h2>1. Veri Sorumlusu ve Kapsam</h2>
      <p><strong>HaKING</strong> (<code>https://haking.tr</code>), Halit Güneş tarafından yayımlanan bağımsız yazılım stüdyosu ve teknoloji yayınıdır. <code>haking.tr</code> üzerinde kullanıcı hesabı, üyelik veritabanı veya şifre toplama mekanizması bulunmaz.</p>
      <h2>2. İletişim ve Proje Brief Formları</h2>
      <p><a href="iletisim.html">İletişim</a> ve <a href="proje-yaptir.html">Proje Yaptır</a> sayfalarındaki formlar statik olarak çalışır; girdiğiniz bilgiler HaKING sunucusuna kaydedilmez, yalnızca kendi cihazınızdaki e-posta uygulamasında taslak oluşturur veya panoya kopyalanır.</p>
      <h2>3. Yerel Tarayıcı Depolaması (localStorage)</h2>
      <p>Yalnızca dört teknik tercih yerel olarak saklanır: tema (<code>haking_theme_v2</code>), yazı boyutu (<code>haking_font_scale</code>), okuma listesi (<code>haking_bookmarks_v2</code>) ve çerez tercihi (<code>haking_cookie_pref_v2</code>). Ayrıntılar <a href="cerez-politikasi.html">Çerez Politikası</a> sayfasındadır.</p>
      <h2>4. Google AdSense ve Üçüncü Taraf Reklamlar</h2>
      <p>Sitede Google AdSense (<code>pub-2827419116684137</code>) kullanılmaktadır. Kişiselleştirilmiş reklam tercihlerinizi <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a> üzerinden yönetebilirsiniz.</p>
      <h2>5. Haklarınız ve İletişim</h2>
      <p>6698 sayılı KVKK kapsamındaki talepleriniz için <a href="mailto:${site.author.email}">${site.author.email}</a> adresine yazabilirsiniz.</p>
    `,
  });
}

export function renderCookiePolicy(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  return legalShell({
    lang,
    title: isEn ? 'Cookie & Local Storage Policy' : 'Çerez ve Yerel Depolama Politikası',
    description: isEn
      ? 'Full breakdown of localStorage keys used by haking.tr and third-party Google AdSense cookies.'
      : 'haking.tr üzerinde kullanılan tarayıcı depolama anahtarları, Google AdSense reklam çerezleri ve tarayıcı üzerinden çerez yönetimi rehberi.',
    canonicalPath: isEn ? 'en/cerez-politikasi.html' : 'cerez-politikasi.html',
    trPath: 'cerez-politikasi.html',
    enPath: 'en/cerez-politikasi.html',
    eyebrow: isEn ? 'LEGAL · COOKIES & STORAGE' : 'YASAL BİLGİLENDİRME · ÇEREZLER',
    heading: isEn ? 'Cookie & Local Storage Policy' : 'Çerez ve Yerel Depolama Politikası',
    lead: isEn
      ? `Complete list of client-side localStorage keys and third-party ad cookies on haking.tr. Last updated: ${site.buildDateDisplay}.`
      : `haking.tr’nin doğrudan kullandığı yerel depolama anahtarları ile reklam sunumu sırasında etkinleşebilen üçüncü taraf çerezlerin tam dökümü. Son güncelleme: ${site.buildDateDisplay}.`,
    breadcrumbs: [{ name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' }, { name: isEn ? 'Cookie Policy' : 'Çerez Politikası' }],
    contentHtml: isEn
      ? `
      <h2>1. Local Storage Keys Used by haking.tr</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Key</th><th>Type</th><th>Purpose</th><th>Sent to Server?</th></tr></thead>
          <tbody>
            <tr><td><code>haking_theme_v2</code></td><td>localStorage</td><td>Remembers Dark (Obsidian) / Light theme selection.</td><td>No</td></tr>
            <tr><td><code>haking_font_scale</code></td><td>localStorage</td><td>Remembers A− / A+ reading font scale.</td><td>No</td></tr>
            <tr><td><code>haking_bookmarks_v2</code></td><td>localStorage</td><td>Stores your saved projects and articles locally.</td><td>No</td></tr>
            <tr><td><code>haking_cookie_pref_v2</code></td><td>localStorage</td><td>Saves your cookie banner dismissal preference.</td><td>No</td></tr>
          </tbody>
        </table>
      </div>
      <h2>2. Third-Party Advertising Cookies (Google AdSense)</h2>
      <p>When ads are active, Google and authorized partners may set cookies for frequency capping, fraud prevention, and measurement. Manage preferences anytime at <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</p>
      <p><button type="button" class="btn btn-secondary btn-sm" data-open-cookie-settings>Open Cookie Notice</button></p>
    `
      : `
      <h2>1. haking.tr Tarafından Kullanılan Yerel Depolama Anahtarları</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>Anahtar Adı</th><th>Tür</th><th>Amaç</th><th>Sunucuya Gönderilir mi?</th></tr></thead>
          <tbody>
            <tr><td><code>haking_theme_v2</code></td><td>localStorage</td><td>Açık / Koyu tema seçiminizi hatırlar.</td><td>Hayır</td></tr>
            <tr><td><code>haking_font_scale</code></td><td>localStorage</td><td>A− / A+ okuma boyutu tercihinizi saklar.</td><td>Hayır</td></tr>
            <tr><td><code>haking_bookmarks_v2</code></td><td>localStorage</td><td>Okuma listenizdeki makale ve projeleri tutar.</td><td>Hayır</td></tr>
            <tr><td><code>haking_cookie_pref_v2</code></td><td>localStorage</td><td>Çerez bilgilendirme çubuğu tercihinizi saklar.</td><td>Hayır</td></tr>
          </tbody>
        </table>
      </div>
      <h2>2. Üçüncü Taraf Reklam Çerezleri (Google AdSense)</h2>
      <p>Google AdSense reklam gösterimi etkin olduğunda yetkili reklam ortakları ölçümleme ve sıklık sınırlaması için çerez kullanabilir. Tercihlerinizi <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a> üzerinden yönetebilirsiniz.</p>
      <p><button type="button" class="btn btn-secondary btn-sm" data-open-cookie-settings>Çerez Tercihi Çubuğunu Aç</button></p>
    `,
  });
}

export function renderTermsPage(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  return legalShell({
    lang,
    title: isEn ? 'Terms of Use' : 'Kullanım Koşulları',
    description: isEn
      ? 'Terms of use, open-source licenses, trademark attributions, and disclaimers for HaKING (haking.tr).'
      : 'HaKING (haking.tr) web sitesi kullanım koşulları, açık kaynak lisansları, bilgilendirme niteliği ve sorumluluk sınırları.',
    canonicalPath: isEn ? 'en/terms.html' : 'terms.html',
    trPath: 'terms.html',
    enPath: 'en/terms.html',
    eyebrow: isEn ? 'LEGAL TERMS' : 'YASAL BİLGİLENDİRME',
    heading: isEn ? 'Terms of Use' : 'Kullanım Koşulları',
    lead: isEn
      ? `Terms governing use of haking.tr, open-source licenses, and educational disclaimers. Last updated: ${site.buildDateDisplay}.`
      : `haking.tr web sitesini ziyaret etmeniz ve içeriklerinden yararlanmanız aşağıdaki koşullara tabidir. Son güncelleme: ${site.buildDateDisplay}.`,
    breadcrumbs: [{ name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' }, { name: isEn ? 'Terms of Use' : 'Kullanım Koşulları' }],
    contentHtml: isEn
      ? `
      <h2>1. Scope & Open-Source Licenses</h2>
      <p><code>https://haking.tr</code> is the personal software studio and engineering publication of Halit Gunes. Source code published on <code>github.com/HaKING06</code> is governed by each repository’s respective open-source license (typically MIT).</p>
      <h2>2. Third-Party Trademarks</h2>
      <p>Steam, Counter-Strike 2, Valve, CSFloat, Youpin898, Google, Cloudflare, GitHub, and FastAPI belong to their respective owners. HaKING is independent and has no official affiliation with these brands.</p>
      <h2>3. Informational Purpose</h2>
      <p>All calculators, CS2 market analytics, and technical guides are strictly educational and informational — never financial, legal, or official academic advice. Contact: <a href="mailto:${site.author.email}">${site.author.email}</a>.</p>
    `
      : `
      <h2>1. Kapsam ve Açık Kaynak Lisansları</h2>
      <p><code>https://haking.tr</code>, Halit Güneş tarafından yürütülen kişisel yazılım stüdyosu ve teknoloji yayınıdır. GitHub üzerinde paylaşılan kaynak kodları ilgili depodaki açık kaynak lisansına (genellikle MIT) tabidir.</p>
      <h2>2. Üçüncü Taraf Marka Atıfları</h2>
      <p>Steam, Counter-Strike 2, Valve, CSFloat, Youpin898, Google, Cloudflare, GitHub ve FastAPI markaları ilgili hak sahiplerine aittir. HaKING bağımsızdır ve bu kurumlarla resmî ortaklık içinde değildir.</p>
      <h2>3. Bilgilendirme Niteliği ve İletişim</h2>
      <p>Sitedeki tüm rehberler, hesaplama araçları ve CS2 analizleri genel bilgilendirme amaçlıdır; mali, hukuki veya yatırım tavsiyesi değildir. İletişim: <a href="mailto:${site.author.email}">${site.author.email}</a>.</p>
    `,
  });
}

export function renderHtmlSitemap(allArticles, lang = 'tr') {
  const isEn = lang === 'en';
  const projects = getProjects(lang);
  const base = isEn ? '../' : '';
  const breadcrumbs = [{ name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' }, { name: isEn ? 'HTML Sitemap' : 'HTML Site Haritası' }];
  return legalShell({
    lang,
    title: isEn ? 'HTML Sitemap' : 'HTML Site Haritası',
    description: isEn
      ? `Complete categorized index of all pages, ${projects.length} open-source projects, and technical articles on haking.tr.`
      : `haking.tr üzerindeki tüm sayfaların, ${projects.length} açık kaynak projenin ve ${allArticles.length + 1} teknoloji haberi ile mühendislik yazısının kategorize edilmiş tam listesi.`,
    canonicalPath: isEn ? 'en/site-haritasi.html' : 'site-haritasi.html',
    trPath: 'site-haritasi.html',
    enPath: 'en/site-haritasi.html',
    eyebrow: isEn ? 'NAVIGATION INDEX' : 'GEZİNME DİZİNİ',
    heading: isEn ? 'HTML Sitemap' : 'HTML Site Haritası',
    lead: isEn
      ? `All core pages, ${projects.length} open-source project architectures, engineering tools, and legal disclosures on haking.tr.`
      : `haking.tr üzerindeki tüm çekirdek sayfalar, ${projects.length} açık kaynak proje incelemesi, teknoloji haberleri, teknik makaleler ve yasal belgeler.`,
    breadcrumbs,
    contentHtml: `
      <h2>${isEn ? 'Core & Studio Pages' : 'Ana ve Stüdyo Sayfaları'}</h2>
      <ul>
        <li><a href="index.html">${isEn ? 'Home — Halit Gunes | HaKING Software Studio' : 'Ana Sayfa — Halit Güneş | HaKING Yazılım Stüdyosu'}</a></li>
        <li><a href="hakkimda.html">${isEn ? 'About Halit Gunes (Skills, Google Dev 24 Badges, LinkedIn & Bionluk)' : 'Halit Güneş Kimdir? (Hakkımda, Google Dev 24 Rozet, Eğitim, LinkedIn & Bionluk)'}</a></li>
        <li><a href="projects.html">${isEn ? `Open-Source Catalog (${projects.length} Active Products)` : `Açık Kaynak Projeler Kataloğu (${projects.length} Aktif Ürün)`}</a></li>
        <li><a href="araclar.html">${isEn ? 'Free Online Engineering Tools Studio (5 Tools)' : 'Ücretsiz Online Mühendislik Araçları Stüdyosu (5 Araç)'}</a></li>
        <li><a href="durum.html">${isEn ? `Live Ecosystem Status (${LIVE_SERVICES_COUNT + 1} Services)` : `Canlı Ekosistem Durumu & Mimari Harita (${LIVE_SERVICES_COUNT + 1} Servis)`}</a></li>
        <li><a href="haberler.html">${isEn ? 'Releases & Tech News' : 'Teknoloji Haberleri & Sürüm Günlüğü'}</a></li>
        <li><a href="blog.html">${isEn ? 'Engineering Articles & Guides' : 'Mühendislik Yazıları ve Teknik Rehberler'}</a></li>
        <li><a href="github.html">GitHub (github.com/HaKING06)</a></li>
        <li><a href="proje-yaptir.html">${isEn ? 'Hire Me / Build a Website' : 'Web Sitesi & Proje Yaptır'}</a></li>
        <li><a href="iletisim.html">${isEn ? 'Contact' : 'İletişim'}</a></li>
      </ul>

      <h2>${projects.length} ${isEn ? 'Open-Source Product Pages' : 'Açık Kaynak Proje İncelemesi'}</h2>
      <ul>
        ${projects.map((p) => `<li><a href="${p.page}">${esc(p.name)} (${esc(p.version)})</a> — ${esc(p.tagline)}</li>`).join('')}
      </ul>

      <h2>${isEn ? `Turkish Engineering Articles & Guides (${allArticles.length})` : `Mühendislik Vaka Analizleri ve Teknik Rehberler (${allArticles.length})`}</h2>
      <ul>
        ${allArticles.map((a) => `<li><a href="${base}${a.file}">${esc(a.title)}</a> <span class="mono" style="font-size:0.8em;color:var(--ink-muted);">(${esc(a.date)})</span></li>`).join('')}
      </ul>

      <h2>${isEn ? 'Trust & Legal' : 'Güven ve Yasal Belgeler'}</h2>
      <ul>
        <li><a href="yayin-ilkeleri.html">${isEn ? 'Editorial Policy' : 'Yayın ve Düzeltme İlkeleri'}</a></li>
        <li><a href="gizlilik-politikasi.html">${isEn ? 'Privacy Policy' : 'Gizlilik Politikası'}</a></li>
        <li><a href="cerez-politikasi.html">${isEn ? 'Cookie Policy' : 'Çerez ve Yerel Depolama Politikası'}</a></li>
        <li><a href="terms.html">${isEn ? 'Terms of Use' : 'Kullanım Koşulları'}</a></li>
      </ul>
    `,
  });
}

export function render404Page() {
  const projects = getProjects('tr');
  return legalShell({
    lang: 'tr',
    title: 'Sayfa Bulunamadı (404)',
    description: 'Aradığınız sayfa taşınmış veya kaldırılmış olabilir. HaKING ana sayfasına, proje kataloğuna veya site içi aramaya dönebilirsiniz.',
    canonicalPath: '404.html',
    trPath: false,
    enPath: false,
    eyebrow: 'HTTP 404 · SAYFA BULUNAMADI',
    heading: 'Aradığınız sayfa burada değil.',
    lead: 'Bağlantı güncellenmiş veya kaldırılmış olabilir. Aşağıdaki hızlı bağlantılarla ya da üstteki Ctrl+K aramasıyla aradığınız içeriğe hemen ulaşabilirsiniz.',
    breadcrumbs: [{ name: 'Ana Sayfa', href: 'index.html' }, { name: '404' }],
    noindex: true,
    disableAds: true,
    contentHtml: `
      <div class="actions" style="margin-bottom:28px;">
        <a class="btn btn-accent" href="index.html">Ana Sayfaya Dön →</a>
        <a class="btn btn-secondary" href="projects.html">${projects.length} Projeyi Gör</a>
        <a class="btn btn-secondary" href="en/index.html">English Home →</a>
        <button type="button" class="btn btn-secondary" data-open-search>Site İçinde Ara (Ctrl+K)</button>
      </div>
      <h2>En Çok Ziyaret Edilen Sayfalar</h2>
      <ul>
        <li><a href="proje-ritavo.html">Ritavo (v1.4.0 · C++20) — 473 KB Windows Otomatik Tıklayıcı &amp; Makro</a></li>
        <li><a href="proje-cs2studio.html">CS2 Studio v0.20.0 — 25 Dil · 15.496 Sayfa · 3D Spray Arena v3.0</a></li>
        <li><a href="proje-tuval.html">TUVAL v21.0 — 102 Bloklu Sıfır Bulut Web Tasarım Stüdyosu</a></li>
        <li><a href="proje-spread.html">SPREAD v14.3.1 — V14 CS2 Arbitraj &amp; Steam Cashout</a></li>
        <li><a href="site-haritasi.html">Tam HTML Site Haritası</a></li>
      </ul>
    `,
  });
}
