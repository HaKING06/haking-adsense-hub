import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects, t3 } from '../data/en.mjs';
import { renderLayout, renderBreadcrumbs, esc } from './layout.mjs';

export function renderStatusPage(lang = 'tr') {
  const isSub = lang === 'en' || lang === 'ar';
  const prefix = isSub ? `${lang}/` : '';
  const site = getSite(lang);
  const projects = getProjects(lang);

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, 'Canlı Ekosistem Durumu', 'Live Ecosystem Status', 'الحالة الحية للمنظومة') },
  ];

  const seenHosts = new Set(['haking.tr']);
  const liveServices = [
    {
      name: t3(lang, 'haking.tr (Ana Stüdyo & Yayın)', 'haking.tr (Main Studio & Hub)', 'haking.tr (الاستوديو الرئيسي)'),
      url: 'https://haking.tr/',
      version: site.studioVersion,
      category: t3(lang, 'Ana Merkez', 'Main Hub', 'المركز الرئيسي'),
      infra: t3(lang, 'Statik HTML · Cloudflare Edge', 'Static HTML · Cloudflare Edge', 'HTML ساكن · Cloudflare Edge'),
      detail: 'index.html',
    },
  ];

  for (const p of projects) {
    if (!p.liveUrl) continue;
    const host = new URL(p.liveUrl).hostname;
    if (seenHosts.has(host)) continue;
    seenHosts.add(host);
    liveServices.push({
      name: p.name,
      url: p.liveUrl,
      version: p.version,
      category: p.categoryLabel || p.category,
      infra: p.stack.slice(0, 2).join(' · '),
      detail: p.page,
    });
  }

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${t3(lang, 'GERÇEK ZAMANLI ERİŞİLEBİLİRLİK & MİMARİ HARİTA', 'REAL-TIME AVAILABILITY & ARCHITECTURE MAP', 'التوفر اللحظي وخريطة البنية التحتية')}</div>
        <h1>${t3(lang, `HaKING Canlı Ekosistem Durumu (${liveServices.length} Servis).`, `HaKING Live Ecosystem Status (${liveServices.length} Services).`, `الحالة الحية لمنظومة HaKING (${liveServices.length} خدمة).`)}</h1>
        <p class="lead">${t3(
          lang,
          `<strong>haking.tr</strong> ve tüm <strong>${LIVE_SERVICES_COUNT} aktif <code>*.haking.tr</code></strong> alt alan adı servislerinin barındırma mimarisi, güncel Ocak 2027 sürümleri ve tarayıcınızdan anlık erişilebilirlik / tepki süresi (RTT) doğrulama panosu.`,
          `Hosting architecture, latest January 2027 releases, and live browser-side reachability / RTT ping verification across <strong>haking.tr</strong> and all <strong>${LIVE_SERVICES_COUNT} active <code>*.haking.tr</code></strong> subdomains.`,
          `بنية الاستضافة وآخر إصدارات 2027 واختبار زمن الاستجابة المباشر (RTT) من متصفحك لـ <strong>haking.tr</strong> وجميع الخدمات الـ <strong>${LIVE_SERVICES_COUNT}</strong> الحية على <code>*.haking.tr</code>.`
        )}</p>
        <div class="actions" style="margin-top:20px;">
          <button type="button" class="btn btn-accent btn-magnetic" id="status-ping-all">${t3(lang, `Tüm ${liveServices.length} Servisi Tarayıcımdan Test Et`, `Test All ${liveServices.length} Services From Browser`, `اختبر جميع الخدمات (${liveServices.length}) من متصفحك`)}</button>
          <a class="btn btn-secondary" href="projects.html">${t3(lang, `${projects.length} Proje Kataloğu →`, `${projects.length}-Project Catalog →`, `كتالوج المشاريع (${projects.length}) →`)}</a>
          <button type="button" class="btn btn-forest" data-open-order>${t3(lang, '⚡ Sipariş / İletişim', '⚡ Order / Contact', '⚡ اطلب مشروعك')}</button>
        </div>
        <p id="status-ping-summary" class="mono" style="margin-top:12px;font-size:0.82rem;color:var(--forest);" role="status" aria-live="polite">${t3(
          lang,
          'Test yalnızca siz düğmeye bastığınızda kendi tarayıcınızdan çalıştırılır (sunucuya kayıt gönderilmez).',
          'Tests execute strictly in your own browser only when you click the button (no server logs recorded).',
          'يعمل الاختبار محلياً من متصفحك فقط عند الضغط على الزر دون حفظ أي سجلات.'
        )}</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>${t3(lang, 'Servis', 'Service', 'الخدمة')}</th>
              <th>${t3(lang, 'Alan Adı', 'Domain', 'النطاق')}</th>
              <th>${t3(lang, 'Sürüm', 'Version', 'الإصدار')}</th>
              <th>${t3(lang, 'Altyapı / Katman', 'Infrastructure / Stack', 'البنية التقنية')}</th>
              <th>${t3(lang, 'Tarayıcı Erişim Testi', 'Browser RTT Test', 'اختبار زمن الاستجابة')}</th>
              <th>${t3(lang, 'Erişim', 'Access', 'الرابط')}</th>
            </tr>
          </thead>
          <tbody>
            ${liveServices
              .map(
                (s) => `<tr data-ping-row data-ping-url="${esc(s.url)}">
                  <td><strong><a href="${s.detail}">${esc(s.name)}</a></strong><br><small style="color:var(--ink-muted);">${esc(s.category)}</small></td>
                  <td class="mono" dir="ltr" style="font-size:0.82rem;">${esc(s.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</td>
                  <td class="mono" dir="ltr">${esc(s.version)}</td>
                  <td style="font-size:0.85rem;">${esc(s.infra)}</td>
                  <td class="mono" data-ping-cell style="font-size:0.8rem;color:var(--ink-muted);">${t3(lang, 'Test bekleniyor', 'Awaiting test', 'بانتظار الاختبار')}</td>
                  <td style="white-space:nowrap;">
                    <a class="text-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${t3(lang, 'Canlı ↗', 'Live ↗', 'مباشر ↗')}</a>
                  </td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap prose prose-wide">
        <h2>${t3(lang, 'Çoklu Alt Alan Adı Mimarisi Nasıl Tasarlandı?', 'Why Multi-Subdomain Architecture?', 'لماذا اعتمدنا معمارية النطاقات الفرعية المستقلة؟')}</h2>
        <p>${t3(
          lang,
          'HaKING ekosistemindeki her ürün, tek bir monolitik sunucuya bağımlı kalmamak için sorumluluk alanına göre ayrılmış alt alan adları (<code>*.haking.tr</code>) üzerinde yayınlanır. Bu ayrım üç önemli mühendislik avantajı sağlar:',
          'Every product in the HaKING ecosystem deploys on its own dedicated subdomain (<code>*.haking.tr</code>) instead of a single monolith, delivering three engineering guarantees:',
          'يُنشر كل منتج في منظومة HaKING على نطاق فرعي مستقل (<code>*.haking.tr</code>) بدلاً من خادم واحد متشابك، مما يحقق ثلاث ضمانات هندسية:'
        )}</p>
        <ul>
          <li><strong>${t3(lang, 'Hata İzolasyonu (Blast Radius):', 'Fault Isolation (Blast Radius):', 'عزل الأعطال:')}</strong> ${t3(
            lang,
            'Gerçek zamanlı Socket.IO sunucusundaki bir yeniden başlatma (<code>chat.haking.tr</code>) veya yapay zekâ API güncellemesi (<code>ai.haking.tr</code>), Cloudflare Edge üzerinden sunulan servisleri hiçbir şekilde etkilemez.',
            'Restarting a real-time Socket.IO backend (<code>chat.haking.tr</code>) or FastAPI deployment (<code>ai.haking.tr</code>) has zero impact on Cloudflare Edge services such as <code>haking.tr</code>, <code>ritavo.haking.tr</code>, <code>web.haking.tr</code>, <code>spread.haking.tr</code>, or <code>cs2studio.haking.tr</code>.',
            'إعادة تشغيل خادم Socket.IO أو تحديث واجهة الذكاء الاصطناعي لا يؤثر إطلاقاً على الخدمات الساكنة والحافة على Cloudflare Edge.'
          )}</li>
          <li><strong>${t3(lang, 'Kenar (Edge) Hızı, Cloudflare D1 ve Durable Objects:', 'Cloudflare Edge, D1 SQLite & Durable Objects:', 'سرعة الحافة Cloudflare Edge وD1:')}</strong> ${t3(
            lang,
            'Ritavo’daki per-response CSP nonce & Cloudflare D1 etkileşim sayacı, SPREAD’deki D1 backtest veritabanı ve TUVAL’daki SQLite Durable Objects çok sayfalı <code>/s/</code> barındırma kenar ağdan milisaniyelerde servis edilir.',
            'Ritavo’s per-response CSP nonce & Cloudflare D1 counter, SPREAD’s D1 backtest database, and TUVAL’s SQLite Durable Objects multi-page <code>/s/</code> hosting all execute within milliseconds at the edge.',
            'تُنفذ خدمات Ritavo وSPREAD وTUVAL على شبكة Cloudflare الحافية وقاعدة D1 خلال أجزاء من الثانية.'
          )}</li>
          <li><strong>${t3(lang, 'Şeffaf Durum ve Açık Kaynak İzlenebilirlik:', 'Open-Source Traceability:', 'الشفافية والمصدر المفتوح:')}</strong> ${t3(
            lang,
            'Her servisin son sürüm numarası, kullanım amacı ve kaynak kodu doğrudan ilgili <code>proje-*.html</code> dosyasında ve <a href="github.html">GitHub Sayfam</a> tablosunda belgelenir.',
            'Every service’s latest release version, architecture, and GitHub source code are documented directly on its <code>proje-*.html</code> page and <a href="github.html">GitHub portfolio</a>.',
            'يُوثّق رقم الإصدار والمعمارية والكود المفتوح لكل خدمة في صفحتها المخصصة وعلى <a href="github.html">صفحة GitHub</a>.'
          )}</li>
        </ul>

        <h2>${t3(lang, 'Tarayıcı Erişim Testi Nasıl Çalışır?', 'How Browser RTT Verification Works', 'كيف يعمل اختبار زمن الاستجابة في المتصفح؟')}</h2>
        <p>${t3(
          lang,
          'Üstteki <strong>“Test Et”</strong> düğmesine bastığınızda tarayıcınız, her servis adresine hafif bir <code>fetch(..., { mode: \'no-cors\', cache: \'no-store\' })</code> isteği gönderir ve <code>performance.now()</code> ile kendi ağınızdan ilgili uç noktaya gidiş-dönüş süresini (ms) ölçer.',
          'Clicking the test button triggers lightweight <code>fetch(..., { mode: "no-cors", cache: "no-store" })</code> probes directly from your browser and measures real round-trip latency (ms) from your network via <code>performance.now()</code>.',
          'يرسل متصفحك طلبات فحص خفيفة مباشرة إلى كل خدمة ويقيس زمن الذهاب والإياب الفعلي بالمللي ثانية من شبكتك.'
        )}</p>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: t3(
      lang,
      `Canlı Ekosistem Durumu & Mimari Harita (${liveServices.length} Servis) | HaKING`,
      `Live Ecosystem Status & Architecture Map (${liveServices.length} Services) | HaKING`,
      `الحالة الحية لمنظومة HaKING (${liveServices.length} خدمة) | HaKING`
    ),
    description: t3(
      lang,
      `haking.tr ve tüm ${LIVE_SERVICES_COUNT} aktif *.haking.tr açık kaynak web servislerinin güncel sürüm, altyapı mimarisi ve tarayıcı içi canlı erişilebilirlik (RTT) test panosu.`,
      `Live status, infrastructure stack, and browser-side RTT reachability dashboard for haking.tr and all ${LIVE_SERVICES_COUNT} active *.haking.tr open-source services.`,
      `لوحة الحالة الحية واختبار زمن الاستجابة والبنية التقنية لجميع خدمات *.haking.tr المفتوحة المصدر.`
    ),
    canonicalPath: `${prefix}durum.html`,
    trPath: 'durum.html',
    enPath: 'en/durum.html',
    arPath: 'ar/durum.html',
    activeNav: 'status',
    breadcrumbs,
    bodyHtml,
  });
}
