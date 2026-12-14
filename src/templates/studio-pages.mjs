import { SITE } from '../data/site.mjs';
import { PROJECTS, LIVE_SERVICES_COUNT } from '../data/projects.mjs';
import { renderLayout, renderBreadcrumbs, renderHoloPass, esc } from './layout.mjs';
import {
  iconGitHub,
  iconLinkedIn,
  iconBionluk,
  iconYouTube,
  iconSteam,
  iconDiscord,
  iconCoffee,
  iconVCard,
} from './icons.mjs';

export function renderAboutPage() {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: 'Halit Güneş Kimdir? (Hakkımda)' },
  ];

  const skillMatrix = [
    { area: 'Frontend & Tasarım Sistemleri', tech: 'HTML5, Modern CSS (OKLCH, Grid), ES2024 JS, TypeScript, React 19 + Vite 7, Astro 5, GSAP 3 + Lenis, PWA', level: 'İleri Seviye', projects: 'TO v0.6.1, TUVAL v16.2, CS2 Studio v0.13.1, CopyHex, UTRZONE v0.11.7, haking.tr' },
    { area: 'Yapay Zekâ, ONNX & LLM Yönlendirme', tech: 'ONNX WebAssembly (MODNet FP16, U²-Net Lite) Web Worker, Gemini 3.8 Flash, Groq GPT-OSS-120B / Qwen 3.8, Prompt Engineering', level: 'İleri Seviye', projects: 'TO Arka Plan Kaldır, HaKING AI v1.23.2, HaKING Forum AI, AI Desktop v0.4.0' },
    { area: 'Backend, API & Gerçek Zamanlı', tech: 'Python (FastAPI, Uvicorn, LibreOffice/FFmpeg Worker), Node.js 22 (Express, Socket.IO, NodeBB), WebRTC, SSE, Laravel 12', level: 'İleri Seviye', projects: 'TO Worker, HaKING AI, HaKING Forum v0.16.1, Haking Chat v2.0.2, UTRZONE API' },
    { area: 'Edge, Bulut & Veritabanı', tech: 'Cloudflare Workers & Static Assets, SQLite Durable Objects, Neon PostgreSQL, Render Docker, Vercel, Northflank, GitHub Actions', level: 'İleri Seviye', projects: 'TO Proxy, TUVAL Mini QR, VECTRA Sunum, SPREAD v12.4.0, CSNAME, 3D Vault' },
    { area: '3D WebGL & Etkileşimli Grafik', tech: 'Three.js 0.187 (GLTF, PBR, RoomEnvironment, Reflector), HTML5 Canvas, Oyun Fizik Döngüsü', level: 'İleri Seviye', projects: 'VECTRA Gen-2 v2.1, HaKING 3D Vault v2.6, CS2 Studio 3D Arena, COSMIC v12, haking.tr 3D Harita' },
    { area: 'Tarayıcı Eklentileri & Teknik SEO', tech: 'Manifest V3 (Chrome/Edge/Firefox/Safari), Çok Dilli Sitemap Index (12.054 Sayfa · 24 Sitemap), Schema.org JSON-LD, Core Web Vitals, C#, Android Temel', level: 'İleri Seviye', projects: 'CS2 Studio v0.13.1 (20 Dil · 25 Major), VOD Studio v2.0.6, ÇevirmenX v1.4.0, QR Scanner v1.1.4' },
  ];

  const timeline = [
    {
      date: 'Lise Dönemi (Mezun)',
      title: 'Şehit Büyükelçi İsmail Erez MTAL — Bilişim Teknolojileri',
      desc: 'C# programlama, temel Android uygulama geliştirme, algoritma mantığı ve Adobe Photoshop üzerine sağlam bir teknik temel oluşturarak yazılım üretimine başladım.',
    },
    {
      date: '2025 · Üniversite Başlangıcı',
      title: 'İstanbul Kültür Üniversitesi Bilgisayar Programcılığı & NotMatik',
      desc: 'İstanbul Kültür Üniversitesi Bilgisayar Programcılığı bölümüne başladım. Üniversite derslerindeki not hesaplama ihtiyacından doğan NotMatik ve ilk kişisel portfolyo sürümleriyle modern web geliştirme ve SQL temellerini üretim projelerine taşıdım.',
    },
    {
      date: '2026 İlkbahar – Yaz',
      title: 'Çoklu Tarayıcı Eklentileri, 3D WebGL ve İlk Ürün Ağı',
      desc: 'QR Scanner, ÇevirmenX ve Three.js denemeleriyle Manifest V3 izin disiplini, çoklu tarayıcı derleme boru hatları ve tarayıcı içi 3D sahne optimizasyonu üzerine yoğunlaştım.',
    },
    {
      date: '2026 Ekim – Kasım',
      title: 'SPREAD, COSMIC v12, CopyHex, Haking Chat, UTRZONE ve 3D Vault',
      desc: '6.000+ renkli CopyHex, 60 oyunlu COSMIC v12.0, Socket.IO + WebRTC tabanlı Haking Chat v2.0.2, React/Neon UTRZONE v0.11.5, CSELL, TradeCalc, CSNAME ve 20 dilli 3D Müze vitrini HaKING Vault yayımlandı.',
    },
    {
      date: '2026 Aralık (Güncel)',
      title: 'TO by HaKING v0.6.1, CS2 Studio v0.13.1 (12.054 Sayfa · 25 Valve Major), SPREAD v12.4.0, TUVAL v16.2, VECTRA v2.1 & UTRZONE v0.11.7',
      desc: 'Web Worker MODNet FP16 ONNX yapay zekâ kesimli 74 araçlı evrensel dosya dönüştürücü TO by HaKING (to.haking.tr), 20 dilde 25 resmî Valve Major (2013–2026 · 1.478 maç · 568 Valve varlığı) + 6 sütunlu PGL Swiss ağacı + 507 pro crosshair + 12.054 sayfalık CS2 Studio v0.13.1, sürdürülebilir hacim sepetli SPREAD v12.4.0, Cloudflare Durable Object mobil sunum kumandalı VECTRA v2.1, TUVAL v16.2, HaKING Forum v0.16.1 ve HaKING AI v1.23.2 ile 20 açık kaynak ürünlü ekosisteme ulaşıldı.',
    },
  ];

  const aboutFaqs = [
    {
      q: 'Halit Güneş kimdir ve ne iş yapar?',
      a: 'Halit Güneş (HaKING06 / halitguns06), İstanbul’da yaşayan bağımsız full-stack yazılım geliştirici, açık kaynak üreticisi ve haking.tr teknoloji yayınının kurucusudur. Web uygulamaları, yapay zekâ arayüzleri, 3D WebGL vitrinleri, tarayıcı eklentileri ve teknik SEO projeleri geliştirir.',
    },
    {
      q: 'Halit Güneş hangi liseden mezun ve hangi üniversitede okuyor?',
      a: 'Lise eğitimini Şehit Büyükelçi İsmail Erez Mesleki ve Teknik Anadolu Lisesi Bilişim Teknolojileri alanında tamamlamıştır. Şu anda İstanbul Kültür Üniversitesi Bilgisayar Programcılığı bölümünde eğitimine devam etmektedir.',
    },
    {
      q: 'Halit Güneş’e freelance proje veya iş teklifi nasıl iletilir?',
      a: 'Güvenli freelance sipariş için bionluk.com/halitguns06 profilini kullanabilir, profesyonel ağ için linkedin.com/in/halitgüneş06 üzerinden bağlantı kurabilir veya haking.tr/proje-yaptir.html ile doğrudan merhaba@haking.tr adresine proje brief’i gönderebilirsiniz.',
    },
    {
      q: 'Halit Güneş’in açık kaynak projelerine nereden ulaşabilirim?',
      a: `Tüm ${PROJECTS.length} büyük açık kaynak ürünün kaynak kodlarına github.com/HaKING06 üzerinden, çalışan canlı sürümlerine ise haking.tr/projects.html sayfasından tek tıkla ulaşabilirsiniz.`,
    },
  ];

  const bodyHtml = `
    <header class="page-intro about-hero-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="about-hero-grid">
          <div class="about-hero-copy">
            <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> HALİT GÜNEŞ KİMDİR? · FULL-STACK YAZILIM GELİŞTİRİCİ</div>
            <h1>Merhaba, ben <span class="hero-title-accent">Halit Güneş</span>.</h1>
            <p class="lead"><strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> öğrencisi, <strong>Şehit Büyükelçi İsmail Erez MTAL</strong> mezunu, <strong>${PROJECTS.length} açık kaynak ürünün</strong> geliştiricisi ve <strong>haking.tr</strong> kurucusu.</p>
            <div class="spec-pills-row" style="margin-top:16px;">
              <span class="spec-pill mono">@HaKING06 · @halitguns06</span>
              <span class="spec-pill mono">${PROJECTS.length} Açık Kaynak Proje</span>
              <span class="spec-pill mono">${LIVE_SERVICES_COUNT} Canlı *.haking.tr Servisi</span>
              <span class="spec-pill mono">İstanbul, Türkiye</span>
            </div>
            <div class="actions" style="margin-top:22px;">
              <a class="btn btn-accent btn-magnetic btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>Bionluk’ta İş Ver ↗</span></a>
              <a class="btn btn-forest btn-magnetic btn-icon" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(16)}<span>LinkedIn Profilim ↗</span></a>
              <a class="btn btn-secondary btn-icon social-btn-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(16)}<span>GitHub (HaKING06) ↗</span></a>
              <a class="btn btn-secondary btn-icon" href="${SITE.author.vcard}" download="Halit-Gunes-HaKING.vcf">${iconVCard(16)}<span>Rehbere Kaydet (.vcf)</span></a>
            </div>
          </div>

          <div class="about-holo-col">
            ${renderHoloPass({ eager: true })}
          </div>
        </div>
      </div>
    </header>

    <section class="section wrap">
      <div class="grid-2" style="align-items:start;">
        <div class="prose">
          <h2>Ben kimim? Öğrenmeyi çalışan ürüne dönüştürmek</h2>
          <p>Ben <strong>Halit Güneş</strong> (GitHub’da <code>HaKING06</code>, Bionluk’ta <code>halitguns06</code>). İstanbul’da yaşıyorum. Yazılım dünyasına lise yıllarımda <strong>Şehit Büyükelçi İsmail Erez MTAL Bilişim Teknolojileri</strong> bölümünde C#, Android uygulama geliştirme ve tasarım temelleriyle adım attım. Bugün <strong>İstanbul Kültür Üniversitesi Bilgisayar Programcılığı</strong> bölümünde akademik eğitimimi sürdürürken, öğrendiğim her mühendislik kavramını insanların gerçek hayatta açıp kullanabileceği canlı web ürünlerine dönüştürüyorum.</p>
          <p><strong>HaKING (haking.tr)</strong> çatısı altında geliştirdiğim her projede üç temel disipline bağlı kalıyorum: <strong>gereksiz karmaşıklıktan kaçınan yüksek performans</strong>, <strong>kullanıcı verisini mümkün olduğunca cihazda tutan yerel öncelikli gizlilik (Local-First)</strong> ve <strong>mimari kararları açık kaynak kod + dürüst teknik dokümantasyonla paylaşmak</strong>.</p>

          <h2>Ne iş yaparım? Hangi alanlarda ürün üretiyorum?</h2>
          <p>Portfolyomda 74 araçlı evrensel dosya dönüştürücü + MODNet FP16 ONNX AI arka plan silici (<a href="proje-to.html">TO by HaKING v0.6.1</a>), Gemini 3.8 Flash / Groq destekli yapay zekâ asistanı (<a href="proje-haking-ai.html">HaKING AI v1.23.2</a>), sıfır bulut görsel web stüdyosu + Monaco IDE (<a href="proje-tuval.html">TUVAL v16.2</a>), 20 dilde 12.054 sayfalık ve 25 Valve Major arşivli rekabetçi oyun paketi (<a href="proje-cs2studio.html">CS2 Studio v0.13.1</a>), nicel CS2 arbitraj terminali (<a href="proje-spread.html">SPREAD v12.4.0</a>), NodeBB + AI topluluk forumu (<a href="proje-haking-forum.html">HaKING Forum v0.16.1</a>), mobil kumandalı 3D otonom şehir lansmanı (<a href="proje-vectra.html">VECTRA Gen-2 v2.1</a>), Kick VOD tarayıcı eklentisi (<a href="proje-vod-studio.html">VOD Studio v2.0.6</a>), 60 oyunlu arcade portalı (<a href="proje-cosmic.html">COSMIC v12.0</a>), OKLCH renk stüdyosu (<a href="proje-copyhex.html">CopyHex</a>) ve çevrimdışı öğrenci/verimlilik araçları yer alır.</p>
          <p>Bireysel açık kaynak çalışmalarımın yanı sıra <a href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk</a> ve <a href="proje-yaptir.html">haking.tr/proje-yaptir.html</a> üzerinden modern kurumsal/portfolyo web siteleri, özel SaaS/hesaplayıcı web uygulamaları, AI entegrasyonları, Chrome/Edge/Firefox uzantıları ve teknik SEO/hız dönüşümü hizmetleri sunuyorum.</p>

          <h2>Yayın sorumluluğu ve şeffaflık</h2>
          <p><strong>haking.tr</strong> üzerindeki tüm proje incelemeleri, mimari notlar ve rehberler birinci el üretim deneyimine dayanır. Ölçülmemiş performans rakamları, abartılı vaatler veya doğrulanmamış iddialar kullanmamaya özen gösteririm. Ayrıntıları <a href="yayin-ilkeleri.html">Yayın İlkeleri</a> sayfasında okuyabilirsiniz.</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="panel" data-spotlight>
            <div class="eyebrow">HALİT GÜNEŞ · RESMÎ KİMLİK KARTI</div>
            <div class="table-scroll" style="margin:0;">
              <table>
                <tbody>
                  <tr><th>Ad Soyad</th><td><strong>${esc(SITE.author.name)}</strong></td></tr>
                  <tr><th>Kullanıcı Adları</th><td class="mono">HaKING06 · halitguns06</td></tr>
                  <tr><th>Ünvan</th><td>${esc(SITE.author.role)}</td></tr>
                  <tr><th>Üniversite</th><td>${esc(SITE.author.education)}</td></tr>
                  <tr><th>Lise (Mezun)</th><td>${esc(SITE.author.highSchool)}</td></tr>
                  <tr><th>Konum</th><td>${esc(SITE.author.city)}</td></tr>
                  <tr><th>E-posta</th><td><a href="mailto:${SITE.author.email}">${SITE.author.email}</a></td></tr>
                  <tr><th>LinkedIn</th><td><a href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${SITE.author.linkedinDisplay} ↗</a></td></tr>
                  <tr><th>Bionluk</th><td><a href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${SITE.author.bionlukDisplay} ↗</a></td></tr>
                  <tr><th>GitHub</th><td><a href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">github.com/HaKING06 ↗</a></td></tr>
                  <tr><th>Canlı Ekosistem</th><td>${PROJECTS.length} ürün · ${LIVE_SERVICES_COUNT} aktif <code>*.haking.tr</code> servisi</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="panel" data-spotlight>
            <div class="eyebrow">EĞİTİM GEÇMİŞİ</div>
            <div class="edu-stack">
              <div class="edu-row">
                <span class="tag tag-forest">2025 – GÜNÜMÜZ · ÖĞRENCİ</span>
                <h3 style="margin:8px 0 4px;">İstanbul Kültür Üniversitesi</h3>
                <p style="font-size:0.9rem;margin:0 0 6px;"><strong>Bilgisayar Programcılığı</strong> — Web teknolojileri, veritabanı yönetimi (SQL/PostgreSQL), nesne tabanlı programlama ve yazılım mimarisi.</p>
                <a class="text-link" href="https://www.iku.edu.tr/" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;">iku.edu.tr ↗</a>
              </div>
              <div class="edu-row" style="padding-top:14px;border-top:1px solid var(--border);">
                <span class="tag">LİSE · MEZUN</span>
                <h3 style="margin:8px 0 4px;">Şehit Büyükelçi İsmail Erez MTAL</h3>
                <p style="font-size:0.9rem;margin:0 0 6px;"><strong>Bilişim Teknolojileri Alanı</strong> — C# programlama, temel Android uygulama geliştirme, web temelleri ve Adobe Photoshop.</p>
                <a class="text-link" href="https://ismailerez.meb.k12.tr/" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;">ismailerez.meb.k12.tr ↗</a>
              </div>
            </div>
          </div>

          <div class="panel">
            <div class="eyebrow">DOĞRULANMIŞ PROFİLLER &amp; İŞ KANALLARI</div>
            <div class="social-pills">
              <a class="social-pill social-bionluk" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(15)}<span>Bionluk</span></a>
              <a class="social-pill social-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(15)}<span>LinkedIn</span></a>
              <a class="social-pill social-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">${iconGitHub(15)}<span>GitHub</span></a>
              <a class="social-pill social-youtube" href="${SITE.author.youtube}" target="_blank" rel="noopener noreferrer">${iconYouTube(15)}<span>YouTube</span></a>
              <a class="social-pill social-steam" href="${SITE.author.steam}" target="_blank" rel="noopener noreferrer">${iconSteam(15)}<span>Steam</span></a>
              <a class="social-pill social-discord" href="${SITE.author.discord}" target="_blank" rel="noopener noreferrer">${iconDiscord(15)}<span>Discord</span></a>
              <a class="social-pill social-coffee" href="${SITE.author.support}" target="_blank" rel="noopener noreferrer">${iconCoffee(15)}<span>Buy Me a Coffee</span></a>
              <a class="social-pill" href="${SITE.author.vcard}" download="Halit-Gunes-HaKING.vcf">${iconVCard(15)}<span>vCard (.vcf)</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section wrap" id="halit-fotograflar" aria-labelledby="halit-fotograflar-baslik">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">HALİT GÜNEŞ · RESMÎ PORTRELER &amp; BASIN KİTİ</div>
          <h2 id="halit-fotograflar-baslik">Halit Güneş (HaKING) doğrulanmış profil görselleri</h2>
          <p>Konuşma, röportaj, proje tanıtımı ve haber metinleri için <strong>Halit Güneş (HaKING06)</strong> EXIF/XMP kimlik verili yüksek çözünürlüklü resmî portre görselleri.</p>
        </div>
        <a class="btn btn-secondary btn-sm btn-icon" href="${SITE.author.vcard}" download="Halit-Gunes-HaKING.vcf">${iconVCard(15)}<span>Dijital Kartvizit (.vcf)</span></a>
      </div>
      <div class="halit-photo-gallery">
        <figure class="halit-photo-card" data-spotlight data-reveal>
          <div class="halit-photo-media">
            <img src="${SITE.author.photo}" alt="Halit Güneş (HaKING) — Resmî Kare Profil Fotoğrafı (İstanbul)" width="900" height="900" loading="lazy">
          </div>
          <figcaption>
            <span class="tag tag-accent">RESMÎ PROFİL · 1:1</span>
            <h3>Halit Güneş — Resmî Portre</h3>
            <p>Web, LinkedIn, GitHub ve basın profilleri için birincil kare portre (900×900 · EXIF/XMP doğrulamalı).</p>
            <a class="text-link" href="${SITE.author.photoJpg}" target="_blank" rel="noopener noreferrer">Yüksek Çözünürlüklü JPG ↗</a>
          </figcaption>
        </figure>
        <figure class="halit-photo-card" data-spotlight data-reveal>
          <div class="halit-photo-media">
            <img src="${SITE.author.photoDev}" alt="Halit Güneş — Full-Stack Yazılım Geliştirici ve HaKING06 Kurucusu Fotoğrafı" width="900" height="900" loading="lazy">
          </div>
          <figcaption>
            <span class="tag tag-forest">GELİŞTİRİCİ · 1:1</span>
            <h3>Halit Güneş — Yazılım Geliştirici</h3>
            <p>Teknik makale yazar kutusu, Bionluk ve açık kaynak topluluk tanıtımları için doğrulamalı portre.</p>
            <a class="text-link" href="${SITE.author.photoDevJpg}" target="_blank" rel="noopener noreferrer">Yüksek Çözünürlüklü JPG ↗</a>
          </figcaption>
        </figure>
        <figure class="halit-photo-card" data-spotlight data-reveal>
          <div class="halit-photo-media halit-photo-media-wide">
            <img src="${SITE.author.photoWide}" alt="Halit Güneş (HaKING) — Yazılım Stüdyosu Geniş Portre ve Basın Kartı (haking.tr)" width="1200" height="675" loading="lazy">
          </div>
          <figcaption>
            <span class="tag tag-ochre">BASIN &amp; SUNUM · 16:9</span>
            <h3>Halit Güneş — HaKING Stüdyo Kartı</h3>
            <p>16:9 sosyal medya paylaşımı, sunum kapakları ve geniş ekran önizlemeler için hazırlanmış stüdyo portresi.</p>
            <a class="text-link" href="${SITE.author.photoWideJpg}" target="_blank" rel="noopener noreferrer">Yüksek Çözünürlüklü JPG ↗</a>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">HALİT GÜNEŞ · ÖNE ÇIKAN ÜRÜN AFİŞLERİ &amp; GÖRSEL PORTFOLYO</div>
            <h2>Yayındaki amiral ürünlerin tanıtım afişleri</h2>
            <p><strong>Halit Güneş (HaKING)</strong> imzalı en yeni açık kaynak projelerin resmî tanıtım afişleri ve canlı servis bağlantıları.</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="projects.html">Tüm ${PROJECTS.length} Proje →</a>
        </div>
        <div class="poster-gallery-grid mobile-snap-row">
          ${SITE.posters
            .slice(0, 6)
            .map(
              (poster) => `<article class="poster-card poster-tone-${esc(poster.tone)}" data-spotlight data-reveal>
                <a class="poster-media" href="${poster.href}" aria-label="${esc(poster.title)}">
                  <img src="${poster.image}?v=${SITE.assetVersion}" alt="${esc(poster.alt)}" width="1200" height="675" loading="lazy">
                </a>
                <div class="poster-body">
                  <span class="tag tag-${esc(poster.tone)} poster-meta-tag">${esc(poster.badge)}</span>
                  <h3><a href="${poster.href}">${esc(poster.title)}</a></h3>
                  <p>${esc(poster.subtitle)}</p>
                  <div class="poster-actions">
                    <a class="btn btn-sm ${poster.tone === 'forest' ? 'btn-forest' : 'btn-accent'}" href="${esc(poster.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı Aç ↗</a>
                    <a class="text-link" href="${poster.href}" style="font-size:0.83rem;margin-left:auto;">İncele →</a>
                  </div>
                </div>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section wrap">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">TEKNİK YETKİNLİK VE SEVİYE MATRİSİ</div>
            <h2>Kullandığım teknolojiler, yetkinlik seviyeleri ve kanıt projeler</h2>
          </div>
        </div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Uzmanlık Katmanı</th>
                <th>Teknolojiler &amp; Araçlar</th>
                <th>Seviye</th>
                <th>Canlı Referans Projeler</th>
              </tr>
            </thead>
            <tbody>
              ${skillMatrix
                .map(
                  (s) => `<tr>
                    <td><strong>${esc(s.area)}</strong></td>
                    <td style="font-size:0.89rem;">${esc(s.tech)}</td>
                    <td><span class="tag tag-forest">${esc(s.level)}</span></td>
                    <td style="font-size:0.87rem;color:var(--ink-muted);">${esc(s.projects)}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section wrap">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">EĞİTİM &amp; ÜRETİM KRONOLOJİSİ</div>
          <h2>Liseden ${PROJECTS.length} projelik açık kaynak ekosistemine yolculuk</h2>
        </div>
      </div>
      <div class="timeline">
        ${timeline
          .map(
            (t) => `<div class="timeline-item" data-reveal>
              <div class="timeline-date">${esc(t.date)}</div>
              <h3 style="margin:4px 0 6px;">${esc(t.title)}</h3>
              <p style="font-size:0.94rem;max-width:70ch;">${esc(t.desc)}</p>
            </div>`
          )
          .join('')}
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap prose prose-wide">
        <h2>Halit Güneş Hakkında Sıkça Sorulan Sorular</h2>
        <div class="faq-list">
          ${aboutFaqs
            .map((f, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
            .join('')}
        </div>
      </div>
    </section>

    <section class="section-tight wrap">
      <div class="cta-band">
        <div>
          <div class="eyebrow">BİRLİKTE ÇALIŞALIM</div>
          <h2>Özel bir web uygulaması, AI aracı veya freelance iş birliği mi planlıyorsun?</h2>
          <p>Proje brief’ini doğrudan oluşturabilir veya Bionluk üzerinden güvenli sipariş başlatabilirsin.</p>
        </div>
        <div class="actions">
          <a class="btn" href="proje-yaptir.html">Proje Brief'i Oluştur →</a>
          <a class="btn btn-forest btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">${iconBionluk(16)}<span>Bionluk Profili ↗</span></a>
          <a class="btn btn-secondary btn-icon social-btn-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer">${iconLinkedIn(16)}<span>LinkedIn ↗</span></a>
          <a class="btn btn-secondary btn-icon social-btn-github" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(16)}<span>GitHub ↗</span></a>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Halit Güneş Kimdir? | Yazılım Geliştirici & HaKING06 Özgeçmişi',
    description:
      `Halit Güneş (HaKING / HaKING06 / halitguns06) kimdir? İstanbul Kültür Üniversitesi Bilgisayar Programcılığı öğrencisi, TO v0.6.1, CS2 Studio v0.13.1 (12.054 sayfa · 25 Valve Major), HaKING AI, TUVAL ve SPREAD dahil ${PROJECTS.length} açık kaynak projenin geliştiricisi. Özgeçmiş, fotoğraflar, LinkedIn, Bionluk ve GitHub.`,
    keywords:
      'Halit Güneş, Halit Gunes, Halit, HaKING, haking, HAKING, Halit Güneş kimdir, HaKING kimdir, Halit Güneş özgeçmiş, Halit Güneş yazılım geliştirici, Halit Güneş İstanbul Kültür Üniversitesi, Halit Güneş LinkedIn, Halit Güneş Bionluk, halitguns06, HaKING06, TO by HaKING, haking.tr',
    canonicalPath: 'hakkimda.html',
    activeNav: 'about',
    ogType: 'profile',
    ogImage: SITE.author.photoOg,
    secondaryOgImage: SITE.author.studioOg,
    ogImageAlt: SITE.author.photoAlt,
    extraHead: `<meta property="profile:first_name" content="Halit">
  <meta property="profile:last_name" content="Güneş">
  <meta property="profile:username" content="HaKING06">`,
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        '@id': `${SITE.domain}/hakkimda.html#profile`,
        isPartOf: { '@id': `${SITE.domain}/#website` },
        name: 'Halit Güneş Kimdir? — Yazılım Geliştirici & HaKING Kurucusu',
        url: `${SITE.domain}/hakkimda.html`,
        dateModified: SITE.buildDate,
        inLanguage: 'tr-TR',
        primaryImageOfPage: { '@id': `${SITE.domain}/#halit-gunes-photo` },
        mainEntity: { '@id': `${SITE.domain}/#person` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: aboutFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });
}

export function renderGitHubPage() {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: `GitHub Sayfam (HaKING06 · ${PROJECTS.length} Ürün)` },
  ];

  const langCounts = {};
  PROJECTS.forEach((p) => {
    const mainLang = p.language.split('/')[0].trim();
    langCounts[mainLang] = (langCounts[mainLang] || 0) + 1;
  });

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> AÇIK KAYNAK EKOSİSTEMİ · GITHUB.COM/HAKING06</div>
        <h1>Halit Güneş GitHub Profili ve ${PROJECTS.length} Açık Kaynak Ürün.</h1>
        <p class="lead">HaKING projelerinin kaynak kodları <strong>github.com/HaKING06</strong> altında açık kaynak olarak yayımlanır. Aşağıda tüm <strong>${PROJECTS.length} büyük ürün deposunu</strong>, eşlik eden backend repolarını, güncel sürümlerini ve canlı dağıtım adreslerini inceleyebilirsiniz.</p>
        <div class="actions" style="margin-top:20px;">
          <a class="btn btn-accent btn-magnetic btn-icon" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(16)}<span>github.com/HaKING06 Profilini Aç ↗</span></a>
          <button type="button" class="btn btn-secondary" id="gh-live-refresh">GitHub API ile Canlı Doğrula</button>
          <a class="btn btn-secondary" href="projects.html">Görsel Proje Kataloğu →</a>
        </div>
        <p id="gh-live-status" class="mono" style="margin-top:12px;font-size:0.8rem;color:var(--forest);" role="status" aria-live="polite">Gömülü doğrulanmış depo verileri gösteriliyor (${SITE.buildDateDisplay}). Üstteki düğmeyle canlı GitHub API verisini çekebilirsiniz.</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="grid-4" style="margin-bottom:32px;">
        <div class="panel" data-spotlight>
          <span class="tag tag-accent">PUBLIC ÜRÜN</span>
          <div class="metric-val" style="margin-top:8px;">${PROJECTS.length}</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">Büyük açık kaynak uygulama &amp; platform</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag tag-forest">CANLI SERVİS</span>
          <div class="metric-val" style="margin-top:8px;">${LIVE_SERVICES_COUNT}</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">Aktif *.haking.tr alt alan adı</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag tag-ochre">BACKEND + CI/CD</span>
          <div class="metric-val" style="margin-top:8px;">4 API</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">FastAPI, NodeBB, Socket.IO, Express + Actions</p>
        </div>
        <div class="panel" data-spotlight>
          <span class="tag">LİSANS</span>
          <div class="metric-val" style="margin-top:8px;">MIT / GPL</div>
          <p style="font-size:0.84rem;margin:4px 0 0;">İncelenebilir, şeffaf ve topluluğa açık</p>
        </div>
      </div>

      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">PUBLIC DEPO TABLOSU</div>
          <h2>${PROJECTS.length} Büyük Public GitHub Ürünü (+ Backend Depoları)</h2>
          <p>Belgelenmiş, sürümlenmiş ve gerçek kullanım senaryosu sunan tüm aktif depolar son güncelleme tarihleriyle listelenmiştir.</p>
        </div>
      </div>

      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Depo / Ürün</th>
              <th>Sürüm</th>
              <th>Seviye &amp; Dil</th>
              <th>Son Güncelleme</th>
              <th>Yıldız</th>
              <th>Bağlantılar</th>
            </tr>
          </thead>
          <tbody>
            ${PROJECTS.map(
              (p) => `<tr data-gh-repo="${esc(p.repoName)}">
                <td>
                  <strong><a href="${p.page}">${esc(p.name)}</a></strong><br>
                  <small class="mono" style="color:var(--ink-muted);">HaKING06/${esc(p.repoName)}${p.backendRepoName ? ` + ${esc(p.backendRepoName)}` : ''}</small>
                </td>
                <td class="mono">${esc(p.version)}</td>
                <td>
                  <span>${esc(p.language)}</span><br>
                  <small style="color:var(--ink-muted);">${esc(p.level)}</small>
                </td>
                <td class="mono" data-gh-updated>${esc(p.updated)}</td>
                <td class="mono" data-gh-stars>${p.repoName === 'HaKING' ? '1' : '0'}</td>
                <td style="white-space:nowrap;">
                  <a class="text-link" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
                  ${p.backendRepoUrl ? ` · <a class="text-link" href="${esc(p.backendRepoUrl)}" target="_blank" rel="noopener noreferrer">API ↗</a>` : ''}
                  ${p.liveUrl ? ` · <a class="text-link" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Canlı ↗</a>` : ''}
                </td>
              </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap grid-2">
        <div class="panel">
          <div class="eyebrow">DİL VE TEKNOLOJİ DAĞILIMI</div>
          <h3>Öne çıkan teknolojiler ve yardımcı depolar</h3>
          <div class="chips" style="margin-top:12px;">
            ${Object.entries(langCounts)
              .map(([k, v]) => `<span class="tag">${esc(k)} (${v})</span>`)
              .join('')}
          </div>
          <p style="margin-top:14px;font-size:0.92rem;">Ana ürünlerin yanında <code>haking-asistan-backend</code> (FastAPI), <code>forum-backend</code> (NodeBB), <code>chat-backend</code> (Socket.IO), <code>UnlockTR-Backend</code> (Express/Neon), akademik <code>Laravel 12</code> tasarım desenleri ve <code>ZenMode</code> gibi yardımcı depolar da GitHub profilinde açık olarak yer alır.</p>
        </div>
        <div class="panel">
          <div class="eyebrow">KATKI &amp; GÜVENLİK BİLDİRİMİ</div>
          <h3>Hata bildirimi ve Pull Request ilkeleri</h3>
          <p style="font-size:0.92rem;">Büyük depolarda <code>README.md</code>, <code>CHANGELOG.md</code> ve <code>SECURITY.md</code> belgeleri bulunur. Hata bildirimi için ilgili depoda Issue açabilir, güvenlik bildirimi için doğrudan <a href="mailto:${SITE.author.email}">${SITE.author.email}</a> adresine yazabilirsiniz.</p>
          <div class="actions" style="margin-top:14px;">
            <a class="btn btn-sm btn-icon" href="${SITE.author.github}" target="_blank" rel="noopener noreferrer">${iconGitHub(15)}<span>GitHub'da Takip Et ↗</span></a>
            <a class="btn btn-forest btn-sm btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">${iconBionluk(15)}<span>Bionluk ↗</span></a>
            <a class="btn btn-secondary btn-sm btn-icon social-btn-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer">${iconLinkedIn(15)}<span>LinkedIn ↗</span></a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: `GitHub Sayfam (HaKING06) — ${PROJECTS.length} Public Açık Kaynak Proje | Halit Güneş`,
    description:
      `Halit Güneş (github.com/HaKING06) açık kaynak yazılım profili: ${PROJECTS.length} büyük public GitHub deposu, son sürümleri, canlı haking.tr adresleri ve canlı GitHub API doğrulaması.`,
    canonicalPath: 'github.html',
    activeNav: 'github',
    breadcrumbs,
    bodyHtml,
  });
}

export function renderHirePage() {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: 'Proje Yaptır & Freelance (Bionluk)' },
  ];

  const services = [
    { tag: 'WEB UYGULAMALARI', title: 'Modern Web Siteleri, SaaS & Hesaplayıcılar', desc: 'Apple/editöryal kalitede hızlı açılan portfolyo, kurumsal site, etkileşimli veri aracı, görsel editör ve çevrimdışı PWA uygulamaları.' },
    { tag: 'YAPAY ZEKÂ', title: 'AI Sohbet Arayüzleri & API Entegrasyonu', desc: 'FastAPI/Node.js backend, SSE akışlı yanıt, prompt mühendisliği, kredi/kota yönetimi ve güvenli Groq/Gemini model entegrasyonu.' },
    { tag: 'TARAYICI UZANTILARI', title: 'Chrome, Edge, Firefox & Safari Eklentileri (MV3)', desc: 'VOD Studio, ÇevirmenX ve QR Scanner tecrübesiyle minimum izinli, cihaz içi çalışan verimlilik, çeviri veya otomasyon tarayıcı uzantıları.' },
    { tag: '3D & ETKİLEŞİM', title: 'Three.js 3D Ürün Vitrini & WebGL Lansmanları', desc: 'VECTRA Gen-2 ve 3D Vault kalitesinde tarayıcı içi 3D simülasyon, ürün vitrini ve akıcı kaydırma koreografisi.' },
    { tag: 'SEO & PERFORMANS', title: 'Teknik SEO, Core Web Vitals & AdSense Uyumluluğu', desc: 'Statik HTML hız optimizasyonu, JSON-LD yapılandırılmış veri, görsel sitemap, çoklu arama motoru (Google/Bing/Yandex) ve GEO (llms.txt) kurulumu.' },
    { tag: 'BULUT & OTOMASYON', title: 'Cloudflare Workers, Durable Objects & CI/CD', desc: 'Sıfır maliyetli yüksek hızlı edge dağıtımları, Neon PostgreSQL, Vercel/Northflank kurulumu ve GitHub Actions veri otomasyonları.' },
  ];

  const faqs = [
    {
      q: 'Bionluk üzerinden mi yoksa doğrudan mı çalışabiliriz?',
      a: 'Her iki yöntem de uygundur. Güvenli platform ödemesi ve sipariş takibi için doğrudan bionluk.com/halitguns06 profilimden sipariş oluşturabilir; kurumsal/özel kapsamlı projelerde ise aşağıdaki brief aracıyla merhaba@haking.tr üzerinden teklif alabilirsiniz.',
    },
    {
      q: 'Mevcut bir web sitesinin tasarımını modernleştirme ve SEO yenileme yapıyor musunuz?',
      a: 'Evet. Mevcut sitenizin tasarım sistemini yenileme, mobil uyumluluk düzeltmeleri, etkileşimli JavaScript akışı, Core Web Vitals optimizasyonu ve teknik SEO + JSON-LD kurulumu yapılabilir.',
    },
    {
      q: 'Teslim edilen projenin kaynak kodları bana mı ait olur?',
      a: 'Evet. Anlaşma kapsamında üretilen tüm kaynak kodlar, dağıtım yapılandırmaları ve kullanım belgeleri temiz bir Git deposu olarak tarafınıza teslim edilir.',
    },
  ];

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot is-pulse"></span> ÖZEL YAZILIM · FREELANCE (BIONLUK) · TEKNİK İŞ BİRLİĞİ</div>
        <h1>Fikrini temiz kodlu, hızlı ve yayına hazır bir ürüne dönüştürelim.</h1>
        <p class="lead"><strong>Halit Güneş</strong> ile modern web uygulamaları, yapay zekâ arayüzleri, tarayıcı eklentileri, 3D WebGL lansmanları ve teknik SEO projeleri geliştirin. İster doğrudan <strong>Bionluk</strong> üzerinden sipariş verin, ister 2 dakikada teknik brief hazırlayın.</p>
        <div class="actions" style="margin-top:22px;">
          <a class="btn btn-forest btn-magnetic btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>Bionluk Profilimde Sipariş Ver ↗</span></a>
          <a class="btn btn-accent btn-magnetic" href="#brief-olustur">Brief Oluşturucuya İn ↓</a>
          <a class="btn btn-secondary btn-icon social-btn-linkedin" href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${iconLinkedIn(16)}<span>LinkedIn ile Bağlan ↗</span></a>
        </div>
      </div>
    </header>

    <section class="section-tight wrap">
      <div class="studio-art-banner" data-spotlight data-reveal>
        <div class="studio-banner-media">
          <img src="assets/images/brand/spatial-geodesic.webp?v=${SITE.assetVersion}" alt="HaKING özel yazılım, 3D WebGL ve modern web geliştirme stüdyosu" width="1200" height="675" loading="lazy" data-parallax>
        </div>
        <div class="studio-banner-copy">
          <span class="tag tag-forest">GÜVENLİ FREELANCE &amp; ÖZEL YAZILIM</span>
          <h2 style="margin:10px 0 8px;">Bionluk Üzerinden Hızlı ve Güvenli İş Alımı</h2>
          <p style="margin:0 0 16px;">Güvenli ödeme havuzu, net teslim süresi ve platform güvencesiyle çalışmak isterseniz <strong>${SITE.author.bionlukDisplay}</strong> hesabımdan doğrudan mesaj gönderebilir veya ${PROJECTS.length} canlı referansımı inceleyebilirsiniz.</p>
          <div class="actions">
            <a class="btn btn-forest btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${iconBionluk(16)}<span>bionluk.com/halitguns06 ↗</span></a>
            <a class="btn btn-secondary" href="projects.html">${PROJECTS.length} Canlı Referans →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section wrap">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">01 / ÇALIŞMA ALANLARI</div>
          <h2>Hangi tür projeleri geliştiriyorum?</h2>
          <p>Portfolyomdaki ${PROJECTS.length} canlı açık kaynak üründe kanıtlanmış mimari deneyimle odaklandığım 6 temel alan.</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="projects.html">Canlı Referansları Gör →</a>
      </div>
      <div class="grid-3">
        ${services
          .map(
            (s) => `<div class="panel" data-spotlight data-reveal>
              <span class="tag">${esc(s.tag)}</span>
              <h3 style="margin:12px 0 8px;">${esc(s.title)}</h3>
              <p style="font-size:0.91rem;">${esc(s.desc)}</p>
            </div>`
          )
          .join('')}
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap">
        <div class="section-head">
          <div class="section-head-copy">
            <div class="eyebrow">02 / ÇALIŞMA SÜRECİ</div>
            <h2>Sürprizsiz, 5 adımlı mühendislik akışı</h2>
          </div>
        </div>
        <div class="grid-4" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));">
          <div class="panel"><span class="tag tag-accent">ADIM 01</span><h3 style="margin:10px 0 6px;">Keşif &amp; Brief</h3><p style="font-size:0.88rem;">Problem, hedef kullanıcı, teknik sınırlar ve teslim kriterleri netleştirilir.</p></div>
          <div class="panel"><span class="tag">ADIM 02</span><h3 style="margin:10px 0 6px;">Mimari &amp; Tasarım</h3><p style="font-size:0.88rem;">Renk sistemi, sayfa akışı, veri modeli ve barındırma mimarisi belirlenir.</p></div>
          <div class="panel"><span class="tag">ADIM 03</span><h3 style="margin:10px 0 6px;">Geliştirme</h3><p style="font-size:0.88rem;">Modüler, temiz ve mobil öncelikli kodlama; ara önizlemelerle şeffaf ilerleme.</p></div>
          <div class="panel"><span class="tag">ADIM 04</span><h3 style="margin:10px 0 6px;">Test &amp; SEO</h3><p style="font-size:0.88rem;">Mobil uyumluluk, hız, kırık link, erişilebilirlik ve arama motoru kontrolleri.</p></div>
          <div class="panel"><span class="tag tag-forest">ADIM 05</span><h3 style="margin:10px 0 6px;">Yayın &amp; Teslim</h3><p style="font-size:0.88rem;">Alan adı bağlantısı, canlı doğrulama, kaynak kodu ve dokümantasyon teslimi.</p></div>
        </div>
      </div>
    </section>

    <section class="section wrap" id="brief-olustur">
      <div class="section-head">
        <div class="section-head-copy">
          <div class="eyebrow">03 / ETKİLEŞİMLİ PROJE KAPSAM OLUŞTURUCU</div>
          <h2>2 dakikada yapılandırılmış proje brief’i hazırla</h2>
          <p>Seçimlerinize göre sağdaki teknik özet anlık güncellenir. Hazırlanan brief’i tek tıkla kopyalayıp Bionluk’tan veya doğrudan <strong>${SITE.author.email}</strong> adresine iletebilirsiniz.</p>
        </div>
      </div>

      <div class="grid-2" style="align-items:start;">
        <form class="panel form-grid" id="brief-builder-form">
          <div class="grid-2">
            <div class="form-row">
              <label for="brief-name">Adınız / Kurum</label>
              <input id="brief-name" type="text" placeholder="Örn. Ahmet Yılmaz" maxlength="100">
            </div>
            <div class="form-row">
              <label for="brief-email">E-posta Adresiniz</label>
              <input id="brief-email" type="email" placeholder="ornek@alanadi.com" maxlength="150">
            </div>
          </div>

          <div class="grid-2">
            <div class="form-row">
              <label for="brief-type">Proje Türü</label>
              <select id="brief-type">
                <option>Özel Web Uygulaması / SaaS Aracı</option>
                <option>Kurumsal / Portfolyo Web Sitesi &amp; SEO</option>
                <option>Yapay Zekâ Sohbet / API Entegrasyonu</option>
                <option>Tarayıcı Eklentisi (Chrome / Edge / Firefox)</option>
                <option>3D WebGL / Three.js Ürün Vitrini</option>
                <option>Mevcut Site Yenileme &amp; Hız Optimizasyonu</option>
              </select>
            </div>
            <div class="form-row">
              <label for="brief-timeline">Hedef Zaman Çizelgesi</label>
              <select id="brief-timeline">
                <option>1 – 2 Hafta (Hızlı MVP / Araç)</option>
                <option selected>2 – 4 Hafta (Standart Web Ürünü)</option>
                <option>1 – 2 Ay (Kapsamlı Platform)</option>
                <option>Esnek / Görüşmede Netleşecek</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <label>İhtiyaç Duyulan Özellikler</label>
            <div class="checkbox-grid">
              <label class="check-card"><input type="checkbox" name="feature" value="Özgün UI/UX tasarım, etkileşimli JS &amp; koyu/açık tema" checked><span>Özgün tasarım &amp; tema</span></label>
              <label class="check-card"><input type="checkbox" name="feature" value="Tam mobil uyumluluk (Responsive / PWA)" checked><span>Mobil &amp; PWA uyumu</span></label>
              <label class="check-card"><input type="checkbox" name="feature" value="Teknik SEO, JSON-LD, sitemap &amp; hız optimizasyonu" checked><span>Teknik SEO &amp; Hız</span></label>
              <label class="check-card"><input type="checkbox" name="feature" value="Backend API &amp; Veritabanı (FastAPI / Node / PostgreSQL)"><span>Backend API &amp; DB</span></label>
              <label class="check-card"><input type="checkbox" name="feature" value="Yapay Zekâ / LLM akışlı entegrasyon"><span>AI / LLM Entegrasyonu</span></label>
              <label class="check-card"><input type="checkbox" name="feature" value="Çok dilli arayüz (TR/EN+)"><span>Çok Dilli Destek</span></label>
            </div>
          </div>

          <div class="form-row">
            <label for="brief-notes">Proje Özeti &amp; Hedefler</label>
            <textarea id="brief-notes" placeholder="Projenin neyi çözmesini istiyorsunuz? Varsa örnek site veya mevcut alan adı bilgisini ekleyin..."></textarea>
          </div>

          <div class="actions">
            <button type="submit" class="btn btn-accent">E-posta ile Gönder ↗</button>
            <button type="button" class="btn btn-secondary" id="brief-copy" data-copy-text="">Özeti Kopyala</button>
            <a class="btn btn-forest btn-sm btn-icon" href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">${iconBionluk(15)}<span>Bionluk’ta Paylaş ↗</span></a>
          </div>
          <p id="brief-status" class="form-status" role="status" aria-live="polite"></p>
        </form>

        <div class="panel sticky-desktop-panel">
          <div class="eyebrow">CANLI BRIEF ÖNİZLEMESİ</div>
          <p style="font-size:0.88rem;margin-bottom:14px;">Bu statik sitede form bilgileri hiçbir üçüncü taraf sunucuya kaydedilmez; doğrudan sizin e-posta taslağınıza aktarılır veya Bionluk mesajına yapıştırmak için kopyalanır.</p>
          <div class="code-block" style="margin:0 0 16px;">
            <div class="code-head"><span>proje-brief.txt</span><span>Otomatik Güncellenir</span></div>
            <pre id="brief-preview" style="white-space:pre-wrap;"></pre>
          </div>
          <a id="brief-mailto" class="btn btn-forest" style="width:100%;" href="mailto:${SITE.author.email}">E-posta Uygulamasında Aç ↗</a>
        </div>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap prose prose-wide">
        <h2>Sıkça Sorulan Sorular</h2>
        <div class="faq-list">
          ${faqs.map((f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'Proje Yaptır & Freelance (Bionluk) — Halit Güneş | HaKING',
    description:
      'Halit Güneş ile özel web uygulaması, yapay zekâ arayüzü, tarayıcı eklentisi, Three.js 3D vitrin veya teknik SEO projesi geliştirin. Bionluk (bionluk.com/halitguns06) veya interaktif brief aracıyla hemen başlayın.',
    canonicalPath: 'proje-yaptir.html',
    activeNav: 'hire',
    ogImage: SITE.author.photoOg,
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Halit Güneş — Özel Yazılım, Web, AI ve Eklenti Geliştirme Hizmetleri',
        provider: { '@id': `${SITE.domain}/#person` },
        areaServed: 'TR',
        url: `${SITE.domain}/proje-yaptir.html`,
        sameAs: SITE.author.bionluk,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });
}

export function renderContactPage() {
  const breadcrumbs = [
    { name: 'Ana Sayfa', href: 'index.html' },
    { name: 'İletişim' },
  ];

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow">İLETİŞİM · ${esc(SITE.author.name)} (${esc(SITE.author.handle)})</div>
        <h1>Doğrudan ulaşın, geri bildirim veya proje fikri paylaşın.</h1>
        <p class="lead">Açık kaynak projelerim, teknik yazılardaki düzeltme önerileri, LinkedIn bağlantısı veya Bionluk / özel yazılım iş birlikleri için aşağıdaki resmî kanalları kullanabilirsiniz.</p>
      </div>
    </header>

    <section class="section wrap">
      <div class="grid-2" style="align-items:start;">
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="panel" data-spotlight>
            <div class="eyebrow">DOĞRUDAN E-POSTA</div>
            <h2 style="margin-bottom:10px;">${SITE.author.email}</h2>
            <p>İçerik düzeltmelerinde ilgili sayfanın adresini, proje hata bildirimlerinde kullandığınız tarayıcı ve adımları paylaşmanız çözüm sürecini hızlandırır.</p>
            <div class="actions" style="margin-top:16px;">
              <a class="btn btn-accent" href="mailto:${SITE.author.email}">E-posta Gönder ↗</a>
              <button type="button" class="btn btn-secondary" data-copy-text="${SITE.author.email}">Adresi Kopyala</button>
              <a class="btn btn-secondary btn-icon" href="${SITE.author.vcard}" download="Halit-Gunes-HaKING.vcf">${iconVCard(15)}<span>Rehbere Ekle (.vcf)</span></a>
            </div>
          </div>

          <div class="panel" data-spotlight>
            <div class="eyebrow">PROFESYONEL &amp; SOSYAL KANALLAR</div>
            <div class="table-scroll" style="margin:0;">
              <table>
                <tbody>
                  <tr><th><span class="brand-row-label social-linkedin">${iconLinkedIn(16)}LinkedIn</span></th><td><a href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer me">${SITE.author.linkedinDisplay} ↗</a></td></tr>
                  <tr><th><span class="brand-row-label social-bionluk">${iconBionluk(16)}Bionluk</span></th><td><a href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer me">${SITE.author.bionlukDisplay} ↗</a></td></tr>
                  <tr><th><span class="brand-row-label social-github">${iconGitHub(16)}GitHub</span></th><td><a href="${SITE.author.github}" target="_blank" rel="noopener noreferrer me">github.com/HaKING06 ↗</a></td></tr>
                  <tr><th><span class="brand-row-label social-youtube">${iconYouTube(16)}YouTube</span></th><td><a href="${SITE.author.youtube}" target="_blank" rel="noopener noreferrer">youtube.com/@gunshalit ↗</a></td></tr>
                  <tr><th><span class="brand-row-label social-discord">${iconDiscord(16)}Discord</span></th><td><a href="${SITE.author.discord}" target="_blank" rel="noopener noreferrer">Discord Profili ↗</a></td></tr>
                  <tr><th><span class="brand-row-label social-steam">${iconSteam(16)}Steam</span></th><td><a href="${SITE.author.steam}" target="_blank" rel="noopener noreferrer">Steam Topluluk Profili ↗</a></td></tr>
                  <tr><th><span class="brand-row-label social-coffee">${iconCoffee(16)}Destek</span></th><td><a href="${SITE.author.support}" target="_blank" rel="noopener noreferrer">buymeacoffee.com/haking ↗</a></td></tr>
                  <tr><th>Konum</th><td>${esc(SITE.author.city)}</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="callout callout-forest">
            <span class="callout-title">Freelance Proje Yaptırmak İstiyorsanız</span>
            <p>Doğrudan <a href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk profilimden</a> güvenli sipariş başlatabilir veya kapsamı adım adım hazırlayan <a href="proje-yaptir.html#brief-olustur">Proje Yaptır &amp; Brief Oluşturucu</a> sayfasını kullanabilirsiniz.</p>
          </div>
        </div>

        <form class="panel form-grid" id="contact-form">
          <div class="eyebrow">MESAJ TASLAĞI HAZIRLAYICI</div>
          <h2>Hızlı Mesaj Oluştur</h2>
          <p style="font-size:0.88rem;">Bu statik form sunucuya veri kaydetmez; gönder dediğinizde cihazınızdaki e-posta uygulamasında hazır taslak açılır.</p>
          <div class="form-row">
            <label for="c-name">Ad Soyad</label>
            <input id="c-name" name="name" type="text" autocomplete="name" required maxlength="100">
          </div>
          <div class="form-row">
            <label for="c-email">E-posta Adresi</label>
            <input id="c-email" name="email" type="email" autocomplete="email" required maxlength="180">
          </div>
          <div class="form-row">
            <label for="c-topic">Konu Kategorisi</label>
            <select id="c-topic" name="topic">
              <option>Proje Yaptırma / İş Birliği</option>
              <option>Açık Kaynak Proje Geri Bildirimi</option>
              <option>Makale / İçerik Düzeltmesi</option>
              <option>Güvenlik Bildirimi</option>
              <option>Genel Soru</option>
            </select>
          </div>
          <div class="form-row">
            <label for="c-subject">Konu Başlığı</label>
            <input id="c-subject" name="subject" type="text" required maxlength="140">
          </div>
          <div class="form-row">
            <label for="c-message">Mesajınız</label>
            <textarea id="c-message" name="message" required minlength="10" maxlength="4000"></textarea>
          </div>
          <button type="submit" class="btn btn-accent">E-posta Taslağını Aç ↗</button>
          <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
          <p style="font-size:0.81rem;color:var(--ink-muted);">Güvenliğiniz için parola, API anahtarı veya ödeme bilgilerini forma yazmayın. Ayrıntılar için <a href="gizlilik-politikasi.html">Gizlilik Politikası</a> sayfasını inceleyin.</p>
        </form>
      </div>
    </section>

    <section class="section section-band">
      <div class="wrap grid-3">
        <div class="panel">
          <span class="tag tag-accent">HATA &amp; DÜZELTME</span>
          <h3 style="margin:10px 0 8px;">Teknik Hata Bildirimi</h3>
          <p style="font-size:0.9rem;">Bir açık kaynak projede beklenmedik bir davranışla karşılaşırsanız ilgili <a href="github.html">GitHub deposunda</a> yeni bir Issue açmanız en hızlı yoldur. Kullandığınız tarayıcıyı, işletim sistemini ve hatayı tekrarlayan kısa adımları eklemeniz çözümü kolaylaştırır.</p>
        </div>
        <div class="panel">
          <span class="tag tag-forest">GÜVENLİK</span>
          <h3 style="margin:10px 0 8px;">Sorumlu Güvenlik Bildirimi</h3>
          <p style="font-size:0.9rem;">Herhangi bir <code>*.haking.tr</code> servisinde veya açık kaynak depoda güvenlik zafiyeti tespit ederseniz lütfen herkese açık mecralar yerine doğrudan <strong>${SITE.author.email}</strong> adresine “Güvenlik Bildirimi” konusuyla yazın.</p>
        </div>
        <div class="panel">
          <span class="tag tag-ochre">YANIT &amp; GİZLİLİK</span>
          <h3 style="margin:10px 0 8px;">Dönüş Süresi ve Veri Akışı</h3>
          <p style="font-size:0.9rem;">HaKING bireysel olarak sürdürülen bağımsız bir yayın ve stüdyodur. Mesajlara yoğunluğa bağlı olarak en kısa sürede yanıt verilir; iletişim içerikleri yalnızca ilgili talebi yanıtlamak amacıyla işlenir ve üçüncü taraflarla paylaşılmaz.</p>
        </div>
      </div>

      <div class="wrap prose prose-wide" style="margin-top:34px;">
        <h2>Doğru İletişim Kanalını Seçme Rehberi</h2>
        <p><strong>Açık kaynak proje hataları ve özellik önerileri:</strong> HaKING AI, TUVAL, SPREAD, CS2 Studio, HaKING Forum, VECTRA Gen-2, VOD Studio, Haking Chat, UTRZONE veya diğer ürünlerdeki teknik sorunlarda ilgili <a href="github.html">GitHub deposunda</a> Issue açmanız çözümün topluluğa da yansımasını sağlar.</p>
        <p><strong>Özel yazılım, web uygulaması ve freelance işler:</strong> <a href="${SITE.author.bionluk}" target="_blank" rel="noopener noreferrer">Bionluk</a> üzerinden doğrudan sipariş verebilir, <a href="${SITE.author.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>’den iş ağı kurabilir veya <a href="proje-yaptir.html#brief-olustur">Proje Yaptır &amp; Brief Oluşturucu</a> üzerinden kapsam özetini iletebilirsiniz.</p>
      </div>
    </section>
  `;

  return renderLayout({
    title: 'İletişim — Halit Güneş | LinkedIn, Bionluk & E-posta | HaKING',
    description:
      'Halit Güneş (merhaba@haking.tr, linkedin.com/in/halitgüneş06, bionluk.com/halitguns06) ile özel yazılım iş birliği, freelance projeler ve açık kaynak geri bildirimleri için iletişime geçin.',
    canonicalPath: 'iletisim.html',
    activeNav: 'contact',
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Halit Güneş — HaKING İletişim',
        url: `${SITE.domain}/iletisim.html`,
        inLanguage: 'tr-TR',
      },
    ],
  });
}
