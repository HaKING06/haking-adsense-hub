export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'Tümü' },
  { id: 'Masaüstü & Sistem', label: 'Masaüstü & Sistem' },
  { id: 'Yapay Zekâ', label: 'Yapay Zekâ' },
  { id: 'Tasarım & Web', label: 'Tasarım & Web' },
  { id: 'CS2 Ekonomi & Oyun', label: 'CS2 & Oyun' },
  { id: 'Tarayıcı Eklentileri', label: 'Eklentiler' },
  { id: 'Eğitim & Topluluk', label: 'Eğitim & Topluluk' },
];

export const PROJECT_LEVELS = [
  { id: 'all', label: 'Tüm Seviyeler' },
  { id: 'ileri', label: 'İleri / Mimari' },
  { id: 'orta-ileri', label: 'Orta-İleri / Üretim' },
];

export const PROJECTS = [
  {
    slug: 'ritavo',
    page: 'proje-ritavo.html',
    name: 'Ritavo',
    version: 'v1.4.0 · Web v1.6.0',
    updated: '2027-01-01',
    status: 'Yeni · Windows x64 + Web',
    featured: true,
    category: 'Masaüstü & Sistem',
    level: 'İleri Seviye · Native C++20/Win32 & Cloudflare D1',
    levelCode: 'ileri',
    repoName: 'ritavo',
    repoUrl: 'https://github.com/HaKING06/ritavo',
    liveUrl: 'https://ritavo.haking.tr/tr/',
    secondaryLiveUrl: 'https://github.com/HaKING06/ritavo/releases/latest',
    secondaryLiveLabel: 'Windows EXE İndir (473 KB)',
    image: 'assets/images/projects/ritavo.webp',
    imageAlt: 'Ritavo v1.4.0 473 KB taşınabilir C++20 Win32 Windows otomatik tıklayıcı ve fare makro kaydedici Türkçe arayüz afişi',
    language: 'C++20 / Win32 / Cloudflare D1',
    license: 'MIT',
    stack: ['C++20 & Win32 / GDI+', '473 KB Static-CRT EXE', 'Cloudflare Workers + D1', 'Per-Response CSP Nonce', 'GSAP + View Transitions', 'GitHub Provenance & SHA-256'],
    metrics: ['473 KB Tek Taşınabilir EXE', '1 ms–60 sn · 256 Sabit Nokta', 'F7 Makro · Sıfır Tuş Kaydı · 0 Telemetri'],
    useCase:
      'Windows 10/11 üzerinde kurulum, reklam veya yüzlerce megabaytlık çalışma zamanı olmadan 1 ms–60 sn aralıklı otomatik tıklama, 256 sabit ekran koordinatı döngüsü ve F7 fare hareketi/sürükleme/kaydırma makro kaydı yürütmek.',
    audience: 'Windows masaüstü verimlilik kullanıcıları, QA/arayüz testi yapan geliştiriciler, oyun/otomasyon rutinlerini hafif ve denetlenebilir açık kaynak araçla yönetmek isteyenler.',
    tagline:
      '473 KB taşınabilir C++20 / Win32 Windows otomatik tıklayıcı (1 ms–60 sn, 256 nokta) ve F7 fare makro kaydedici + 3D mekanik tuşlu, Cloudflare D1 sayaçlı çift dilli (EN/TR) web platformu.',
    summary:
      'Ritavo (ritavo.haking.tr · Binary v1.4.0 · Web v1.6.0); reklam yazılımlı yükleyicilere ve ücretli duvarlara alternatif olarak doğrudan C++20, Win32 ve GDI+ ile tek bir 473 KB taşınabilir Windows x64 çalıştırılabilir dosyası hâlinde üretilen açık kaynak otomatik tıklayıcı ve fare makro kaydedicisidir. %100 çevrimdışı çalışır, sıfır tuş vuruşu kaydeder, imzalı GitHub build provenance + SHA256SUMS.txt ile doğrulanır ve 3D mekanik 4-tuşlu (ESC/F7/F8/F9) GSAP + View Transitions + Cloudflare D1 tabanlı çift dilli web sitesiyle sunulur.',
    whatsNew: [
      'Web v1.6.0 (1 Ocak 2027): Etkileşimli 3D mekanik 4-tuşlu kısayol destesi (ESC, F7, F8, F9), yerel GSAP + ScrollTrigger, View Transitions API dairesel tema geçişi, Web Animations API SSS akordeonları, yerel JetBrains Mono + Manrope fontları ve sadeleştirilmiş canlı D1 etkileşim sayacı (703+ etkileşim) yayımlandı.',
      'Web v1.5.0 & v1.4.1 (31 Aralık 2026 – 1 Ocak 2027): Adaptive Koyu/Açık gerçek uygulama galerisi, 3 bölümlü kaydırmalı etkileşimli sandbox demosu, 6 çift dilli (EN/TR) teknik rehber, Cloudflare D1 atomik indirme sayacı ve her HTML yanıtı için benzersiz CSP nonce güvenliği eklendi.',
      'Windows Binary v1.4.0 & v1.3.1 (31 Aralık 2026): 473 KB static-CRT Windows x64 taşınabilir EXE, imzalı GitHub build provenance & SHA256SUMS.txt doğrulaması, derleyici sertleştirmesi (compiler hardening), ekran dışı monitör doğrulaması ve kendi penceresine tıklama koruması (self-click guard).',
    ],
    relatedArticles: ['haber-ocak-2027-ritavo-cs2studio-v020-tuval-v21-spread-v14.html', 'haber-cloudflare-workers-edge-mimarisi.html'],
    highlights: [
      '473 KB Sıfır Bağımlılık C++20 / Win32 İkili Dosyası: Kurulum yok, arka plan servisi yok, başlangıç girdisi yok, telemetri veya reklam yok; %100 çevrimdışı çalışır.',
      'Hassas Otomatik Tıklayıcı & 256 Sabit Nokta: 1 ms – 60.000 ms aralık, Sol/Sağ/Orta tuş, Tek/Çift/Üçlü tıklama, 1–999.999 veya sürekli tekrar, F8 ile 256 sabit ekran noktası yakalama.',
      'Güvenli Fare Makro Kaydedici (F7): ≥8 ms örnekleme ile imleç hareketi, tıklama, sürükleme ve dikey/yatay kaydırma (maks. 15 dk / 150.000 olay); kesinlikle sıfır klavye tuş kaydı.',
      'Oynatma Kontrolü & Güvenlik: 0,25×–4× hız çarpanı, döngü/başlangıç/süre sınırları, özelleştirilebilir F9 başlat/durdur, basılı fare tuşlarını serbest bırakan anlık Esc acil durdurma ve taşınabilir .ritavo profilleri.',
    ],
    architecture: [
      {
        title: 'Tek Kaynak C++20 / Win32 / GDI+ & Static-CRT Derleme',
        body: 'Harici framework veya yüzlerce megabaytlık Electron/WebView2 çalışma zamanı yerine doğrudan Win32 API ve GDI+ üzerine kuruludur. Static-CRT derlemesiyle ek DLL veya .NET kurulumu gerektirmeden 473 KB’lık tek dosya olarak her Windows 10/11 x64 cihazda anında açılır; tüm etiketli sürümler GitHub build provenance ve SHA256SUMS.txt ile doğrulanır.',
      },
      {
        title: 'Cloudflare Workers + D1 SQLite & Per-Response CSP Nonce Web Platformu',
        body: 'ritavo.haking.tr sitesi önceden derlenmiş çift dilli (EN/TR) statik HTML + 6 teknik rehber sunar; Cloudflare Worker her yanıtta benzersiz kriptografik CSP nonce enjekte eder ve gizlilik odaklı Cloudflare D1 veritabanıyla (/api/stats, /api/download) canlı etkileşim sayacını izler.',
      },
    ],
    limitations:
      'Ritavo yalnızca Windows 10/11 x64 için geliştirilmiş yerel bir Win32 uygulamasıdır. Rekabetçi çok oyunculu oyunlarda anti-cheat kurallarına aykırı amaçlarla kullanılmamalıdır; yazılım genel otomasyon, erişilebilirlik ve masaüstü verimliliği için açık kaynak MIT lisansıyla sunulur.',
    faqs: [
      {
        q: 'Ritavo gerçekten 473 KB mı ve herhangi bir kurulum gerektiriyor mu?',
        a: 'Evet. C++20, Win32 ve GDI+ ile static-CRT olarak derlendiği için 473 KB’lık tek taşınabilir Ritavo.exe dosyasıdır; kurulum, arka plan servisi veya internet bağlantısı gerektirmez.',
      },
      {
        q: 'Fare makro kaydedici klavye tuşlarımı veya şifrelerimi kaydeder mi?',
        a: 'Hayır. main.cpp kaynak kodunda açıkça doğrulanabileceği gibi yalnızca fare hareketi, tıklama, sürükleme ve kaydırma olayları kaydedilir; sıfır tuş vuruşu (zero keystroke logging) ilkesi uygulanır.',
      },
    ],
  },
  {
    slug: 'to-converter',
    page: 'proje-to.html',
    name: 'TO by HaKING',
    version: 'v0.6.1',
    updated: '2026-12-12',
    status: 'Aktif · Canlı Servis',
    featured: true,
    category: 'Yapay Zekâ',
    level: 'İleri Seviye · ONNX Web Worker, Astro 5 & Edge',
    levelCode: 'ileri',
    repoName: 'TO',
    repoUrl: 'https://github.com/HaKING06/TO',
    liveUrl: 'https://to.haking.tr/tr/',
    secondaryLiveUrl: 'https://to.haking.tr/tr/arka-plan-kaldir/',
    secondaryLiveLabel: 'AI Arka Plan Kaldır',
    image: 'assets/images/projects/to-universal.webp',
    imageAlt: 'TO by HaKING v0.6.1 evrensel dosya dönüştürme platformu, MODNet FP16 ONNX yapay zekâ arka plan kaldırma ve tarayıcı PDF stüdyosu',
    language: 'TypeScript / Astro 5 / Python',
    license: 'MIT',
    stack: ['Astro 5 + TypeScript', 'ONNX Web Worker (MODNet FP16)', 'U²-Net Lite + Mask Brush', 'PDF-Lib & PDF.js', 'Cloudflare Workers', 'LibreOffice / FFmpeg Worker'],
    metrics: ['v0.6.1 · 74 Doğrulanmış Araç', '52 Cihaz İçi + 22 HTTPS İşçi', 'MODNet FP16 · Reklamsız & Üyeliksiz'],
    useCase:
      'PDF, Office (Word/Excel/PowerPoint), görsel (AVIF/WebP/PNG/SVG/TIFF/ICO), tablo/veri (XLSX/ODS/CSV/JSON/YAML/XML), arşiv (ZIP/TAR.GZ), ses/video (MP3/FLAC/MP4/WebM/GIF) ve EPUB dosyalarını reklamsız dönüştürmek; cihaz içi MODNet FP16 ONNX yapay zekâ ile arka plan silmek ve sıfırdan Türkçe PDF oluşturmak.',
    audience: 'Tasarımcılar, öğrenciler, ofis ve içerik üreticileri, gizliliğe önem veren (dosyasını buluta yüklemek istemeyen) tüm masaüstü ve mobil kullanıcılar.',
    tagline:
      '6 format ailesinde 74 doğrulanmış araç (52 cihaz içi + 22 HTTPS işçi), Web Worker MODNet FP16 yapay zekâ arka plan kaldırma + fırça editörü ve sıfırdan görsel PDF stüdyosu.',
    summary:
      'TO by HaKING (to.haking.tr, v0.6.1); Apple/Linear esintili sakin arayüzüyle 6 dosya ailesinde 74 doğrulanmış dönüştürme yönünü tek çatı altında sunan çift dilli (EN/TR) evrensel dosya dönüştürme ve görsel PDF oluşturma platformudur. 52 araç sıfır yüklemeyle %100 tarayıcı içinde çalışır; fotoğraf arka plan kaldırma aracı özel Web Worker üzerinde çalışan MODNet FP16 & U²-Net Lite ONNX modelleri, kenar renk arındırma ve yakınlaştırılabilir Geri Getir/Sil fırça maske editörüyle gerçek şeffaf PNG üretir.',
    whatsNew: [
      'v0.6.1 (12 Aralık 2026): 390px ve 768px mobil dokunmatik hedefleri 40–44px standardına çıkarıldı; maske fırça editöründe lostpointercapture güvenliği ve hızlı PNG indirme senkronizasyonu (waitForPendingExport) eklendi.',
      'v0.6.0 Web Worker ONNX & Erken Uyandırma: MODNet FP16 & U²-Net Lite çıkarımı ayrı Web Worker’a taşındı — 12 MP mobil portrede ana iş parçacığı donması %93,8 azaldı (3.638 ms → 225 ms), iptal tepkisi 54 ms’ye, JS bellek tüketimi %56,4 düşürüldü; ilk boyamada erken Render /converter/health uyandırma eklendi.',
      'v0.5.0 MODNet FP16 & Fırça Maske Editörü: İnce saç/sakal kenarlarını koruyan 12.38 MiB Apache-2.0 MODNet FP16 modeli, kenar hale temizleyici (edge color decontamination) ve 50%–600% yakınlaştırmalı Geri Getir/Sil fırçası eklendi.',
      'v0.3–v0.4 Evrensel Dönüştürücü, PDF Stüdyosu & 8 Nano Banana Afişi: 74 doğrulanmış yön, Ctrl+V doğrudan ekran görüntüsü/dosya yapıştırma, çift dilli akıllı başlık araması, sıfırdan Türkçe Unicode PDF oluşturucu ve 8 özel EN/TR stüdyo afişi yayımlandı.',
    ],
    relatedArticles: ['haber-to-evrensel-donusturme-ve-aralik-guncellemesi.html', 'haber-tuval-sifir-bulut-web-studyosu.html', 'haber-cloudflare-workers-edge-mimarisi.html'],
    highlights: [
      '74 Doğrulanmış Format Yönü: 26 PDF/Belge, 17 Görsel, 12 Tablo/Veri, 4 Arşiv, 12 Ses/Video ve 3 E-Kitap aracı — sihirli bayt (magic-byte) tanıma, çoklu dosya kuyruğu ve toplu ZIP indirme.',
      'Cihaz İçi MODNet FP16 + U²-Net Lite ONNX AI: Dosyanız cihazınızdan hiç çıkmadan saç ve yaka kenarlarını koruyan şeffaf PNG kesimi + 25 adımlı Geri Al/Yinele destekli canlı fırça maske düzenleyici.',
      'Sıfırdan Görsel PDF Stüdyosu (/tr/pdf-olustur/): A4/Letter, dikey/yatay düzen, başlık/liste/görsel/sayfa sonu blokları, sürükle-bırak sıralama, canlı çok sayfalı önizleme ve gömülü Türkçe LiberationSans yazı tipi.',
      'Sıfır Reklam, Sıfır Takip & Tam Şeffaflık: 52 araç tamamen tarayıcıda çalışır; LibreOffice/FFmpeg gerektiren 22 araç aynı alan adı (/converter/) proxy’si üzerinden geçici bellekte işlenip anında silinir.',
    ],
    architecture: [
      {
        title: 'Hibrit Yerel-Öncelikli + Web Worker ONNX Mimarisi',
        body: 'Astro 5 ile üretilen statik arayüz ilk açılışta ağır kütüphane yüklemez (yalnızca ~28 kB gzip); kullanıcı aracı açtığında PDF-Lib, ExcelJS, fflate, gifenc veya onnxruntime-web/wasm ilgili Web Worker içinde tembel (lazy) olarak başlatılır.',
      },
      {
        title: 'Aynı Kaynaklı /converter/ Proxy ve Erken Uyandırma (v0.6.0)',
        body: 'Office ve ağır ses/video dönüşümleri için Docker tabanlı LibreOffice + FFmpeg Python worker’ı Cloudflare Worker üzerinden aynı kök alan adıyla (/converter/) vekillenir; tek uçuşlu (single-flight) erken sağlık kontrolü soğuk başlangıç beklemesini görünmez kılar.',
      },
    ],
    limitations:
      'HEIC/HEIF (patent/LGPL kısıtları), 7z, taranmış PDF OCR ve eski .doc/.xls/.ppt biçimleri şeffaf biçimde kapsam dışıdır. Sunucu tabanlı 22 araç 25 MB dosya, 50 PDF sayfası ve 180 sn medya sınırına tabidir.',
    faqs: [
      {
        q: 'TO by HaKING ile arka plan silerken fotoğraflarım sunucuya yükleniyor mu?',
        a: 'Hayır. Arka Plan Kaldır aracı MODNet FP16 ve U²-Net Lite ONNX modellerini doğrudan tarayıcınızın Web Worker + WebAssembly katmanında çalıştırır; fotoğraflarınız cihazınızdan hiç çıkmaz.',
      },
      {
        q: 'TO tamamen ücretsiz ve reklamsız mı?',
        a: 'Evet. 74 dönüştürme aracının tamamı, sıfırdan PDF oluşturucu ve yapay zekâ arka plan kaldırma özelliği üyelik, filigran veya reklam olmadan ücretsiz sunulur.',
      },
    ],
  },
  {
    slug: 'haking-ai',
    page: 'proje-haking-ai.html',
    name: 'HaKING AI',
    version: 'v1.23.2',
    updated: '2026-12-02',
    status: 'Aktif · Canlı Servis',
    featured: true,
    category: 'Yapay Zekâ',
    level: 'İleri Seviye · Full-Stack & Çoklu LLM Yönlendirme',
    levelCode: 'ileri',
    repoName: 'haking-asistan-frontend',
    repoUrl: 'https://github.com/HaKING06/haking-asistan-frontend',
    backendRepoName: 'haking-asistan-backend',
    backendRepoUrl: 'https://github.com/HaKING06/haking-asistan-backend',
    liveUrl: 'https://ai.haking.tr/',
    secondaryLiveUrl: 'https://ai.haking.tr/?mode=prompt',
    secondaryLiveLabel: 'Prompt Modunu Aç',
    image: 'assets/images/projects/haking-ai.webp',
    imageAlt: 'HaKING AI v1.23.2 Gemini 3.8 Flash ve Groq GPT-OSS-120B destekli Türkçe yazılım asistanı, Prompt Modu ve Çılgın Mod',
    language: 'JavaScript / Python',
    license: 'MIT',
    stack: ['FastAPI v1.23', 'Gemini 3.8 / 3.6 Flash', 'Groq GPT-OSS-120B & Qwen 3.8', 'SSE Akışı', 'Cloudflare Workers', 'Neon PostgreSQL', 'Tavily Araştırma'],
    metrics: ['Frontend v1.23.2 · Backend v1.23.0', 'Gemini 3.8 Flash · GPT-OSS-120B · Qwen 3.8', '3 Çalışma Modu (Normal · Prompt · Çılgın)'],
    useCase:
      'Yazılım geliştirme, kod inceleme, hata ayıklama, AI kodlama agentları (Codex, Cursor, Claude Code, Gemini / Nano Banana) için denetlenmiş teknik prompt üretme ve yeni projeler için resmî doküman destekli mimari planlama.',
    audience: 'Yazılım geliştiriciler, bilgisayar mühendisliği / programcılığı öğrencileri, bağımsız ürün kurucuları ve AI agent kullanan ekipler.',
    tagline:
      'Gemini 3.8 Flash, Groq GPT-OSS-120B ve Qwen 3.8 yönlendirmeli SSE Türkçe yazılım asistanı; AI uygulamalarını tanıyan Prompt Modu ve resmî kaynaklı Çılgın Mod.',
    summary:
      'HaKING AI (v1.23.2); kod yazma, dosya analizi, hata ayıklama ve yapay zekâ agentları için kusursuz görev promptu üretme akışlarını birleştiren tam yığın (full-stack) Türkçe yazılım asistanıdır. Cloudflare Workers üzerinde sıfır framework yüküyle sunulan ön yüz, Python/FastAPI (v1.23.0) backend üzerinden Gemini 3.8 Flash / 3.6 Flash / 3.5 Flash-Lite ve Groq (openai/gpt-oss-120b, gpt-oss-20b, qwen/qwen3.8-27b) modelleri arasında otomatik yedekli yönlendirme yapar; Neon PostgreSQL kredi defteri ve Tavily resmî doküman aramasıyla kararlı üretim deneyimi sunar.',
    whatsNew: [
      'v1.23.2 & v1.23.0 (Aralık 2026): Prompt Modu artık AI uygulamalarını otomatik tanıyor ve çıktı türüne göre üretim + denetim talimatlarını uyarlıyor.',
      'Akıllı Çılgın Mod Yönlendirmesi: Açık bilgi sorularını gereksiz planlama beklemeden doğrudan yanıtlar; yeni proje taleplerinde yapılandırılmış görev doğrulaması ve yedek planlayıcı devri uygular.',
      'Resmî Doküman Taraması (v1.21.0): Normal ve Çılgın Mod, güncel teknik sorularda desteklenen resmî kaynakları tarayarak yanıt altına kaynakçasıyla ekler.',
      'Onaylı Karar Belleği & Birleşik Gezinme: Onaylanan proje kararları tarayıcıda saklanıp sonraki oturumda taslağa çağrılabilir; giriş ekranı ve tanıtım sayfaları tek modern Studio çubuğunda birleştirildi.',
    ],
    relatedArticles: ['haking-ai-prompt-modu.html', 'haber-yapay-zeka-agent-kodlama-2026.html', 'makale-1.html', 'rehber-ai-gecikmesi.html'],
    highlights: [
      'Prompt Modu: Ücretsiz keşif sohbetiyle görev kartı (prompt_state) çıkarır, 7+ teslimat türüne (kod, sunum, video, görsel, yazı, araştırma, veri) göre denetlenmiş agent promptu üretir (5 kredi).',
      'Çılgın Mod: Yeni proje isteklerinde Tavily web araştırması + yapılandırılmış mimari brief ile çok dosyalı, yalıtılmış HTML önizlemeli veya ZIP indirilebilir teslimatlar hazırlar (10 kredi).',
      'Güvenlik & Kimlik: Google ile giriş + Gmail/şifre doğrulama, Cloudflare Turnstile koruması, Neon PostgreSQL şema göç defteri ve sıfır istemci API anahtarı sızıntısı.',
      'Kısmi Yanıt Kurtarma: Sağlayıcı kesintisinde yedek modele sıfırdan değil kaldığı çıktıdan devam ettirir; yanıt hiç başlamazsa kullanılan krediyi otomatik iade eder.',
    ],
    architecture: [
      {
        title: 'İstemci ve Servis Sınırı',
        body: 'Ön yüz saf HTML, CSS ve modüler JavaScript ile Cloudflare Workers üzerinden sunulur; hiçbir yapay zekâ veya veritabanı anahtarı istemciye taşınmaz. Tüm kimlik doğrulama, sistem talimatları, kredi düşümü ve akış kontrolü Python 3.12 / FastAPI backend üzerinde yürütülür.',
      },
      {
        title: 'Prompt Karar Belleği ve Çoklu Planlayıcı Doğrulaması',
        body: 'Prompt Modundaki görev kartı (prompt_state), devredilen kararları ve alan adı/dağıtım kısıtlarını normal sohbetten yalıtır. v1.20–v1.23 ile Çılgın Mod görev tanımını şema düzeyinde doğrular ve geçersiz plan çıktısında otomatik olarak sıradaki planlayıcı modele geçer.',
      },
      {
        title: 'Şeffaf Kredi Muhasebesi ve Yerel Gizlilik',
        body: 'Kredi bakiyesi ve 30 günlük paket lotları Neon PostgreSQL veritabanında tutulur; sohbet metinleri sunucu veritabanında arşivlenmez, kullanıcının tarayıcısında hesap bazlı saklanır.',
      },
    ],
    limitations:
      'HaKING AI yalnızca 18 yaş ve üzeri kullanıcılar içindir. SSE yanıtları Vercel serverless süre limitlerine (maks. 300 sn) ve sağlayıcı kotalarına tabidir; üretilen kodlar üretim ortamına alınmadan önce yerel testten geçirilmeli, parola veya gizli anahtar paylaşılmamalıdır.',
    faqs: [
      {
        q: 'HaKING AI v1.23.2 ile neler değişti?',
        a: 'Prompt Modu AI uygulama türlerini tanıyacak şekilde güçlendirildi, Çılgın Mod açık bilgi sorularını doğrudan yanıtlayıp proje taleplerinde yapılandırılmış planlayıcıya geçer hale geldi ve Normal/Çılgın modlara resmî teknik doküman araması eklendi.',
      },
      {
        q: 'Yüklediğim kod dosyaları sunucuda saklanıyor mu?',
        a: 'Hayır. En fazla 64 KiB boyutundaki izinli metin/kod dosyaları tarayıcıda okunur, sunucuda çalıştırılmaz ve veritabanına kalıcı olarak kaydedilmez; yalnızca o anki yanıt için seçilen AI sağlayıcısına iletilir.',
      },
    ],
  },
  {
    slug: 'tuval-web',
    page: 'proje-tuval.html',
    name: 'TUVAL (Web Studio)',
    version: 'v21.0',
    updated: '2026-12-21',
    status: 'Güncel · Canlı Servis',
    featured: true,
    category: 'Tasarım & Web',
    level: 'İleri Seviye · 102 Blok, 21 Düzenleyici & Edge SQLite',
    levelCode: 'ileri',
    repoName: 'WEB',
    repoUrl: 'https://github.com/HaKING06/WEB',
    liveUrl: 'https://web.haking.tr/',
    secondaryLiveUrl: 'https://web.haking.tr/sablonlar.html',
    secondaryLiveLabel: '36 Şablonu Gör',
    image: 'assets/images/projects/tuval-web.webp',
    imageAlt: 'TUVAL v21.0 102 profesyonel blok, 21 bileşene özel akıllı düzenleyici, Framer düzeyinde Hover ve Parallax stüdyolu sıfır bulut web tasarım tuvali',
    language: 'JavaScript / Cloudflare Workers',
    license: 'MIT',
    stack: ['102 Blok & 21 Özel Düzenleyici', 'Hover / Parallax / Spotlight', 'VS Code Monaco IDE', 'AES-256-GCM Web Crypto', 'SQLite Durable Objects', 'Figma-to-Code'],
    metrics: ['v21.0 · 102 Pro Blok & 21 Düzenleyici', '36 Şablon · 55 SEO Sayfası', 'Domainsiz Çok Sayfalı /s/ + AES-256'],
    useCase:
      'Kod yazmadan veya Monaco IDE ile saniyeler içinde CV, portfolyo, işletme, SaaS veya çok sayfalı etkileşimli siteler tasarlamak; 21 bileşene özel düzenleyici ve Hover/Parallax stüdyosuyla cilalayıp salt-okunur web.haking.tr/s/ linki, AES-256-GCM parolalı link veya React/Tailwind/Vue kodu olarak yayınlamak.',
    audience: 'Web tasarımcıları, freelance geliştiriciler, KOBİ ve girişimciler, hızlı portfolyo/CV/randevu sitesi kurmak isteyen öğrenciler ve ekipler.',
    tagline:
      '102 profesyonel blok, 21 bileşene özel akıllı düzenleyici, Framer düzeyinde Görsel Hover/Parallax/Spotlight stüdyosu, satır içi RTE çubuğu, salt-okunur çok sayfalı /s/ Edge yayını ve AES-256-GCM şifreli paylaşım.',
    summary:
      'TUVAL (web.haking.tr, v21.0); verilerinizi bulut veritabanlarına hapsetmeden %100 tarayıcı içi (Local-First) çalışan, sonsuza dek ücretsiz yeni nesil görsel web tasarım stüdyosu ve Web IDE platformudur. v17–v21 büyük sürüm dalgasıyla 102 yüksek dönüşümlü blok, 21 bileşene özel akıllı düzenleyici, Framer düzeyinde kodsuz :hover / Scroll Parallax / imleç ışıltısı stüdyosu, satır içi zengin metin biçimlendirme çubuğu, doğrudan mıknatıslı ✥ Taşı sürükleme, 4 CSS konum modu, salt-okunur çok sayfalı web.haking.tr/s/ Edge yayını, Figma yüzen araç çubuğu ve 4 parçalı kurumsal sitemap XML ekosistemini tek sekmede birleştirir.',
    whatsNew: [
      'v21.0 (21 Aralık 2026): 90 → 102 profesyonel interaktif blok (WhatsApp aktarımlı Fiyat Hesaplayıcı, Canlı Randevu Takvimi, Lightbox Galeri, Video Hero, TR/EN Dil Değiştirici Menü, Canlı SVG Grafik, KVKK & Kupon Popup, Konfeti), 21 bileşene özel akıllı düzenleyici, Framer düzeyinde Görsel :hover / Scroll Parallax / Linear İmleç Işıltısı stüdyosu, satır içi RTE biçimlendirme çubuğu, 🔒 öğe kilitleme, Favicon seçici ve yenilenmiş interaktif hazır şablonlar eklendi.',
      'v20.0–v20.3 Salt-Okunur Canlı Yayın & Mıknatıslı Taşıma: Web’de Göster (salt-okunur canlı site + isteğe bağlı ?clean=1 müşteri sunum modu) ile Stüdyoda Paylaş ayrıştırıldı; tuval üstünde doğrudan ✥ Taşı mıknatıslı sürükleme, 4 CSS konum modu (Akış/Serbest/Yapışkan/Sabit) ve 4 yön bağımsız padding kutusu eklendi.',
      'v19.0 Çok Sayfalı Edge Yayını & Bağlı Sistemler: Açılır-kapanır orantılı 1280px/1440px tuval, sayfalar arası 1:1 CSS kopyala-yapıştır, ★ Bileşenlerim kütüphanesi, 1-tık sayfa bağlayıcı, canlı kod çekmecesi ve domainsiz çok sayfalı web.haking.tr/s/xxxxxx/... canlı yayın altyapısı eklendi.',
      'v17.0–v18.0 Figma Dock, Animasyon Stüdyosu & Kayıpsız Export: 1:1 kayıpsız export motoru, 0 kodla Animasyon Stüdyosu, 30 hazır görsel/SVG mockup, Figma yüzen alt araç çubuğu, Ctrl+V fotoğraf merkezi ve 4 parçalı Google Image Sitemap XML (55 statik sayfa) yayımlandı.',
    ],
    relatedArticles: ['haber-ocak-2027-ritavo-cs2studio-v020-tuval-v21-spread-v14.html', 'haber-tuval-sifir-bulut-web-studyosu.html', 'haber-cloudflare-workers-edge-mimarisi.html'],
    highlights: [
      '102 İnteraktif Blok & 21 Bileşene Özel Akıllı Düzenleyici: Fiyat hesaplayıcı, randevu takvimi, canlı SVG grafik, filtreli portföy, bağlı sepet + WhatsApp sipariş ve TR/EN menü için genel CSS yerine her bileşene özel kontrol panelleri.',
      'Framer Düzeyinde Hareket & Görsel Hover Stüdyosu: Kodsuz :hover durumu tasarımı + tuvalde canlı önizleme, Scroll Parallax, Linear imleç ışıltısı, 3D eğim, Lightbox ve satır içi B/I/U/Renk/Link zengin metin çubuğu.',
      'Domainsiz Çok Sayfalı Edge Yayını & AES-256-GCM: Cloudflare Workers + SQLite Durable Objects (TuvalShortener) ile salt-okunur çok sayfalı web.haking.tr/s/xxxxxx siteleri + istemci içi PBKDF2/AES-256-GCM parolalı paylaşım.',
      '36 Yenilenmiş Şablon, Figma-to-Code & Monaco Web IDE: React/Tailwind/Vue 3 dışa aktarım, 1:1 kayıpsız ZIP export, 30 hazır görsel/mockup, fotoğraftan WCAG palet çıkarıcı ve 55 SEO sayfası.',
    ],
    architecture: [
      {
        title: 'Sıfır Bulut Local-First + 21 Modüler Widget Inspector & Runtime',
        body: 'widget-inspectors.js ve hover-rte.js modülleri 102 bloğu bileşen düzeyinde tanıyarak sıfır-kod düzenleme sunarken, bağımsız site-runtime.js tüm etkileşimli blokların hem önizlemede hem de dışa aktarılan ZIP ve /s/ canlı sitelerinde 1:1 çalışmasını garanti eder. Parolalı paylaşım PBKDF2 (150.000 tur) + AES-256-GCM ile tamamen tarayıcıda yürütülür.',
      },
      {
        title: 'Cloudflare Workers Static Assets + SQLite Durable Objects Çok Sayfalı Yayın',
        body: '55 statik SEO sayfası ve 4 parçalı kurumsal Sitemap XML ekosistemi Cloudflare Edge önbelleğinden sunulurken, /api/s ve /s/* rotaları TuvalShortener SQLite Durable Object sınıfı üzerinden salt-okunur çok sayfalı canlı siteleri ve 30 karakterlik mini QR bağlantıları reklamsız barındırır.',
      },
    ],
    limitations:
      'Projeler varsayılan olarak tarayıcı belleğinde (Local-First) tutulduğu için tarayıcı verileri temizlenmeden önce 1:1 ZIP/HTML dışa aktarımı veya proje yedeği alınması önerilir.',
    faqs: [
      {
        q: 'TUVAL v21.0 tamamen ücretsiz mi ve domain olmadan çok sayfalı site yayınlayabilir miyim?',
        a: 'Evet. 102 blok, 21 bileşene özel düzenleyici, Hover/Parallax stüdyosu, 36 şablon ve domainsiz çok sayfalı web.haking.tr/s/xxxxxx salt-okunur canlı yayın sonsuza dek %100 ücretsizdir; ayrıca tek tıkla 1:1 kayıpsız HTML/ZIP veya React/Tailwind/Vue 3 kodu indirebilirsiniz.',
      },
      {
        q: 'Paylaştığım canlı siteyi ziyaretçiler düzenleyebilir mi?',
        a: 'Hayır. v20.0+ itibarıyla "Web’de Göster" canlı linkleri tamamen salt-okunurdur ve Stüdyo düzenleme düğmesini göstermez; isteğe bağlı ?clean=1 parametresiyle müşteri sunum modunda marka rozeti dahi gizlenebilir.',
      },
    ],
  },
  {
    slug: 'spread',
    page: 'proje-spread.html',
    name: 'SPREAD',
    version: 'v14.3.1',
    updated: '2026-12-29',
    status: 'Güncel · Canlı Servis',
    featured: true,
    category: 'CS2 Ekonomi & Oyun',
    level: 'İleri Seviye · V14 Knapsack DP, D1 Backtest & Quant',
    levelCode: 'ileri',
    repoName: 'SPREAD',
    repoUrl: 'https://github.com/HaKING06/SPREAD',
    liveUrl: 'https://spread.haking.tr/',
    secondaryLiveUrl: 'https://spread.haking.tr/cashout',
    secondaryLiveLabel: 'Steam Cashout Motoru',
    image: 'assets/images/projects/spread.webp',
    imageAlt: 'SPREAD v14.3.1 12 strateji profilli, özel Steam Cashout sayfalı, Knapsack DP optimizatörlü ve Cloudflare D1 backtest destekli V14 CS2 Arbitraj Zekâ Platformu',
    language: 'JavaScript / Cloudflare Workers + D1',
    license: 'MIT',
    stack: ['Cloudflare Workers + KV + D1', 'V14 Knapsack DP Optimizer', '12 Strateji & /cashout', '5-Senaryo Clearing Price', 'Student-t Monte Carlo (500)', 'Walk-Forward Backtest'],
    metrics: ['v14.3.1 · 12 Strateji · 4 Çapraz Rota', 'Ayrılmış /cashout & Aktif Döngü Editörü', '6.000+ Skin · 20.000+ Arama · D1 Backtest'],
    useCase:
      'CSFloat, Youpin898 ve Steam Topluluk Pazarı arasındaki 14 günlük çift yönlü CS2 arbitraj döngüsünü veya doğrudan Steam bakiyesi nakde çevirme (Cashout) rotalarını 12 strateji profili, manipülasyon kalkanı, tam-cent Knapsack DP optimizasyonu ve 10 senaryolu stres testiyle modellemek.',
    audience: 'CS2 pazar analistleri, envanter yatırımcıları, Steam bakiyesini en düşük kayıpla nakde çevirmek isteyen kullanıcılar ve nicel risk/backtest modellemesiyle ilgilenen geliştiriciler.',
    tagline:
      'V14 Yeni Nesil CS2 Arbitraj Zekâ Platformu: Ortak İki Bacaklı Knapsack DP optimizatörü, 12 strateji profili, ayrılmış /cashout sayfası, 10 bayraklı manipülasyon kalkanı ve Cloudflare D1 walk-forward backtest.',
    summary:
      'SPREAD v14.3.1; CSFloat, Youpin898 ve Steam Topluluk Pazarı arasındaki fiyat farklarını yalnızca en düşük ilan (Ask) fiyatına göre değil, 5 senaryolu clearing-price motoru, 10 anomali bayraklı manipülasyon kalkanı, tam-cent Knapsack DP iki bacaklı optimizatör, ayrılmış /cashout Steam nakit çıkışı motoru ve Cloudflare D1 üzerinde çalışan 24/7 otonom veri/backtest mimarisiyle hesaplayan sıfır-kayıtlı açık kaynak nicel (quant) arbitraj platformudur.',
    whatsNew: [
      'v14.3–v14.3.1 (27–29 Aralık 2026): Leg-2 V14 motorunu paylaşan özel Steam Cashout sayfası (/cashout), likidite kilidi açan kâr optimizasyonu, Cashout ask doğrulamasında DOM titreşimsiz akış ve 6 saatlik walk-forward backtestlerin 2 dakikalık canlı veri toplamasından tam yalıtımı eklendi.',
      'v14.2 Etkileşimli Aktif Döngü Editörü (22 Aralık 2026): Devam eden işlemleri canlı düzenleme, kısmi dolum (partial-fill) bütçe bölücü, otomatik sığan Adım 2 seçimi ve satış sonrası canlı ekonomi çıkış planlayıcısı yayımlandı.',
      'v14.1 Oransal Oto Dengele & Canlı Doğrulama: Etkileşimli oransal sepet yeniden dengeleme, eşya çıkarıldığında alternatif öneri, V14 planları için canlı Steam ilan doğrulaması, CSFloat hayalet taban koruması ve yükseltilmiş obsidyen arayüz.',
      'v14.0 Yeni Nesil SPREAD Agent: 5 senaryolu Clearing-Price motoru, 10 anomali bayraklı Manipülasyon & Sahte Yükseliş Kalkanı, %100 brute-force doğrulamalı İki Bacaklı Knapsack DP optimizatörü, 12 Strateji Profili, 10 senaryolu dinamik yeniden optimize edilen Stres Paketi (500 deneme Student-t Monte Carlo) ve Cloudflare D1 (spread-intel) 24/7 otonom veri kolektörü.',
    ],
    relatedArticles: ['haber-ocak-2027-ritavo-cs2studio-v020-tuval-v21-spread-v14.html', 'makale-spread-arbitraj-mimarisi.html', 'haber-cs2-ekonomi-doppler-likidite-analizi.html', 'yazi-csell-net-satis.html'],
    highlights: [
      'V14 İki Bacaklı Knapsack DP & 12 Strateji Profili: SPREAD_AI, MAX_NET_PROFIT, SAFE_HAVEN, FAST_CASH, CASE_ARBITRAGE ve DYNAMIC_MULTI_BASKET dahil 12 profil + CSFloat ↔ Steam ↔ Youpin898 4 çapraz rota.',
      'Özel Steam Cashout (/cashout) & Aktif Döngü Editörü: Steam cüzdan bakiyesini en yüksek verimle nakde çevirme motoru, kısmi dolum bütçe bölücü ve canlı 14 günlük takas kilidi defteri.',
      'Manipülasyon Kalkanı & 10 Senaryolu Stres Paketi: 10 anomali bayrağı (FAKE_RISE, PHANTOM_ASK, PUMP_VOLUME_SPIKE vb.), 354+ Doppler fazı, 20.000+ Ctrl+K arama ve 500 denemeli İlişkili Student-t (df=5) Monte Carlo CVaR.',
      '24/7 Otonom Cloudflare Workers + KV + D1 Altyapısı: Sıfır kayıt, sıkı CSP, sıfır innerHTML, walk-forward sızıntısız backtest (/api/backtest) ve SHA-256 imzalı yerel JSON kasa yedeği.',
    ],
    architecture: [
      {
        title: 'İki Aşamalı Web Worker V14 Optimizatörü & Donmuş Anlık Görüntü Tutarlılığı',
        body: 'V14 Strateji Zekâ Stüdyosu, arayüzü kilitlemeden ayrı Web Worker içinde <150 ms hızlı ön hesaplama ardından 12 strateji profilinin tamamını çözer; monotonik dizi kimlikleri ve donmuş snapshot belirteciyle sayfa yenilemelerinde kâr dalgalanmasını sıfırlar.',
      },
      {
        title: 'Cloudflare Workers + KV + D1 (spread-intel) & Yalıtılmış Walk-Forward Backtest',
        body: 'Ayrılmış GitHub Actions akışları CSFloat ve Steam 7g/30g satış geçmişini 24/7 toplayarak Cloudflare D1 ve KV’ye yazar; v14.3.1 ile 6 saatlik ağır backtest hesapları 2 dakikalık canlı piyasa toplamasından tamamen yalıtılarak CPU bütçesi korunur.',
      },
    ],
    limitations:
      'SPREAD bir yatırım tavsiyesi değildir; piyasa fiyatları, kur hareketleri ve Valve’ın 7-8 günlük takas koruması döngüsü gerçekleşen kârı değiştirebilir. İşlem öncesi ilgili pazardaki canlı emir defteri doğrulanmalıdır.',
    faqs: [
      {
        q: 'SPREAD v14.3.1 ile v12 arasındaki en büyük sıçramalar neler?',
        a: 'v14 serisi 12 strateji profili, brute-force doğrulamalı İki Bacaklı Knapsack DP optimizatörü, 10 bayraklı manipülasyon kalkanı, özel Steam Cashout (/cashout) sayfası, Aktif Döngü Editörü, 10 senaryolu Student-t Monte Carlo stres paketi ve Cloudflare D1 walk-forward backtest altyapısını getirdi.',
      },
      {
        q: 'SPREAD kullanmak için Steam hesabımla giriş yapmam gerekir mi?',
        a: 'Hayır. SPREAD tamamen sıfır kayıtlıdır; Steam şifresi, API anahtarı veya tarayıcı eklentisi istemez.',
      },
    ],
  },
  {
    slug: 'cs2studio',
    page: 'proje-cs2studio.html',
    name: 'CS2 Studio',
    version: 'v0.20.0',
    updated: '2026-12-31',
    status: 'Güncel · Canlı Servis',
    featured: true,
    category: 'CS2 Ekonomi & Oyun',
    level: 'İleri Seviye · 25 Dil, 15.496 Sayfa & 3D WebGL v3',
    levelCode: 'ileri',
    repoName: 'CS2Studio',
    repoUrl: 'https://github.com/HaKING06/CS2Studio',
    liveUrl: 'https://cs2studio.haking.tr/',
    secondaryLiveUrl: 'https://cs2studio.haking.tr/tr/spray-arena/',
    secondaryLiveLabel: '3D Spray Arena v3.0',
    image: 'assets/images/projects/cs2studio.webp',
    imageAlt: 'CS2 Studio v0.20.0 25 dilli 15.496 sayfalık Counter-Strike 2 platformu, 3D Spray Arena v3.0, Premier Map Veto 2027, 35 Utility Lineup ve 25 Valve Major arşivi',
    language: 'Astro 5 / TypeScript / Three.js',
    license: 'MIT',
    stack: ['Astro 5 MPA (15.496 Sayfa · 25 Dil)', '3D Spray Arena v3.0 (Three.js + CC0 Audio)', 'Premier Map Veto 2027 & Grenades', '30 Silah Balistik + Aim Lab + PSA', '25 Valve Major & 515 Pro Crosshair', '2.195 Yerel Poster & 29 Sitemap'],
    metrics: ['v0.20.0 · 25 Dil · 15.496 HTML Sayfa', '3D Spray Arena v3.0 + Map Veto 2027 + 35 Utility', '2.195 Yerel Poster · 149+ CVar · 515 Pro'],
    useCase:
      'Counter-Strike 2 oyuncuları için 25 dilde 3D Spray Arena v3.0 (Pro Taktik Poligon & Dust2 + 28 gerçek CC0 silah sesi), Premier Map Veto 2027 simülatörü, 35 Active Duty 2027 Smoke/Molotov lineup + prac.cfg, Steam Launch Options Mit Avcısı, 149+ Source 2 komutu, 30 silah balistik & MR12 ekonomi, Aim Lab, 59 topluluk sunucusu, 515 Pro Crosshair & ekipman arşivi ve 25 Valve Major arşivi sunmak.',
    audience: 'Rekabetçi CS2 oyuncuları, Premier/FACEIT takımları, CS e-spor tarihini ve 2027 Major yol haritasını takip edenler, pro nişangâh/hassasiyet/ekipman kıyaslayan 25 dildeki oyuncular.',
    tagline:
      '25 dilde 15.496 statik sayfalı dev Astro 5 CS2 paketi: 3D Spray Arena v3.0, Premier Map Veto 2027, 35 Utility Lineup, Launch Options Mit Avcısı, 149+ CVar, 30 Silah Balistik, Aim Lab, 59 Sunucu, 515 Pro ve 25 Valve Major.',
    summary:
      'CS2 Studio (v0.20.0); sıfır veritabanı ve sıfır üyelik duvarıyla %100 istemci tarafında çalışan, Endonezce, Vietnamca, Tayca, Hintçe ve Macarca eklenmesiyle 25 tam dilde 15.496 statik HTML sayfası, 29 alt-sitemap ve 2.195 yerelleştirilmiş 1200×630 WebP poster üreten dev bir Counter-Strike 2 rekabetçi araç ve e-spor arşivi platformudur. v0.14–v0.20 arasındaki 7 büyük sürümle 3D Spray Arena v3.0 (Pro Taktik Poligon + PBR Ajan Hedef + 28 CC0 silah sesi + fırlayan 3D pirinç kovanlar), Premier Map Veto 2027, 35 Smoke/Utility Lineup Vault, Steam Launch Options Mit Avcısı, 149+ Source 2 komutu, 30 Silah Balistik/TTK & MR12 Ekonomi, Aim Lab, Sensitivity/8-Oyun/PSA, 59 Topluluk Sunucusu ve 2027 Sezon Nabzı eklendi.',
    whatsNew: [
      'v0.20.0 (31 Aralık 2026): 20 → 25 tam dil (id, vi, th, hi, hu — 15.496 HTML sayfası, 29 alt-sitemap, 2.195 yerelleştirilmiş 1200×630 WebP poster); 3D Spray Arena v3.0 (yeni <50ms 3D Pro Taktik Poligon, Akdeniz Source 2 Sky Dome’lu Dust2, eklemli PBR Ajan Hedef, taktik eldivenler, parlayan mermi izleri & tam ekran); Steam Launch Options & CS:GO Mit Avcısı (/launch-options/); 35 Active Duty 2027 Smoke/Utility Lineup + prac.cfg (/grenades/) ve 88 → 149+ doğrulanmış Source 2 CVar.',
      'v0.19.0 Premier Map Veto 2027 & Sezon Nabzı: 7 haritalı Active Duty 2027 havuzu (Mirage, Dust II, Inferno, Nuke, Ancient, Anubis, Cache), Premier 2–3–1 / FACEIT BO3 / Major BO5 simülatörü, Akıllı Hamle Danışmanı, AI Rakip, 7 pro takım profili, Canlı 2027 Service Medal & Sezon Nabzı ve resmî 2027 Valve Majors yol haritası (Buenos Aires & Şanghay).',
      'v0.17.0–v0.18.0 Spray Arena v2 Ses/Fizik, Silahlar, Aim Lab & Poster Boru Hattı: 28 CC0 silah/kovan/headshot sesi, 3D fırlayan pirinç kovanlar (InstancedMesh), AWP 1×/2× dürbün, Canlı 2D Spray Telemetrisi; 30 Silah Balistik & MR12 Ekonomi Stüdyosu (/weapons/); Aim Lab: Dust2 Mid-Doors Tepki + A↔D Counter-Strafe (/aim-test/) ve 25 dilli evrensel Ctrl+K arama.',
      'v0.14.0–v0.16.0 59 Topluluk Sunucusu, Sensitivity/PSA, Binds, Callouts, Trade-Up & 515 Pro Ekipman: 8 FPS oyunu arası hassasiyet/eDPI/cm360 dönüştürücü & 7 adımlı PSA, 9 VAC-güvenli bind sihirbazı, 8 haritalı 120 Callout Atlası + Canlı Radar, Trade-Up Float & Armory Pass, 2027 Madalya XP & BigInt SteamID, 59 doğrulanmış topluluk sunucusu ve 515 Pro Crosshair + 536 Pro Ekipman arşivi.',
    ],
    relatedArticles: ['haber-ocak-2027-ritavo-cs2studio-v020-tuval-v21-spread-v14.html', 'haber-to-evrensel-donusturme-ve-aralik-guncellemesi.html', 'rehber-cs2-autoexec-crosshair.html', 'makale-2.html'],
    highlights: [
      '3D Spray Arena v3.0 (Pro Poligon & Dust2): <50 ms yüklenen 3D Pro Taktik Poligon, Source 2 Sky Dome’lu Dust2 Long A, eklemli PBR Ajan Hedef, taktik eldivenler, 28 CC0 silah sesi, 3D pirinç kovanlar, AWP 1×/2× dürbün ve Canlı 2D Spray Telemetrisi.',
      '2027 Rekabetçi Araç Paketi (20+ Modül): Premier Map Veto 2027, 35 Smoke/Utility Lineup + prac.cfg, Launch Options Mit Avcısı, 149+ Source 2 CVar, 30 Silah Balistik/MR12, Aim Lab (Counter-Strafe A↔D), 8-Oyun Sensitivity/PSA, 120 Callout Atlası, Trade-Up Float, 59 Topluluk Sunucusu ve Config Lab.',
      '25 Valve Major Arşivi & 515 Pro Oyuncu/Ekipman: 2013–2026 tüm 25 Valve Major (1.478 maç, 6 sütunlu Swiss + Playoffs, 568 Valve WebP varlığı), 2027 Majors yol haritası, 515 kaynak doğrulamalı Pro Crosshair + 536 Pro Ekipman (Fare/Monitör/Klavye) ve yan yana karşılaştırıcı.',
      '25 Dil, 15.496 Statik Sayfa & 2.195 Yerel Poster: Arapça RTL, CJK, Tayca, Hintçe ve Macarca dahil 25 dilde 29 parçalı Sitemap Index ve her sayfada kendi dilinde 1200×630 WebP OpenGraph/Image Sitemap kapağı.',
    ],
    architecture: [
      {
        title: '25 Dilli Astro 5 Statik MPA (15.496 Sayfa · 29 Alt-Sitemap · 2.195 Yerel Poster)',
        body: '25 dil öneki derleme anında 15.496 statik HTML sayfasına ve Cloudflare Workers 20.000 dosya sınırının altında kalacak şekilde optimize edilmiş 29 alt-sitemapa derlenir; Python + Chromium + Pillow poster hattı her dilin yerel yazı tipinde (RTL aynalama, CJK, Tayca, Devanagari dahil) 2.195 adet 1200×630 WebP poster üretir.',
      },
      {
        title: 'Modüler WebGL 3D Poligon + Web Audio Sentez & Sıfır Sunucu Depolaması',
        body: 'Three.js PBR sahnesi (prosedürel poligon, eklemli ajan hedef, InstancedMesh kovanlar) ve DynamicsCompressorNode üzerinden 28 CC0 ses kaydını kalibre EQ ile miksleyen ses motoru tamamen tarayıcıda çalışır; tüm nişangâh, bind, radar ve veto ayarları localStorage üzerinden autoexec.cfg/prac.cfg dosyalarına tek tıkla derlenir.',
      },
    ],
    limitations:
      'Valve’ın CS2 güncellemeleriyle bazı konsol komutlarının adları, Active Duty harita havuzu veya sınırları değişebilir; oyun içi konsol çıktısı kontrol edilerek kullanılmalıdır. Tüm araçlar istemci tarafında çalışır ve oyuna dış enjeksiyon yapmaz.',
    faqs: [
      {
        q: 'CS2 Studio v0.20.0 ile hangi yeni özellikler geldi?',
        a: 'Dil sayısı 25’e (15.496 sayfa, 2.195 yerel poster) çıktı; 3D Spray Arena v3.0 (3D Pro Poligon, PBR Ajan Hedef, 28 CC0 gerçek silah sesi), Premier Map Veto 2027, 35 Smoke/Utility Lineup + prac.cfg, Launch Options Mit Avcısı, 149+ CVar, 30 Silah Balistik/MR12, Aim Lab ve 59 Topluluk Sunucusu eklendi.',
      },
      {
        q: 'CS2 Studio ile üretilen autoexec.cfg, binds.cfg ve prac.cfg dosyaları VAC riski taşır mı?',
        a: 'Hayır. Yalnızca Counter-Strike 2’nin kendi standart Source 2 konsol komutlarını düz metin yapılandırma dosyası olarak üretir; oyuna harici enjeksiyon veya bellek müdahalesi yapmaz.',
      },
    ],
  },
  {
    slug: 'haking-forum',
    page: 'proje-haking-forum.html',
    name: 'HaKING Forum',
    version: 'v0.17.2',
    updated: '2026-12-14',
    status: 'Aktif · Canlı Servis',
    featured: true,
    category: 'Eğitim & Topluluk',
    level: 'İleri Seviye · NodeBB, Socket.IO & AI Topluluk',
    levelCode: 'ileri',
    repoName: 'forum',
    repoUrl: 'https://github.com/HaKING06/forum',
    backendRepoName: 'forum-backend',
    backendRepoUrl: 'https://github.com/HaKING06/forum-backend',
    liveUrl: 'https://forum.haking.tr/',
    secondaryLiveUrl: 'https://forum.haking.tr/gundem',
    secondaryLiveLabel: 'Gündem Masası',
    image: 'assets/images/projects/haking-forum.webp',
    imageAlt: 'HaKING Forum v0.17.2 cihaz içi haber çevirisi, kaynaklı HaKING AI ilk yanıtı ve Türkçe yama uyumluluk topluluğu',
    language: 'JavaScript / Node.js (NodeBB)',
    license: 'GPL-3.0',
    stack: ['NodeBB 4.16.9', 'Cihaz İçi Haber Çevirisi', 'Socket.IO CSRF', 'Gemini AI Kaynaklı Yanıt', 'Yama Uyumluluk Testi', 'Northflank'],
    metrics: ['v0.17.2 · NodeBB 4.16.9', 'Cihaz İçi Çok Dilli Haber Çevirisi', 'Steam / Deck / Game Pass Yama Testi'],
    useCase:
      'Teknoloji ve oyun gündemini kaynaklarıyla ve cihaz içi çok dilli çeviri desteğiyle takip etmek, donanım/yazılım sorunlarına AI + topluluk çözümü bulmak ve oyunlardaki Türkçe yama uyumluluğunu platform bazında test edip raporlamak.',
    audience: 'Türkçe yazılım geliştiriciler, donanım/PC meraklıları, oyuncular ve Türkçe yama uyumluluğu araştıran topluluk üyeleri.',
    tagline:
      'Cihaz içi haber çevirisi, 15 dakikalık planlı konu motoru, kaynaklı HaKING AI ilk yanıtı, Gündem Masası ve Steam/Deck/Game Pass Türkçe Yama Uyumluluk Karnesi sunan NodeBB topluluğu.',
    summary:
      'HaKING Forum (forum.haking.tr, v0.17.2); NodeBB 4.16.9 gerçek zamanlı forum çekirdeği üzerine inşa edilmiş, tarayıcı dilini algılayan cihaz içi haber çevirisine, Gemini destekli kaynaklı HaKING AI ilk yanıt otomasyonuna, 15 dakikalık planlı konu kontrolüne, Türkiye saatli Gündem Masasına ve Steam / Steam Deck / PC Game Pass için aranabilir + CSV dışa aktarılabilir Türkçe yama uyumluluk test panosuna sahip bağımsız Türkçe teknoloji ve oyun topluluğudur.',
    whatsNew: [
      'v0.17.0–v0.17.2 (13–14 Aralık 2026): Tarayıcı diliyle otomatik seçilen cihaz içi haber çevirisi ve dil seçici eklendi, dil paketi gerektirmeden açılan yayımlanmış çok dilli haber çevirileri devreye alındı ve planlı konu kontrol aralığı 15 dakikaya standardize edildi.',
      'v0.16.0–v0.16.1: Socket.IO el sıkışma CSRF doğrulaması sertleştirildi, yeniden bağlanma kararlılığı düzeltildi ve kurucu e-posta gönderim geçmişi arşivi eklendi.',
      'v0.11.0–v0.15.1 Türkçe Yama Uyumluluk Panosu & Misafir Deneyimi: Steam, Steam Deck ve PC Game Pass kopya/yapı numarası test karnesi, aranabilir topluluk raporları, CSV dışa aktarımı ve güçlendirilmiş misafir araması.',
    ],
    relatedArticles: ['haber-tuval-sifir-bulut-web-studyosu.html', 'haber-turkce-oyun-yerellestirme-ve-utrzone.html', 'haber-gercek-zamanli-web-websocket-sse.html'],
    highlights: [
      'Kaynaklı HaKING AI İlk Yanıtı: Konu açarken izin verildiğinde HaKING AI (Gemini entegrasyonu) Microsoft sürüm notları gibi resmî kaynaklara dayanan doğrulanabilir ilk teknik yanıtı sunar.',
      'Türkçe Yama Uyumluluk Testi: Steam, Steam Deck ve PC Game Pass kopyaları için yapı numarası kontrollü uyumluluk karnesi, arama panosu ve CSV raporu.',
      'Gündem Masası & Sorular/Çözümler: Cihaz modeli, sürüm ve denenen adımları yapılandıran teknik soru şablonu sayesinde çözüme hızlı ulaşım.',
      'Gerçek Zamanlı Güvenlik: Socket.IO canlı bildirim/sohbet katmanı, CSRF korumalı yazma akışları, misafir okuma özgürlüğü ve açık/koyu tema.',
    ],
    architecture: [
      {
        title: 'Ayrık Tema/Bileşen Deposu + NodeBB 4.16.9 Çekirdek',
        body: 'Özel HaKING arayüz dosyaları (forum.css, forum.js) ve marka varlıkları ayrı depoda sürümlenir; yayın sırasında NodeBB 4.16.9 sunucu derlemesiyle senkronize edilerek Northflank üzerinde gerçek zamanlı WebSocket desteğiyle çalışır.',
      },
      {
        title: 'Korunaklı Gerçek Zamanlı Yazma & Arama İndeksi',
        body: 'Socket.IO el sıkışmalarında CSRF doğrulaması uygulanır; geriye dönük doldurulmuş arama indeksi sayesinde misafirler dahi önceki çözümlere ve Türkçe yama uyumluluk raporlarına saniyeler içinde ulaşır.',
      },
    ],
    limitations:
      'Herkese açık konuları misafir olarak okuyabilirsiniz; konu açmak, yanıt yazmak ve uyumluluk raporu göndermek için ücretsiz forum üyeliği gerekir. Yapay zekâ ilk yanıtları her zaman topluluk ve resmî kaynaklarla teyit edilmelidir.',
    faqs: [
      {
        q: 'HaKING Forum’da yapay zekâ her konuya otomatik mi yanıt veriyor?',
        a: 'Hayır. Konu açarken kullanıcı izin verirse HaKING AI yalnızca resmî kaynaklara dayalı bir ilk teknik yanıt ekler; istemeyen kullanıcılar tamamen topluluk yanıtlarıyla ilerleyebilir.',
      },
      {
        q: 'Türkçe yama uyumluluk karnesi hangi platformları destekliyor?',
        a: 'Steam, Steam Deck ve PC Game Pass sürümlerini yapı numarası ve kopya türüyle birlikte kaydedebilir, mevcut sonuçları arayabilir ve CSV olarak dışa aktarabilirsiniz.',
      },
    ],
  },
  {
    slug: 'vectra',
    page: 'proje-vectra.html',
    name: 'VECTRA Gen-2',
    version: 'v2.1',
    updated: '2026-12-10',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'Tasarım & Web',
    level: 'İleri Seviye · 3D WebGL, Durable Object Sunum & Mobil Kumanda',
    levelCode: 'ileri',
    repoName: 'VECTRA',
    repoUrl: 'https://github.com/HaKING06/VECTRA',
    liveUrl: 'https://vectra.haking.tr/',
    secondaryLiveUrl: 'https://vectra.haking.tr/sunum',
    secondaryLiveLabel: 'Canlı Sunum Modu',
    image: 'assets/images/projects/vectra.webp',
    imageAlt: 'VECTRA Gen-2 v2.1 Seviye 5 otonom ulaşım mimarisi, Three.js 3D C-V2X şehir simülasyonu ve Cloudflare Durable Object mobil sunum kumandası',
    language: 'JavaScript / Three.js / Workers',
    license: 'MIT',
    stack: ['Three.js ES Modules', 'Cloudflare Durable Objects', 'Senkronize Mobil Kumanda', '3D C-V2X Şehir', 'Gen-1 vs Gen-2', '20 Slayt PPTX'],
    metrics: ['v2.1 · Canlı Sunum & Telefon Kumandası', 'Canlı 3D Kemerli C-V2X Şehri', 'Cloudflare Workers + Durable Object'],
    useCase:
      'Seviye 5 otonom sürüş mimarisini, Katı Hal LiDAR / 4D Radar / Termal sensör füzyonunu ve C-V2X akıllı şehir iletişimini etkileşimli 3D WebGL sahnesi ve telefondan canlı yönetilen senkronize 20 slaytlık keynote sunumuyla sunmak.',
    audience: 'Otonom araç ve gömülü sistem meraklıları, teknoloji sunumu hazırlayanlar, WebGL/Three.js ürün lansmanı ve senkronize sunum mimarisi inceleyen geliştiriciler.',
    tagline:
      '3D C-V2X otonom şehir simülasyonu + Cloudflare Durable Object ile tahtada (/sunum) ve telefonda konuşmacı notlu canlı kumandayla (/yonetim) yönetilen Gen-2 lansmanı.',
    summary:
      'VECTRA Gen-2 (vectra.haking.tr, v2.1); gerçek Katı Hal LiDAR, Termal kamera, 4D Radar ve C-V2X teknolojileri ile Core OS 2.0 vizyonunu şeffaf biçimde ayırarak sunan interaktif 3D ürün lansmanı ve senkronize sunum platformudur. v2.1 güncellemesiyle Cloudflare Workers + Durable Objects üzerine kurulan /sunum tahta görünümü ve parola korumalı /yonetim mobil kumandası sayesinde telefonunuzdan gizli konuşmacı notlarını okuyarak 20 slaytı anlık yönetebilirsiniz.',
    whatsNew: [
      'v2.1 Senkronize Sunum & Mobil Kumanda (10 Aralık 2026): Cloudflare Workers + Durable Object üzerinde çalışan /sunum tahta modu ve /yonetim telefon kumandası, gizli konuşmacı notları ve tam ekranda kontrolleri otomatik gizleme eklendi.',
      'Gen-2 Lansman & 3D Kemerli C-V2X Şehri: Şerit bazlı çarpışma önleme fiziği, Three.js RoomEnvironment ışıklandırması, Gen-1 vs Gen-2 dış tasarım/kokpit karşılaştırıcısı ve mobilde sayfa kaydırmayı kilitlemeyen dokunmatik özgürlük.',
      '1:1 Senkronize 20 Slaytlık Swiss-Grid PPTX & NHTSA Analizi: Gerçek otonom teknolojiler ile konsept bileşenlerin net biçimde ayrıştırıldığı indirilebilir PowerPoint sunumu.',
    ],
    relatedArticles: ['makale-2.html', 'haber-oklch-ve-koyu-tema-tasarimi.html'],
    highlights: [
      'Etkileşimli 3D C-V2X Şehir Simülasyonu: Three.js + OrbitControls ile 360° gezilebilir otonom trafik, kemerli mimari ve akıllı şerit çarpışma kontrolü.',
      'Sensör Füzyonu & Görüş Testi: Katı Hal LiDAR nokta bulutu, Termal görüş, 4D Radar ve zorlu hava koşullarında algılama karşılaştırmaları.',
      'Gen-1 vs Gen-2 Görsel Karşılaştırıcı: Dış tasarım ve kokpit evrimini tek kaydırmayla kıyaslayan akıcı mobil uyumlu arayüz.',
      'Sıfır Kurulum & Yerel Vendor Paketleme: Three.js modülleri dış CDN kesintilerinden etkilenmeden doğrudan yerel vendor klasöründen ES importmap ile yüklenir.',
    ],
    architecture: [
      {
        title: 'Yerel ES Importmap + Three.js PBR Sahne Yönetimi',
        body: 'Dış CDN gecikmesini ortadan kaldırmak için three.module.min.js, OrbitControls ve RoomEnvironment yerel assets/vendor dizininden ES importmap ile yüklenir; 3D şehirde şerit bazlı hız/mesafe denetimiyle araç çakışmaları engellenir.',
      },
      {
        title: 'Mobil Touch-Freedom & Keynote Akışı',
        body: '3D kanvas ve evrim kartları mobilde dikey kaydırmayı engellemeyecek şekilde tasarlandı; üst kaydırma ilerleme çubuğu ve yarı saydam gezinme başlığıyla kesintisiz Apple/NVIDIA lansman ritmi kuruldu.',
      },
    ],
    limitations:
      'VECTRA Gen-2 ve Core OS 2.0 akademik ve mühendislik amaçlı bir otonom ulaşım konsept lansmanıdır; gerçek donanım bileşenleri (LiDAR, 4D Radar, NHTSA sınıfları) ile geleceğe dönük konsept öngörüleri sitede açıkça ayırt edilir.',
    faqs: [
      {
        q: 'VECTRA Gen-2 ticari bir otomobil markası mı?',
        a: 'Hayır. VECTRA Gen-2, gerçek sensör ve NHTSA standartları üzerine kurgulanmış, 3D WebGL simülasyonu ve 20 slaytlık teknik sunumu içeren etkileşimli bir otonom ulaşım konsepti ve web mühendisliği vitrinidir.',
      },
    ],
  },
  {
    slug: 'vod-studio',
    page: 'proje-vod-studio.html',
    name: 'VOD Studio for Kick',
    version: 'v2.0.7',
    updated: '2026-12-15',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'Tarayıcı Eklentileri',
    level: 'Orta-İleri · Çoklu Tarayıcı WebExtension',
    levelCode: 'orta-ileri',
    repoName: 'VOD',
    repoUrl: 'https://github.com/HaKING06/VOD',
    liveUrl: 'https://vod.haking.tr/',
    secondaryLiveUrl: 'https://vod.haking.tr/indir.html',
    secondaryLiveLabel: 'Tarayıcı Paketlerini İndir',
    image: 'assets/images/projects/vod-studio.webp',
    imageAlt: 'VOD Studio for Kick v2.0.7 0,01x hassas oynatma hızı, Boşluk basılı tut 2x ve güvenilir kaldığın yerden devam eklentisi',
    language: 'JavaScript / WebExtension',
    license: 'MIT',
    stack: ['Manifest V3', 'Chrome / Edge / Brave', 'Firefox & Safari', '0,01x Hız Motoru', 'Yerel İzleme Geçmişi', 'Cloudflare Pages'],
    metrics: ['v2.0.7 · 0,25x – 4,00x (0,01 Adım)', 'Basılı Boşluk = Geçici 2x Hız', '7 Tarayıcı Paketi + Güvenilir Devam'],
    useCase:
      'Kick platformundaki uzun yayın tekrarlarını (VOD) 0,01x hassasiyetle hızlandırmak, bekleme anlarında Boşluk tuşunu basılı tutarak anlık 2x geçmek ve sekmeyi kapatsanız bile kaldığınız saniyeden güvenilir biçimde otomatik devam etmek.',
    audience: 'Kick yayın tekrarı izleyicileri, yayıncı editörleri, klip kesen içerik üreticileri ve uzun yayınları verimli takip etmek isteyen kullanıcılar.',
    tagline:
      'Kick yayın tekrarları için 0,25x–4,00x arası 0,01 adımlı hız ayarı, Boşluk basılıyken geçici 2x hız ve doğrulamalı kaldığın saniyeden devam sağlayan çoklu tarayıcı eklentisi.',
    summary:
      'VOD Studio for Kick (vod.haking.tr, v2.0.7); Kick yayın tekrarlarını izlerken oynatıcı deneyimini kusursuzlaştıran bağımsız ve MIT lisanslı bir WebExtension + tanıtım platformudur. Kick’in kendi hız düğmesine doğal biçimde entegre olur, 0,01x hassasiyetli hız kontrolü sunar, Boşluk tuşuna basılı tutulduğunda geçici 2x hız uygular ve tüm izleme geçmişini yalnızca tarayıcınızda saklayarak her tekrarda kaldığınız saniyeye doğrulamalı olarak döner.',
    whatsNew: [
      'v2.0.7 (15 Aralık 2026): İzleme geçmişi bağlantıları Kick oynatıcısını doğrudan kayıtlı saniyede açar; otomatik devam mekanizması oynatıcının hedef saniyeye atladığını doğrulayıp gerekirse yeniden dener ve video yüklenirken/sarılırken geçici konumların geçmişi silmesini önler.',
      'v2.0.4–v2.0.6 Doğal Oynatıcı Entegrasyonu: Kick’in kendi hız düğmesi doğrudan VOD Studio’nun hazır + 0,01 adımlı menüsünü açar; geçiş animasyonlarında ve kompakt oynatıcılarda ince hız ayarı erişilebilir kalır.',
      'v2.0.0–v2.0.3 Kick Yeşili Yenileme: Hareketli hız kadranı ve basılı 2x canlı web önizlemesi, aranabilir/silinebilir yerel izleme geçmişi, version.json üzerinden otomatik sürüm bildirimi ve adım adım Chrome kurulum kılavuzu.',
    ],
    relatedArticles: ['haber-manifest-v3-tarayici-eklentisi-rehberi.html', 'makale-3.html'],
    highlights: [
      '0,01x Hassas Hız Ayarı: 0,25× ile 4,00× arasında kaydırıcı, −/+ düğmeleri veya [ / ] klavye kısayollarıyla tam kontrol (2 tuşu 2×, \\ tuşu 1×).',
      'Boşluk Basılı Tut = Geçici 2×: Kısa basışta oynat/duraklat, basılı tutunca anında 2× ileri sar ve bırakınca seçili hıza (ör. 1,05×) otomatik dön.',
      'Kaldığın Saniyeden Devam: Yayın adı, konum ve ilerleme yüzdesini yerel tarayıcı belleğinde saklar; eklenti menüsünden geçmişte arama ve tekil silme sunar.',
      'Çoklu Tarayıcı Desteği: Chrome, Edge, Brave, Opera, Vivaldi, Firefox ve Safari paketleri + otomatik paketleme betiği ve sıfır uzak sunucu takibi.',
    ],
    architecture: [
      {
        title: 'DOM Gözlemci ve Gerçek VOD URL Yalıtımı',
        body: 'Eklenti yalnızca gerçek Kick yayın tekrarı URL biçimlerinde etkinleşir; SPA sayfa geçişlerini ve oynatıcı araç çubuğu durumlarını gözlemleyerek hız kontrolünü Kick arayüzüyle çakışmadan konumlandırır.',
      },
      {
        title: 'Sıfır Hesap Yerel Geçmiş ve Hafif Sürüm Kontrolü',
        body: 'İzleme konumları yalnızca kullanıcının tarayıcısında tutulur; eski sayısal kayıtlarla geriye dönük uyumludur. Açılır menü yalnızca hafiftir ve yeni sürüm çıktığında statik version.json üzerinden bilgi verir.',
      },
    ],
    limitations:
      'VOD Studio bağımsız bir topluluk projesidir ve Kick ile resmî bağı bulunmaz. Mağaza dışı kurulumda Chrome/Edge geliştirici modu veya Firefox geçici eklenti yükleme adımları kullanılır.',
    faqs: [
      {
        q: 'VOD Studio izleme geçmişimi herhangi bir sunucuya gönderiyor mu?',
        a: 'Hayır. Tüm kaldığınız saniye kayıtları ve hız tercihleri %100 yerel tarayıcı depolamanızda saklanır; hesap gerekmez.',
      },
      {
        q: 'Boşluk tuşu normal duraklatma işlevini bozar mı?',
        a: 'Hayır. Kısa basış standart oynat/duraklat işlevini korur; yalnızca Boşluk tuşunu basılı tuttuğunuz süre boyunca geçici 2× hız etkinleşir.',
      },
    ],
  },
  {
    slug: 'haking-vault',
    page: 'proje-haking-vault.html',
    name: 'HaKING 3D Vault',
    version: 'v2.6.2',
    updated: '2027-01-01',
    status: 'Aktif · Günlük Sync',
    featured: false,
    category: 'CS2 Ekonomi & Oyun',
    level: 'İleri Seviye · Three.js 3D Müze & 20 Dil',
    levelCode: 'ileri',
    repoName: 'HaKING',
    repoUrl: 'https://github.com/HaKING06/HaKING',
    liveUrl: 'https://steam.haking.tr/',
    secondaryLiveUrl: 'https://steam.haking.tr/posters/tr/',
    secondaryLiveLabel: 'Poster Galerisi',
    image: 'assets/images/projects/haking-vault.webp',
    imageAlt: 'HaKING 3D Vault v2.6.2 Three.js WebGL sanal Steam müzesi, 20 dil desteği ve günlük kütüphane telemetrisi',
    language: 'JavaScript / Three.js / Python',
    license: 'MIT',
    stack: ['Three.js r128', 'WebGL 3D Sanal Müze', '20 Dil (+ Arapça RTL)', 'GitHub Actions Steam Sync', 'PBR Dokular & Yansıma'],
    metrics: ['v2.6.2 · 20 Dil (+ RTL)', '224 HD Çerçeveli 3D Müze', 'Günlük Otomatik Steam Sync (2027)'],
    useCase:
      'Kişisel Steam oyun kütüphanesini, hesap değerlemesini ve 224 ekran görüntüsünü tarayıcıda gezilebilir 3D WebGL sanal müze galerisi ve 20 dilli dijital arşiv olarak sunmak.',
    audience: 'WebGL/Three.js geliştiricileri, oyuncu portfolyosu ve 3D sanal galeri mimarisi inceleyen tasarımcılar ve oyun toplulukları.',
    tagline:
      'WASD & FPS modlu WebGL 3D Sanal Müze turu, günlük zamanlanmış Steam seviye/değerleme senkronizasyonu ve Arapça RTL dahil 20 dilli dijital oyun arşivi.',
    summary:
      'HaKING 3D Vault (steam.haking.tr, v2.6.2); GitHub Actions ile Steam kütüphane istatistiklerini, seviye bilgisini ve güncel mağaza değerlemesini her gün otomatik güncelleyen, Three.js r128 ile mermer büst, kristal avize ve yansımalı zeminli 3D Sanal Müze salonu sunan, Arapça sağdan-sola (RTL) dahil 20 dilde yerelleştirilmiş sıfır sunucu maliyetli web platformudur.',
    whatsNew: [
      'v2.6.1–v2.6.2 (14 Aralık 2026 · Günlük Sync 1 Ocak 2027): Yeni HaKING portre ve HICON önyükleyici amblemi entegre edildi, 390px/768px mobil poster ve #armory 2×2 ızgara hizalaması iyileştirildi, 40×40px dokunmatik modal kapatma hedefi kararlılaştırıldı.',
      'v2.6.0: Zamanlanmış Steam hesap senkronizasyonuna seviye bilgisi ve API kesintilerinde son doğrulanan değeri koruma eklendi; ana profil, mobil istatistikler, klavye odağı ve sistem açık teması yenilendi.',
      'v2.5.0–v2.5.3 WebGL 3D Sanal Müze Turu: Three.js r128, GLTF mermer büst ve kristal avize, 1024px yansımalı zemin, 224 HD Steam ekran görüntüsü, WASD + FPS Pointer Lock ve mobil dokunmatik D-Pad.',
    ],
    relatedArticles: ['makale-2.html', 'haber-github-actions-otomasyon-rehberi.html'],
    highlights: [
      '3D Sanal Müze Salonu: Mermer büst, pirinç vitrin çerçeveleri, 8x anizotropik filtreli 1280×720 HD ekran görüntüleri, Rehberli Oto-Tur (T) ve kanat değiştirme (Q/R).',
      'Otomatik GitHub Actions Pipeline: Steam kütüphanesi, oynama saatleri, seviye ve 224 ekran görüntüsü arşivi düzenli otomatik commitlerle statik JSON’a yazılır; API anahtarı asla tarayıcıya sızmaz.',
      '20 Dil ve RTL Mimarisi: Türkçe, İngilizce, Arapça (dir="rtl"), Japonca ve Korece dahil 20 dilde eksiksiz metin ve dil bazlı WebP poster galerisi.',
      'Masaüstü ve Mobil 3D Profil Ayrımı: PC’de 2x DPR ve FPS fare kilidi; mobilde 72° portre FOV ve özel SVG dokunmatik D-Pad.',
    ],
    architecture: [
      {
        title: 'Zamanlanmış Statik Telemetri Hattı (Python + GitHub Actions)',
        body: 'Tarayıcıdan doğrudan Steam API çağırmak yerine Python betiği periyodik olarak profil, seviye ve mağaza fiyatlarını çeker, hata durumunda son geçerli veriyi koruyarak data/steam_stats.json dosyasını günceller.',
      },
      {
        title: 'Opt-In 3D Müze Akışı ve Akıllı Bellek Yönetimi',
        body: 'Ziyaretçi klasik 2D arşivde hızlıca gezinirken yalnızca "Sanal Turu Başlat" dediğinde Three.js sahnesi ve 15’er çerçevelik sergi kanatları aşamalı olarak yüklenir; böylece ilk açılış hızı bozulmaz.',
      },
    ],
    limitations:
      'Steam profil ve değerleme verileri zamanlanmış GitHub Actions güncelleme aralığına göre yenilenir; saniyelik canlı durum yerine son senkronizasyon anını yansıtır.',
    faqs: [
      {
        q: '3D Sanal Müze mobilde çalışıyor mu?',
        a: 'Evet. Dokunmatik cihazlarda portre FOV otomatik genişletilir, kaydırma bakışı ve özel dokunmatik D-Pad devreye girer.',
      },
    ],
  },
  {
    slug: 'csell',
    page: 'proje-csell.html',
    name: 'CSELL',
    version: 'v1.2.1',
    updated: '2027-01-01',
    status: 'Aktif · Günlük Katalog',
    featured: false,
    category: 'CS2 Ekonomi & Oyun',
    level: 'Orta-İleri · Yerel Muhasebe, Grafik & IndexedDB',
    levelCode: 'orta-ileri',
    repoName: 'CSELL',
    repoUrl: 'https://github.com/HaKING06/CSELL',
    liveUrl: 'https://csell.haking.tr/',
    image: 'assets/images/projects/csell.webp',
    imageAlt: 'CSELL v1.2.1 kümülatif kâr grafikli yerel öncelikli CS2 envanter ve komisyon işlem günlüğü',
    language: 'JavaScript / IndexedDB / PWA',
    license: 'MIT',
    stack: ['Yerel Öncelikli IndexedDB', '12 Aylık & Kümülatif Grafik', 'Takas Koruması Sayacı', 'Otomatik CS2 Katalog', 'CSV / JSON Yedek'],
    metrics: ['v1.2.1 · Kümülatif Kâr & Aktivite', 'ROI + Satış Süresi Metrikleri', '100% Cihaz İçi · Hesapsız'],
    useCase:
      'Gerçekleştirdiğiniz CS2 skin, kasa, sticker, charm ve ajan alım-satımlarının komisyon sonrası gerçek net kârını, 8 günlük takas kilidi bitiş saatini, ROI oranını ve aylık kümülatif performansı takip etmek.',
    audience: 'Aktif CS2 al-sat yapan oyuncular, kasa/yatırım envanteri tutanlar ve sade Türkçe portföy günlüğü arayanlar.',
    tagline:
      '12 aylık ve kümülatif gerçekleşmiş kâr grafiği, ROI + satış süresi analizi, 8 günlük takas kilidi sayacı ve hesapsız IndexedDB kasası sunan Türkçe CS2 işlem günlüğü.',
    summary:
      'CSELL (csell.haking.tr, v1.2.1); CS2 eşya alım-satım işlemlerinizi gerçek bir portföy muhasebe günlüğü disipliniyle izleyen yerel öncelikli PWA uygulamasıdır. Tahmini kâr hedefi ile fiilen gerçekleşen satış kârını net biçimde ayırır; takvim bazlı işlem aktivitesi, kümülatif kâr eğrisi, maliyet başına net getiri (ROI), satışa kadar geçen süre ve her eşyanın önceki 3 satış geçmişini tek ekranda sunar.',
    whatsNew: [
      'v1.2.1 (3 Aralık 2026): Satış kuyruğu önizlemeleri kullanılabilir panel yüksekliğine tam oturacak şekilde dinamik uyarlandı; hazır ve kilitli sekmeler tam klavye gezinmesi kazandı.',
      'v1.2.0 Tarih Bazlı Aktivite & Kümülatif Kâr Görünümü: Satın alma hedefleri ile tamamlanan satışların net kârı ayrıldı; fare, klavye veya dokunmatikle dönem bazlı inceleme eklendi.',
      'v1.1.0–v1.1.1 Gelişmiş Satış İçgörüleri: 12 aylık takvim kâr grafiği, ROI ve satış süresi metrikleri (CSV dışa aktarımına dahil), aynı eşyanın son 3 satışı ve işlemsel IndexedDB yazma güvenliği.',
    ],
    relatedArticles: ['yazi-csell-net-satis.html', 'yazi-tradecalc-senaryolar.html', 'makale-spread-arbitraj-mimarisi.html'],
    highlights: [
      'Gerçekleşmiş vs. Tahmini Ayrımı: Açık pozisyon hedefleri ile kapanmış satışların kümülatif net kârı ayrı grafik ve özetlerde izlenir.',
      'Kesin Takas Kilidi Zaman Damgası: Alım saatine göre özelleştirilebilir 8 günlük (tam 24 saatlik dilimler) takas koruması açılış geri sayımı.',
      'Otomatik Güncellenen CS2 Kataloğu: Skin aşınma dereceleri, kasalar, kapsüller, ajanlar, stickerlar, charmlar ve anahtarlar GitHub Actions ile düzenli tazelenir.',
      'CSV Raporlama & JSON Yedek: ROI ve satış süresi dahil CSV dışa aktarımı + cihazlar arası migration gerektirmeyen JSON yedek/geri yükleme.',
    ],
    architecture: [
      {
        title: 'İşlemsel IndexedDB Kasası + Çevrimdışı App Shell',
        body: 'v1.1.0 ile yeni işlem kimlikleri ve kayıtları tek IndexedDB transaction bütünlüğünde yazılır; Service Worker çevrimdışı modda uygulama kabuğunu anında sunar.',
      },
      {
        title: 'Günlük Katalog Otomasyonu',
        body: 'GitHub Actions zamanlanmış akışıyla CS2 eşya veri seti kompakt kategori dosyalarına ayrıştırılır; ilk kullanımda yerel önbellek yoksa doğrudan güncel kaynaktan yüklenebilir.',
      },
    ],
    limitations:
      'CSELL kullanıcının girdiği alım ve satış değerlerini esas alır; otomatik canlı fiyat garantisi veya finansal danışmanlık sunmaz. Veriler cihazda tutulduğu için düzenli JSON yedeği alınmalıdır.',
    faqs: [
      {
        q: 'CSELL v1.2.1 ile eski yedeklerim hâlâ açılır mı?',
        a: 'Evet. Mevcut JSON yedekleri veri göçü (migration) gerektirmeden orijinal satış tarihleri ve tutarlarıyla doğrudan geri yüklenir.',
      },
      {
        q: 'CSELL ile SPREAD arasındaki fark nedir?',
        a: 'SPREAD satın alma öncesinde pazarlar arası arbitraj fırsatı ve Monte Carlo risk analizi yapar; CSELL ise fiilen yaptığınız tüm alım-satımların gerçekleşmiş muhasebe defterini ve kümülatif kârını tutar.',
      },
    ],
  },
  {
    slug: 'haking-chat',
    page: 'proje-haking-chat.html',
    name: 'Haking Chat',
    version: 'v2.0.2',
    updated: '2026-11-24',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'Eğitim & Topluluk',
    level: 'İleri Seviye · Socket.IO, WebRTC & 3D Oyun Sunucusu',
    levelCode: 'ileri',
    repoName: 'chat',
    repoUrl: 'https://github.com/HaKING06/chat',
    backendRepoName: 'chat-backend',
    backendRepoUrl: 'https://github.com/HaKING06/chat-backend',
    liveUrl: 'https://chat.haking.tr/',
    secondaryLiveUrl: 'https://chat.haking.tr/?sayfa=oyunlar',
    secondaryLiveLabel: '3D Oyun Lobisi',
    image: 'assets/images/projects/haking-chat.webp',
    imageAlt: 'Haking Chat v2.0.2 gerçek zamanlı geliştirici sohbeti, sesli oda ve sunucu doğrulamalı 3D masa oyunları',
    language: 'JavaScript / Node.js 22',
    license: 'MIT',
    stack: ['Socket.IO', 'Three.js 3D Masa', 'WebRTC Sesli Oda', 'Node.js 22', 'Authoritative Server'],
    metrics: ['Frontend v2.0.2 · Backend v2.0.0', 'WebRTC Sesli Oda + Anlık Sohbet', 'Sunucu Doğrulamalı 3D Okey/Tavla/Satranç'],
    useCase:
      'Tarayıcı üzerinden kurulumsuz gerçek zamanlı sohbet kanallarına ve sesli odalara katılmak, arkadaşlarla veya AI botlarla hile korumalı 3D Okey, 101 Okey, Tavla ve Satranç oynamak.',
    audience: 'Türkçe geliştirici topluluğu, tarayıcıda arkadaşlarıyla sesli sohbet ve 3D masa oyunu oynamak isteyen kullanıcılar.',
    tagline:
      'Gerçek zamanlı geliştirici sohbeti, WebRTC sesli odalar ve Node.js sunucu doğrulamalı 3D Okey, 101 Okey, Tavla, Satranç & Blackjack platformu.',
    summary:
      'Haking Chat (chat.haking.tr, v2.0.2); Socket.IO gerçek zamanlı iletişim katmanı, WebRTC sesli oda desteği ve yetkili sunucu (authoritative server) kural motoruyla çalışan çok oyunculu 3D masa oyunları ve sohbet platformudur. Klasik Okey 3D, 4 kişilik gizli elli 101 Okey 3D, Tavla 3D, izleme modlu Satranç 3D ve turnuva odaları istemci hilelerine karşı Node.js 22 sunucusunda doğrulanır.',
    whatsNew: [
      'v2.0.2 & Backend v2.0.0: Entegre sesli oda (voice) akışı, iyileştirilmiş yeniden bağlanma kararlılığı ve otomatik chat.test.js regresyon doğrulama paketi.',
      'Sunucu Doğrulamalı 3D Masa Oyunları: 101 Okey 3D gizli el yalıtımı, Satranç 3D izleyici + AI bot modu, Tavla 3D ve Blöf/turnuva akışları.',
    ],
    relatedArticles: ['makale-gercek-zamanli-oyun-sunucusu.html', 'haber-gercek-zamanli-web-websocket-sse.html', 'makale-2.html'],
    highlights: [
      'Gerçek zamanlı sohbet kanalları (?kanal=kod), anlık çevrimiçi listesi ve entegre WebRTC sesli oda desteği.',
      'Three.js 3D masa oyunları: Klasik Okey 3D, 101 Okey 3D, Tavla 3D, Satranç 3D (izleyici & AI bot), Rulet/Slot 3D ve Blackjack.',
      'Yetkili Sunucu (Authoritative Server): Gizli taşlar ve desteler asla rakip istemciye gönderilmez; her hamle sunucu kural motorundan geçer.',
      'Ayrık statik ön yüz (chat.haking.tr) ve gerçek zamanlı Socket.IO sunucusu (chat-api.haking.tr) ile kesintisiz güncelleme.',
    ],
    architecture: [
      {
        title: 'Yetkili Sunucu Kural Motoru',
        body: 'Çok oyunculu masa oyunlarında istemciye yalnızca kendi görebileceği taş veya kartlar gönderilir. Diğer oyuncuların gizli elleri sunucu belleğinde tutulur; geçersiz hamleler masaya uygulanmadan reddedilir.',
      },
      {
        title: 'Ayrık Ön Yüz ve Socket.IO Arka Uç',
        body: 'İstemci arayüzü statik CDN üzerinde sunulurken canlı odalar ayrı Node.js 22 backend servisinde sonlanır; böylece arayüz güncellemeleri aktif oyun soketlerini düşürmez.',
      },
    ],
    limitations:
      'Platformdaki tüm oyun puanları ve masa bakiyeleri yalnızca eğlence amaçlı sanal değerlerdir; gerçek para veya nakde çevrilebilir ödül içermez.',
    faqs: [
      {
        q: 'Haking Chat oyunlarında hile nasıl engelleniyor?',
        a: 'Gizli taşlar ve kart desteleri istemciye iletilmez; her hamle Socket.IO üzerinden sunucuya gider ve Node.js kural motoru onaylamadan masaya yansımaz.',
      },
    ],
  },
  {
    slug: 'utrzone',
    page: 'proje-utrzone.html',
    name: 'UTRZONE',
    version: 'v0.11.7',
    updated: '2026-12-08',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'CS2 Ekonomi & Oyun',
    level: 'İleri Seviye · React 19 + Vite 7 + Express/Neon Full-Stack',
    levelCode: 'ileri',
    repoName: 'UnlockTR',
    repoUrl: 'https://github.com/HaKING06/UnlockTR',
    backendRepoName: 'UnlockTR-Backend',
    backendRepoUrl: 'https://github.com/HaKING06/UnlockTR-Backend',
    liveUrl: 'https://utrzone.haking.tr/',
    image: 'assets/images/projects/utrzone.webp',
    imageAlt: 'UTRZONE v0.11.7 React 19 ve Vite 7 tabanlı Türkçe oyun yamaları, kalıcı slug URL ve dinamik sitemap platformu',
    language: 'TypeScript / React 19 / Express',
    license: 'MIT',
    stack: ['React 19 + Vite 7', 'Cloudflare Worker', 'Express REST API', 'Neon PostgreSQL', 'Kalıcı SEO Slugları', 'Dinamik Sitemap API'],
    metrics: ['Frontend & API v0.11.7', 'React 19.2 · Vite 7.2 · Wrangler', 'Kalıcı Oyun Slugları & SSR SEO'],
    useCase:
      'Oyuncular için Türkçe oyun yamaları ve modlarını kalıcı SEO dostu bağlantılar, sürüm notları, topluluk geri bildirimleri ve moderasyon akışıyla tek platformda keşfetmek.',
    audience: 'Türkçe oyun yaması arayan PC oyuncuları, çeviri ekipleri ve full-stack React 19 + Express + Neon mimarisini inceleyen geliştiriciler.',
    tagline:
      'React 19.2 + Vite 7.2, kalıcı oyun slugları, sunucu destekli SEO sayfaları, dinamik sitemap API ve Neon PostgreSQL altyapılı modern Türkçe oyun yamaları platformu.',
    summary:
      'UTRZONE (utrzone.haking.tr, v0.11.7); Türkçe oyun yamaları, yerelleştirme projeleri ve topluluk modları için React 19 / Vite 7 ön yüz, Cloudflare Edge Worker ve Express + Neon PostgreSQL backend ile geliştirilmiş çoklu-depo (UnlockTR, UnlockTR-Backend, UnlockTR-Images) web platformudur.',
    whatsNew: [
      'v0.11.6–v0.11.7 (8 Aralık 2026): İncelenen oyun görselleri geri yüklendi ve galeri/oyun editörü sadeleştirildi; React 19.2, Vite 7.2 ve Wrangler Edge Worker uyumu sertleştirildi.',
      'v0.11.5: Kalıcı ve okunabilir oyun slug bağlantıları, sunucu tarafından sunulan SEO sayfaları ve otomatik güncellenen dinamik sitemap API’si yayımlandı.',
      'v0.11.4 Performans Yükseltmesi: Rota bazlı kod bölme (route bundle splitting), ilk açılış katalog önceliklendirmesi ve Frankfurt edge optimizasyonu.',
    ],
    relatedArticles: ['haber-turkce-oyun-yerellestirme-ve-utrzone.html', 'haber-neon-postgresql-serverless-mimari.html'],
    highlights: [
      'React + Vite rota bazlı bölünmüş paketlerle hızlı gezinti ve özgün koyu/kırmızı UTR tasarım dili.',
      'Express API + Neon PostgreSQL numaralandırılmış SQL göçleri ve Resend işlemsel e-posta bildirimleri.',
      'Kalıcı oyun slugları, dinamik sitemap API’si ve arama motorları için temiz sunucu-destekli meta sayfaları.',
      'Ön yüz, API ve görsel varlıkların temiz 3 ayrı depo mimarisiyle bağımsız ölçeklenmesi.',
    ],
    architecture: [
      {
        title: 'Çoklu Depo Ayrımı & Frankfurt Edge Önbellek',
        body: 'React/Vite istemcisi, Express/Neon API sunucusu ve görsel deposu ayrı yönetilir. Katalog önbelleği planlı yayın saatlerine göre otomatik geçersiz kılınır ve Frankfurt bölgesinde düşük gecikmeyle sunulur.',
      },
      {
        title: 'Dinamik Sitemap & Kalıcı Slug SEO',
        body: 'Yeni eklenen her oyun ve yama kaydı kalıcı, insan tarafından okunabilir slug üretir ve backend dinamik sitemap uç noktasına otomatik yansır.',
      },
    ],
    limitations:
      'Platformda listelenen üçüncü taraf oyun yamaları ilgili çevirmen ve geliştiricilerin sorumluluğundadır; kurulum öncesi oyun sürümü uyumluluğu ve yedekleme kontrol edilmelidir.',
    faqs: [
      {
        q: 'UTRZONE hangi teknolojilerle çalışıyor?',
        a: 'Ön yüzde TypeScript, React ve Vite; arka uçta Express ve Neon PostgreSQL; işlemsel e-postalarda Resend ve barındırmada Vercel Frankfurt edge altyapısı kullanılır.',
      },
    ],
  },
  {
    slug: 'cosmic',
    page: 'proje-cosmic.html',
    name: 'COSMIC Universe',
    version: 'v12.0',
    updated: '2026-11-14',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'CS2 Ekonomi & Oyun',
    level: 'İleri Seviye · 60 Oyunlu Modüler Canvas Motoru',
    levelCode: 'ileri',
    repoName: 'COSMIC',
    repoUrl: 'https://github.com/HaKING06/COSMIC',
    liveUrl: 'https://cosmic.haking.tr/',
    image: 'assets/images/projects/cosmic.webp',
    imageAlt: 'COSMIC Universe v12.0 60 oynanabilir uzay tarayıcı oyunu ve 24 bölümlük hikâye modu portalı',
    language: 'JavaScript / HTML5 Canvas',
    license: 'MIT',
    stack: ['HTML5 Canvas', 'WebGL', '60 Oyun Modülü', 'Lazy Loading', 'Delta-Time Fizik', '24 Bölüm Hikâye'],
    metrics: ['v12.0 · 60 Oynanabilir Oyun', '24 Bölümlük Sezon 1 Hikâyesi', 'Sıfır Kurulum · Anlık Yükleme'],
    useCase:
      'Hiçbir kurulum veya eklenti indirmeden doğrudan tarayıcıda 60 farklı uzay arcade/roguelike/boss oyunu oynamak ve ortak cephanelik/başarım sistemiyle 24 bölümlük hikâye akışını tamamlamak.',
    audience: 'Tarayıcı oyunu severler, hızlı mola oyunları arayanlar ve HTML5 Canvas modüler oyun motoru mimarisini inceleyen geliştiriciler.',
    tagline:
      '60 oynanabilir uzay temalı tarayıcı oyunu, ortak gemi cephaneliği ve 24 bölümlük Captain Nova Vex hikâye modunu sunan yüksek hızlı arcade portalı.',
    summary:
      'COSMIC Universe (cosmic.haking.tr, v12.0); arcade, roguelike, mermi cehennemi, boss savaşı, asteroit savunması ve metroidvania türlerinde 60 farklı oyunu, ortak ilerleme/cephanelik sistemini ve 24 bölümlük Sezon 1 hikâyesini isteğe bağlı yüklenen (lazy-loaded) statik bir portalda birleştirir.',
    whatsNew: [
      'v12.0 Büyük Sürüm: 60 oynanabilir oyun koleksiyonu, yenilenen Captain Nova Vex 24 bölümlük Sezon 1 hikâye akışı, ortak Armory yükseltme sistemi ve arama destekli portal kabuğu.',
    ],
    relatedArticles: ['makale-cosmic-tarayici-oyun-motoru.html', 'makale-2.html'],
    highlights: [
      '60 farklı oynanabilir uzay oyunu ve 24 bölümlük Sezon 1 hikâye modu.',
      'İsteğe bağlı modül yükleme (lazy loading) sayesinde dev tekil paket olmadan milisaniyede açılan portal.',
      '60 Hz ile 144 Hz monitörlerde tutarlı hız için delta-time (dt) ve frame-clamp fizik döngüsü.',
      'Masaüstü klavye/fare + mobil ekran içi dokunmatik kontroller ve yerel yüksek skor saklama.',
    ],
    architecture: [
      {
        title: 'İsteğe Bağlı Modül Yükleme (Lazy Game Loading)',
        body: '60 oyunun tamamı açılışta indirilmez; yalnızca kullanıcının seçtiği oyun modülü dinamik olarak yüklenir ve ortak Canvas/girdi katmanına bağlanır.',
      },
      {
        title: 'Kare Hızından Bağımsız Fizik Döngüsü',
        body: 'Yüksek yenileme hızlı ekranlarda oyunların hızlanmasını engellemek için sabit üst sınırlı delta-time güncelleme adımı kullanılır.',
      },
    ],
    limitations:
      'İlerleme ve skorlar tarayıcının yerel depolamasında saklanır; cihazlar arası bulut eşitlemesi bulunmaz.',
    faqs: [
      {
        q: 'COSMIC oyunları mobilde de çalışıyor mu?',
        a: 'Evet, duyarlı arayüz ve dokunmatik kontroller desteklenir; en hassas mermi cehennemi/arcade kontrolü masaüstünde klavye ve fareyle alınır.',
      },
    ],
  },
  {
    slug: 'copyhex',
    page: 'proje-copyhex.html',
    name: 'CopyHex',
    version: 'v1.0.6',
    updated: '2026-11-08',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'Tasarım & Web',
    level: 'Orta-İleri · OKLCH Renk Bilimi & 12 Dil PWA',
    levelCode: 'orta-ileri',
    repoName: 'copyhex',
    repoUrl: 'https://github.com/HaKING06/copyhex',
    liveUrl: 'https://copyhex.haking.tr/',
    secondaryLiveUrl: 'https://copyhex.haking.tr/studio/',
    secondaryLiveLabel: 'OKLCH Tema Stüdyosu',
    image: 'assets/images/projects/copyhex.webp',
    imageAlt: 'CopyHex v1.0.6 6.000+ HEX renk kataloğu, OKLCH 50-950 tema üretici ve WCAG kontrast stüdyosu',
    language: 'HTML / JavaScript / OKLCH',
    license: 'MIT',
    stack: ['OKLCH Renk Uzayı', 'WCAG AA/AAA', 'DTCG & CSS Token', '12 Dil', 'Canvas Palet Çıkarıcı', 'PWA'],
    metrics: ['v1.0.6 · 6.000+ HEX Renk', '12 Dil · Çevrimdışı PWA', 'Sıfır Çalışma Zamanı Bağımlılığı'],
    useCase:
      'Tek bir marka renginden algısal olarak tutarlı OKLCH 50–950 renk skalaları, açık/koyu tema rolleri, WCAG AA/AAA erişilebilirlik raporları ve üretim hazır CSS/DTCG tasarım tokenları oluşturmak.',
    audience: 'UI/UX tasarımcıları, frontend geliştiriciler, tasarım sistemi kuran ekipler ve erişilebilir koyu/açık tema hazırlayanlar.',
    tagline:
      '6.000+ HEX renk keşfi, OKLCH 50–950 tema üretici, WCAG kontrast denetimi, görselden yerel palet çıkarma ve 12 dilli DTCG/CSS token stüdyosu.',
    summary:
      'CopyHex (copyhex.haking.tr, v1.0.6); renk seçimini doğrudan üretime hazır tasarım tokenlarına dönüştüren sıfır bağımlılıklı renk mühendisliği çalışma alanıdır. 6.000+ ayrıştırılmış renk, OKLCH algısal skala üretimi, renk görme eksikliği simülasyonları, cihaz içi Canvas fotoğraf palet çıkarıcısı ve 12 dilde statik SEO koleksiyonları sunar.',
    whatsNew: [
      'v1.0.6: 12 dilde (TR, EN, DE, FR, ES, PT, RU, ZH, JA, KO, AR, HI) tam statik koleksiyonlar, çevrimdışı PWA kurulumu, DTCG JSON + CSS custom properties dışa aktarımı ve canlı arayüz önizlemeleri.',
    ],
    relatedArticles: ['yazi-copyhex-tema-tokenlari.html', 'haber-oklch-ve-koyu-tema-tasarimi.html'],
    highlights: [
      '6.000+ ayrıştırılmış HEX renginde renk ailesi, açıklık ve doygunluk filtreleriyle anlık arama.',
      'OKLCH renk uzayıyla tek tohum renkten tutarlı 50–950 skalası, açık/koyu tema ve dashboard/mobil canlı önizleme.',
      'WCAG AA/AAA metin kontrast denetimi, renk körlüğü simülasyonları ve yüklenen görselden %100 cihaz içi palet çıkarma.',
      'CSS, DTCG JSON, SVG/PNG gradyan dışa aktarımı, 12 dil desteği ve sıfır framework bağımlılığı.',
    ],
    architecture: [
      {
        title: 'Sıfır Bağımlılık + Çok Dilli Statik Üretim',
        body: 'Saf tarayıcı JavaScript’i ve statik çok dilli sayfa üretimiyle 12 dildeki tüm renk ve kılavuz sayfaları arama motorlarınca milisaniyede indekslenir.',
      },
      {
        title: 'Cihaz İçi Canvas Örnekleme',
        body: 'Görselden renk çıkarma işlemi tamamen tarayıcı Canvas API’sinde yürütülür; kullanıcı fotoğrafları hiçbir sunucuya gönderilmez.',
      },
    ],
    limitations:
      'Kontrast puanları standart sRGB/WCAG 2.x formüllerine dayanır; gerçek ürün ekranlarında farklı monitör panelleri ve ortam ışığı ayrıca kontrol edilmelidir.',
    faqs: [
      {
        q: 'CopyHex neden HSL yerine OKLCH kullanıyor?',
        a: 'HSL’de aynı açıklık değerindeki sarı ve mavi tonları insan gözüne çok farklı parlaklıkta görünür; OKLCH algısal olarak düzgün olduğu için 50–950 skalasında dengeli kontrast üretir.',
      },
    ],
  },
  {
    slug: 'notmatik',
    page: 'proje-notmatik.html',
    name: 'NotMatik',
    version: 'v3.0',
    updated: '2026-11-22',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'Eğitim & Topluluk',
    level: 'Orta-İleri · Çevrimdışı PWA & Savunmacı Hesaplama',
    levelCode: 'orta-ileri',
    repoName: 'Notmatik',
    repoUrl: 'https://github.com/HaKING06/Notmatik',
    liveUrl: 'https://notmatik.haking.tr/',
    image: 'assets/images/projects/notmatik.webp',
    imageAlt: 'NotMatik v3.0 üniversite vize final ağırlıklı ortalama hesaplama ve çevrimdışı Hedef Defterim PWA',
    language: 'JavaScript / PWA',
    license: 'MIT',
    stack: ['JavaScript', 'Service Worker PWA', 'Hedef Defterim', 'Tam Sayı Katkısı', 'Koyu/Açık Tema'],
    metrics: ['v3.0 · Çevrimdışı PWA', 'Çoklu Bileşen & Şartlı Geçiş', 'Hesapsız Yerel Hedef Defteri'],
    useCase:
      'Üniversite derslerindeki vize, final, ödev, kısa sınav ve proje ağırlıklarını hesaplamak, hedef geçme notu için gereken minimum final puanını bulmak ve tüm ders hedeflerini çevrimdışı takip etmek.',
    audience: 'Üniversite öğrencileri, dönem sonu sınav planlaması yapanlar ve sade çevrimdışı PWA örneği inceleyen geliştiriciler.',
    tagline:
      'Üniversite öğrencileri için tam sayı katkılı vize-final-proje ortalaması, gerekli final puanı ve çevrimdışı Hedef Defterim sunan PWA uygulaması.',
    summary:
      'NotMatik (notmatik.haking.tr, v3.0); vize, final, ödev, laboratuvar ve proje ağırlıklarını şeffaf biçimde hesaplayan, "finalden kaç almalıyım?" ve şartlı geçiş (DD/DC) eşiklerini anında gösteren, kayıtlı ders hedeflerini cihazda çevrimdışı tutan PWA uygulamasıdır.',
    whatsNew: [
      'v3.0 (22 Kasım 2026): Tam sayı katkısı kırılımı, yenilenen Hedef Defterim yerel ders arşivi, Service Worker çevrimdışı PWA kurulumu ve erişilebilir açık/koyu tema.',
    ],
    relatedArticles: ['rehber-not-hesaplama.html', 'yazi-notmatik-cok-bilesenli.html', 'haber-yerel-oncelikli-web-uygulamalari-pwa.html'],
    highlights: [
      'Çoklu ara bileşen (vize, ödev, quiz, proje) için anlık ağırlıklı ortalama ve tam sayı katkısı kırılımı.',
      'Hedef geçme notu ve şartlı geçiş için gereken minimum final notunun ve imkânsız senaryoların net uyarısı.',
      'Hedef Defterim: Tüm ders notlarını ve hedeflerini hesap açmadan cihazda saklama ve arama.',
      'Service Worker ile sınav haftasında internet olmadan bile çalışan mobil/masaüstü PWA.',
    ],
    architecture: [
      {
        title: 'Savunmacı Form Doğrulama',
        body: '%100’ü aşan ağırlıklar, 0–100 dışı değerler veya 100 üstü final gerektiren imkânsız hedefler sessizce yanlış çıktı vermek yerine açık matematiksel açıklamayla kullanıcıya bildirilir.',
      },
    ],
    limitations:
      'Resmî öğrenci bilgi sisteminin yerine geçmez; çan eğrisi, final barajı ve harf notu yuvarlama kuralları üniversiteden üniversiteye değişebilir.',
    faqs: [
      {
        q: 'NotMatik girdiğim notları sunucuya gönderiyor mu?',
        a: 'Hayır. Tüm hesaplamalar ve Hedef Defterim kayıtları tamamen cihazınızın tarayıcı depolamasında tutulur.',
      },
    ],
  },
  {
    slug: 'qr-scanner',
    page: 'proje-qr-scanner.html',
    name: 'QR Scanner',
    version: 'v1.1.4',
    updated: '2026-11-11',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'Tarayıcı Eklentileri',
    level: 'Orta-İleri · Paylaşılan Çekirdek & Manifest V3',
    levelCode: 'orta-ileri',
    repoName: 'QR',
    repoUrl: 'https://github.com/HaKING06/QR',
    liveUrl: 'https://qr.haking.tr/',
    image: 'assets/images/projects/qr-scanner.webp',
    imageAlt: 'QR Scanner v1.1.4 cihaz içi 7 QR türü, 2048px PNG/SVG ve Chrome/Edge Manifest V3 uzantısı',
    language: 'JavaScript / Manifest V3',
    license: 'MIT',
    stack: ['Manifest V3', 'Chrome & Edge Store', '2048px PNG / SVG', 'Cihaz İçi Kamera/Görsel', '8 Dil'],
    metrics: ['v1.1.4 · 7 QR Veri Türü', '2048px PNG + Vektör SVG', '8 Dil · %100 Cihaz İçi'],
    useCase:
      'URL, Wi-Fi, vCard, e-posta, telefon ve SMS için baskı kalitesinde (2048px PNG/SVG) filigransız QR kod üretmek ve kamera/ekran görüntüsünden gizlilik odaklı yerel tarama yapmak.',
    audience: 'Tasarımcılar, işletmeler, etkinlik düzenleyiciler, Wi-Fi şifresini sunucuya göndermeden QR üretmek isteyen herkes.',
    tagline:
      '7 QR veri türü, 2048px PNG/SVG baskı çıktısı ve cihaz içi kamera/görsel taraması sunan gizlilik odaklı web uygulaması + Chrome/Edge eklentisi.',
    summary:
      'QR Scanner (qr.haking.tr, v1.1.4); hesap, filigran veya sunucu taraflı veri işleme olmadan çalışan yerel QR araç kutusudur. Paylaşılan çekirdek modülü sayesinde web sitesi ve Chrome/Edge Manifest V3 uzantısı aynı doğrulanmış kodlama ve tarama mantığını 8 dilde sunar.',
    whatsNew: [
      'v1.1.4: Yenilenen web + açılır eklenti arayüzü, 8 dilli tam statik sayfalar (/tr/, /en/, /de/, /es/, /fr/, /pt/, /ru/, /ar/), 15 MB’a kadar sürükle-bırak/pano görsel tarama ve temiz mağaza paketleri.',
    ],
    relatedArticles: ['rehber-qr-guvenligi.html', 'yazi-qr-paylasim-baski.html', 'haber-manifest-v3-tarayici-eklentisi-rehberi.html'],
    highlights: [
      '7 QR türü (URL, Metin, gizli ağ destekli Wi-Fi, E-posta, Telefon, SMS, vCard) ve tam UTF-8 Türkçe desteği.',
      '512 / 1024 / 2048 px PNG ve sonsuz ölçeklenebilir SVG vektör dışa aktarımı + L/M/Q/H hata düzeltme.',
      'Sürükle-bırak / pano yapıştırma ile görsel çözme ve okuma bittiği anda kamerayı kapatan güvenli tarayıcı.',
      'Chrome Web Store & Microsoft Edge Add-ons paketleri ve taranan bağlantıyı otomatik açmadan önce gösteren önizleme.',
    ],
    architecture: [
      {
        title: 'Web ve Uzantı Ortak Çekirdeği',
        body: 'Kodlama, doğrulama ve formatlama mantığı shared/ modülünde tek kaynak olarak yönetilir; web uygulaması ve tarayıcı eklentisi aynı çekirdekten beslenir.',
      },
    ],
    limitations:
      'Canlı kamera taraması HTTPS ve kullanıcı kamera izni gerektirir; aşırı bulanık veya düşük kontrastlı fotoğraflarda yerel algılama başarısı düşebilir.',
    faqs: [
      {
        q: 'Oluşturduğum Wi-Fi şifresi sunucuya gönderiliyor mu?',
        a: 'Hayır. Tüm QR üretme ve görsel tarama işlemleri %100 cihaz içinde tarayıcı belleğinde gerçekleşir.',
      },
    ],
  },
  {
    slug: 'cevirmenx',
    page: 'proje-cevirmenx.html',
    name: 'ÇevirmenX',
    version: 'v1.4.0',
    updated: '2026-11-10',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'Tarayıcı Eklentileri',
    level: 'Orta-İleri · Çoklu Tarayıcı & İzole UI',
    levelCode: 'orta-ileri',
    repoName: 'CevirmenX',
    repoUrl: 'https://github.com/HaKING06/CevirmenX',
    liveUrl: 'https://cevir.haking.tr/',
    image: 'assets/images/projects/cevirmenx.webp',
    imageAlt: 'ÇevirmenX v1.4.0 Alt+T sayfa içi çeviri, kişisel sözlük ve seslendirme eklentisi',
    language: 'JavaScript / Manifest V3',
    license: 'MIT',
    stack: ['Manifest V3', 'Alt+T Kısayolu', 'Çift Yönlü Sözlük', '18 Dil', 'Seslendirme (TTS)', 'Chrome / Edge / Firefox'],
    metrics: ['v1.4.0 · API Anahtarsız', '18 Dil + Çift Yönlü Sözlük', 'Chrome · Edge · Firefox'],
    useCase:
      'Yabancı teknik doküman, makale veya web sayfasını okurken sekmeden ayrılmadan seçili metni Alt+T veya sağ tıkla anında çevirmek, sesli dinlemek ve özel terimleri kişisel sözlükte sabitlemek.',
    audience: 'Yabancı doküman okuyan geliştiriciler, öğrenciler, araştırmacılar ve hızlı sayfa içi çeviri isteyen tüm tarayıcı kullanıcıları.',
    tagline:
      'Ücretsiz ve API anahtarsız; Alt+T ile sayfa içi anlık çeviri, çift yönlü kişisel sözlük, seslendirme ve 18 dil desteği sunan çoklu tarayıcı eklentisi.',
    summary:
      'ÇevirmenX (cevir.haking.tr, v1.4.0); web sayfasından ayrılmadan seçili metni anında çevirmenizi, yerinde değiştirmenizi, sesli dinlemenizi ve özel teknik terminolojinizi çift yönlü kişisel sözlükte korumanızı sağlayan Chrome, Edge ve Firefox eklentisidir.',
    whatsNew: [
      'v1.4.0: Yenilenen Chrome/Edge/Firefox derleme hattı, çift yönlü kişisel sözlük eşleştirmesi, 4 seçilebilir tema (Midnight, Amethyst, Emerald, Amber) ve hem panelde hem çeviri balonunda seslendirme.',
    ],
    relatedArticles: ['rehber-cevirmenx.html', 'yazi-cevirmenx-sozluk.html', 'haber-manifest-v3-tarayici-eklentisi-rehberi.html'],
    highlights: [
      'Alt+T klavye kısayolu, sağ tık menüsü veya açılır çalışma alanıyla sayfa içi anlık çeviri ve yerinde değiştirme.',
      'Çift yönlü kişisel sözlük: Yazılım, akademi veya oyun terimlerinin her seferinde tutarlı çevrilmesini garanti eder.',
      '18 dilde hızlı arama, aranabilir yerel çeviri geçmişi, favoriler ve yerleşik sesli okuma.',
      'Tek kaynak kodundan otomatik üretilen Chrome, Edge ve Firefox (.xpi) paketleri.',
    ],
    architecture: [
      {
        title: 'İzole Sayfa İçi Çeviri Balonu & Çoklu Derleme',
        body: 'Çeviri balonu hedef sitenin CSS kurallarıyla çakışmayacak biçimde yalıtılır; derleme betiği Chrome, Edge ve Firefox manifest farklarını otomatik paketler.',
      },
    ],
    limitations:
      'Makine çevirisi bağlama göre hata yapabilir; kod blokları, hukuki metinler ve kritik belgelerde insan kontrolü önerilir.',
    faqs: [
      {
        q: 'ÇevirmenX kullanmak için ücretli API anahtarı gerekiyor mu?',
        a: 'Hayır. Ücretsiz ve API anahtarı yapılandırması gerektirmeden doğrudan kurulup çalışır.',
      },
    ],
  },
  {
    slug: 'tradecalc',
    page: 'proje-tradecalc.html',
    name: 'HaKING TradeCalc',
    version: 'v1.0',
    updated: '2026-10-29',
    status: 'Aktif · Canlı Servis',
    featured: false,
    category: 'CS2 Ekonomi & Oyun',
    level: 'Orta-İleri · Senaryo Analizi & Sıkı CSP',
    levelCode: 'orta-ileri',
    repoName: 'TradeCalc',
    repoUrl: 'https://github.com/HaKING06/TradeCalc',
    liveUrl: 'https://trade.haking.tr/',
    image: 'assets/images/projects/tradecalc.webp',
    imageAlt: 'HaKING TradeCalc CS2 takas maliyeti, kalan bakiye nakit eşdeğeri ve net marj senaryo planlayıcısı',
    language: 'HTML / JavaScript',
    license: 'MIT',
    stack: ['JavaScript', 'Cloudflare Pages', 'Sıkı CSP', 'JSON Yedek', 'Yerel Geçmiş'],
    metrics: ['v1.0 · Senaryo Planlayıcı', 'Kalan Bakiye Nakit Ayrımı', 'Sıkı CSP & Yerel Geçmiş'],
    useCase:
      'Bir CS2 takas sitesine girmeden önce toplam maliyeti, satış komisyonunu, charm değerini ve platformda kalan bakiyenin gerçek nakit eşdeğerini kıyaslayarak zarar riskini önceden görmek.',
    audience: 'CS2 takas platformlarını kullanan oyuncular ve işlem öncesi kâr/marj simülasyonu yapmak isteyen kullanıcılar.',
    tagline:
      'CS2 takas öncesi yatırım maliyeti, kalan platform bakiyesinin gerçek nakit eşdeğeri, charm değeri ve net marj senaryo planlayıcısı.',
    summary:
      'HaKING TradeCalc (trade.haking.tr); bir CS2 takasına girmeden önce yatırılan tutarı, hedef eşyanın değerini, satış komisyonunu, charm ek değerini ve takas sitesinde kalan bakiyenin gerçek nakit karşılığını brüt/net kârdan ayrı hesaplayarak şeffaf senaryo karşılaştırması sunar.',
    whatsNew: [
      'v1.0 Kararlı Sürüm: Görselli CS2 kataloğu, kalan bakiye nakit eşdeğeri ayrımı, günlük grafik, kâr/marj sıralamalı yerel geçmiş ve JSON içe/dışa aktarma.',
    ],
    relatedArticles: ['yazi-tradecalc-senaryolar.html', 'yazi-csell-net-satis.html'],
    highlights: [
      'Görselli CS2 kataloğunda skin, eldiven, sticker ve charm aramasıyla hızlı senaryo kurulumu.',
      'Takas sitesinde kalan bakiyenin iskonto sonrası gerçek nakit eşdeğerini ayrı raporlama.',
      'Özelleştirilebilir satış komisyonu, ilk yükleme bonusu ve charm değeri kalemleri.',
      'Sıkı CSP başlıklarıyla Cloudflare Pages dağıtımı ve yerel JSON yedekleme.',
    ],
    architecture: [
      {
        title: 'Sıkı CSP & Sıfır Sunucu Veri İzolasyonu',
        body: 'Statik HTML/JS varlıkları _headers üzerinden sıkı İçerik Güvenliği Politikası ile sunulur; tüm senaryo geçmişi yalnızca kullanıcının tarayıcısında tutulur.',
      },
    ],
    limitations:
      'Fiyat varsayımları kullanıcı tarafından girilir; otomatik canlı fiyat akışı veya getiri taahhüdü sunmaz.',
    faqs: [
      {
        q: 'Kalan platform bakiyesi neden kârdan ayrı gösteriliyor?',
        a: 'Takas platformunda kalan bakiye, komisyon ve iskonto yüzünden doğrudan aynı tutarda nakit değildir; ayrı raporlama yanıltıcı kâr algısını önler.',
      },
    ],
  },
  {
    slug: 'csname',
    page: 'proje-csname.html',
    name: 'CSNAME',
    version: 'v1.0',
    updated: '2026-12-31',
    status: 'Aktif · Günlük Katalog',
    featured: false,
    category: 'CS2 Ekonomi & Oyun',
    level: 'Orta-İleri · İndeksli TR↔EN Arama & Edge',
    levelCode: 'orta-ileri',
    repoName: 'csname',
    repoUrl: 'https://github.com/HaKING06/csname',
    liveUrl: 'https://cs.haking.tr/',
    image: 'assets/images/projects/csname.webp',
    imageAlt: 'CSNAME Türkçe İngilizce CS2 eşya ve skin adlandırma eşleştirme sözlüğü',
    language: 'JavaScript / Cloudflare Workers',
    license: 'MIT',
    stack: ['Cloudflare Workers', 'TR ↔ EN Eşleştirme', 'Otomatik Katalog', 'Türkçe Duyarsız Arama'],
    metrics: ['v1.0 · Anlık TR ↔ EN', 'Tüm CS2 Eşya Türleri', 'Cloudflare Edge Hızı'],
    useCase:
      'Oyunu Türkçe oynayan CS2 kullanıcılarının envanterlerindeki skin, kasa, sticker, charm ve ajan adlarını CSFloat, Buff veya Steam’de aramak için kesin İngilizce pazar adına anında çevirmek.',
    audience: 'Türkçe arayüzle CS2 oynayan oyuncular ve global pazar yerlerinde fiyat araştıran kullanıcılar.',
    tagline:
      'Türkçe CS2 envanter ve skin adlarını CSFloat / Steam İngilizce pazar isimleriyle tek tıkla eşleştiren görselli ve anlık sözlük.',
    summary:
      'CSNAME (cs.haking.tr); oyunu Türkçe oynayan kullanıcıların skin, sticker, charm, kasa, ajan ve müzik kiti isimlerini global pazarlarda geçerli kesin İngilizce karşılıklarıyla anında bulup tek tıkla kopyalamasını sağlayan Cloudflare Workers destekli hafif arama uygulamasıdır.',
    whatsNew: [
      'v1.0 Güncel Katalog: Silah kaplamaları, stickerlar, charmlar, ajanlar, müzik kitleri, hatıra paketleri ve aşınma (Factory New → Battle-Scarred) eşleştirmesi.',
    ],
    relatedArticles: ['makale-spread-arbitraj-mimarisi.html', 'yazi-csell-net-satis.html'],
    highlights: [
      'Türkçe eşya adını yazarak kesin İngilizce pazar adını ve tek tıkla kopyalanabilir tam metni bulma.',
      'Silah kategorisi, nadirlik derecesi, aşınma seviyesi ve eşya türü filtreleri.',
      'Görselli sonuç kartları ve Türkçe karakter duyarsız milisaniyelik istemci araması.',
      'Cloudflare Workers üzerinde sıfır kurulumla düşük gecikmeli yayın.',
    ],
    architecture: [
      {
        title: 'İstemci İçi İndeksli Türkçe Normalizasyon',
        body: 'Önceden hazırlanmış kompakt JSON kataloğu tarayıcıda ı/i, ş/s, ğ/g, ç/c duyarsız normalizasyonla süzülerek sunucu gidiş-gelişi olmadan anlık sonuç verir.',
      },
    ],
    limitations:
      'Yeni eklenen CS2 koleksiyon ve kasaları, katalog yenileme akışı çalıştırıldıktan sonra listeye dahil edilir.',
    faqs: [
      {
        q: 'CSNAME yalnızca silah skinlerini mi içeriyor?',
        a: 'Hayır; stickerlar, charmlar, müzik kitleri, ajanlar, kasalar, hatıra paketleri ve kapsüllerin tamamını kapsar.',
      },
    ],
  },
  {
    slug: 'ai-desktop',
    page: 'proje-ai-desktop.html',
    name: 'HaKING AI Desktop',
    version: 'v0.4.0',
    updated: '2026-12-01',
    status: 'Aktif · Masaüstü Sürüm',
    featured: false,
    category: 'Masaüstü & Sistem',
    level: 'İleri Seviye · Python Qt Masaüstü & Hibrit ML',
    levelCode: 'ileri',
    repoName: 'haking-ai-desktop',
    repoUrl: 'https://github.com/HaKING06/haking-ai-desktop',
    liveUrl: 'https://ai.haking.tr/download.html',
    downloadLabel: 'Desktop v0.4.0 İndir',
    image: 'assets/images/projects/ai-desktop.webp',
    imageAlt: 'HaKING AI Desktop v0.4.0 Qt tabanlı çevrimdışı yazılım hata analizi, traceback inceleyici ve hibrit arama',
    language: 'Python 3.13 / Qt',
    license: 'MIT',
    stack: ['Python 3.13', 'Qt Masaüstü UI', 'Traceback Satır Atlama', 'BM25 + TF-IDF', 'CSV Toplu Analiz', 'Markdown / JSON'],
    metrics: ['v0.4.0 · Qt Masaüstü Arayüzü', 'Windows · macOS · Linux', '%100 Çevrimdışı Analiz'],
    useCase:
      'İnternet bağlantısı veya bulut API anahtarı olmadan yerel bilgisayarda Python/çok dilli hata günlüklerini (traceback) kaynak kod satırıyla eşleştirerek analiz etmek, CSV toplu hata incelemesi yapmak ve hibrit arama deneyleri yürütmek.',
    audience: 'Yerel ve gizlilik odaklı hata ayıklama yapmak isteyen yazılım geliştiriciler, veri bilimi / bilgi erişimi öğrencileri.',
    tagline:
      'Qt tabanlı çevrimdışı hata günlüğü ve traceback inceleme stüdyosu, Markdown/JSON/CSV raporlama ve BM25 + TF-IDF hibrit arama motoru.',
    summary:
      'HaKING AI Desktop (v0.4.0); ilk kurulumun ardından %100 çevrimdışı çalışan Python 3.13 + Qt masaüstü geliştirici uygulamasıdır. Hata günlüğünü, kaynak kodu ve tanıyı tek çalışma alanında birleştirir; traceback’ten ilgili kod satırına doğrudan atlar, tekli tanıları Markdown/JSON olarak dışa aktarır, toplu CSV analizi yapar ve istenirse kullanıcının düzenlediği özeti HaKING AI web uygulamasına güvenli pano aktarımıyla devreder.',
    whatsNew: [
      'v0.4.0 (1 Aralık 2026): Tamamen yenilenen Qt masaüstü arayüzü, ai.haking.tr/download.html üzerinden doğrudan ZIP dağıtımı, yerel inceleme dosyası kaydetme/devam etme ve traceback satır vurgulama.',
      'v0.2.0–v0.3.0: Markdown & JSON tekli rapor dışa aktarımı, CSV toplu hata incelemesi, günlüğü ve kodu ayrı seçerek web HaKING AI’ya kontrollü aktarım önizlemesi.',
      'Çekirdek Bilgi Erişimi Motoru: Yazım hatalarına dayanıklı BM25 + karakter 3–4 gram TF-IDF hibrit sıralama ve tekrarlanabilir Recall@5/10 + MRR değerlendirme raporları.',
    ],
    relatedArticles: ['yazi-ai-desktop-arama.html', 'makale-1.html'],
    highlights: [
      'Qt Çalışma Alanı (v0.4.0): Hata günlüğü, kaynak kod, satır numaraları, metin araması ve vurgulanan traceback satırı yan yana.',
      'Kaldığın Yerden Devam & Dışa Aktarım: İnceleme oturumunu yerel dosyaya kaydet; tekli çıktıyı Markdown/JSON, çoklu hataları CSV olarak raporla.',
      'Çevrimdışı Çok Dilli Hata İmzası & Hibrit Arama: 10+ programlama dili için hata imzası tanıma ve BM25 + karakter n-gram TF-IDF hibrit arama çekirdeği.',
      'Gizlilik Öncelikli Web Geçişi: Kodunuz asla otomatik gönderilmez; paylaşım önizlemesini düzenleyip onayladığınızda panoya kopyalanır.',
    ],
    architecture: [
      {
        title: 'Python 3.13 + Qt Çevrimdışı Masaüstü Çekirdeği',
        body: 'İlk çalıştırmada yerel sanal ortam ve Qt bağımlılıkları otomatik kurulur; sonraki tüm traceback inceleme, CSV analizi ve model çıkarımları %100 çevrimdışı yürütülür.',
      },
      {
        title: 'Model-Agnostik Veri İşleme & Hibrit Sıralama',
        body: 'BM25 tam kelime isabetini korurken karakter n-gram TF-IDF klavye kayması ve harf eksikliklerini yakalar; değerlendirme metrikleri Cluster ID yalıtımıyla sızıntısız ölçülür.',
      },
    ],
    limitations:
      'Masaüstü kurulumu için Python 3.13 gerekir; ilk başlatmada Python/Qt paketlerini indirmek için internet bağlantısı şarttır, sonrasında tamamen çevrimdışı çalışır.',
    faqs: [
      {
        q: 'HaKING AI Desktop v0.4.0 nereden indirilir?',
        a: 'Doğrudan ai.haking.tr/download.html adresinden güncel ZIP paketini indirebilir veya GitHub deposundan kaynak kodunu inceleyebilirsiniz.',
      },
      {
        q: 'Kaynak kodlarım otomatik olarak internete gönderiliyor mu?',
        a: 'Hayır. Analiz tamamen kendi bilgisayarınızda yapılır; HaKING AI web sohbetine geçmek isterseniz yalnızca sizin seçip düzenlediğiniz önizleme metni panoya kopyalanır.',
      },
    ],
  },
];

export const LIVE_SERVICES_COUNT = new Set(
  PROJECTS.filter((p) => Boolean(p.liveUrl)).map((p) => new URL(p.liveUrl).hostname)
).size;
