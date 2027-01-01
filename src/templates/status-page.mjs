import { LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { getSite, getProjects } from '../data/en.mjs';
import { renderLayout, renderBreadcrumbs, esc } from './layout.mjs';

export function renderStatusPage(lang = 'tr') {
  const isEn = lang === 'en';
  const site = getSite(lang);
  const projects = getProjects(lang);

  const breadcrumbs = [
    { name: isEn ? 'Home' : 'Ana Sayfa', href: 'index.html' },
    { name: isEn ? 'Live Ecosystem Status' : 'Canlı Ekosistem Durumu' },
  ];

  const seenHosts = new Set(['haking.tr']);
  const liveServices = [
    {
      name: isEn ? 'haking.tr (Main Studio & Hub)' : 'haking.tr (Ana Stüdyo & Yayın)',
      url: 'https://haking.tr/',
      version: site.studioVersion,
      category: isEn ? 'Main Hub' : 'Ana Merkez',
      infra: isEn ? 'Static HTML · Cloudflare Edge' : 'Statik HTML · Cloudflare Edge',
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
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ${isEn ? 'REAL-TIME AVAILABILITY & ARCHITECTURE MAP' : 'GERÇEK ZAMANLI ERİŞİLEBİLİRLİK & MİMARİ HARİTA'}</div>
        <h1>${isEn ? `HaKING Live Ecosystem Status (${liveServices.length} Services).` : `HaKING Canlı Ekosistem Durumu (${liveServices.length} Servis).`}</h1>
        <p class="lead">${
          isEn
            ? `Hosting architecture, latest January 2027 releases, and live browser-side reachability / RTT ping verification across <strong>haking.tr</strong> and all <strong>${LIVE_SERVICES_COUNT} active <code>*.haking.tr</code></strong> subdomains.`
            : `<strong>haking.tr</strong> ve tüm <strong>${LIVE_SERVICES_COUNT} aktif <code>*.haking.tr</code></strong> alt alan adı servislerinin barındırma mimarisi, güncel Ocak 2027 sürümleri ve tarayıcınızdan anlık erişilebilirlik / tepki süresi (RTT) doğrulama panosu.`
        }</p>
        <div class="actions" style="margin-top:20px;">
          <button type="button" class="btn btn-accent btn-magnetic" id="status-ping-all">${isEn ? `Test All ${liveServices.length} Services From Browser` : `Tüm ${liveServices.length} Servisi Tarayıcımdan Test Et`}</button>
          <a class="btn btn-secondary" href="projects.html">${isEn ? `${projects.length}-Project Catalog →` : `${projects.length} Proje Kataloğu →`}</a>
          <a class="btn btn-secondary" href="araclar.html">${isEn ? '5 Online Tools →' : '5 Online Araç →'}</a>
        </div>
        <p id="status-ping-summary" class="mono" style="margin-top:12px;font-size:0.82rem;color:var(--forest);" role="status" aria-live="polite">${
          isEn
            ? 'Tests execute strictly in your own browser only when you click the button (no server logs recorded).'
            : 'Test yalnızca siz düğmeye bastığınızda kendi tarayıcınızdan çalıştırılır (sunucuya kayıt gönderilmez).'
        }</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>${isEn ? 'Service' : 'Servis'}</th>
              <th>${isEn ? 'Domain' : 'Alan Adı'}</th>
              <th>${isEn ? 'Version' : 'Sürüm'}</th>
              <th>${isEn ? 'Infrastructure / Stack' : 'Altyapı / Katman'}</th>
              <th>${isEn ? 'Browser RTT Test' : 'Tarayıcı Erişim Testi'}</th>
              <th>${isEn ? 'Access' : 'Erişim'}</th>
            </tr>
          </thead>
          <tbody>
            ${liveServices
              .map(
                (s) => `<tr data-ping-row data-ping-url="${esc(s.url)}">
                  <td><strong><a href="${s.detail}">${esc(s.name)}</a></strong><br><small style="color:var(--ink-muted);">${esc(s.category)}</small></td>
                  <td class="mono" style="font-size:0.82rem;">${esc(s.url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</td>
                  <td class="mono">${esc(s.version)}</td>
                  <td style="font-size:0.85rem;">${esc(s.infra)}</td>
                  <td class="mono" data-ping-cell style="font-size:0.8rem;color:var(--ink-muted);">${isEn ? 'Awaiting test' : 'Test bekleniyor'}</td>
                  <td style="white-space:nowrap;">
                    <a class="text-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Live ↗' : 'Canlı ↗'}</a>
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
        <h2>${isEn ? 'Why Multi-Subdomain Architecture?' : 'Çoklu Alt Alan Adı Mimarisi Nasıl Tasarlandı?'}</h2>
        <p>${
          isEn
            ? 'Every product in the HaKING ecosystem deploys on its own dedicated subdomain (<code>*.haking.tr</code>) instead of a single monolith, delivering three engineering guarantees:'
            : 'HaKING ekosistemindeki her ürün, tek bir monolitik sunucuya bağımlı kalmamak için sorumluluk alanına göre ayrılmış alt alan adları (<code>*.haking.tr</code>) üzerinde yayınlanır. Bu ayrım üç önemli mühendislik avantajı sağlar:'
        }</p>
        <ul>
          <li><strong>${isEn ? 'Fault Isolation (Blast Radius):' : 'Hata İzolasyonu (Blast Radius):'}</strong> ${
            isEn
              ? 'Restarting a real-time Socket.IO backend (<code>chat.haking.tr</code>) or FastAPI deployment (<code>ai.haking.tr</code>) has zero impact on Cloudflare Edge services such as <code>haking.tr</code>, <code>ritavo.haking.tr</code>, <code>web.haking.tr</code>, <code>spread.haking.tr</code>, or <code>cs2studio.haking.tr</code>.'
              : 'Gerçek zamanlı Socket.IO sunucusundaki bir yeniden başlatma (<code>chat.haking.tr</code>) veya yapay zekâ API güncellemesi (<code>ai.haking.tr</code>), Cloudflare Edge üzerinden sunulan <code>haking.tr</code>, <code>ritavo.haking.tr</code>, <code>web.haking.tr</code>, <code>spread.haking.tr</code>, <code>cs2studio.haking.tr</code> veya <code>notmatik.haking.tr</code> servislerini hiçbir şekilde etkilemez.'
          }</li>
          <li><strong>${isEn ? 'Cloudflare Edge, D1 SQLite & Durable Objects:' : 'Kenar (Edge) Hızı, Cloudflare D1 ve Durable Objects:'}</strong> ${
            isEn
              ? 'Ritavo’s per-response CSP nonce & Cloudflare D1 counter, SPREAD’s D1 backtest database, and TUVAL’s SQLite Durable Objects multi-page <code>/s/</code> hosting all execute within milliseconds at the edge.'
              : 'Ritavo’daki per-response CSP nonce & Cloudflare D1 etkileşim sayacı, SPREAD’deki D1 backtest veritabanı ve TUVAL’daki SQLite Durable Objects çok sayfalı <code>/s/</code> barındırma kenar ağdan milisaniyelerde servis edilir.'
          }</li>
          <li><strong>${isEn ? 'Open-Source Traceability:' : 'Şeffaf Durum ve Açık Kaynak İzlenebilirlik:'}</strong> ${
            isEn
              ? 'Every service’s latest release version, architecture, and GitHub source code are documented directly on its <code>proje-*.html</code> page and <a href="github.html">GitHub portfolio</a>.'
              : 'Her servisin son sürüm numarası, kullanım amacı ve kaynak kodu doğrudan ilgili <code>proje-*.html</code> dosyasında ve <a href="github.html">GitHub Sayfam</a> tablosunda belgelenir.'
          }</li>
        </ul>

        <h2>${isEn ? 'How Browser RTT Verification Works' : 'Tarayıcı Erişim Testi Nasıl Çalışır?'}</h2>
        <p>${
          isEn
            ? 'Clicking the test button triggers lightweight <code>fetch(..., { mode: "no-cors", cache: "no-store" })</code> probes directly from your browser and measures real round-trip latency (ms) from your network via <code>performance.now()</code>.'
            : 'Üstteki <strong>“Test Et”</strong> düğmesine bastığınızda tarayıcınız, her servis adresine hafif bir <code>fetch(..., { mode: \'no-cors\', cache: \'no-store\' })</code> isteği gönderir ve <code>performance.now()</code> ile kendi ağınızdan ilgili uç noktaya gidiş-dönüş süresini (ms) ölçer.'
        }</p>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: isEn
      ? `Live Ecosystem Status & Architecture Map (${liveServices.length} Services) | HaKING`
      : `Canlı Ekosistem Durumu & Mimari Harita (${liveServices.length} Servis) | HaKING`,
    description: isEn
      ? `Live status, infrastructure stack, and browser-side RTT reachability dashboard for haking.tr and all ${LIVE_SERVICES_COUNT} active *.haking.tr open-source services.`
      : `haking.tr ve tüm ${LIVE_SERVICES_COUNT} aktif *.haking.tr açık kaynak web servislerinin güncel sürüm, altyapı mimarisi ve tarayıcı içi canlı erişilebilirlik (RTT) test panosu.`,
    canonicalPath: isEn ? 'en/durum.html' : 'durum.html',
    trPath: 'durum.html',
    enPath: 'en/durum.html',
    activeNav: 'status',
    breadcrumbs,
    bodyHtml,
  });
}
