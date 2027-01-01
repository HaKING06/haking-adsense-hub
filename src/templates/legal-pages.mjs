import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects, t3 } from '../data/en.mjs';
import { renderLayout, renderBreadcrumbs, esc } from './layout.mjs';

function legalShell({ lang = 'tr', title, description, canonicalPath, trPath, enPath, arPath, eyebrow, heading, lead, breadcrumbs, contentHtml, noindex = false, disableAds = false }) {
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
    arPath,
    breadcrumbs,
    noindex,
    disableAds,
    bodyHtml,
  });
}

export function renderEditorialPolicy(lang = 'tr') {
  const prefix = lang === 'en' || lang === 'ar' ? `${lang}/` : '';
  const site = getSite(lang);
  return legalShell({
    lang,
    title: t3(lang, 'Yayın ve Düzeltme İlkeleri', 'Editorial & Corrections Policy', 'سياسة النشر والتصحيح'),
    description: t3(
      lang,
      'HaKING (haking.tr) teknik makale ve proje incelemelerinin yazarlık, kaynak doğrulama, düzeltme ve reklam bağımsızlığı standartları.',
      'Authorship, source verification, corrections, and advertising independence standards for HaKING (haking.tr).',
      'معايير التأليف والتحقق من المصادر والتصحيحات واستقلالية الإعلانات على منصة HaKING (haking.tr).'
    ),
    canonicalPath: `${prefix}yayin-ilkeleri.html`,
    trPath: 'yayin-ilkeleri.html',
    enPath: 'en/yayin-ilkeleri.html',
    arPath: 'ar/yayin-ilkeleri.html',
    eyebrow: t3(lang, 'EDİTORYAL ŞEFFAFLIK · E-E-A-T', 'EDITORIAL TRANSPARENCY · E-E-A-T', 'شفافية النشر · E-E-A-T'),
    heading: t3(lang, 'Yayın ve Düzeltme İlkeleri', 'Editorial & Corrections Policy', 'سياسة النشر والتصحيح'),
    lead: t3(
      lang,
      `haking.tr üzerinde bir makale veya proje analizinin nasıl hazırlandığını, teknik iddiaların nasıl doğrulandığını ve düzeltmelerin nasıl yönetildiğini şeffaf biçimde açıklıyoruz. Son güncelleme: ${site.buildDateDisplay}.`,
      `How project write-ups and technical documentation on haking.tr are verified, authored, and corrected. Last updated: ${site.buildDateDisplay}.`,
      `نوضح بشفافية كيفية إعداد وتدقيق التحليلات التقنية ومراجعات المشاريع على haking.tr. آخر تحديث: ${site.buildDateDisplay}.`
    ),
    breadcrumbs: [{ name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' }, { name: t3(lang, 'Yayın İlkeleri', 'Editorial Policy', 'سياسة النشر') }],
    contentHtml: t3(
      lang,
      `<h2>1. Yayın Sorumlusu ve Birinci El Deneyim</h2>
      <p><strong>haking.tr</strong> üzerindeki içeriklerin yayın sorumlusu ve ana yazarı <a href="hakkimda.html">Halit Güneş</a>’tir. Proje incelemeleri doğrudan geliştirilen ve GitHub üzerinde yayımlanan gerçek yazılımlara dayanır.</p>
      <h2>2. Doğrulama ve Ölçüm Dürüstlüğü</h2>
      <p>Teknik açıklamalarda ilgili resmî dokümantasyon ve gerçek depo verileri esas alınır. CS2 ekonomi araçları (SPREAD, CSELL, TradeCalc) yalnızca matematiksel analiz sunar; yatırım tavsiyesi değildir.</p>
      <h2>3. Düzeltme Politikası ve Reklam Bağımsızlığı</h2>
      <p>Hata veya güncel olmayan sürüm bilgisi için <a href="iletisim.html">iletişim sayfası</a> ya da <a href="mailto:${site.author.email}">${site.author.email}</a> üzerinden bildirimde bulunabilirsiniz. Google AdSense reklamları içerikten açıkça ayrılır.</p>`,
      `<h2>1. First-Hand Authorship</h2>
      <p><strong>haking.tr</strong> is authored and maintained by <a href="hakkimda.html">Halit Gunes</a>. Every project architecture review is grounded directly in live open-source repositories published under <code>github.com/HaKING06</code>.</p>
      <h2>2. Verification & Honest Boundaries</h2>
      <p>All metrics, version numbers, and benchmarks reflect verifiable repository releases. CS2 analytics tools (SPREAD, CSELL, TradeCalc) provide quantitative math only and never financial advice.</p>
      <h2>3. Corrections & Advertising Independence</h2>
      <p>Report inaccuracies via <a href="iletisim.html">Contact</a> or <a href="mailto:${site.author.email}">${site.author.email}</a>. Google AdSense placements never influence technical coverage.</p>`,
      `<h2>1. التأليف المباشر والخبرة العملية</h2>
      <p>يُدار محتوى <strong>haking.tr</strong> بواسطة <a href="hakkimda.html">خالط غونيش (Halit Güneş)</a>، وتستند جميع المراجعات التقنية مباشرة إلى المستودعات مفتوحة المصدر المنشورة على <code>github.com/HaKING06</code>.</p>
      <h2>2. التحقق والدقة والشفافية</h2>
      <p>تعكس جميع أرقام الإصدارات والمقاييس إصدارات فعلية قابلة للتحقق. أدوات تحليل CS2 تعليمية وإحصائية فقط وليست نصيحة مالية.</p>
      <h2>3. التصحيحات واستقلالية الإعلانات</h2>
      <p>للإبلاغ عن أي خطأ يرجى التواصل عبر <a href="iletisim.html">صفحة التواصل</a> أو <a href="mailto:${site.author.email}">${site.author.email}</a>. الإعلانات منفصلة تماماً عن التغطية التقنية.</p>`
    ),
  });
}

export function renderPrivacyPolicy(lang = 'tr') {
  const prefix = lang === 'en' || lang === 'ar' ? `${lang}/` : '';
  const site = getSite(lang);
  return legalShell({
    lang,
    title: t3(lang, 'Gizlilik Politikası', 'Privacy Policy', 'سياسة الخصوصية'),
    description: t3(
      lang,
      'HaKING (haking.tr) gizlilik politikası: barındırma günlükleri, iletişim verileri, tarayıcı depolaması, KVKK bilgilendirmesi ve Google AdSense açıklamaları.',
      'HaKING (haking.tr) privacy policy: hosting logs, local browser storage, static contact drafts, and Google AdSense disclosures.',
      'سياسة الخصوصية لموقع HaKING (haking.tr): التخزين المحلي والنماذج الساكنة وإفصاحات Google AdSense.'
    ),
    canonicalPath: `${prefix}gizlilik-politikasi.html`,
    trPath: 'gizlilik-politikasi.html',
    enPath: 'en/gizlilik-politikasi.html',
    arPath: 'ar/gizlilik-politikasi.html',
    eyebrow: t3(lang, 'YASAL BİLGİLENDİRME · KVKK & ADSENSE', 'LEGAL · PRIVACY & ADSENSE', 'إفصاح قانوني · الخصوصية'),
    heading: t3(lang, 'Gizlilik Politikası', 'Privacy Policy', 'سياسة الخصوصية'),
    lead: t3(
      lang,
      `haking.tr alan adını ziyaret ettiğinizde yerel tarayıcı depolamasının kapsamını ve Google AdSense reklam teknolojilerini açıklar. Son güncelleme: ${site.buildDateDisplay}.`,
      `How haking.tr handles client-side localStorage preferences, static contact drafts, and Google AdSense cookies. Last updated: ${site.buildDateDisplay}.`,
      `توضح كيفية تعامل haking.tr مع التخزين المحلي في المتصفح ونماذج التواصل الساكنة وإعلانات Google AdSense. آخر تحديث: ${site.buildDateDisplay}.`
    ),
    breadcrumbs: [{ name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' }, { name: t3(lang, 'Gizlilik Politikası', 'Privacy Policy', 'سياسة الخصوصية') }],
    contentHtml: t3(
      lang,
      `<h2>1. Veri Sorumlusu ve Kapsam</h2>
      <p><strong>HaKING</strong> (<code>https://haking.tr</code>), Halit Güneş tarafından yayımlanan bağımsız yazılım stüdyosudur. Kullanıcı hesabı veya şifre veritabanı bulunmaz.</p>
      <h2>2. İletişim ve Sipariş Formları</h2>
      <p><a href="iletisim.html">İletişim</a>, <a href="proje-yaptir.html">Proje Yaptır</a> ve Hızlı Sipariş formları statik çalışır; verileriniz sunucuya kaydedilmez, yalnızca e-posta taslağı veya panoya kopyalama üretir.</p>
      <h2>3. Yerel Depolama ve Google AdSense</h2>
      <p>Tema, okuma listesi ve çerez tercihi yerel olarak saklanır. Sitede Google AdSense (<code>pub-2827419116684137</code>) kullanılmaktadır; tercihlerinizi <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a> üzerinden yönetebilirsiniz. İletişim: <a href="mailto:${site.author.email}">${site.author.email}</a>.</p>`,
      `<h2>1. Data Controller & Zero Account Collection</h2>
      <p><strong>HaKING</strong> (<code>https://haking.tr</code>) is a static personal software portfolio operated by Halit Gunes with zero user accounts or form databases.</p>
      <h2>2. Static Contact & Quick Order Forms</h2>
      <p>Forms on <a href="iletisim.html">Contact</a>, <a href="proje-yaptir.html">Hire Me</a>, and the Quick Order modal execute 100% locally in your browser to compose a <code>mailto:</code> draft or clipboard copy.</p>
      <h2>3. Local Storage & Google AdSense</h2>
      <p>UI preferences remain locally in <code>localStorage</code>. Google AdSense (<code>pub-2827419116684137</code>) may use cookies for ad delivery; manage settings via <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>. Contact: <a href="mailto:${site.author.email}">${site.author.email}</a>.</p>`,
      `<h2>1. عدم جمع حسابات المستخدمين</h2>
      <p>موقع <strong>HaKING</strong> (<code>https://haking.tr</code>) محفظة برمجية ساكنة يديرها خالط غونيش، ولا يضم حسابات مستخدمين أو قواعد بيانات للنماذج.</p>
      <h2>2. نماذج التواصل والطلب السريع</h2>
      <p>تعمل نماذج <a href="iletisim.html">التواصل</a> و<a href="proje-yaptir.html">اطلب مشروعك</a> ونافذة الطلب السريع محلياً 100% داخل متصفحك لإعداد مسودة بريد أو نسخها للحافظة دون إرسالها لخادمنا.</p>
      <h2>3. التخزين المحلي وGoogle AdSense</h2>
      <p>تُحفظ تفضيلات المظهر والمحفوظات في متصفحك فقط. قد تستخدم إعلانات Google AdSense (<code>pub-2827419116684137</code>) ملفات ارتباط قياسية يمكن إدارتها عبر <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">إعدادات إعلانات Google</a>. للتواصل: <a href="mailto:${site.author.email}">${site.author.email}</a>.</p>`
    ),
  });
}

export function renderCookiePolicy(lang = 'tr') {
  const prefix = lang === 'en' || lang === 'ar' ? `${lang}/` : '';
  const site = getSite(lang);
  return legalShell({
    lang,
    title: t3(lang, 'Çerez ve Yerel Depolama Politikası', 'Cookie & Local Storage Policy', 'سياسة ملفات الارتباط والتخزين المحلي'),
    description: t3(
      lang,
      'haking.tr üzerinde kullanılan tarayıcı depolama anahtarları ve Google AdSense reklam çerezlerinin tam dökümü.',
      'Full breakdown of localStorage keys used by haking.tr and third-party Google AdSense cookies.',
      'تفصيل كامل لمفاتيح التخزين المحلي المستخدمة في haking.tr وملفات ارتباط Google AdSense.'
    ),
    canonicalPath: `${prefix}cerez-politikasi.html`,
    trPath: 'cerez-politikasi.html',
    enPath: 'en/cerez-politikasi.html',
    arPath: 'ar/cerez-politikasi.html',
    eyebrow: t3(lang, 'YASAL BİLGİLENDİRME · ÇEREZLER', 'LEGAL · COOKIES & STORAGE', 'إفصاح قانوني · ملفات الارتباط'),
    heading: t3(lang, 'Çerez ve Yerel Depolama Politikası', 'Cookie & Local Storage Policy', 'سياسة ملفات الارتباط والتخزين المحلي'),
    lead: t3(
      lang,
      `haking.tr’nin kullandığı yerel depolama anahtarları ile reklam çerezlerinin şeffaf listesi. Son güncelleme: ${site.buildDateDisplay}.`,
      `Complete list of client-side localStorage keys and third-party ad cookies on haking.tr. Last updated: ${site.buildDateDisplay}.`,
      `قائمة شفافة بمفاتيح التخزين المحلي وملفات ارتباط الإعلانات على haking.tr. آخر تحديث: ${site.buildDateDisplay}.`
    ),
    breadcrumbs: [{ name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' }, { name: t3(lang, 'Çerez Politikası', 'Cookie Policy', 'سياسة الكوكيز') }],
    contentHtml: `
      <h2>${t3(lang, '1. haking.tr Tarafından Kullanılan Yerel Depolama Anahtarları', '1. Local Storage Keys Used by haking.tr', '1. مفاتيح التخزين المحلي في haking.tr')}</h2>
      <div class="table-scroll">
        <table>
          <thead><tr><th>${t3(lang, 'Anahtar', 'Key', 'المفتاح')}</th><th>${t3(lang, 'Tür', 'Type', 'النوع')}</th><th>${t3(lang, 'Amaç', 'Purpose', 'الغرض')}</th><th>${t3(lang, 'Sunucu?', 'Sent?', 'خادم؟')}</th></tr></thead>
          <tbody>
            <tr><td><code>haking_theme_v2</code></td><td>localStorage</td><td>${t3(lang, 'Koyu / Açık tema tercihini saklar.', 'Remembers Dark / Light theme selection.', 'حفظ اختيار المظهر الداكن أو الفاتح.')}</td><td>${t3(lang, 'Hayır', 'No', 'لا')}</td></tr>
            <tr><td><code>haking_font_scale</code></td><td>localStorage</td><td>${t3(lang, 'A− / A+ okuma boyutu tercihi.', 'Remembers A− / A+ font scale.', 'حفظ حجم خط القراءة.')}</td><td>${t3(lang, 'Hayır', 'No', 'لا')}</td></tr>
            <tr><td><code>haking_bookmarks_v2</code></td><td>localStorage</td><td>${t3(lang, 'Yerel okuma listenizi tutar.', 'Stores your local saved reading list.', 'حفظ قائمة القراءة المحلية.')}</td><td>${t3(lang, 'Hayır', 'No', 'لا')}</td></tr>
            <tr><td><code>haking_lang_scroll_v1</code></td><td>sessionStorage</td><td>${t3(lang, 'Dil değiştirirken kaldığınız kaydırma konumunu korur.', 'Preserves scroll position smoothly during TR/EN/AR language switches.', 'حفظ موضع التمرير بسلاسة عند تبديل اللغة.')}</td><td>${t3(lang, 'Hayır', 'No', 'لا')}</td></tr>
            <tr><td><code>haking_cookie_pref_v2</code></td><td>localStorage</td><td>${t3(lang, 'Çerez çubuğu tercihinizi saklar.', 'Saves cookie banner preference.', 'حفظ تفضيل إشعار ملفات الارتباط.')}</td><td>${t3(lang, 'Hayır', 'No', 'لا')}</td></tr>
          </tbody>
        </table>
      </div>
      <h2>${t3(lang, '2. Üçüncü Taraf Reklam Çerezleri (Google AdSense)', '2. Third-Party Advertising Cookies (Google AdSense)', '2. ملفات ارتباط الإعلانات (Google AdSense)')}</h2>
      <p>${t3(
        lang,
        'Google AdSense reklamları etkin olduğunda yetkili reklam ortakları ölçümleme için çerez kullanabilir. Tercihlerinizi <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a> üzerinden yönetebilirsiniz.',
        'When ads are active, Google and authorized partners may set cookies for measurement. Manage preferences anytime at <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.',
        'عند تفعيل الإعلانات قد تستخدم Google ملفات ارتباط للقياس، ويمكنك إدارتها عبر <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">إعدادات إعلانات Google</a>.'
      )}</p>
      <p><button type="button" class="btn btn-secondary btn-sm" data-open-cookie-settings>${t3(lang, 'Çerez Tercihi Çubuğunu Aç', 'Open Cookie Notice', 'فتح إعدادات ملفات الارتباط')}</button></p>
    `,
  });
}

export function renderTermsPage(lang = 'tr') {
  const prefix = lang === 'en' || lang === 'ar' ? `${lang}/` : '';
  const site = getSite(lang);
  return legalShell({
    lang,
    title: t3(lang, 'Kullanım Koşulları', 'Terms of Use', 'شروط الاستخدام'),
    description: t3(
      lang,
      'HaKING (haking.tr) web sitesi kullanım koşulları, açık kaynak lisansları, bilgilendirme niteliği ve sorumluluk sınırları.',
      'Terms of use, open-source licenses, trademark attributions, and disclaimers for HaKING (haking.tr).',
      'شروط الاستخدام وتراخيص المصدر المفتوح وإخلاء المسؤولية لموقع HaKING (haking.tr).'
    ),
    canonicalPath: `${prefix}terms.html`,
    trPath: 'terms.html',
    enPath: 'en/terms.html',
    arPath: 'ar/terms.html',
    eyebrow: t3(lang, 'YASAL BİLGİLENDİRME', 'LEGAL TERMS', 'الشروط القانونية'),
    heading: t3(lang, 'Kullanım Koşulları', 'Terms of Use', 'شروط الاستخدام'),
    lead: t3(
      lang,
      `haking.tr web sitesini ziyaret etmeniz aşağıdaki koşullara tabidir. Son güncelleme: ${site.buildDateDisplay}.`,
      `Terms governing use of haking.tr, open-source licenses, and educational disclaimers. Last updated: ${site.buildDateDisplay}.`,
      `الشروط المنظمة لاستخدام موقع haking.tr وتراخيص البرمجيات المفتوحة. آخر تحديث: ${site.buildDateDisplay}.`
    ),
    breadcrumbs: [{ name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' }, { name: t3(lang, 'Kullanım Koşulları', 'Terms of Use', 'شروط الاستخدام') }],
    contentHtml: t3(
      lang,
      `<h2>1. Kapsam ve Açık Kaynak Lisansları</h2><p><code>https://haking.tr</code>, Halit Güneş tarafından yürütülen kişisel yazılım stüdyosudur. GitHub kodları ilgili MIT/açık kaynak lisansına tabidir.</p><h2>2. Üçüncü Taraf Markalar</h2><p>Steam, Counter-Strike 2, Valve, Google, Cloudflare ve GitHub ilgili hak sahiplerine aittir.</p><h2>3. Bilgilendirme Niteliği</h2><p>Hesaplama araçları ve CS2 analizleri bilgilendirme amaçlıdır; yatırım tavsiyesi değildir. İletişim: <a href="mailto:${site.author.email}">${site.author.email}</a>.</p>`,
      `<h2>1. Scope & Open-Source Licenses</h2><p><code>https://haking.tr</code> is the personal software studio of Halit Gunes. Source code on <code>github.com/HaKING06</code> follows each repository’s open-source license (typically MIT).</p><h2>2. Third-Party Trademarks</h2><p>Steam, Counter-Strike 2, Valve, Google, Cloudflare, and GitHub belong to their respective owners.</p><h2>3. Informational Purpose</h2><p>All calculators and CS2 analytics are informational only and never financial advice. Contact: <a href="mailto:${site.author.email}">${site.author.email}</a>.</p>`,
      `<h2>1. النطاق وتراخيص المصدر المفتوح</h2><p>موقع <code>https://haking.tr</code> هو استوديو البرمجيات الشخصي لخالط غونيش، وتخضع جميع الشيفرات المنشورة على <code>github.com/HaKING06</code> لرخصتها المفتوحة (غالباً MIT).</p><h2>2. العلامات التجارية الخارجية</h2><p>تعود ملكية Steam وCS2 وValve وGoogle وCloudflare وGitHub لأصحابها المعنيين.</p><h2>3. الطابع المعلوماتي</h2><p>جميع الحاسبات وتحليلات السوق تعليمية ومعلوماتية فقط وليست نصيحة مالية. للتواصل: <a href="mailto:${site.author.email}">${site.author.email}</a>.</p>`
    ),
  });
}

export function renderHtmlSitemap(allArticles, lang = 'tr') {
  const isSub = lang === 'en' || lang === 'ar';
  const prefix = isSub ? `${lang}/` : '';
  const projects = getProjects(lang);
  const base = isSub ? '../' : '';
  const breadcrumbs = [{ name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' }, { name: t3(lang, 'HTML Site Haritası', 'HTML Sitemap', 'خريطة الموقع') }];
  return legalShell({
    lang,
    title: t3(lang, 'HTML Site Haritası', 'HTML Sitemap', 'خريطة الموقع'),
    description: t3(
      lang,
      `haking.tr üzerindeki tüm sayfaların, ${projects.length} açık kaynak projenin ve ${allArticles.length + 1} teknik yazının tam dizini.`,
      `Complete categorized index of all pages, ${projects.length} open-source projects, and technical articles on haking.tr.`,
      `الفهرس الشامل لجميع صفحات الموقع والـ ${projects.length} مشروعاً مفتوح المصدر على haking.tr.`
    ),
    canonicalPath: `${prefix}site-haritasi.html`,
    trPath: 'site-haritasi.html',
    enPath: 'en/site-haritasi.html',
    arPath: 'ar/site-haritasi.html',
    eyebrow: t3(lang, 'GEZİNME DİZİNİ', 'NAVIGATION INDEX', 'فهرس التنقل'),
    heading: t3(lang, 'HTML Site Haritası', 'HTML Sitemap', 'خريطة الموقع'),
    lead: t3(
      lang,
      `haking.tr üzerindeki tüm çekirdek sayfalar, ${projects.length} açık kaynak proje incelemesi, araçlar ve yasal belgeler.`,
      `All core pages, ${projects.length} open-source project architectures, engineering tools, and legal disclosures on haking.tr.`,
      `جميع الصفحات الرئيسية والـ ${projects.length} مشروعاً مفتوح المصدر والأدوات والوثائق القانونية على haking.tr.`
    ),
    breadcrumbs,
    contentHtml: `
      <h2>${t3(lang, 'Ana ve Stüdyo Sayfaları', 'Core & Studio Pages', 'الصفحات الرئيسية والاستوديو')}</h2>
      <ul>
        <li><a href="index.html">${t3(lang, 'Ana Sayfa — Halit Güneş | HaKING Yazılım Stüdyosu', 'Home — Halit Gunes | HaKING Software Studio', 'الرئيسية — خالط غونيش | استوديو HaKING')}</a></li>
        <li><a href="hakkimda.html">${t3(lang, 'Halit Güneş Kimdir? (Google Dev 24 Rozet, LinkedIn & Bionluk)', 'About Halit Gunes (Skills, Google Dev 24 Badges, LinkedIn & Bionluk)', 'عن خالط غونيش (المهارات و24 شارة Google Dev)')}</a></li>
        <li><a href="projects.html">${t3(lang, `Açık Kaynak Projeler Kataloğu (${projects.length} Ürün)`, `Open-Source Catalog (${projects.length} Products)`, `كتالوج المشاريع المفتوحة (${projects.length} منتجاً)`)}</a></li>
        <li><a href="araclar.html">${t3(lang, 'Online Mühendislik Araçları (5 Araç)', 'Free Online Engineering Tools (5 Tools)', 'الأدوات الهندسية المجانية (5 أدوات)')}</a></li>
        <li><a href="durum.html">${t3(lang, `Canlı Ekosistem Durumu (${LIVE_SERVICES_COUNT + 1} Servis)`, `Live Ecosystem Status (${LIVE_SERVICES_COUNT + 1} Services)`, `الحالة الحية (${LIVE_SERVICES_COUNT + 1} خدمة)`)}</a></li>
        <li><a href="haberler.html">${t3(lang, 'Teknoloji Haberleri & Sürüm Günlüğü', 'Releases & Tech News', 'الإصدارات والأخبار')}</a></li>
        <li><a href="blog.html">${t3(lang, 'Mühendislik Yazıları', 'Engineering Articles & Guides', 'المقالات الهندسية')}</a></li>
        <li><a href="github.html">GitHub (github.com/HaKING06)</a></li>
        <li><a href="proje-yaptir.html">${t3(lang, 'Web Sitesi & Proje Yaptır', 'Hire Me / Order a Project', 'اطلب موقعاً أو تطبيقاً')}</a></li>
        <li><a href="iletisim.html">${t3(lang, 'İletişim', 'Contact', 'تواصل معنا')}</a></li>
      </ul>

      <h2>${projects.length} ${t3(lang, 'Açık Kaynak Proje İncelemesi', 'Open-Source Product Pages', 'صفحة منتج مفتوح المصدر')}</h2>
      <ul>
        ${projects.map((p) => `<li><a href="${p.page}">${esc(p.name)} (${esc(p.version)})</a> — ${esc(p.tagline)}</li>`).join('')}
      </ul>

      <h2>${t3(lang, `Mühendislik Yazıları ve Rehberler (${allArticles.length})`, `Turkish Engineering Articles & Guides (${allArticles.length})`, `المقالات التقنية المطوّلة (${allArticles.length} · بالتركية)`)}</h2>
      <ul>
        ${allArticles.map((a) => `<li><a href="${base}${a.file}">${esc(a.title)}</a> <span class="mono" style="font-size:0.8em;color:var(--ink-muted);">(${esc(a.date)})</span></li>`).join('')}
      </ul>

      <h2>${t3(lang, 'Güven ve Yasal Belgeler', 'Trust & Legal', 'الثقة والوثائق القانونية')}</h2>
      <ul>
        <li><a href="yayin-ilkeleri.html">${t3(lang, 'Yayın ve Düzeltme İlkeleri', 'Editorial Policy', 'سياسة النشر')}</a></li>
        <li><a href="gizlilik-politikasi.html">${t3(lang, 'Gizlilik Politikası', 'Privacy Policy', 'سياسة الخصوصية')}</a></li>
        <li><a href="cerez-politikasi.html">${t3(lang, 'Çerez Politikası', 'Cookie Policy', 'سياسة ملفات الارتباط')}</a></li>
        <li><a href="terms.html">${t3(lang, 'Kullanım Koşulları', 'Terms of Use', 'شروط الاستخدام')}</a></li>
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
    arPath: false,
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
        <a class="btn btn-secondary" href="en/index.html">English →</a>
        <a class="btn btn-secondary" href="ar/index.html">العربية →</a>
        <button type="button" class="btn btn-forest" data-open-order>⚡ Hızlı Sipariş & İletişim</button>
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
