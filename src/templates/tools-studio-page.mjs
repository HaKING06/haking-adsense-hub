import { getSite, getProjects, t3 } from '../data/en.mjs';
import { renderLayout, renderBreadcrumbs, esc } from './layout.mjs';

export function renderToolsStudioPage(lang = 'tr') {
  const isSub = lang === 'en' || lang === 'ar';
  const prefix = isSub ? `${lang}/` : '';
  const site = getSite(lang);
  const projects = getProjects(lang);
  const base = isSub ? '../' : '';

  const breadcrumbs = [
    { name: t3(lang, 'Ana Sayfa', 'Home', 'الرئيسية'), href: 'index.html' },
    { name: t3(lang, 'Online Araçlar Stüdyosu', 'Online Tools Studio', 'استوديو الأدوات المجانية') },
  ];

  const faqs =
    lang === 'ar'
      ? [
          { q: 'هل ترسل هذه الأدوات بياناتي إلى أي خادم؟', a: 'لا أبداً. جميع الأدوات الخمس (منشئ البرومبت، حاسبة عمولة Valve بالسنت، فاحص تباين WCAG/OKLCH، حاسبة الدرجات ومعاينة Google SERP) تعمل 100% محلياً داخل متصفحك.' },
          { q: 'لماذا تختلف حاسبة عمولة CS2 Valve عن خصم 15% ثابت؟', a: 'تحسب Valve رسوم Steam (5%) ورسوم CS2 (10%) بشكل منفصل مع تقريب للأدنى بالسنت الكامل وبحد أدنى 0.01$ لكل رسم، مما يغيّر صافي العائد خاصة في العناصر منخفضة السعر.' },
          { q: 'ماذا تعني معايير تباين WCAG AA وAAA؟', a: 'يتطلب معيار WCAG 2.1 نسبة تباين 4.5:1 على الأقل للنصوص العادية (AA) و7.0:1 للقراءة المعززة (AAA) و3.0:1 للعناوين الكبيرة.' },
          { q: 'هل يمكنني طلب أداة مخصصة أو تطبيق مشابه لموقعي؟', a: 'بالتأكيد — يمكنك فتح نافذة الطلب السريع أو زيارة صفحة اطلب مشروعك لطلب أداة تفاعلية مخصصة تعمل على متصفح عملائك بسرعة فائقة.' },
        ]
      : lang === 'en'
        ? [
            { q: 'Do any of the tools on this page send my data to a server?', a: 'No. All five tools run 100% locally in your browser (client-side JavaScript). None of your inputs leave your device.' },
            { q: 'Why does the CS2 Valve commission calculator differ from a flat 15% deduction?', a: 'Valve calculates the 5% Steam fee and 10% CS2 fee separately, flooring each deduction to whole cents with a $0.01 minimum per fee.' },
            { q: 'What do WCAG AA and AAA contrast ratios mean?', a: 'WCAG 2.1 requires at least 4.5:1 contrast for normal body copy (AA), 7.0:1 for enhanced readability (AAA), and 3.0:1 for large headings.' },
            { q: 'Which full HaKING apps offer extended versions of these tools?', a: 'Use ai.haking.tr/?mode=prompt, spread.haking.tr, copyhex.haking.tr, and notmatik.haking.tr — all free.' },
          ]
        : [
            { q: 'Bu sayfadaki araçlar verilerimi herhangi bir sunucuya gönderiyor mu?', a: 'Hayır. Prompt kurucu, CS2 Valve cent hesaplayıcı, WCAG renk kontrast stüdyosu, not hesaplayıcı ve Google SERP önizleyici tamamen kendi tarayıcınızda (client-side JavaScript) çalışır; girdiğiniz hiçbir değer sunucularımıza gönderilmez.' },
            { q: 'CS2 Valve komisyon hesabı neden düz %15 almaktan farklı sonuç verir?', a: 'Valve, Steam Topluluk Pazarında %5 Steam işlem ücreti ile %10 CS2 oyun ücretini ayrı ayrı hesaplar ve her iki kesintiyi tam cent (floor, minimum $0.01) kurallarıyla yuvarlar.' },
            { q: 'WCAG AA ve AAA kontrast oranları ne anlama gelir?', a: 'WCAG 2.1 erişilebilirlik standardına göre normal gövde metni için en az 4.5:1 kontrast oranı (AA), gelişmiş okunabilirlik için 7.0:1 (AAA) ve büyük başlıklar için 3.0:1 önerilir.' },
            { q: 'Daha gelişmiş sürümler için hangi HaKING projelerini açabilirim?', a: 'Çok turlu görev kartlı prompt üretimi için ai.haking.tr/?mode=prompt, gerçek zamanlı CS2 arbitraj için spread.haking.tr, renk paleti ve CSS/Tailwind aktarımı için copyhex.haking.tr ve ders takibi için notmatik.haking.tr servislerini ücretsiz kullanabilirsiniz.' },
          ];

  const bodyHtml = `
    <header class="page-intro">
      <div class="wrap">
        ${renderBreadcrumbs(breadcrumbs)}
        <div class="eyebrow"><span class="eyebrow-dot"></span> ${t3(lang, 'TARAYICI İÇİ 5 ÜCRETSİZ ARAÇ · SIFIR KAYIT · ANLIK SONUÇ', '5 FREE IN-BROWSER TOOLS · ZERO SIGN-UP · INSTANT CLIENT-SIDE', '5 أدوات مجانية داخل المتصفح · بدون تسجيل · نتائج فورية')}</div>
        <h1>${t3(lang, 'HaKING Online Mühendislik ve Hesaplama Stüdyosu.', 'HaKING Online Engineering &amp; Calculation Studio.', 'استوديو HaKING للأدوات الهندسية والحاسبات المباشرة.')}</h1>
        <p class="lead">${t3(
          lang,
          'Geliştiriciler, tasarımcılar, öğrenciler ve CS2 pazar takipçileri için hesap açmadan doğrudan bu sayfada çalışan <strong>5 yerel öncelikli araç</strong>. Tüm hesaplamalar cihazınızda anında yapılır.',
          'Built for engineers, designers, students, and CS2 market analysts: <strong>5 local-first utilities</strong> that run directly inside your browser with zero accounts and zero telemetry.',
          'صُممت للمطورين والمصممين والطلاب ومتابعي CS2: <strong>5 أدوات محلية سريعة</strong> تعمل مباشرة داخل متصفحك بدون إنشاء حساب أو إرسال أي بيانات.'
        )}</p>
        <div class="actions" style="margin-top:20px;">
          <a class="btn btn-accent btn-sm" href="#arac-prompt">${t3(lang, '1. AI Prompt Kurucu', '1. AI Prompt Builder', '1. منشئ برومبت AI')}</a>
          <a class="btn btn-secondary btn-sm" href="#arac-valve">${t3(lang, '2. CS2 Valve Cent', '2. CS2 Valve Cent', '2. حاسبة CS2 Valve')}</a>
          <a class="btn btn-secondary btn-sm" href="#arac-renk">${t3(lang, '3. Renk &amp; WCAG Kontrast', '3. Color &amp; WCAG Contrast', '3. الألوان وتباين WCAG')}</a>
          <a class="btn btn-secondary btn-sm" href="#arac-not">${t3(lang, '4. Ağırlıklı Not', '4. Weighted Grade', '4. حاسبة الدرجات')}</a>
          <a class="btn btn-secondary btn-sm" href="#arac-serp">${t3(lang, '5. Google SERP &amp; SEO', '5. Google SERP &amp; SEO', '5. معاينة Google SERP')}</a>
        </div>
      </div>
    </header>

    <section class="section wrap" style="display:flex;flex-direction:column;gap:36px;">

      <!-- TOOL 1: AI AGENT PROMPT BUILDER -->
      <article class="panel tool-studio-card" id="arac-prompt">
        <div class="tool-studio-head">
          <div>
            <span class="tag tag-accent">${t3(lang, 'ARAÇ 01 · YAPAY ZEKÂ', 'TOOL 01 · ARTIFICIAL INTELLIGENCE', 'أداة 01 · الذكاء الاصطناعي')}</span>
            <h2 style="margin-top:8px;">${t3(lang, 'AI Agent Prompt Kurucu (Prompt Modu Mini)', 'AI Agent Prompt Builder (Prompt Mode Mini)', 'منشئ برومبت وكلاء الذكاء الاصطناعي (Prompt Mode Mini)')}</h2>
            <p style="font-size:0.93rem;margin:6px 0 0;">${t3(lang, 'Dağınık bir isteği Codex, Claude Code, Cursor veya Antigravity gibi agentların ilk seferde hatasız uygulayabileceği yapılandırılmış teknik prompta dönüştürün.', 'Turn a loose idea into a structured technical specification that Codex, Claude Code, Cursor, or Antigravity agents can execute accurately on the first pass.', 'حوّل فكرتك السريعة إلى مواصفة تقنية منظمة ينفذها Codex أو Claude Code أو Cursor بدقة من المرة الأولى.')}</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="https://ai.haking.tr/?mode=prompt" target="_blank" rel="noopener noreferrer">${t3(lang, 'Tam Prompt Modu ↗', 'Full Prompt Mode ↗', 'النسخة الكاملة ↗')}</a>
        </div>

        <div class="grid-2" style="margin-top:20px;align-items:start;" data-prompt-builder>
          <div class="form-grid">
            <div class="grid-2">
              <div class="form-row">
                <label for="pb-agent">${t3(lang, 'Hedef AI Agent', 'Target AI Agent', 'وكيل الذكاء الاصطناعي')}</label>
                <select id="pb-agent">
                  <option>Codex / Antigravity / Claude Code</option>
                  <option>Cursor / Windsurf IDE Agent</option>
                  <option>${t3(lang, 'Genel Sohbet Modeli (Gemini / ChatGPT)', 'General Chat Model (Gemini / ChatGPT)', 'نموذج محادثة عام (Gemini / ChatGPT)')}</option>
                  <option>${t3(lang, 'Görsel / Tasarım Üretim Modeli', 'Image / Design Generation Model', 'نموذج توليد صور وتصميم')}</option>
                </select>
              </div>
              <div class="form-row">
                <label for="pb-type">${t3(lang, 'Görev Türü', 'Task Type', 'نوع المهمة')}</label>
                <select id="pb-type">
                  <option>${t3(lang, 'Mevcut Projeye Özellik Ekleme', 'Add Feature to Existing Project', 'إضافة ميزة لمشروع قائم')}</option>
                  <option>${t3(lang, 'Sıfırdan Web Uygulaması / Araç', 'New Web App / Utility From Scratch', 'تطبيق ويب جديد من الصفر')}</option>
                  <option>${t3(lang, 'Hata Ayıklama ve Performans İyileştirme', 'Debugging & Performance Optimization', 'تصحيح الأخطاء وتحسين الأداء')}</option>
                  <option>${t3(lang, 'Teknik Makale / Sunum Taslağı', 'Technical Article / Deck Draft', 'مسودة مقال تقني أو عرض')}</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <label for="pb-goal">${t3(lang, 'Kısa Görev Tanımı', 'Short Task Description', 'وصف مختصر للمهمة')}</label>
              <textarea id="pb-goal" style="min-height:92px;">${t3(
                lang,
                'Mevcut statik web projeme mobil uyumlu, hızlı açılan ve SEO meta verileri tam yeni bir araç sayfası ekle.',
                'Add a fast, mobile-ready interactive utility page with complete SEO metadata to my existing static web project.',
                'أضف صفحة أداة تفاعلية سريعة ومتوافقة مع الجوال مع بيانات SEO كاملة إلى موقعي الساكن الحالي.'
              )}</textarea>
            </div>

            <div class="form-row">
              <label>${t3(lang, 'Zorunlu Koruma Kuralları', 'Mandatory Guardrails', 'قواعد الحماية الإلزامية')}</label>
              <div class="checkbox-grid">
                <label class="check-card"><input type="checkbox" name="pb-rule" value="${t3(lang, 'Önce mevcut dosya yapısını ve tasarım sistemini oku; çalışan özellikleri bozma.', 'Inspect the existing codebase and design tokens first; do not break working features.', 'اقرأ بنية المشروع ونظام التصميم أولاً ولا تعطّل أي ميزة حالية.')}" checked><span>${t3(lang, 'Mevcut kodu koru', 'Preserve existing code', 'حافظ على الكود الحالي')}</span></label>
                <label class="check-card"><input type="checkbox" name="pb-rule" value="${t3(lang, 'Ek ücretli servis, gereksiz veritabanı veya ağır framework ekleme.', 'Do not introduce paid services, unnecessary databases, or heavy frameworks.', 'لا تضف خدمات مدفوعة أو قواعد بيانات أو مكتبات ثقيلة غير ضرورية.')}" checked><span>${t3(lang, 'Gereksiz bağımlılık ekleme', 'Avoid bloat dependencies', 'تجنب التبعيات الزائدة')}</span></label>
                <label class="check-card"><input type="checkbox" name="pb-rule" value="${t3(lang, 'Mobil (390px) ve masaüstü görünümlerde taşma ile erişilebilirlik kontrolü yap.', 'Verify responsive layout overflow and accessibility on mobile (390px) and desktop.', 'تحقق من تجاوب الجوال (390px) والحاسوب بدون أي تمرير أفقي.')}" checked><span>${t3(lang, 'Mobil &amp; UI testi yap', 'Verify mobile &amp; UI', 'اختبار الجوال والواجهة')}</span></label>
                <label class="check-card"><input type="checkbox" name="pb-rule" value="${t3(lang, 'Teslim özetinde değişen dosyaları, çalıştırılan doğrulamaları ve varsa açık riskleri listele.', 'List modified files, executed verification checks, and any open risks in the final summary.', 'اذكر الملفات المعدلة والفحوصات المنفذة في ملخص التسليم.')}" checked><span>${t3(lang, 'Doğrulama raporu ver', 'Include verification report', 'تقرير التحقق')}</span></label>
              </div>
            </div>
          </div>

          <div>
            <div class="code-block" style="margin:0;">
              <div class="code-head">
                <span dir="ltr">${t3(lang, 'denetlenmis-agent-promptu.md', 'verified-agent-prompt.md', 'verified-agent-prompt.md')}</span>
                <button type="button" class="copy-code-btn" id="pb-copy-btn" data-copy-text="">${t3(lang, 'Promptu Kopyala', 'Copy Prompt', 'نسخ البرومبت')}</button>
              </div>
              <pre id="pb-output" style="white-space:pre-wrap;min-height:245px;"></pre>
            </div>
            <p style="font-size:0.82rem;color:var(--ink-muted);margin:10px 0 0;">${t3(
              lang,
              'Çok turlu karar belleği ve çelişki denetimi için <a href="haking-ai-prompt-modu.html">HaKING AI Prompt Modu v1.23.2 rehberini</a> inceleyin.',
              'For multi-turn decision memory and contradiction auditing, explore <a href="proje-haking-ai.html">HaKING AI v1.23.2</a>.',
              'للذاكرة متعددة الجولات وتدقيق التناقضات، استكشف <a href="proje-haking-ai.html">HaKING AI v1.23.2</a>.'
            )}</p>
          </div>
        </div>
      </article>

      <!-- TOOL 2: CS2 VALVE CENT -->
      <article class="panel tool-studio-card" id="arac-valve">
        <div class="tool-studio-head">
          <div>
            <span class="tag tag-forest">${t3(lang, 'ARAÇ 02 · CS2 EKONOMİ', 'TOOL 02 · CS2 ECONOMY', 'أداة 02 · اقتصاد CS2')}</span>
            <h2 style="margin-top:8px;">${t3(lang, 'CS2 Valve Cent Komisyon, Net Kâr &amp; Başa Baş Hesaplayıcı', 'CS2 Valve Cent Commission, Net Profit &amp; Break-Even Calculator', 'حاسبة عمولة Steam/CS2 بالسنت وصافي الربح ونقطة التعادل')}</h2>
            <p style="font-size:0.93rem;margin:6px 0 0;">${t3(lang, 'Steam Topluluk Pazarının gerçek <code>floor</code> tam-cent kesinti tablosuyla (%5 Steam + %10 CS2, min $0.01) net cüzdan gelirini, ROI oranını ve zarar etmemek için gereken minimum satış fiyatını hesaplar.', 'Uses the exact Steam Community Market <code>floor</code> whole-cent deduction rules (5% Steam + 10% CS2, min $0.01) to compute net wallet payout, ROI, and break-even price.', 'تستخدم قواعد خصم Valve الفعلية بالسنت الكامل (5% Steam + 10% CS2 بحد أدنى 0.01$) لحساب صافي المحفظة ونسبة ROI وأدنى سعر بيع بلا خسارة.')}</p>
          </div>
          <div class="actions">
            <a class="btn btn-secondary btn-sm" href="https://spread.haking.tr/" target="_blank" rel="noopener noreferrer">SPREAD v14.3.1 ↗</a>
            <a class="btn btn-secondary btn-sm" href="https://csell.haking.tr/" target="_blank" rel="noopener noreferrer">CSELL v1.2.1 ↗</a>
          </div>
        </div>

        <div class="tool-panel" style="margin:18px 0 0;" data-valve-sim>
          <div class="grid-3">
            <div class="form-row"><label for="vc-buy">${t3(lang, 'Alış Maliyeti ($ USD)', 'Buy Cost ($ USD)', 'سعر الشراء ($ USD)')}</label><input id="vc-buy" type="number" min="0.01" max="50000" step="0.01" value="68.50"></div>
            <div class="form-row"><label for="vc-sell">${t3(lang, 'Steam Alıcı Satış Fiyatı ($ USD)', 'Steam Buyer Price ($ USD)', 'سعر البيع للمشتري ($ USD)')}</label><input id="vc-sell" type="number" min="0.03" max="50000" step="0.01" value="94.90"></div>
            <div class="form-row"><label for="vc-qty">${t3(lang, 'Adet', 'Quantity', 'الكمية')}</label><input id="vc-qty" type="number" min="1" max="500" step="1" value="1"></div>
          </div>
          <div id="vc-result" class="callout callout-forest" style="margin:16px 0 0;" aria-live="polite"></div>
          <p id="vc-breakeven" class="mono" style="margin:10px 0 0;font-size:0.83rem;color:var(--ink-2);" aria-live="polite"></p>
        </div>
      </article>

      <!-- TOOL 3: OKLCH / WCAG -->
      <article class="panel tool-studio-card" id="arac-renk">
        <div class="tool-studio-head">
          <div>
            <span class="tag tag-ochre">${t3(lang, 'ARAÇ 03 · TASARIM &amp; ERİŞİLEBİLİRLİK', 'TOOL 03 · DESIGN &amp; ACCESSIBILITY', 'أداة 03 · التصميم وإمكانية الوصول')}</span>
            <h2 style="margin-top:8px;">${t3(lang, 'Renk Dönüştürücü (HEX · RGB · HSL · OKLCH) &amp; WCAG Kontrast Stüdyosu', 'Color Converter (HEX · RGB · HSL · OKLCH) &amp; WCAG Contrast Studio', 'محوّل الألوان (HEX · RGB · HSL · OKLCH) وفاحص تباين WCAG')}</h2>
            <p style="font-size:0.93rem;margin:6px 0 0;">${t3(lang, 'Metin/zemin kontrast oranını WCAG 2.1 AA/AAA standartlarına göre ölçün, OKLCH karşılığını alın ve CSS token olarak kopyalayın.', 'Measure text/surface contrast against WCAG 2.1 AA/AAA thresholds, inspect perceptual OKLCH coordinates, and copy CSS variables.', 'قِس نسبة تباين النص والخلفية وفق معيار WCAG 2.1 AA/AAA واستخرج قيم OKLCH ومتغيرات CSS بنقرة واحدة.')}</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="https://copyhex.haking.tr/" target="_blank" rel="noopener noreferrer">${t3(lang, 'CopyHex Stüdyosu ↗', 'CopyHex Studio ↗', 'استوديو CopyHex ↗')}</a>
        </div>

        <div class="grid-2" style="margin-top:20px;align-items:start;" data-color-studio>
          <div class="form-grid">
            <div class="grid-2">
              <div class="form-row">
                <label for="cs-fg-hex">${t3(lang, 'Metin / Ön Plan Rengi', 'Text / Foreground Color', 'لون النص / الأمامية')}</label>
                <div class="color-input-row">
                  <input id="cs-fg-pick" type="color" value="#EEEAE1" aria-label="Foreground color">
                  <input id="cs-fg-hex" type="text" value="#EEEAE1" maxlength="7" class="mono" dir="ltr">
                </div>
              </div>
              <div class="form-row">
                <label for="cs-bg-hex">${t3(lang, 'Arka Plan Rengi', 'Background Color', 'لون الخلفية')}</label>
                <div class="color-input-row">
                  <input id="cs-bg-pick" type="color" value="#121415" aria-label="Background color">
                  <input id="cs-bg-hex" type="text" value="#121415" maxlength="7" class="mono" dir="ltr">
                </div>
              </div>
            </div>

            <div class="actions">
              <button type="button" class="btn btn-secondary btn-sm" data-cs-preset="#EEEAE1|#121415">${t3(lang, 'HaKING Koyu', 'HaKING Dark', 'داكن HaKING')}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-cs-preset="#161819|#F6F3EC">${t3(lang, 'HaKING Açık', 'HaKING Light', 'فاتح HaKING')}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-cs-preset="#FFFFFF|#B83B1A">${t3(lang, 'Terakota CTA', 'Terracotta CTA', 'برتقالي CTA')}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-cs-preset="#FFFFFF|#165C45">${t3(lang, 'Çam Yeşili', 'Forest Green', 'أخضر زمردي')}</button>
              <button type="button" class="btn btn-secondary btn-sm" id="cs-swap">${t3(lang, '⇄ Değiştir', '⇄ Swap', '⇄ تبديل')}</button>
            </div>

            <div class="table-scroll" style="margin:0;">
              <table>
                <thead><tr><th>${t3(lang, 'Format', 'Format', 'الصيغة')}</th><th>${t3(lang, 'Ön Plan', 'Foreground', 'النص')}</th><th>${t3(lang, 'Arka Plan', 'Background', 'الخلفية')}</th></tr></thead>
                <tbody>
                  <tr><th>RGB</th><td class="mono" dir="ltr" id="cs-fg-rgb"></td><td class="mono" dir="ltr" id="cs-bg-rgb"></td></tr>
                  <tr><th>HSL</th><td class="mono" dir="ltr" id="cs-fg-hsl"></td><td class="mono" dir="ltr" id="cs-bg-hsl"></td></tr>
                  <tr><th>OKLCH</th><td class="mono" dir="ltr" id="cs-fg-oklch"></td><td class="mono" dir="ltr" id="cs-bg-oklch"></td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:14px;">
            <div id="cs-preview" class="color-preview-box">
              <span class="mono" style="font-size:0.74rem;letter-spacing:0.08em;text-transform:uppercase;opacity:0.8;">${t3(lang, 'CANLI TİPOGRAFİ ÖNİZLEMESİ', 'LIVE TYPOGRAPHY PREVIEW', 'معاينة حية للتباين')}</span>
              <h3 style="margin:6px 0;font-size:1.45rem;color:inherit;">${t3(lang, 'Gerçek okunabilirlik kontrastla başlar.', 'Real readability starts with contrast.', 'وضوح القراءة الحقيقي يبدأ بالتباين الصحيح.')}</h3>
              <p style="margin:0;font-size:0.94rem;color:inherit;opacity:0.92;">${t3(lang, 'Bu metin seçtiğiniz ön plan ve arka plan renklerinin WCAG 2.1 okunabilirliğini anlık gösterir.', 'This sample reflects live on-screen legibility for your chosen colors against WCAG 2.1.', 'يعرض هذا النص وضوح القراءة الفعلي للألوان المختارة وفق معايير WCAG 2.1.')}</p>
            </div>

            <div class="wcag-score-bar">
              <div>
                <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${t3(lang, 'WCAG 2.1 KONTRAST ORANI', 'WCAG 2.1 CONTRAST RATIO', 'نسبة التباين WCAG 2.1')}</span>
                <div id="cs-ratio" dir="ltr" style="font-family:var(--font-display);font-size:1.9rem;font-weight:700;line-height:1.1;">-- : 1</div>
              </div>
              <div class="wcag-badges" id="cs-badges"></div>
            </div>

            <button type="button" class="btn btn-accent btn-sm" id="cs-copy-css" data-copy-text="">${t3(lang, 'CSS Değişkenlerini Kopyala', 'Copy CSS Variables', 'نسخ متغيرات CSS')}</button>
          </div>
        </div>
      </article>

      <!-- TOOL 4: WEIGHTED GRADE -->
      <article class="panel tool-studio-card" id="arac-not">
        <div class="tool-studio-head">
          <div>
            <span class="tag tag-accent">${t3(lang, 'ARAÇ 04 · EĞİTİM &amp; ÖĞRENCİ', 'TOOL 04 · EDUCATION &amp; STUDENTS', 'أداة 04 · التعليم والطلاب')}</span>
            <h2 style="margin-top:8px;">${t3(lang, 'Üniversite Ağırlıklı Not &amp; Hedef Final Hesaplayıcı (NotMatik Mini)', 'University Weighted Grade &amp; Target Final Calculator (NotMatik Mini)', 'حاسبة المعدل الجامعي الموزون ودرجة الامتحان النهائي (NotMatik Mini)')}</h2>
            <p style="font-size:0.93rem;margin:6px 0 0;">${t3(lang, 'Vize ve ödev/lab ağırlıklarını girerek hedeflediğiniz dönem ortalaması için finalden almanız gereken minimum puanı hesaplayın.', 'Enter your midterm and homework/lab scores with weights to calculate the minimum final exam score needed.', 'أدخل درجات الاختبار النصفي والواجبات وأوزانها لمعرفة أقل درجة مطلوبة في النهائي لتحقيق معدلك المستهدف.')}</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="https://notmatik.haking.tr/" target="_blank" rel="noopener noreferrer">NotMatik v3.0 ↗</a>
        </div>

        <div class="tool-panel" style="margin:18px 0 0;" data-grade-sim>
          <div class="grid-3">
            <div class="form-row"><label for="sim-vize">${t3(lang, 'Vize Notu (0–100)', 'Midterm Score (0–100)', 'درجة النصفي (0–100)')}</label><input id="sim-vize" type="number" min="0" max="100" value="64"></div>
            <div class="form-row"><label for="sim-vize-w">${t3(lang, 'Vize Ağırlığı (%)', 'Midterm Weight (%)', 'وزن النصفي (%)')}</label><input id="sim-vize-w" type="number" min="0" max="90" value="30"></div>
            <div class="form-row"><label for="sim-odev">${t3(lang, 'Ödev / Lab Notu (0–100)', 'Homework / Lab Score (0–100)', 'درجة الواجبات/المعمل (0–100)')}</label><input id="sim-odev" type="number" min="0" max="100" value="82"></div>
            <div class="form-row"><label for="sim-odev-w">${t3(lang, 'Ödev Ağırlığı (%)', 'Homework Weight (%)', 'وزن الواجبات (%)')}</label><input id="sim-odev-w" type="number" min="0" max="80" value="15"></div>
            <div class="form-row"><label for="sim-hedef">${t3(lang, 'Hedef Ortalama', 'Target Average', 'المعدل المستهدف')}</label><input id="sim-hedef" type="number" min="1" max="100" value="70"></div>
          </div>
          <div id="sim-result" class="callout callout-forest" style="margin:16px 0 0;" aria-live="polite"></div>
        </div>
      </article>

      <!-- TOOL 5: SERP -->
      <article class="panel tool-studio-card" id="arac-serp">
        <div class="tool-studio-head">
          <div>
            <span class="tag tag-forest">${t3(lang, 'ARAÇ 05 · TEKNİK SEO &amp; YAYINCILIK', 'TOOL 05 · TECHNICAL SEO &amp; PUBLISHING', 'أداة 05 · السيو التقني والنشر')}</span>
            <h2 style="margin-top:8px;">${t3(lang, 'Google SERP, Meta Uzunluk &amp; Okuma Süresi Önizleyici', 'Google SERP, Meta Length &amp; Reading Time Previewer', 'معاينة نتائج بحث Google SERP وطول الوصف ووقت القراءة')}</h2>
            <p style="font-size:0.93rem;margin:6px 0 0;">${t3(lang, 'Sayfa başlığınızın ve meta açıklamanızın Google arama sonuçlarında kesilmeden nasıl görüneceğini canlı test edin.', 'Preview how your page title and meta description render in Google search snippets and measure reading time.', 'عاين شكل عنوان صفحتك والوصف التعريفي في نتائج Google بدقة وقِس عدد الكلمات ووقت القراءة.')}</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="${isSub ? 'projects.html' : 'haber-statik-site-uretimi-ve-teknik-seo.html'}">${t3(lang, 'Teknik SEO Rehberi →', 'Explore All Projects →', 'استكشف جميع المشاريع →')}</a>
        </div>

        <div class="grid-2" style="margin-top:20px;align-items:start;" data-serp-tool>
          <div class="form-grid">
            <div class="form-row">
              <label for="serp-title">${t3(lang, 'Sayfa Başlığı', 'Page Title', 'عنوان الصفحة')} (<code>&lt;title&gt;</code>) · <span class="mono" id="serp-title-stat">0 / 60</span></label>
              <input id="serp-title" type="text" maxlength="120" value="${t3(lang, 'HaKING — Açık Kaynak Yazılım Stüdyosu & Teknoloji Yayını', 'HaKING — Open-Source Software Studio & Engineering Hub', 'HaKING — استوديو البرمجيات المفتوحة وهندسة الويب')}">
            </div>
            <div class="form-row">
              <label for="serp-url">${t3(lang, 'Görünen URL Yolu', 'Display URL Path', 'الرابط الظاهر')}</label>
              <input id="serp-url" type="text" maxlength="120" value="https://haking.tr/${prefix}araclar.html" class="mono" dir="ltr">
            </div>
            <div class="form-row">
              <label for="serp-desc">${t3(lang, 'Meta Açıklama', 'Meta Description', 'الوصف التعريفي')} (<code>description</code>) · <span class="mono" id="serp-desc-stat">0 / 155</span></label>
              <textarea id="serp-desc" style="min-height:84px;" maxlength="320">${t3(
                lang,
                'Yapay zekâ prompt kurucu, CS2 Valve cent hesaplayıcı, OKLCH & WCAG kontrast stüdyosu, not hesaplayıcı ve Google SERP önizleyici tek sayfada ücretsiz.',
                'AI Prompt Builder, CS2 Valve Cent calculator, OKLCH & WCAG contrast studio, weighted grade simulator, and Google SERP previewer — free in-browser.',
                'منشئ برومبت AI وحاسبة Valve Cent واستوديو ألوان OKLCH/WCAG وحاسبة الدرجات ومعاينة Google SERP مجاناً في متصفحك.'
              )}</textarea>
            </div>
            <div class="form-row">
              <label for="serp-body">${t3(lang, 'İçerik Metni (Kelime &amp; Okuma Süresi Ölçümü)', 'Draft Copy (Word Count &amp; Reading Time)', 'نص المحتوى (حساب الكلمات ووقت القراءة)')}</label>
              <textarea id="serp-body" style="min-height:84px;">${t3(
                lang,
                'Statik HTML sayfaları kenar önbellekten milisaniyeler içinde servis edilir. Doğru yapılandırılmış başlık, kanonik URL ve JSON-LD şemaları Google, Bing ve yapay zekâ arama motorlarında görünürlüğü güçlendirir.',
                'Static HTML pages are served from edge caches in milliseconds. Structured titles, canonical URLs, hreflang alternates, and JSON-LD schemas strengthen visibility across Google, Bing, and AI search engines.',
                'تُخدم صفحات HTML الساكنة من ذاكرة الحافة خلال أجزاء من الثانية، وتعزز وسوم hreflang وJSON-LD ظهور موقعك في Google وBing ومحركات البحث الذكية.'
              )}</textarea>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="serp-preview-card">
              <div class="serp-preview-crumb">
                <img src="${base}assets/images/brand/logo-64.png" alt="" width="20" height="20" style="border-radius:4px;">
                <div>
                  <strong style="font-size:0.84rem;display:block;line-height:1.1;">haking.tr</strong>
                  <span class="mono" dir="ltr" id="serp-out-url" style="font-size:0.74rem;color:var(--ink-muted);">https://haking.tr/${prefix}araclar.html</span>
                </div>
              </div>
              <div id="serp-out-title" class="serp-preview-title"></div>
              <p id="serp-out-desc" class="serp-preview-desc"></p>
            </div>

            <div class="callout" id="serp-metrics" style="margin:0;" aria-live="polite"></div>
          </div>
        </div>
      </article>

    </section>

    <section class="section section-band">
      <div class="wrap prose prose-wide">
        <h2>${t3(lang, 'Neden yerel öncelikli (client-side) ücretsiz araçlar geliştiriyoruz?', 'Why we build local-first (client-side) free engineering tools', 'لماذا نبني أدوات هندسية مجانية تعمل محلياً على جهازك؟')}</h2>
        <p>${t3(
          lang,
          '<strong>HaKING Online Araçlar Stüdyosu</strong> tamamen yerel öncelikli çalışır: tüm hesaplama mantığı tarayıcınızda milisaniyeler içinde yürütülür ve girdiğiniz veriler cihazınızdan dışarı çıkmaz.',
          '<strong>HaKING Online Tools Studio</strong> executes every calculation locally in your browser in milliseconds — zero accounts, zero server lag, and zero data leaves your device.',
          'يعمل <strong>استوديو أدوات HaKING</strong> محلياً بالكامل داخل متصفحك خلال أجزاء من الثانية — بدون حسابات أو بطء خوادم ودون مغادرة بياناتك لجهازك.'
        )}</p>
        <p>${t3(
          lang,
          `Buradaki araçların her biri doğrudan <a href="projects.html">${projects.length} açık kaynak GitHub projemizden</a> birinin çekirdek algoritmasını taşır.`,
          `Each utility distills the core algorithm of one of our <a href="projects.html">${projects.length} open-source GitHub products</a> (SPREAD v14.3.1, CSELL, CopyHex, NotMatik, HaKING AI).`,
          `تستمد كل أداة خوارزميتها الأساسية من أحد <a href="projects.html">مشاريعنا المفتوحة الـ ${projects.length}</a> (SPREAD v14.3.1 وCSELL وCopyHex وNotMatik وHaKING AI).`
        )}</p>

        <h2>${t3(lang, 'Sıkça Sorulan Sorular', 'Frequently Asked Questions', 'الأسئلة الشائعة')}</h2>
        <div class="faq-list">
          ${faqs.map((f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    lang,
    title: t3(
      lang,
      'Ücretsiz Online Mühendislik Araçları (5 Araç) | HaKING',
      'Free Online Engineering Tools Studio (5 Tools) | HaKING',
      'استوديو الأدوات الهندسية المجانية (5 أدوات) | HaKING'
    ),
    description: t3(
      lang,
      'AI Agent Prompt Kurucu, CS2 Valve Cent hesaplayıcı, OKLCH & WCAG kontrast stüdyosu, not hesaplayıcı ve Google SERP önizleyici — sıfır kayıtla ücretsiz.',
      'AI Agent Prompt Builder, CS2 Valve Cent fee & break-even calculator, OKLCH & WCAG contrast studio, weighted grade simulator, and Google SERP previewer — free in-browser.',
      'منشئ برومبت AI وحاسبة عمولة CS2 Valve واستوديو ألوان WCAG/OKLCH وحاسبة الدرجات ومعاينة Google SERP مجاناً داخل متصفحك.'
    ),
    canonicalPath: `${prefix}araclar.html`,
    trPath: 'araclar.html',
    enPath: 'en/araclar.html',
    arPath: 'ar/araclar.html',
    activeNav: 'tools',
    breadcrumbs,
    bodyHtml,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: t3(lang, 'HaKING Online Mühendislik ve Hesaplama Stüdyosu', 'HaKING Online Engineering & Calculation Studio', 'استوديو HaKING للأدوات الهندسية'),
        url: `${site.domain}/${prefix}araclar.html`,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        inLanguage: lang === 'ar' ? 'ar-SA' : lang === 'en' ? 'en-US' : 'tr-TR',
        author: { '@id': `${site.domain}/#person` },
        offers: { '@type': 'Offer', price: '0', priceCurrency: lang === 'tr' ? 'TRY' : 'USD' },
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
