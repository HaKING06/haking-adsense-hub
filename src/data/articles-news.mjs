export const NEWS_ARTICLES = [
  {
    slug: 'haber-ocak-2027-ritavo-cs2studio-v020-tuval-v21-spread-v14',
    file: 'haber-ocak-2027-ritavo-cs2studio-v020-tuval-v21-spread-v14.html',
    kind: 'Ocak 2027 Lansman Dosyası',
    category: 'Masaüstü & Sistem',
    projectSlug: 'ritavo',
    date: '2027-01-01',
    dateDisplay: '1 Ocak 2027',
    readTime: '12 dk okuma',
    featured: true,
    title: 'Ocak 2027 Büyük Ekosistem Sıçraması: Yeni C++20/Win32 Ürünü Ritavo, CS2 Studio v0.20.0 (25 Dil · 15.496 Sayfa), TUVAL v21.0 ve SPREAD v14.3.1',
    shortDesc:
      '473 KB taşınabilir C++20 Windows otomatik tıklayıcı ve fare makro kaydedici Ritavo lansmanı, 25 dilli 3D Spray Arena v3.0’lı CS2 Studio v0.20.0, 102 bloklu TUVAL v21.0 ve 12 stratejili SPREAD v14.3.1 mimari analizi.',
    image: 'assets/images/projects/ritavo.webp',
    tags: ['Ritavo C++20', 'CS2 Studio v0.20.0', 'TUVAL v21.0', 'SPREAD v14.3.1', 'Cloudflare D1'],
    sections: [
      {
        id: 'ocak-2027-ozet',
        heading: 'HaKING ekosistemi 2027’ye 21 açık kaynak ürün ve 20 canlı *.haking.tr servisiyle giriyor',
        html: `
          <p><strong>Halit Güneş (HaKING)</strong> bağımsız yazılım stüdyosu, 2026 Aralık sonu ve 1 Ocak 2027 dalgasıyla yalnızca web ve yapay zekâ katmanını değil, doğrudan <strong>yerel C++20 / Win32 Windows masaüstü mühendisliğini</strong> de açık kaynak ürün ailesine kattı. Yepyeni amiral gemisi <a href="proje-ritavo.html"><strong>Ritavo (ritavo.haking.tr)</strong></a> ile birlikte <a href="proje-cs2studio.html">CS2 Studio v0.20.0</a>, <a href="proje-tuval.html">TUVAL v21.0</a>, <a href="proje-spread.html">SPREAD v14.3.1</a>, <a href="proje-haking-forum.html">HaKING Forum v0.17.2</a>, <a href="proje-vod-studio.html">VOD Studio v2.0.7</a> ve <a href="proje-haking-vault.html">HaKING 3D Vault v2.6.2</a> üretim ortamında güncellendi.</p>
          <div class="table-scroll">
            <table>
              <thead>
                <tr><th>Ürün</th><th>2027 Sürümü</th><th>Öne Çıkan Yeni Mühendislik Yeteneği</th><th>Canlı Adres</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><a href="proje-ritavo.html">Ritavo</a></strong></td><td class="mono">v1.4.0 · Web v1.6.0 (YENİ)</td><td>473 KB tek dosya C++20/Win32 otomatik tıklayıcı (1 ms–60 sn, 256 nokta), F7 fare makro, sıfır tuş kaydı, 3D mekanik 4-tuşlu web + Cloudflare D1</td><td><code>ritavo.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-cs2studio.html">CS2 Studio</a></strong></td><td class="mono">v0.20.0</td><td>25 dilde 15.496 statik sayfa, 2.195 yerel poster, 3D Spray Arena v3.0 (Pro Poligon &amp; 28 CC0 ses), Premier Map Veto 2027, 35 Utility Lineup &amp; 149+ CVar</td><td><code>cs2studio.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-tuval.html">TUVAL (Web Studio)</a></strong></td><td class="mono">v21.0</td><td>102 pro blok, 21 bileşene özel akıllı düzenleyici, Framer düzeyinde Hover/Parallax/Spotlight stüdyosu, satır içi RTE ve salt-okunur çok sayfalı <code>/s/</code></td><td><code>web.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-spread.html">SPREAD</a></strong></td><td class="mono">v14.3.1</td><td>İki bacaklı Knapsack DP optimizatör, 12 strateji profili, özel <code>/cashout</code> sayfası, Aktif Döngü Editörü ve Cloudflare D1 yalıtılmış 6s backtest</td><td><code>spread.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-haking-forum.html">HaKING Forum</a></strong></td><td class="mono">v0.17.2</td><td>Tarayıcı diliyle otomatik cihaz içi haber çevirisi, çok dilli yayımlanan haberler ve 15 dk planlı konu kontrolü</td><td><code>forum.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-vod-studio.html">VOD Studio</a></strong></td><td class="mono">v2.0.7</td><td>Kick izleme geçmişinden kayıtlı saniyeye doğrulamalı otomatik dönüş ve yeniden deneme koruması</td><td><code>vod.haking.tr</code></td></tr>
              </tbody>
            </table>
          </div>
        `,
      },
      {
        id: 'ritavo-cpp20-mimarisi',
        heading: 'Ritavo: Neden Electron değil, 473 KB saf C++20 / Win32 / GDI+?',
        html: `
          <p>Windows otomatik tıklayıcı ve fare makro araçlarının çoğu ya reklam yazılımlı kurulum paketleriyle gelir ya da basit bir zamanlayıcı için 150+ MB Electron paketi taşır. <a href="proje-ritavo.html"><strong>Ritavo</strong></a> bu yaklaşımı tersine çeviriyor: tüm çekirdek doğrudan <strong>C++20, Win32 API ve GDI+</strong> üzerinde static-CRT ile derlenerek yalnızca <strong>473 KB</strong> boyutunda tek bir taşınabilir <code>Ritavo.exe</code> dosyası üretiyor.</p>
          <p><code>1 ms – 60.000 ms</code> tıklama aralığı, <code>F8</code> ile <strong>256 sabit koordinat</strong> yakalama, ekran dışı monitör doğrulaması, <code>F7</code> ile <code>≥8 ms</code> hassasiyetli fare hareketi/sürükleme/kaydırma makro kaydı (<strong>sıfır tuş kaydedici</strong>) ve basılı fare tuşlarını anında bırakan <code>Esc</code> acil durdurma katmanı tamamen çevrimdışı çalışır. Her etiketli sürüm <strong>GitHub build provenance</strong> ve <code>SHA256SUMS.txt</code> ile doğrulanır; <code>ritavo.haking.tr</code> (v1.6.0) ise 3D mekanik 4-tuşlu hero destesi, <strong>View Transitions API</strong> dairesel tema geçişi, her yanıtta benzersiz <strong>CSP nonce</strong> enjeksiyonu ve <strong>Cloudflare D1</strong> canlı etkileşim sayacıyla masaüstü kalitesini web’e taşır.</p>
        `,
      },
      {
        id: 'cs2-tuval-spread-2027',
        heading: 'CS2 Studio v0.20.0 (25 Dil · 15.496 Sayfa), TUVAL v21.0 ve SPREAD v14.3.1',
        html: `
          <p><strong>CS2 Studio v0.20.0</strong> iki haftalık dev geliştirme serisiyle 20 dilden <strong>25 tam dile</strong> (Endonezce, Vietnamca, Tayca, Hintçe, Macarca eklenerek <strong>15.496 statik HTML sayfası</strong>, <strong>29 alt-sitemap</strong> ve <strong>2.195 yerelleştirilmiş 1200×630 WebP poster</strong>) ulaştı. Yeni <strong>3D Spray Arena v3.0</strong>, <code>&lt;50 ms</code> açılan Pro Taktik Poligonu, Source 2 Akdeniz gökyüzlü Dust2 sahnesi, eklemli PBR Ajan Hedefi ve 28 CC0 gerçek silah sesiyle tarayıcı içi 3D FPS antrenmanını yeni çıtaya taşıdı; yanına <strong>Premier Map Veto 2027</strong>, <strong>35 Active Duty 2027 Smoke/Utility Lineup + <code>prac.cfg</code></strong>, <strong>Steam Launch Options Mit Avcısı</strong>, <strong>149+ CVar</strong>, <strong>30 Silah Balistik/MR12</strong> ve <strong>59 Topluluk Sunucusu</strong> eklendi.</p>
          <p><strong>TUVAL v21.0</strong> tarafında blok sayısı 74’ten <strong>102 profesyonel interaktif bloğa</strong> çıkarken, <strong>21 bileşene özel akıllı düzenleyici</strong>, Framer düzeyinde görsel <code>:hover</code> / Scroll Parallax / imleç ışıltısı stüdyosu, satır içi RTE çubuğu ve salt-okunur çok sayfalı <code>web.haking.tr/s/</code> canlı barındırma tamamlandı. <strong>SPREAD v14.3.1</strong> ise tam-cent <strong>İki Bacaklı Knapsack DP</strong> optimizatörü, <strong>12 strateji profili</strong>, 10 bayraklı manipülasyon kalkanı, özel <strong><code>/cashout</code></strong> sayfası, Aktif Döngü Editörü ve <strong>Cloudflare D1</strong> üzerinde canlı toplamadan yalıtılmış 6 saatlik walk-forward backtest motoruyla V14 nesline geçti.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Ritavo’nun kaynak kodu ve derleme bütünlüğü nasıl doğrulanır?',
        a: 'Ritavo MIT lisanslıdır; tüm C++20/Win32 kaynak kodu github.com/HaKING06/ritavo deposunda açıktır ve her GitHub Release sürümü imzalı build provenance ile SHA256SUMS.txt doğrulama dosyası içerir.',
      },
      {
        q: 'CS2 Studio v0.20.0 15.496 sayfayla Cloudflare sınırlarını nasıl aşmıyor?',
        a: 'Pro oyuncu dizini sayfalaması (64 kart/sayfa), ortak statik varlık paylaşımı ve 29 parçalı Sitemap Index optimizasyonu sayesinde tüm 25 dil + 2.195 yerel WebP poster Cloudflare Workers’ın 20.000 varlık sınırının güvenli biçimde altında tutulur.',
      },
      {
        q: 'SPREAD v14.3.1’deki /cashout sayfası ana arbitraj masasından ne farkı var?',
        a: 'Ana masa nakit → Steam → nakit iki bacaklı döngüyü optimize ederken, /cashout sayfası halihazırda Steam cüzdanında bulunan bakiyeyi V14 Leg-2 motoruyla en yüksek net nakit verimiyle CSFloat veya Youpin898’e çıkarmaya odaklanır.',
      },
    ],
  },
  {
    slug: 'haber-to-evrensel-donusturme-ve-aralik-guncellemesi',
    file: 'haber-to-evrensel-donusturme-ve-aralik-guncellemesi.html',
    kind: 'Lansman & Mimari Dosyası',
    category: 'Yapay Zekâ',
    projectSlug: 'to-converter',
    date: '2026-12-14',
    dateDisplay: '14 Aralık 2026',
    readTime: '11 dk okuma',
    featured: true,
    title: 'TO by HaKING v0.6.1 & CS2 Studio v0.13.1 Yayında: 74 Araçlı ONNX Dönüştürücü, 25 Valve Major Arşivi (12.054 Sayfa) ve SPREAD v12.4.0',
    shortDesc:
      'Yeni amiral gemisi TO by HaKING (MODNet FP16 ONNX), CS2 Studio v0.13.1’in 20 dilli 25 Valve Major arşivi & 6 sütunlu Swiss/Playoffs ağaçları (568 resmî Valve varlığı), SPREAD v12.4.0 ve VECTRA v2.1 incelemesi.',
    image: 'assets/images/projects/to-universal.webp',
    tags: ['TO by HaKING', 'MODNet FP16 ONNX', 'CS2 Studio v0.13.1', '25 Valve Major', 'SPREAD v12.4.0'],
    sections: [
      {
        id: 'yeni-urun-ve-surumler',
        heading: 'HaKING ekosistemi 20 açık kaynak ürüne ve 19 canlı *.haking.tr servisine ulaştı',
        html: `
          <p><strong>Halit Güneş (HaKING)</strong> yazılım stüdyosunda Aralık 2026’nın ikinci haftasıyla birlikte yepyeni bir amiral gemisi yayına girdi: <a href="proje-to.html"><strong>TO by HaKING (to.haking.tr, v0.6.1)</strong></a>. Aynı dönemde <a href="proje-cs2studio.html">CS2 Studio v0.13.1</a> 20 dilde <strong>12.054 statik HTML sayfasına</strong> ve <strong>25 resmî Valve Major turnuva arşivine</strong> (6 sütunlu Swiss + Playoffs ağaçları + 568 yerel Valve varlığı) genişledi, <a href="proje-spread.html">SPREAD v12.4.0</a> sürdürülebilir hacim bazlı sepet çeşitlendirmesini tamamladı, <a href="proje-vectra.html">VECTRA Gen-2 v2.1</a> Cloudflare Durable Object mobil sunum kumandasına kavuştu ve <a href="proje-utrzone.html">UTRZONE v0.11.7</a> yayınlandı.</p>
          <div class="table-scroll">
            <table>
              <thead>
                <tr><th>Ürün</th><th>Güncel Sürüm</th><th>Öne Çıkan Aralık 2026 Yeniliği</th><th>Canlı Adres</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><a href="proje-to.html">TO by HaKING</a></strong></td><td class="mono">v0.6.1 (YENİ)</td><td>74 doğrulanmış dönüştürücü (52 cihaz içi + 22 HTTPS işçi), Web Worker MODNet FP16 AI arka plan silme + fırça maske editörü ve görsel PDF stüdyosu</td><td><code>to.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-cs2studio.html">CS2 Studio</a></strong></td><td class="mono">v0.13.1</td><td>12.054 sayfa, 25 Valve Major &amp; 1.478 maç arşivi, 6 sütunlu Swiss/Playoffs ağaçları, 568 Valve varlığı, 507 Pro Crosshair &amp; Config Lab</td><td><code>cs2studio.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-spread.html">SPREAD</a></strong></td><td class="mono">v12.4.0</td><td>Sürdürülebilir hacimle yüksek bütçe sepet çeşitlendirme, net dolar sıralama ve bağımsız vs sabırlı rota kıyaslaması</td><td><code>spread.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-vectra.html">VECTRA Gen-2</a></strong></td><td class="mono">v2.1</td><td>Cloudflare Durable Object ile tahtada <code>/sunum</code>, telefonda gizli konuşmacı notlu <code>/yonetim</code> canlı kumanda</td><td><code>vectra.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-utrzone.html">UTRZONE</a></strong></td><td class="mono">v0.11.7</td><td>React 19.2 + Vite 7.2 + Wrangler Edge Worker, gözden geçirilmiş oyun görselleri ve editör iyileştirmeleri</td><td><code>utrzone.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-haking-ai.html">HaKING AI</a></strong></td><td class="mono">v1.23.2</td><td>Gemini 3.8 Flash / 3.6 Flash ve Groq GPT-OSS-120B / Qwen 3.8 yönlendirmesi, AI uygulama tanıyan Prompt Modu</td><td><code>ai.haking.tr</code></td></tr>
              </tbody>
            </table>
          </div>
        `,
      },
      {
        id: 'to-onnx-mimarisi',
        heading: 'TO by HaKING v0.6.1: Web Worker MODNet FP16 ONNX ile %93,8 daha az donma',
        html: `
          <p>Ücretsiz çevrimiçi dosya dönüştürücülerin çoğu reklam bombardımanı, gizli dosya yükleme ve kalite kaybıyla doludur. <strong>TO by HaKING</strong> bu deneyimi sıfırdan yeniden kurguladı: <strong>6 format ailesindeki 74 doğrulanmış yönün 52’si</strong> (PDF oluşturma, görsel dönüşüm, Excel/ODS/JSON/YAML/XML, ZIP/TAR.GZ, WAV/GIF ve EPUB dahil) dosyanız cihazınızdan hiç çıkmadan <strong>%100 tarayıcı içinde</strong> çalışır.</p>
          <p>v0.5.0 ve v0.6.0–v0.6.1 ile fotoğraf arka plan kaldırma motoru <strong>Apache-2.0 lisanslı MODNet FP16 (12.38 MiB)</strong> ve yedek <strong>U²-Net Lite</strong> ONNX modellerini ayrı bir <strong>Web Worker (<code>onnxruntime-web/wasm</code>)</strong> iş parçacığına taşıdı. 12 MP mobil portre testinde ana iş parçacığı donması <strong>%93,8 azaldı (<code>3.638 ms → 225 ms</code>)</strong>, işlem ortasında iptal tepkisi <strong><code>54 ms</code></strong>’ye indi ve bellek kullanımı <strong>%56,4 düştü (<code>94 MB → 41 MB</code>)</strong>. Kesim sonrasında <code>50%–600%</code> yakınlaştırmalı <strong>Geri Getir / Sil fırça editörü</strong> ile kenarları milimetrik düzeltebilirsiniz.</p>
        `,
      },
      {
        id: 'cs2-ve-spread-sicrama',
        heading: 'CS2 Studio v0.13.1 (12.054 Sayfa · 25 Valve Major) ve SPREAD v12.4.0 mühendislik sıçraması',
        html: `
          <p><a href="proje-cs2studio.html">CS2 Studio</a> art arda gelen sürümlerle <strong><code>v0.13.1</code></strong> seviyesine çıkarak 20 dilde <strong>12.054 statik HTML sayfası</strong> ve 24 parçalı Sitemap Index yapısına ulaştı. <strong>DreamHack Winter 2013’ten PGL Major Singapore 2026’ya tüm 25 resmî Valve Major + 2020 RMR</strong> (<code>26</code> etkinlik, <code>1.478</code> doğrulanmış maç), <strong>6 sütunlu PGL İsviçre (Swiss) ağacı</strong>, bağlı <strong>Playoffs eleme ağacı</strong>, <strong>568 yerel resmî Valve WebP varlığı</strong> (25 Coin/Kupa, 24 Amblem, 519 dönem takım çıkartması) ve <strong>507 Liquipedia kaynak doğrulamalı pro crosshair profili</strong> tamamen ücretsiz ve girişsiz olarak sunuluyor.</p>
          <p>Aynı dönemde <a href="proje-spread.html">SPREAD v12.4.0</a> yüksek bütçeli CS2 arbitraj sepetlerini sürdürülebilir piyasa hacmine göre otomatik çeşitlendirip kullanılabilir nakit çıkışı ve net dolar getirisine göre sıralamaya başladı; <a href="proje-vectra.html">VECTRA Gen-2 v2.1</a> ise Cloudflare Durable Objects destekli canlı sunum + telefon kumandası akışını üretime aldı.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'TO by HaKING ile dönüştürdüğüm PDF ve fotoğraflar sunucuya gönderiliyor mu?',
        a: '74 aracın 52’si (Görsel dönüşümleri, MODNet FP16 yapay zekâ arka plan silme, Sıfırdan PDF Oluşturma, Excel/CSV/JSON ve arşivler) %100 tarayıcınızda çalışır ve sunucuya tek bayt göndermez. LibreOffice/FFmpeg gerektiren 22 araç ise yalnızca siz "Dönüştür" dediğinizde aynı alan adı (/converter/) üzerinden işlenir ve geçici bellekten anında silinir.',
      },
      {
        q: 'CS2 Studio v0.13.1’deki 507 Pro Crosshair profili hangi kaynaklara dayanıyor?',
        a: 'Tüm doğrulanmış profiller Liquipedia CC-BY-SA kayıtlarından gözlem tarihi, takım dönemi ve hesaplanmış eDPI bilgisiyle alınır; henüz kaynak bekleyen arşiv kayıtları ise açık etiketle ayırt edilir.',
      },
    ],
  },
  {
    slug: 'haber-tuval-sifir-bulut-web-studyosu',
    file: 'haber-tuval-sifir-bulut-web-studyosu.html',
    kind: 'Sürüm & Mimari Dosyası',
    category: 'Tasarım & Web',
    projectSlug: 'tuval-web',
    date: '2026-12-06',
    dateDisplay: '6 Aralık 2026',
    readTime: '10 dk okuma',
    featured: true,
    title: 'Aralık 2026 Büyük Ekosistem Güncellemesi: TUVAL v16.2, HaKING Forum v0.16.1, CS2 Studio v0.6.0, SPREAD v12.0.1 ve HaKING AI v1.23.2',
    shortDesc:
      'Sıfır bulut kodsuz web tasarım stüdyosu TUVAL v16.2’den NodeBB tabanlı HaKING Forum’a, Singapore Major Pick’Em motorundan VECTRA Gen-2 ve VOD Studio v2.0.6’ya kadar tüm yeni sürümlerin teknik özeti.',
    image: 'assets/images/projects/tuval-web.webp',
    tags: ['TUVAL v16.2', 'HaKING Forum', 'CS2 Studio v0.6', 'SPREAD v12', 'HaKING AI v1.23'],
    sections: [
      {
        id: 'aralik-dalgasi',
        heading: 'Tek çatı altında 19 açık kaynak ürün ve 18 canlı *.haking.tr servisi',
        html: `
          <p>Kasım sonunda 15 açık kaynak ürünle yenilenen <strong>haking.tr</strong> ekosistemi, Aralık 2026’nın ilk haftasında dört yeni canlı servisin eklenmesi ve çekirdek ürünlerin büyük sürüm atlamalarıyla <strong>19 büyük açık kaynak projeye</strong> ulaştı. Yeni dalganın ortak mühendislik omurgasını üç yaklaşım belirliyor: <strong>yerel öncelikli gizlilik (Local-First)</strong>, <strong>Cloudflare Workers + Durable Objects kenar hızı</strong> ve <strong>kaynak doğrulamalı yapay zekâ entegrasyonu</strong>.</p>
          <div class="table-scroll">
            <table>
              <thead>
                <tr><th>Ürün</th><th>Yeni Sürüm</th><th>Öne Çıkan Yenilik</th><th>Canlı Adres</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><a href="proje-tuval.html">TUVAL (Web Studio)</a></strong></td><td class="mono">v16.2</td><td>74 blok, 36 şablon, AES-256-GCM şifreli paylaşım, kendi SQLite Durable Object Mini QR kısaltıcısı ve 1:1 hizalama</td><td><code>web.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-haking-forum.html">HaKING Forum</a></strong></td><td class="mono">v0.16.1</td><td>NodeBB 4.16.9, kaynaklı HaKING AI ilk yanıtı, Gündem Masası ve Steam/Deck/Game Pass Türkçe yama testi</td><td><code>forum.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-cs2studio.html">CS2 Studio</a></strong></td><td class="mono">v0.6.0</td><td>PGL Major Singapore 2026 Pick’Em, 11 görevli Viewer Pass coin sistemi, 20 dilde 252 makale &amp; 462 URL sitemap</td><td><code>cs2studio.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-spread.html">SPREAD</a></strong></td><td class="mono">v12.0.1</td><td>Kanıt tabanlı yürütme fiyatlandırması, tam USD/wear Steam geçmişi eşleşmesi ve iki bacaklı stres testi</td><td><code>spread.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-haking-ai.html">HaKING AI</a></strong></td><td class="mono">v1.23.2</td><td>AI uygulama tanıyan Prompt Modu, resmî doküman taramalı Çılgın Mod ve Qt Desktop v0.4.0 dağıtımı</td><td><code>ai.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-vectra.html">VECTRA Gen-2</a></strong></td><td class="mono">v2.0</td><td>Three.js 3D kemerli C-V2X şehir simülasyonu, sensör görüş testi ve Gen-1/Gen-2 karşılaştırıcısı</td><td><code>vectra.haking.tr</code></td></tr>
                <tr><td><strong><a href="proje-vod-studio.html">VOD Studio</a></strong></td><td class="mono">v2.0.6</td><td>Kick VOD için 0,01x hız ayarı, Boşluk basılı tut 2x ve otomatik kaldığın saniyeden devam eklentisi</td><td><code>vod.haking.tr</code></td></tr>
              </tbody>
            </table>
          </div>
        `,
      },
      {
        id: 'tuval-mimarisi',
        heading: 'TUVAL v16.2: AES-256-GCM şifreli paylaşım ve kendi SQLite Edge kısaltıcımız',
        html: `
          <p>Kodsuz web oluşturucuların çoğunda tasarımınız üçüncü taraf bulut sunucularına kilitlenir ve kısa bağlantı paylaşmak istediğinizde reklamlı URL kısaltıcılara yönlendirilirsiniz. <a href="proje-tuval.html">TUVAL v16.2</a> bu iki sorunu kökten çözüyor: parolalı paylaşım etkinleştirildiğinde projeniz tarayıcı içinde <strong>PBKDF2 (150.000 tur) + AES-256-GCM</strong> ile şifreleniyor; parola hiçbir zaman ağa çıkmıyor.</p>
          <p>Üstelik v15.1 ile TinyURL tamamen kaldırılarak yerine <strong>Cloudflare Workers SQLite Durable Objects</strong> (<code>TuvalShortener</code>) üzerine kurulu kendi <code>web.haking.tr/s/xxxxxx</code> mini QR altyapımız eklendi. v16.2 güncellemesiyle stüdyo ve canlı görünüm arasında 1:1 hizalama eşitliği, yüzen hızlı araç çubuğu, manyetik merkez yakalama ve 1280px masaüstü tuvali tamamlandı.</p>
        `,
      },
      {
        id: 'forum-ve-cs2-dalga',
        heading: 'Topluluk, 3D ve nicel yazılımda üretim disiplini',
        html: `
          <p><a href="proje-haking-forum.html">HaKING Forum v0.16.1</a> ile sadece statik araçlar değil, canlı Socket.IO bağlantılı ve CSRF doğrulamalı bir Türkçe geliştirici/oyuncu topluluğu da yayına alındı. Konu açarken kullanıcı isterse HaKING AI resmî sürüm notlarına dayanan kaynaklı bir ilk yanıt sunabiliyor; Türkçe Yama Uyumluluk Panosu ise Steam, Steam Deck ve PC Game Pass sürümlerinin test sonuçlarını CSV olarak dışa aktarabiliyor.</p>
          <p>Aynı hafta içinde <a href="proje-cs2studio.html">CS2 Studio v0.6.0</a> 462 URL’lik 20 dilli dev bir statik SEO ağına ve canlı Singapore Major 2026 Pick’Em motoruna kavuştu; <a href="proje-csell.html">CSELL v1.2.1</a> kümülatif kâr ve ROI analizi kazandı; <a href="proje-haking-vault.html">HaKING 3D Vault v2.6.0</a> ise zamanlanmış Steam seviye ve değerleme senkronizasyonunu tamamladı.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Yeni eklenen tüm *.haking.tr servisleri ücretsiz mi?',
        a: 'Evet. TUVAL, HaKING Forum, VECTRA Gen-2, VOD Studio, CS2 Studio ve SPREAD dahil tüm yeni servisler ücretsiz ve açık kaynak olarak yayımlanmaktadır.',
      },
    ],
  },

  {
    slug: 'haber-yapay-zeka-agent-kodlama-2026',
    file: 'haber-yapay-zeka-agent-kodlama-2026.html',
    kind: 'Teknoloji Analizi',
    category: 'Yapay Zekâ',
    projectSlug: 'haking-ai',
    date: '2026-11-27',
    dateDisplay: '27 Kasım 2026',
    readTime: '9 dk okuma',
    featured: true,
    title: 'Yapay Zekâ Agentlarıyla Kodlama 2026: Neden İyi Görev Şartnamesi ve Kabul Testi Model Seçiminden Daha Önemlidir?',
    shortDesc:
      'Otonom kodlama agentları yaygınlaşırken ekiplerin en büyük darboğazı artık kod üretme hızı değil; belirsiz gereksinimler, unutulan kısıtlar ve doğrulanmamış teslimatlar.',
    image: 'assets/images/projects/prompt-mode.webp',
    tags: ['AI Agent', 'Prompt Mühendisliği', 'Kabul Testi', 'HaKING AI'],
    sections: [
      {
        id: 'model-yarisi-vs-baglam',
        heading: 'Daha büyük model tek başına neden daha doğru yazılım üretmez?',
        html: `
          <p>2026 itibarıyla yazılım geliştirme dünyasında tartışma “hangi model daha hızlı kod yazar?” sorusundan “hangi iş akışı ilk seferde doğru, bozulmamış ve test edilmiş teslimat üretir?” sorusuna kaydı. En güçlü kodlama agentlarına bile tek cümlelik belirsiz bir komut verildiğinde aynı üç arıza tekrarlanır: mevcut çalışan yapının gereksiz yere bozulması, istenmeyen harici bağımlılık/veritabanı eklenmesi ve test edilmeden “hazır” bildirimi yapılması.</p>
          <p>Bu davranışın temel sebebi modelin yetersizliği değil, <strong>eksik bırakılan karar alanlarının model tarafından varsayımla doldurulmasıdır</strong>. Bir geliştirici zihninde “statik kalsın, SQL eklenmesin, alan adı kökü bozulmasın” diye düşünür ama bunu komuta yazmazsa agent kendi istatistiksel ortalamasına göre ağır bir mimari kurabilir.</p>
        `,
      },
      {
        id: 'uc-sutun',
        heading: 'Üretim kalitesinde agent görevlendirmenin 3 temel sütunu',
        html: `
          <div class="table-scroll">
            <table>
              <thead>
                <tr><th>Sütun</th><th>Eksik Olduğunda Ne Olur?</th><th>Doğru Uygulama</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. Değişmez Kısıtlar</strong></td><td>Mevcut tasarım, alan adı veya ücretsiz altyapı sınırı sessizce bozulur.</td><td>“Mevcut kontrolleri koru, yeni SQL servisi ekleme” gibi açık yasak listesi.</td></tr>
                <tr><td><strong>2. Devredilen Kararlar</strong></td><td>Agent ya gereksiz soru sorarak tıkanır ya da yanlış konuda inisiyatif alır.</td><td>Hangi kararın kesin, hangisinin agente bırakıldığını açıkça ayırmak.</td></tr>
                <tr><td><strong>3. Ölçülebilir Kabul Testi</strong></td><td>Kod derlenir ama gerçek kullanıcı akışında çalışmaz.</td><td>“İki tarayıcı oturumu aynı odaya katılıp maçı bitirsin ve rövanş açsın.”</td></tr>
              </tbody>
            </table>
          </div>
          <p><a href="haking-ai-prompt-modu.html">HaKING AI Prompt Modu (v1.19.2)</a> tam olarak bu üç sütunu sohbet içinde otomatikleştirmek için tasarlandı: önce eksik kısıtları ücretsiz sorularla netleştiriyor, kararları ayrı bir görev kartında (<code>prompt_state</code>) koruyor ve teslimden önce çelişki denetimi çalıştırıyor.</p>
        `,
      },
      {
        id: 'insan-denetimi',
        heading: 'Geliştiricinin yeni rolü: satır yazmaktan sistem doğrulamaya',
        html: `
          <p>Kod üretiminin hızlanması yazılım mühendisliği disiplinini azaltmaz; aksine <strong>mimari sınır çizme, güvenlik incelemesi ve uçtan uca doğrulama</strong> becerilerini her zamankinden değerli kılar. Agent çıktısını körü körüne birleştirmek yerine otomatik doğrulama betikleri (<code>verify.mjs</code>, tip denetimi, kırık link ve mobil görünüm testleri) kurmak, hız kazanımını gerçek kaliteye dönüştüren tek sürdürülebilir yoldur.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Kısa bir düzeltme için bile uzun prompt yazmak gerekir mi?',
        a: 'Küçük, tek dosyalık bir hata düzeltmesinde kısa ve hedefli bir açıklama yeterlidir. Yapılandırılmış görev kartı özellikle yeni modül, çok dosyalı yeniden tasarım veya yayın ortamı içeren işlerde büyük hata payını ortadan kaldırır.',
      },
    ],
  },

  {
    slug: 'haber-cloudflare-workers-edge-mimarisi',
    file: 'haber-cloudflare-workers-edge-mimarisi.html',
    kind: 'Altyapı Analizi',
    category: 'Tasarım & Web',
    projectSlug: 'spread',
    date: '2026-11-26',
    dateDisplay: '26 Kasım 2026',
    readTime: '9 dk okuma',
    featured: true,
    title: 'Sunucusuz Kenar (Edge) Dağıtımı: Cloudflare Workers ve Statik Varlıklarla Sıfır Maliyetli Yüksek Hız',
    shortDesc:
      'HaKING AI, SPREAD, ÇevirmenX ve CSNAME gibi canlı servisleri neden Cloudflare Workers + Static Assets mimarisiyle yayınlıyorum? Avantajlar, limitler ve güvenlik başlıkları.',
    image: 'assets/images/projects/spread.webp',
    tags: ['Cloudflare Workers', 'Edge Computing', 'Wrangler', 'Performans'],
    sections: [
      {
        id: 'neden-edge',
        heading: 'Geleneksel tek sunucu yerine kenar (edge) ağı neden fark yaratır?',
        html: `
          <p>Tek bir veri merkezinde (örneğin yalnızca ABD Doğu kıyısında) çalışan klasik bir VPS’e Türkiye’den veya Avrupa’dan bağlanan bir kullanıcı, ilk baytı (TTFB) almadan önce yalnızca fiziksel ışık hızı ve TLS el sıkışması nedeniyle 180–280 ms kaybeder. <strong>Cloudflare Workers + Static Assets</strong> mimarisinde HTML, CSS, JavaScript ve WebP görseller kullanıcıya coğrafi olarak en yakın kenar düğümden sunulur; API proxy veya hafif dinamik mantık gerektiğinde aynı dağıtım içinde çalışan Worker devreye girer.</p>
        `,
      },
      {
        id: 'statik-ve-worker',
        heading: '<code>assets</code> bağlamasıyla hibrit statik + dinamik tasarım',
        html: `
          <p><a href="proje-spread.html">SPREAD V11.1</a> ve <a href="proje-csname.html">CSNAME</a> projelerinde statik arayüz dosyaları doğrudan kenar önbelleğinden servis edilirken, harici piyasa verisi veya CORS aşımı gereken uç noktalar aynı <code>wrangler.toml</code> içindeki hafif Worker kodundan yürütülür:</p>
          <div class="code-block">
            <div class="code-head"><span>wrangler.jsonc minimal statik + worker kurulumu</span><button type="button" class="copy-code-btn" data-copy-code>Kopyala</button></div>
            <pre><code>{
  "name": "ornek-servis",
  "main": "src/worker.js",
  "compatibility_date": "2026-11-01",
  "assets": {
    "directory": "./public",
    "binding": "ASSETS"
  }
}</code></pre>
          </div>
          <p>Bu yapı, yüksek trafik dalgalanmalarında sunucu çökmesi riskini ortadan kaldırır ve sabit aylık VPS faturası olmadan birden fazla canlı alt alan adını (<code>*.haking.tr</code>) sürdürmeyi mümkün kılar.</p>
        `,
      },
      {
        id: 'guvenlik-basliklari',
        heading: '<code>_headers</code> ile tarayıcı güvenliği ve önbellek disiplini',
        html: `
          <p>Her statik dağıtımda <code>X-Content-Type-Options: nosniff</code>, <code>Referrer-Policy: strict-origin-when-cross-origin</code> ve görseller için uzun süreli <code>Cache-Control: public, max-age=31536000, immutable</code> başlıklarını tanımlamak hem güvenlik skorunu hem tekrar ziyaret hızını belirgin biçimde yükseltir. Ancak HTML belgelerinde agresif uzun önbellek kullanılmamalı; aksi halde yeni sürüm yayınlandığında kullanıcılar saatlerce eski sayfayı görebilir.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Cloudflare Workers üzerinde ağır Node.js kütüphaneleri çalışır mı?',
        a: 'Workers V8 izolatları üzerinde çalışır; dosya sistemi erişimi veya yerel C++ eklentisi gerektiren ağır işlemler için ayrı bir Node.js/Python sunucusu (ör. Haking Chat’teki Socket.IO sunucusu veya HaKING AI’daki FastAPI) kullanmak daha doğrudur.',
      },
    ],
  },

  {
    slug: 'haber-cs2-ekonomi-doppler-likidite-analizi',
    file: 'haber-cs2-ekonomi-doppler-likidite-analizi.html',
    kind: 'Veri Analizi',
    category: 'CS2 Ekonomi & Oyun',
    projectSlug: 'spread',
    date: '2026-11-26',
    dateDisplay: '26 Kasım 2026',
    readTime: '10 dk okuma',
    featured: true,
    title: 'CS2 Pazar Ekonomisi 2026: Doppler Fazları, Emir Defteri Derinliği ve Canlı Valve Cent Hesaplayıcı',
    shortDesc:
      'CS2 eşya ticaretinde yüzeysel indirim oranları neden yanıltır? 354+ Doppler fazının fiyat ayrışması, 7-8 günlük takas kilidi riski ve sayfa içi canlı Valve Cent komisyon hesaplayıcısı.',
    image: 'assets/images/projects/spread.webp',
    tags: ['CS2 Ekonomi', 'Valve Cent', 'Doppler', 'Likidite', 'SPREAD'],
    sections: [
      {
        id: 'likidite-ve-fazlar',
        heading: 'Aynı skin adında 10 kat fiyat farkı: Doppler fazı gerçeği',
        html: `
          <p>Counter-Strike 2 pazarında yeni başlayan kullanıcıların en pahalı hatası, Doppler veya Gamma Doppler bıçaklarını tek bir taban piyasa fiyatıyla değerlendirmektir. Aynı isim altındaki bir Phase 3 ile Sapphire, Ruby veya Emerald fazı arasında birkaç katlık değer farkı bulunur. Otomatik fiyat tarayıcıları <code>paint_index</code> ayrımını yapmadığında, yüksek değerli bir fazı düşük taban fiyatla eşleştirip yanıltıcı kâr alarmı üretebilir.</p>
          <p>Aynı durum <strong>emir defteri derinliği</strong> için de geçerlidir: günde 120 adet satılan likit bir AK-47 skiniyle haftada 1 kez satılan nadir bir StatTrak™ koleksiyon eşyası aynı kâr yüzdesine sahip olsa bile sermaye devir hızı açısından tamamen farklı risk profilindedir.</p>
        `,
      },
      {
        id: 'canli-valve-calc',
        heading: 'Canlı Valve Cent Komisyon ve Net Bakiye Hesaplayıcı',
        html: `
          <p>Steam Topluluk Pazarında alıcı fiyatından cüzdanınıza geçecek kesin net tutarı ve harici alış maliyetinize göre gerçek kâr/zarar oranınızı aşağıdaki tarayıcı içi araçla anında hesaplayabilirsiniz. Daha derin 7 kaynaklı tarama ve Monte Carlo CVaR için <a href="https://spread.haking.tr/" target="_blank" rel="noopener noreferrer">SPREAD V11.1</a> terminaline geçebilirsiniz.</p>
          <div class="tool-panel" data-valve-sim>
            <div class="eyebrow">ETKİLEŞİMLİ ARAÇ · KURUŞ HASSASİYETLİ VALVE CENT MODELİ</div>
            <div class="grid-3" style="margin-bottom:14px;">
              <div class="form-row"><label for="vc-buy">Harici Alış Maliyeti ($)</label><input id="vc-buy" type="number" step="0.01" min="0.01" value="18.50"></div>
              <div class="form-row"><label for="vc-sell">Steam Satış Fiyatı ($)</label><input id="vc-sell" type="number" step="0.01" min="0.03" value="24.90"></div>
              <div class="form-row"><label for="vc-qty">Adet</label><input id="vc-qty" type="number" min="1" max="500" value="1"></div>
            </div>
            <div id="vc-result" class="callout callout-forest" style="margin:0;" role="status" aria-live="polite"></div>
          </div>
        `,
      },
      {
        id: 'takas-kilidi-riski',
        heading: '7–8 günlük takas koruma penceresinde sermaye yönetimi',
        html: `
          <p>CS2 ekosisteminde bir eşyayı aldığınız an ile yeniden takas edebileceğiniz an arasındaki 7–8 günlük bekleme süresi boyunca yeni operasyon, kasa veya major turnuva duyurusu piyasayı %10–15 oynatabilir. Bu nedenle yüksek bütçeyi tek bir düşük hacimli eşyaya bağlamak yerine <a href="proje-spread.html">SPREAD</a>’in Sepet Modunda olduğu gibi farklı likit eşyalara bölmek ve gerçekleşen tüm işlemleri <a href="proje-csell.html">CSELL</a> günlüğünde izlemek riski kontrol altında tutar.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Steam’de 100 $’lık bir eşya satıldığında cüzdana tam olarak ne kadar geçer?',
        a: 'Valve Cent formülüne göre 100,00 $ alıcı fiyatından 4,34 $ Steam (%5) ve 8,69 $ CS2 (%10) kesintisi düşülür; satıcının cüzdanına tam olarak 86,97 $ net bakiye geçer.',
      },
    ],
  },

  {
    slug: 'haber-core-web-vitals-inp-lcp-rehberi',
    file: 'haber-core-web-vitals-inp-lcp-rehberi.html',
    kind: 'Performans Rehberi',
    category: 'Tasarım & Web',
    projectSlug: 'copyhex',
    date: '2026-11-25',
    dateDisplay: '25 Kasım 2026',
    readTime: '9 dk okuma',
    title: 'Core Web Vitals 2026 (LCP, INP, CLS): Modern Web Sitelerinde Gerçek Hız Optimizasyonu',
    shortDesc:
      'Google sıralamalarını ve kullanıcı kalış süresini doğrudan etkileyen LCP, INP ve CLS metrikleri nasıl ölçülür? Görsel WebP sıkıştırması, font yükleme ve sıfır kayma teknikleri.',
    image: 'assets/images/projects/copyhex.webp',
    tags: ['Core Web Vitals', 'LCP', 'INP', 'CLS', 'Performans'],
    sections: [
      {
        id: 'uc-metrik',
        heading: 'Üç temel metrik neyi ölçer ve eşik değerleri nelerdir?',
        html: `
          <div class="table-scroll">
            <table>
              <thead>
                <tr><th>Metrik</th><th>Anlamı</th><th>İyi Eşik</th><th>En Yaygın İhlal Nedeni</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>LCP</strong> (Largest Contentful Paint)</td><td>Ekrandaki en büyük görsel/başlığın çizilme süresi</td><td>≤ 2,5 sn</td><td>Sıkıştırılmamış 2 MB PNG kapak görselleri, <code>fetchpriority="high"</code> eksikliği</td></tr>
                <tr><td><strong>INP</strong> (Interaction to Next Paint)</td><td>Tıklama/yazma sonrası arayüzün tepki süresi</td><td>≤ 200 ms</td><td>Ana iş parçacığını kilitleyen ağır JS paketleri ve gereksiz DOM yeniden çizimi</td></tr>
                <tr><td><strong>CLS</strong> (Cumulative Layout Shift)</td><td>Sayfa yüklenirken elemanların zıplaması</td><td>≤ 0,10</td><td><code>width</code>/<code>height</code> belirtilmemiş görseller ve geç yüklenen reklam/font kutuları</td></tr>
              </tbody>
            </table>
          </div>
        `,
      },
      {
        id: 'pratik-adimlar',
        heading: 'haking.tr’nin kendisinde uyguladığımız 5 gerçek hız adımı',
        html: `
          <ol>
            <li><strong>PNG → WebP dönüşümü:</strong> 2,35 MB boyutundaki CopyHex afişi 1200×675 WebP olarak yeniden kodlandığında 51 KB’ye düştü (%97,8 tasarruf).</li>
            <li><strong>Hero görseline <code>fetchpriority="high"</code>:</strong> İlk ekrandaki ana görsele lazy-loading uygulanmaz; alt satırdaki kart görsellerinde ise <code>loading="lazy"</code> kullanılır.</li>
            <li><strong>Her <code>&lt;img&gt;</code> etiketinde sabit en-boy oranı:</strong> <code>width</code>, <code>height</code> ve CSS <code>aspect-ratio</code> birlikte verilerek CLS değeri sıfıra yaklaştırılır.</li>
            <li><strong>Sıfır gereksiz JS çerçevesi:</strong> Editoryal sayfalarda 300 KB’lik SPA paketi yerine ~12 KB saf etkileşim betiği kullanmak INP değerini 20 ms’nin altında tutar.</li>
            <li><strong>FOUC’suz tema başlatma:</strong> Koyu/açık tema tercihi <code>&lt;head&gt;</code> içindeki 200 baytlık satır içi betikle ilk boyamadan önce uygulanır.</li>
          </ol>
        `,
      },
    ],
    faqs: [
      {
        q: 'Google AdSense kodu CLS’yi bozar mı?',
        a: 'İçerik akışında sabit en-boy oranlı görseller kullanıp üst gezinme çubuğunu koruduğunuzda ve Google’ın kendi uyumlu reklam yerleşimlerine yer açtığınızda sayfa kayması en aza iner.',
      },
    ],
  },

  {
    slug: 'haber-neon-postgresql-serverless-mimari',
    file: 'haber-neon-postgresql-serverless-mimari.html',
    kind: 'Backend Analizi',
    category: 'Yapay Zekâ',
    projectSlug: 'haking-ai',
    date: '2026-11-25',
    dateDisplay: '25 Kasım 2026',
    readTime: '8 dk okuma',
    title: 'Neon PostgreSQL ve Havuzlu Bağlantılar: Sunucusuz Backend’lerde Veritabanı Kilitlenmesini Önleme',
    shortDesc:
      'FastAPI ve Express tabanlı sunucusuz servislerde DATABASE_URL (pooled) ile DATABASE_URL_UNPOOLED ayrımı, SQL göçleri ve atomik kredi muhasebesi nasıl kurulur?',
    image: 'assets/images/projects/haking-ai.webp',
    tags: ['Neon PostgreSQL', 'Backend', 'SQL', 'FastAPI', 'UTRZONE'],
    sections: [
      {
        id: 'pooled-vs-direct',
        heading: 'Sunucusuz API’lerde neden doğrudan PostgreSQL bağlantısı yetmez?',
        html: `
          <p>Vercel veya benzeri sunucusuz platformlarda eşzamanlı 40 istek geldiğinde her fonksiyon örneği veritabanına ayrı TCP/SSL bağlantısı açmaya çalışır. Standart PostgreSQL sunucusunun eşzamanlı bağlantı limiti hızla dolduğunda yeni kullanıcılar <code>too many connections</code> hatası alır. <strong>Neon</strong> mimarisinde web istekleri için <strong>havuzlu (pooled / PgBouncer) <code>DATABASE_URL</code></strong>, şema göçleri (<code>migrations/*.sql</code>) ve uzun bakım işlemleri için ise <strong>doğrudan <code>DATABASE_URL_UNPOOLED</code></strong> adresi ayrı tutulur.</p>
        `,
      },
      {
        id: 'atomik-kredi',
        heading: 'Çift harcamayı (race condition) önleyen atomik kredi düşümü',
        html: `
          <p><a href="proje-haking-ai.html">HaKING AI</a> kredi sisteminde kullanıcı aynı anda iki sekmeden Prompt Modu veya Çılgın Mod isteği gönderdiğinde bakiyenin eksiye düşmemesi için “önce bakiyeyi oku, sonra Python’da çıkar, sonra güncelle” yaklaşımı yerine tek bir atomik SQL işlemi kullanılır:</p>
          <div class="code-block">
            <div class="code-head"><span>Atomik bakiye rezervasyonu (SQL)</span><button type="button" class="copy-code-btn" data-copy-code>Kopyala</button></div>
            <pre><code>UPDATE user_credits
SET balance = balance - $1, updated_at = NOW()
WHERE user_id = $2 AND balance &gt;= $1
RETURNING balance;</code></pre>
          </div>
          <p>Eğer <code>RETURNING</code> boş dönerse yetersiz bakiye kesin olarak anlaşılır; eşzamanlı ikinci istek asla bakiyeyi eksiye indiremez. Hem HaKING AI hem de <a href="proje-utrzone.html">UTRZONE</a> şemalarında numaralandırılmış göç dosyalarıyla (<code>0001_auth.sql</code> … <code>0005_google_auth.sql</code>) geriye dönük şema tutarlılığı korunur.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Neon’da scale-to-zero soğuk başlangıcı kullanıcıyı etkiler mi?',
        a: 'Uzun süre hiç istek gelmediğinde ilk sorgu ~300–600 ms ek uyanma süresi alabilir; sağlık kontrolleri ve istemcide görünür durum bildirimiyle bu gecikme kullanıcıya şeffaf biçimde yansıtılır.',
      },
    ],
  },

  {
    slug: 'haber-manifest-v3-tarayici-eklentisi-rehberi',
    file: 'haber-manifest-v3-tarayici-eklentisi-rehberi.html',
    kind: 'Geliştirici Rehberi',
    category: 'Tarayıcı Eklentileri',
    projectSlug: 'cevirmenx',
    date: '2026-11-24',
    dateDisplay: '24 Kasım 2026',
    readTime: '9 dk okuma',
    title: 'Chrome, Edge ve Firefox İçin Tek Kod Tabanından Manifest V3 Eklentisi Geliştirme ve Mağaza Yayını',
    shortDesc:
      'QR Scanner v1.1.4 ve ÇevirmenX v1.4.0 geliştirme sürecinden süzülen Manifest V3 service worker kısıtları, mağaza inceleme kuralları ve çoklu tarayıcı paketleme rehberi.',
    image: 'assets/images/projects/cevirmenx.webp',
    tags: ['Manifest V3', 'Chrome Web Store', 'Edge Add-ons', 'Firefox XPI'],
    sections: [
      {
        id: 'mv2-to-mv3',
        heading: 'Manifest V3 ile değişen 3 temel mimari kural',
        html: `
          <ul>
            <li><strong>Kalıcı arka plan sayfası yok:</strong> Arka plan betiği artık boşta kaldığında uyuyan bir <em>Service Worker</em> olarak çalışır; bu nedenle uygulama durumunu RAM’deki global değişkenlerde değil <code>chrome.storage.local</code> veya <code>chrome.storage.session</code> içinde tutmalısınız.</li>
            <li><strong>Uzak kod yürütme yasağı:</strong> CDN üzerinden harici JS dosyası çekilemez; tüm yardımcı kütüphaneler (ör. QR kod üretici/okuyucu) uzantı paketinin içine (<code>vendor/</code>) derlenerek eklenmelidir.</li>
            <li><strong>En az yetki prensibi:</strong> Mağaza incelemecileri istenen her iznin (<code>activeTab</code>, <code>contextMenus</code>, <code>storage</code>) kullanıcıya doğrudan hangi özellik için gerektiğini açıkça belgelemenizi bekler.</li>
          </ul>
        `,
      },
      {
        id: 'tek-kaynak-paketleme',
        heading: 'Chrome, Edge ve Firefox için tek kaynaktan derleme',
        html: `
          <p><a href="proje-cevirmenx.html">ÇevirmenX 1.4.0</a> ve <a href="proje-qr-scanner.html">QR Scanner 1.1.4</a> projelerinde üç ayrı klasörde aynı kodu elle kopyalamak yerine ortak kaynak koddan otomatik derleme betiğiyle tarayıcı bazlı ZIP ve XPI paketleri üretilir. Firefox tarafında <code>browser_specific_settings.gecko</code> kimliği eklenirken Chromium paketlerinde bu alan temizlenerek mağaza doğrulama uyarıları sıfırlanır.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Chrome için yazdığım Manifest V3 eklentisi Microsoft Edge’de çalışır mı?',
        a: 'Evet, Edge Chromium tabanlı olduğundan neredeyse birebir aynı paketi kabul eder; mağaza görselleri ve açıklama metinlerini Edge Partner Center ölçülerine göre hazırlamak yeterlidir.',
      },
    ],
  },

  {
    slug: 'haber-yerel-oncelikli-web-uygulamalari-pwa',
    file: 'haber-yerel-oncelikli-web-uygulamalari-pwa.html',
    kind: 'Mimari Rehber',
    category: 'Eğitim & Topluluk',
    projectSlug: 'notmatik',
    date: '2026-11-23',
    dateDisplay: '23 Kasım 2026',
    readTime: '8 dk okuma',
    title: 'Local-First Web Uygulamaları ve PWA: Hesapsız, Çevrimdışı ve Hızlı Ürün Tasarlama İlkeleri',
    shortDesc:
      'Her web aracı için üyelik duvarı ve bulut veritabanı şart mı? NotMatik, CopyHex, CSELL ve QR Scanner’da yerel öncelikli (local-first) mimarinin sağladığı hız ve gizlilik avantajları.',
    image: 'assets/images/projects/notmatik.webp',
    tags: ['Local-First', 'PWA', 'Service Worker', 'Gizlilik', 'NotMatik'],
    sections: [
      {
        id: 'uyelik-yorgunlugu',
        heading: 'Kullanıcılar neden küçük bir araç için kayıt olmak istemiyor?',
        html: `
          <p>Bir öğrenci yalnızca vize-final ortalamasını hesaplamak ya da bir tasarımcı iki rengin kontrastını ölçmek istediğinde karşısına çıkan “E-posta ile kayıt ol” ekranı ziyaretçilerin büyük bölümünü ilk 5 saniyede kaybettirir. <strong>Local-First (yerel öncelikli)</strong> yaklaşım verinin birincil sahibinin kullanıcının kendi cihazı olduğunu kabul eder: uygulama anında açılır, veriler <code>localStorage</code> veya <code>IndexedDB</code> üzerinde saklanır ve internet kesilse bile çalışmaya devam eder.</p>
        `,
      },
      {
        id: 'yedek-ve-pwa',
        heading: 'Yerel verinin tek zayıf noktasını kapatmak: JSON/CSV taşınabilirlik',
        html: `
          <p>Tarayıcı önbelleği temizlendiğinde veya telefon değiştirildiğinde yerel kayıtların kaybolmaması için her local-first üründe tek tıkla <strong>JSON yedekleme / geri yükleme</strong> bulunmalıdır. <a href="proje-notmatik.html">NotMatik v3.0</a>, <a href="proje-csell.html">CSELL</a>, <a href="proje-tradecalc.html">TradeCalc</a> ve <a href="proje-spread.html">SPREAD</a> (SHA-256 doğrulamalı kasa) bu sayede bulut sunucusuna bağımlı olmadan cihazlar arası güvenli geçiş sunar.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'PWA kurulumu kullanıcıya ne kazandırır?',
        a: 'Manifest ve Service Worker ile site telefonun ana ekranına veya bilgisayarın masaüstüne uygulama gibi sabitlenir; adres çubuğu olmadan tam ekran ve çevrimdışı açılır.',
      },
    ],
  },

  {
    slug: 'haber-turkce-oyun-yerellestirme-ve-utrzone',
    file: 'haber-turkce-oyun-yerellestirme-ve-utrzone.html',
    kind: 'Platform Analizi',
    category: 'CS2 Ekonomi & Oyun',
    projectSlug: 'utrzone',
    date: '2026-11-21',
    dateDisplay: '21 Kasım 2026',
    readTime: '8 dk okuma',
    title: 'Türkçe Oyun Yerelleştirme Ekosistemi ve UTRZONE Mimarisi: Sürüm Takibi, Güvenlik ve Topluluk',
    shortDesc:
      'Türkçe oyun yamaları ararken kırık link ve güvensiz arşiv karmaşasını çözmek için React/Vite + Express/Neon altyapısıyla kurulan UTRZONE platformunun tasarım kararları.',
    image: 'assets/images/projects/utrzone.webp',
    tags: ['UTRZONE', 'React', 'Vite', 'Express', 'Oyun Yerelleştirme'],
    sections: [
      {
        id: 'yamalarda-guven-sorunu',
        heading: 'Oyun yaması ve mod keşfinde neden düzenli bir platforma ihtiyaç var?',
        html: `
          <p>Türkçe dil desteği bulunmayan pek çok büyük yapımda oyuncular topluluk çevirilerine ve modlara yöneliyor. Ancak dağınık forum mesajları, eski oyun sürümleriyle uyumsuz arşivler, belirsiz kurulum adımları ve bozuk yönlendirme bağlantıları kullanıcı deneyimini zorlaştırıyor. <a href="proje-utrzone.html">UTRZONE (utrzone.haking.tr)</a>, yama ve mod içeriklerini düzenli sürüm notları, kurulum kılavuzları ve topluluk geri bildirimleriyle tek bir modern arayüzde toplamak için geliştirildi.</p>
        `,
      },
      {
        id: 'utrzone-teknik',
        heading: 'React/Vite ön yüz ve Express/Neon arka uç ayrımı',
        html: `
          <p>UTRZONE iki ayrı katmanda yönetilir: hızlı arama, kategori filtreleme ve akıcı kart arayüzü sağlayan <strong>React + Vite</strong> ön yüzü ile üyelik, topluluk akışları, Resend tabanlı işlemsel e-postalar ve SQL şema göçlerini yürüten <strong>Express + Neon PostgreSQL</strong> arka ucu. Medya varlıklarının optimize WebP formatında ayrı tutulması sayfa açılış süresini korur.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Bir oyun yaması kurmadan önce nelere dikkat edilmelidir?',
        a: 'Yamanın oyunun güncel sürümüyle (Steam/Epic sürüm numarası) uyumlu olduğunu doğrulamak ve değiştirilecek oyun dosyalarının yedeğini almak olası çakışmaları önler.',
      },
    ],
  },

  {
    slug: 'haber-oklch-ve-koyu-tema-tasarimi',
    file: 'haber-oklch-ve-koyu-tema-tasarimi.html',
    kind: 'Tasarım Rehberi',
    category: 'Tasarım & Web',
    projectSlug: 'copyhex',
    date: '2026-11-20',
    dateDisplay: '20 Kasım 2026',
    readTime: '8 dk okuma',
    title: 'Koyu Tema Neden Sadece Renkleri Tersine Çevirmek Değildir? Kontrast, Yüzey Katmanları ve Göz Konforu',
    shortDesc:
      'Saf siyah (#000) üzerine saf beyaz (#FFF) neden gözü yorar? Editoryal açık/koyu tema çifti kurarken yüzey derinliği, doygunluk azaltma ve WCAG okunabilirlik ilkeleri.',
    image: 'assets/images/projects/copyhex.webp',
    tags: ['Koyu Tema', 'UI Tasarım', 'WCAG', 'CopyHex', 'Renk Teorisi'],
    sections: [
      {
        id: 'saf-siyah-tuzagi',
        heading: 'Saf siyah + saf beyaz ve mor neon klişelerinden kaçınmak',
        html: `
          <p>İyi bir koyu tema oluşturmak için beyazı siyaha, siyahı beyaza çevirmek yeterli değildir. <code>#000000</code> üzerine <code>#FFFFFF</code> metin, özellikle astigmatizması olan okuyucularda harflerin etrafında hale (halation) etkisi yaratarak uzun okumayı zorlaştırır. Benzer şekilde koyu zemin üzerinde aşırı doygun mor veya neon gradyanlar kullanmak siteyi özgün bir yayın yerine birbirinin kopyası şablonlara benzetir.</p>
        `,
      },
      {
        id: 'yuzey-hiyerarsisi',
        heading: 'Yüzey derinliği ve kontrollü vurgu rengi',
        html: `
          <p><strong>haking.tr</strong>’nin kendi yeni koyu temasında kullandığımız gibi, derin sıcak obsidyen (<code>#111315</code>), yükseltilmiş grafit kart yüzeyi (<code>#191C1F</code>), ince üst kenar parıltısı ve yumuşatılmış krem mürekkep (<code>#EFECE4</code>) göz yorgunluğunu azaltırken yüksek kontrastı korur. Vurgu renklerinde (kiremit/bakır ve çam/yeşim) açık temadaki tonun açıklığı koyu temada OKLCH ekseninde dengeli biçimde yukarı çekilerek okunabilirlik korunur.</p>
          <p>Kendi projenizde açık ve koyu anlamsal çiftleri test etmek için <a href="https://copyhex.haking.tr/" target="_blank" rel="noopener noreferrer">CopyHex</a> stüdyosundan yararlanabilirsiniz.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Açık tema mı yoksa koyu tema mı varsayılan olmalıdır?',
        a: 'En iyi yaklaşım, kullanıcının işletim sistemi tercihini (prefers-color-scheme) ilk ziyarette saygıyla algılamak ve tek tıkla değiştirilebilen kalıcı bir tema anahtarı sunmaktır.',
      },
    ],
  },

  {
    slug: 'haber-gercek-zamanli-web-websocket-sse',
    file: 'haber-gercek-zamanli-web-websocket-sse.html',
    kind: 'Mimari Karşılaştırma',
    category: 'Eğitim & Topluluk',
    projectSlug: 'haking-chat',
    date: '2026-11-19',
    dateDisplay: '19 Kasım 2026',
    readTime: '8 dk okuma',
    title: 'SSE, WebSocket ve Uzun Yoklama: Web Projeniz İçin Doğru Gerçek Zamanlı Protokolü Seçme',
    shortDesc:
      'HaKING AI’da neden Server-Sent Events (SSE), Haking Chat’te ise neden Socket.IO (WebSocket) tercih ettim? İki gerçek proje üzerinden teknik karşılaştırma.',
    image: 'assets/images/projects/haking-chat.webp',
    tags: ['WebSocket', 'SSE', 'Socket.IO', 'Mimari', 'Haking Chat'],
    sections: [
      {
        id: 'protokol-tablosu',
        heading: 'Her gerçek zamanlı özellik WebSocket gerektirmez',
        html: `
          <div class="table-scroll">
            <table>
              <thead>
                <tr><th>Ölçüt</th><th>SSE (Server-Sent Events)</th><th>WebSocket / Socket.IO</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>İletişim Yönü</strong></td><td>Sunucudan istemciye tek yönlü akış</td><td>Çift yönlü tam eşzamanlı (full-duplex)</td></tr>
                <tr><td><strong>Protokol</strong></td><td>Standart HTTP/1.1 &amp; HTTP/2</td><td>HTTP Upgrade → kalıcı WS soketi</td></tr>
                <tr><td><strong>İdeal Senaryo</strong></td><td>AI metin akışı, canlı bildirim, borsa/fiyat yayını</td><td>Çok oyunculu oyunlar, anlık sohbet odası, ortak çizim</td></tr>
                <tr><td><strong>HaKING Örneği</strong></td><td><a href="proje-haking-ai.html">HaKING AI</a> (FastAPI akışlı sohbet)</td><td><a href="proje-haking-chat.html">Haking Chat</a> (Okey/Tavla 3D + Sesli Oda)</td></tr>
              </tbody>
            </table>
          </div>
          <p>Doğru protokol seçimi sunucu maliyetini ve hata ayıklama karmaşıklığını yarı yarıya azaltır. Sadece sunucudan metin akıtacağınız bir AI arayüzüne tam çift yönlü soket kurmak gereksiz durum yükü getirir; öte yandan 4 kişilik 101 Okey masasında her oyuncunun saniyelik hamlelerini senkronize etmek için WebSocket/Socket.IO vazgeçilmezdir.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Mobil ağ değişiminde (Wi-Fi → 4G) hangisi daha kolay toparlanır?',
        a: 'SSE tarayıcının yerleşik EventSource mekanizmasıyla otomatik yeniden bağlanır; Socket.IO ise yerleşik heartbeat, üstel geri çekilme (exponential backoff) ve oda yeniden katılım kancaları sunar.',
      },
    ],
  },

  {
    slug: 'haber-statik-site-uretimi-ve-teknik-seo',
    file: 'haber-statik-site-uretimi-ve-teknik-seo.html',
    kind: 'SEO & GEO Rehberi',
    category: 'Tasarım & Web',
    projectSlug: 'copyhex',
    date: '2026-11-27',
    dateDisplay: '27 Kasım 2026',
    readTime: '9 dk okuma',
    title: 'Çoklu Arama Motoru ve AI Arama (GEO) İçin Teknik SEO: JSON-LD, Sitemap, RSS ve llms.txt Rehberi',
    shortDesc:
      'Yalnızca Google’da değil Bing, DuckDuckGo, Yandex ve ChatGPT/Perplexity/Gemini gibi yapay zekâ aramalarında da görünür olmak için modern statik sitelerde uygulanması gereken eksiksiz kontrol listesi.',
    image: 'assets/images/brand/hero-studio.webp',
    tags: ['Teknik SEO', 'GEO', 'JSON-LD', 'llms.txt', 'Sitemap'],
    sections: [
      {
        id: 'coklu-motor',
        heading: 'Google dışında Bing, DuckDuckGo, Yandex ve AI arama motorları nasıl çalışır?',
        html: `
          <p>Birçok geliştirici yalnızca Google Search Console’a odaklanır; oysa <strong>Bing Webmaster Tools</strong> hem Bing’i hem de <strong>DuckDuckGo</strong> ve Yahoo organik sonuçlarını besler. <strong>Yandex Webmaster</strong> ise Türkiye ve Avrasya bölgesinde belirgin trafik payına sahiptir. Buna ek olarak 2026’da kullanıcıların ciddi bir kısmı sorularını doğrudan ChatGPT, Perplexity, Claude ve Gemini üzerinden aramaktadır.</p>
          <ul>
            <li><strong>Ön Derlenmiş Statik HTML (SSG):</strong> İkincil arama botları ve AI tarayıcıları ağır istemci JavaScript’ini her zaman yürütmez. Ana metnin doğrudan HTML içinde sunulması tüm platformlarda tam indekslenme garantisi verir.</li>
            <li><strong>Zengin JSON-LD Şemaları:</strong> <code>WebSite</code>, <code>Person</code> (<code>sameAs</code> sosyal kimlik bağlantılarıyla), <code>SoftwareApplication</code>, <code>TechArticle</code>, <code>FAQPage</code> ve <code>BreadcrumbList</code> tüm motorların ortak dilidir.</li>
            <li><strong><code>llms.txt</code> ve <code>llms-full.txt</code>:</strong> Kök dizine yerleştirilen sade Markdown dizinleri, yapay zekâ arama ajanlarının sitenizdeki en yetkin sayfaları ve teknik özetleri tek istekte doğru alıntılamasını sağlar.</li>
            <li><strong>RSS 2.0 (<code>rss.xml</code>) ve Görsel Sitemap:</strong> İçerik toplayıcıları, haber okuyucular ve arama motorları yeni yazıları gecikmeden yakalar.</li>
          </ul>
        `,
      },
      {
        id: 'adsense-ve-icerik',
        heading: 'AdSense ve arama kalitesinde ortak belirleyici: ince içerikten kaçınmak',
        html: `
          <p>Hem arama motorları hem Google AdSense inceleme sistemleri, yalnızca dış link kartlarından oluşan “köprü sayfaları” düşük değerli içerik olarak işaretler. Her proje sayfasının gerçek mimari açıklama, kullanım sınırları, SSS ve ilgili derin rehberlerle desteklenmesi; ayrıca gizlilik, çerez, kullanım koşulları, yazar biyografisi ve yayın ilkelerinin şeffaf biçimde sunulması uzun vadeli güvenilirliğin temelidir.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'robots.txt dosyasında AI botlarını engellemek doğru mu?',
        a: 'Açık bilgi ve yazılım yayını yapan bir portfolyo/blog için AI arama botlarını (OAI-SearchBot, PerplexityBot, ClaudeBot vb.) engellemek, yapay zekâ yanıtlarında kaynak gösterilme ve marka bilinirliği fırsatını azaltır.',
      },
    ],
  },

  {
    slug: 'haber-github-actions-otomasyon-rehberi',
    file: 'haber-github-actions-otomasyon-rehberi.html',
    kind: 'Otomasyon Rehberi',
    category: 'CS2 Ekonomi & Oyun',
    projectSlug: 'haking-vault',
    date: '2026-11-18',
    dateDisplay: '18 Kasım 2026',
    readTime: '8 dk okuma',
    title: 'GitHub Actions ile Sıfır Sunuculu Veri Otomasyonu: Katalog Güncelleme, Steam Senkronizasyonu ve CI Güvenliği',
    shortDesc:
      'HaKING 3D Vault, CSELL, CSNAME ve Haking Chat depolarında zamanlanmış JSON güncelleme akışları nasıl çalışır? Zaman aşımı (timeout) ve eşzamanlılık (concurrency) korumaları.',
    image: 'assets/images/projects/haking-vault.webp',
    tags: ['GitHub Actions', 'CI/CD', 'Otomasyon', 'Steam API', 'Güvenlik'],
    sections: [
      {
        id: 'statik-veri-senkronu',
        heading: 'API anahtarını gizleyip veriyi statik JSON olarak yayınlamak',
        html: `
          <p>Bir web sitesinde güncel Steam kütüphane istatistiklerini (<a href="proje-haking-vault.html">HaKING 3D Vault</a>) veya güncel CS2 eşya kataloglarını (<a href="proje-csell.html">CSELL</a>, <a href="proje-csname.html">CSNAME</a>) göstermek için 7/24 çalışan ücretli bir backend kurmak şart değildir. GitHub Actions üzerinde zamanlanmış (<code>cron</code>) bir iş akışı veriyi çeker, doğrulama şemasından geçirir ve yalnızca gerçek değişiklik varsa depodaki JSON dosyasını günceller.</p>
        `,
      },
      {
        id: 'ci-kota-korumasi',
        heading: 'CI dakikasını boşa harcamayan 3 kritik iş akışı kuralı',
        html: `
          <p>Haking Chat arka ucu v2.2.1 güncellemesinde de uyguladığımız gibi her CI dosyasında şu üç koruma mutlaka bulunmalıdır:</p>
          <div class="code-block">
            <div class="code-head"><span>Güvenli GitHub Actions iş akışı korumaları (.github/workflows/ci.yml)</span><button type="button" class="copy-code-btn" data-copy-code>Kopyala</button></div>
            <pre><code>on:
  push:
    branches: [main]
    paths-ignore: ['**/*.md', 'LICENSE']
concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 5</code></pre>
          </div>
          <p><code>timeout-minutes: 5</code> takılı kalan bir testin 6 saat boyunca dakika yakmasını engeller; <code>cancel-in-progress</code> aynı dala arka arkaya push yapıldığında eski çalıştırmayı anında iptal eder; <code>paths-ignore</code> ise yalnızca dokümantasyon değiştiğinde gereksiz test çalıştırılmasını önler.</p>
        `,
      },
    ],
    faqs: [
      {
        q: 'Zamanlanmış GitHub Actions iş akışı değişiklik yoksa boş commit atar mı?',
        a: 'Hayır; commit adımından önce git diff --quiet kontrolü yapılarak yalnızca veri gerçekten değiştiğinde yeni commit oluşturulur.',
      },
    ],
  },
];
