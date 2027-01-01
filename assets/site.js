/* HaKING (haking.tr) — v12.0 Trilingual TR/EN/AR + Scroll-Sync + Quick Order Hub + GSAP/Lenis/Three.js */
(() => {
  'use strict';

  const LANG = document.documentElement.lang === 'en' ? 'en' : document.documentElement.lang === 'ar' ? 'ar' : 'tr';
  const IS_EN = LANG === 'en';
  const IS_AR = LANG === 'ar';
  const LOCALE = IS_EN ? 'en-US' : IS_AR ? 'ar-SA' : 'tr-TR';
  const tr3 = (tr, en, ar) => (IS_AR ? (ar ?? en) : IS_EN ? en : tr);
  const STORAGE_THEME = 'haking_theme_v2';
  const STORAGE_BOOKMARKS = 'haking_bookmarks_v2';
  const STORAGE_COOKIE = 'haking_cookie_pref_v2';
  const STORAGE_SOUND = 'haking_sound_v1';
  const STORAGE_LANG_SCROLL = 'haking_lang_scroll_v1';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const trLower = (s) => String(s || '').toLocaleLowerCase(LOCALE).trim();
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let lenisInstance = null;
  let openQuickViewSlugFn = null;
  let openOrderModalFn = null;
  let toggleSoundFn = null;
  let playSynthFn = () => {};
  let pendingLangScrollData = null;

  function isAnyModalOpen() {
    return Boolean(
      ($('#search-modal') && !$('#search-modal').hidden) ||
      ($('#bookmarks-modal') && !$('#bookmarks-modal').hidden) ||
      ($('#project-quickview-modal') && !$('#project-quickview-modal').hidden) ||
      ($('#order-modal') && !$('#order-modal').hidden) ||
      ($('#lightbox-modal') && !$('#lightbox-modal').hidden)
    );
  }

  function closeMobileDrawerIfOpen() {
    const menu = $('#nav-links');
    const toggle = $('.nav-toggle');
    document.documentElement.classList.remove('drawer-open');
    if (menu && menu.classList.contains('is-open')) {
      menu.classList.remove('is-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
  }

  function syncBodyScrollLock() {
    const drawerOpen = Boolean($('#nav-links')?.classList.contains('is-open'));
    const modalOpen = isAnyModalOpen();
    const locked = drawerOpen || modalOpen;
    document.documentElement.classList.toggle('modal-open', locked);
    document.body.style.overflow = locked ? 'hidden' : '';
    if (lenisInstance) {
      if (locked) lenisInstance.stop();
      else lenisInstance.start();
    }
    const mobileBar = $('#mobile-sticky-bar');
    if (mobileBar && locked) mobileBar.hidden = true;
  }

  function smoothScrollToTarget(elOrY) {
    if (lenisInstance) {
      lenisInstance.scrollTo(elOrY, { offset: typeof elOrY === 'number' ? 0 : -88, duration: 0.95 });
      return;
    }
    if (typeof elOrY === 'number') {
      window.scrollTo({ top: elOrY, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    } else if (elOrY) {
      const top = Math.max(0, elOrY.getBoundingClientRect().top + window.scrollY - 88);
      window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }

  function escHtml(str = '') {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* -----------------------------------------------------------------------
     0. Tactile Toast Notification Feedback
     ----------------------------------------------------------------------- */
  function showToast(message) {
    const stack = $('#toast-stack');
    if (!stack || !message) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = message;
    stack.appendChild(item);
    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(6px)';
      item.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => item.remove(), 200);
    }, 2200);
  }

  /* -----------------------------------------------------------------------
     1. Theme Switcher (Midnight Obsidian <-> Warm Archival Paper)
     ----------------------------------------------------------------------- */
  function applyTheme(theme) {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
    const metaTheme = $('#meta-theme-color') || $('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0d0f11' : '#f5f2eb');
    $$('[data-theme-toggle]').forEach((btn) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute(
        'aria-label',
        isDark
          ? tr3('Açık kağıt temasına geç', 'Switch to Light Archival Paper theme', 'التبديل إلى المظهر النهاري')
          : tr3('Koyu obsidyen temasına geç', 'Switch to Dark Obsidian theme', 'التبديل إلى المظهر الليلي')
      );
      const lbl = $('[data-theme-icon]', btn);
      if (lbl) lbl.textContent = isDark ? '☀' : '☾';
    });
  }

  function toggleTheme(announce = true) {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_THEME, next);
    applyTheme(next);
    if (announce) {
      showToast(
        next === 'dark'
          ? tr3('Koyu Obsidyen tema aktif', 'Dark Obsidian theme active', 'تم تفعيل المظهر الليلي')
          : tr3('Açık Arşiv Kâğıdı tema aktif', 'Light Archival Paper theme active', 'تم تفعيل المظهر النهاري')
      );
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    const initial = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    applyTheme(initial);
    $$('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => toggleTheme(true));
    });
  }

  /* -----------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ----------------------------------------------------------------------- */
  function initNav() {
    const toggle = $('.nav-toggle');
    const menu = $('#nav-links');
    if (!toggle || !menu) return;
    const setOpen = (open) => {
      menu.classList.toggle('is-open', open);
      document.documentElement.classList.toggle('drawer-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      syncBodyScrollLock();
    };
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setOpen(false);
    });
  }

  /* -----------------------------------------------------------------------
     3. Interactive Ambient Hero Constellation Canvas + Click Pulse Ripples
     ----------------------------------------------------------------------- */
  function initHeroCanvas() {
    const canvas = $('#hero-canvas');
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const section = canvas.closest('.hero-kinetic');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    const ripples = [];
    let rafId = 0;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(260, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 720 ? 20 : 44;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: 1.4 + (i % 3) * 0.65,
        tone: i % 5 === 0 ? 'accent' : i % 4 === 0 ? 'forest' : 'ink',
      }));
    };

    const draw = () => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const colAccent = isDark ? 'rgba(239,111,72,' : 'rgba(184,59,26,';
      const colForest = isDark ? 'rgba(61,209,155,' : 'rgba(22,92,69,';
      const colInk = isDark ? 'rgba(243,241,235,' : 'rgba(22,24,25,';

      // Draw expanding click pulse waves
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += 4.2;
        rp.alpha *= 0.96;
        if (rp.alpha < 0.015 || rp.r > 260) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `${colAccent}${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 1) {
            n.x += (dx / dist) * 0.34;
            n.y += (dy / dist) * 0.34;
          }
        }
      }

      const maxDist = width < 720 ? 115 : 150;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * (isDark ? 0.16 : 0.11);
            ctx.strokeStyle = `${colInk}${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dp < 165) {
            const alpha = (1 - dp / 165) * 0.3;
            ctx.strokeStyle = `${colAccent}${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const col = n.tone === 'accent' ? colAccent : n.tone === 'forest' ? colForest : colInk;
        ctx.fillStyle = `${col}${n.tone === 'ink' ? (isDark ? 0.28 : 0.2) : 0.58})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!rafId && isVisible && !document.hidden) rafId = requestAnimationFrame(draw);
    };

    if (section) {
      if (hasFinePointer()) {
        section.addEventListener('pointermove', (e) => {
          const r = canvas.getBoundingClientRect();
          pointer.x = e.clientX - r.left;
          pointer.y = e.clientY - r.top;
          pointer.active = true;
        }, { passive: true });
        section.addEventListener('pointerleave', () => { pointer.active = false; });
      }
      section.addEventListener('pointerdown', (e) => {
        if (e.target.closest('a, button, input, select')) return;
        const r = canvas.getBoundingClientRect();
        ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 6, alpha: 0.48 });
      }, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) start();
      }, { threshold: 0.02 });
      io.observe(canvas);
    }

    document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
    window.addEventListener('resize', resize, { passive: true });
    resize();
    start();
  }

  /* -----------------------------------------------------------------------
     4. Kinetic Pointer Effects (Spotlight, Subtle 3D Tilt & Magnetic CTAs)
     ----------------------------------------------------------------------- */
  function initKineticPointers() {
    if (prefersReducedMotion() || !hasFinePointer()) return;

    $$('[data-spotlight]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      }, { passive: true });
    });

    $$('[data-tilt]').forEach((el) => {
      let frame = 0;
      const maxTilt = el.classList.contains('hero-stage') ? 2.6 : 4.0;
      el.addEventListener('pointermove', (e) => {
        if (el.dataset.activeMode === 'cli') return;
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
          const py = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
          el.style.transform = `perspective(1100px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg) translateY(-2px)`;
        });
      }, { passive: true });
      el.addEventListener('pointerleave', () => {
        if (frame) { cancelAnimationFrame(frame); frame = 0; }
        el.style.transform = '';
      });
    });

    $$('.btn-magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px, 0)`;
      }, { passive: true });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* -----------------------------------------------------------------------
     5. Animated Metric Counters & Desktop Right-Edge Section Spy Rail
     ----------------------------------------------------------------------- */
  function initAnimatedCounters() {
    const counters = $$('[data-count-to]');
    if (!counters.length || prefersReducedMotion() || !('IntersectionObserver' in window)) return;

    const run = (el) => {
      const target = Number(el.dataset.countTo) || 0;
      if (!target) return;
      const duration = 900;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          run(en.target);
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => obs.observe(c));
  }

  function initSectionRail() {
    const rail = $('[data-section-rail]');
    if (!rail || !('IntersectionObserver' in window)) return;
    const links = $$('[data-rail-link]', rail);
    const sections = links.map((a) => document.getElementById(a.dataset.railLink)).filter(Boolean);
    if (!sections.length) return;

    const setActive = (id) => {
      links.forEach((a) => a.classList.toggle('is-active', a.dataset.railLink === id));
    };
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.01 }
    );
    sections.forEach((s) => obs.observe(s));
    setActive(sections[0].id);
  }

  /* -----------------------------------------------------------------------
     6. Dual-Mode Hero Stage (Live Swipeable Preview + Interactive HaKING CLI)
     ----------------------------------------------------------------------- */
  let switchHeroStageMode = null;

  function initHeroStage() {
    const stage = $('[data-hero-stage]');
    if (!stage) return;
    const tabs = $$('[data-stage-tab]', stage);
    const modeBtns = $$('[data-stage-mode]', stage);
    const previewPanel = $('[data-stage-panel="preview"]', stage);
    const cliPanel = $('[data-stage-panel="cli"]', stage);
    const swipeZone = $('[data-stage-swipe]', stage);
    const imgEl = $('[data-stage-img]', stage);
    const urlEl = $('[data-stage-url]', stage);
    const statusEl = $('[data-stage-status]', stage);
    const catEl = $('[data-stage-cat]', stage);
    const verEl = $('[data-stage-ver]', stage);
    const titleEl = $('[data-stage-title]', stage);
    const descEl = $('[data-stage-desc]', stage);
    const liveBtn = $('[data-stage-live]', stage);
    const detailBtn = $('[data-stage-detail]', stage);
    const progressEl = $('[data-stage-progress]', stage);
    const playBtn = $('[data-stage-autoplay]', stage);

    const switcherEl = $('.stage-switcher', stage);
    let currentIdx = 0;
    let activeMode = 'preview';
    let paused = prefersReducedMotion();
    let hovering = false;
    let stageInView = true;
    let swapToken = 0;
    let tickRaf = 0;
    const CYCLE_MS = 6500;
    let elapsed = 0;
    let lastTick = performance.now();

    const setMode = (mode) => {
      activeMode = mode === 'cli' ? 'cli' : 'preview';
      stage.dataset.activeMode = activeMode;
      modeBtns.forEach((b) => {
        const on = b.dataset.stageMode === activeMode;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      if (previewPanel) previewPanel.hidden = activeMode !== 'preview';
      if (cliPanel) cliPanel.hidden = activeMode !== 'cli';
      if (activeMode === 'cli') {
        stage.style.transform = '';
        setTimeout(() => $('#haking-cli-input')?.focus({ preventScroll: true }), 40);
      } else {
        lastTick = performance.now();
        ensureTicking();
      }
    };
    switchHeroStageMode = setMode;
    modeBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.stageMode)));

    // Keep horizontal pill strip centered ONLY inside .stage-switcher — NEVER scroll window!
    const scrollTabInsideSwitcher = (btn) => {
      if (!switcherEl || !btn || !stageInView) return;
      if (switcherEl.scrollWidth <= switcherEl.clientWidth + 4) return;
      const targetLeft = Math.max(
        0,
        Math.min(
          switcherEl.scrollWidth - switcherEl.clientWidth,
          btn.offsetLeft - (switcherEl.clientWidth - btn.offsetWidth) / 2
        )
      );
      switcherEl.scrollTo({ left: targetLeft, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    };

    const selectTab = (btn, resetTimer = true, fromUser = false) => {
      if (!btn) return;
      const idx = tabs.indexOf(btn);
      if (idx >= 0) currentIdx = idx;
      if (resetTimer) elapsed = 0;
      tabs.forEach((t) => t.classList.toggle('is-active', t === btn));
      if (fromUser || stageInView) scrollTabInsideSwitcher(btn);
      if (imgEl && btn.dataset.img) {
        const token = ++swapToken;
        const nextSrc = btn.dataset.img;
        const nextAlt = btn.dataset.title || 'HaKING proje önizlemesi';
        imgEl.classList.add('is-swapping');
        setTimeout(() => {
          if (token !== swapToken) return;
          imgEl.src = nextSrc;
          imgEl.alt = nextAlt;
          imgEl.classList.remove('is-swapping');
        }, 110);
      }
      if (urlEl) urlEl.textContent = btn.dataset.url || '';
      if (statusEl) statusEl.textContent = btn.dataset.status || '';
      if (catEl) catEl.textContent = btn.dataset.cat || '';
      if (verEl) verEl.textContent = btn.dataset.ver || '';
      if (titleEl) titleEl.textContent = btn.dataset.title || '';
      if (descEl) descEl.textContent = btn.dataset.desc || '';
      if (liveBtn) {
        liveBtn.href = btn.dataset.live || 'projects.html';
        liveBtn.textContent = btn.dataset.liveLabel || tr3('Canlı Siteye Git ↗', 'Launch Live ↗', 'افتح الموقع الحي ↗');
        if (btn.dataset.ext === 'true') {
          liveBtn.target = '_blank';
          liveBtn.rel = 'noopener noreferrer';
        } else {
          liveBtn.removeAttribute('target');
          liveBtn.removeAttribute('rel');
        }
      }
      if (detailBtn) {
        detailBtn.href = btn.dataset.detail || 'projects.html';
        detailBtn.textContent = btn.dataset.detailLabel || tr3('İncele →', 'Inspect →', 'معاينة ←');
      }
    };

    tabs.forEach((btn) => btn.addEventListener('click', () => selectTab(btn, true, true)));

    // Real Mobile Touch Swipe Support on Hero Stage Viewport!
    if (swipeZone && tabs.length > 1) {
      let sx = 0;
      let sy = 0;
      swipeZone.addEventListener('touchstart', (e) => {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }, { passive: true });
      swipeZone.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          const next = dx < 0 ? (currentIdx + 1) % tabs.length : (currentIdx - 1 + tabs.length) % tabs.length;
          selectTab(tabs[next], true, true);
        }
      }, { passive: true });
    }

    stage.addEventListener('mouseenter', () => { hovering = true; });
    stage.addEventListener('mouseleave', () => { hovering = false; lastTick = performance.now(); });
    stage.addEventListener('focusin', () => { hovering = true; });
    stage.addEventListener('focusout', () => { hovering = false; lastTick = performance.now(); });

    if (playBtn) {
      const syncPlayBtn = () => {
        playBtn.textContent = paused ? '▶' : '❚❚';
        playBtn.setAttribute('aria-label', paused ? 'Otomatik vitrin geçişini başlat' : 'Otomatik vitrin geçişini duraklat');
      };
      playBtn.addEventListener('click', () => {
        paused = !paused;
        lastTick = performance.now();
        syncPlayBtn();
        ensureTicking();
      });
      syncPlayBtn();
    }

    const tick = (now) => {
      if (!stageInView || document.hidden) {
        tickRaf = 0;
        return;
      }
      const dt = Math.min(80, now - lastTick);
      lastTick = now;
      if (activeMode === 'preview' && !paused && !hovering && !isAnyModalOpen()) {
        elapsed += dt;
        if (elapsed >= CYCLE_MS) {
          elapsed = 0;
          const next = (currentIdx + 1) % tabs.length;
          selectTab(tabs[next], true, false);
        }
      }
      if (progressEl) {
        progressEl.style.transform = `scaleX(${activeMode === 'cli' ? 1 : Math.min(1, elapsed / CYCLE_MS).toFixed(4)})`;
      }
      tickRaf = requestAnimationFrame(tick);
    };

    function ensureTicking() {
      if (!tickRaf && stageInView && !document.hidden) {
        lastTick = performance.now();
        tickRaf = requestAnimationFrame(tick);
      }
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          stageInView = Boolean(entries[0]?.isIntersecting);
          if (stageInView) ensureTicking();
        },
        { threshold: 0.15 }
      );
      io.observe(stage);
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) ensureTicking(); });
    ensureTicking();
  }

  /* -----------------------------------------------------------------------
     7. Interactive HaKING Developer CLI Console (with Real Live RTT Ping!)
     ----------------------------------------------------------------------- */
  function initHakingCLI() {
    const out = $('#haking-cli-output');
    const form = $('#haking-cli-form');
    const input = $('#haking-cli-input');
    if (!out || !form || !input) return;

    const history = [];
    let histPos = 0;

    const appendLine = (html, cls = '') => {
      const div = document.createElement('div');
      div.className = `cli-line ${cls}`.trim();
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
      return div;
    };

    const runLivePing = async () => {
      const targets = [
        ['ritavo.haking.tr', 'https://ritavo.haking.tr/'],
        ['cs2studio.haking.tr', 'https://cs2studio.haking.tr/'],
        ['web.haking.tr', 'https://web.haking.tr/'],
        ['spread.haking.tr', 'https://spread.haking.tr/'],
        ['to.haking.tr', 'https://to.haking.tr/'],
        ['ai.haking.tr', 'https://ai.haking.tr/'],
        ['vod.haking.tr', 'https://vod.haking.tr/'],
      ];
      appendLine(
        IS_EN
          ? 'Measuring live browser RTT to 7 flagship *.haking.tr services in parallel…'
          : 'Tarayıcınızdan 7 amiral *.haking.tr servisine paralel RTT ölçümü başlatılıyor…',
        'cli-line-dim'
      );
      await Promise.all(
        targets.map(async ([host, url]) => {
          const t0 = performance.now();
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 6000);
          try {
            await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal });
            const ms = Math.max(1, Math.round(performance.now() - t0));
            appendLine(`  ● 200 OK  ${host.padEnd(22)} ${ms} ms`, 'cli-line-ok');
          } catch {
            appendLine(`  ✕ TIMEOUT ${host}`, 'cli-line-accent');
          } finally {
            clearTimeout(timer);
          }
        })
      );
      appendLine(
        IS_EN
          ? 'Full 20-service live dashboard: <a href="durum.html">durum.html →</a>'
          : 'Tam 20 servislik canlı durum panosu: <a href="durum.html">durum.html →</a>',
        'cli-line-dim'
      );
    };

    const exec = (raw) => {
      const cmd = trLower(raw);
      if (!cmd) return;
      history.push(raw);
      histPos = history.length;
      appendLine(`$ ${escHtml(raw)}`, 'cli-line-cmd');

      if (cmd === 'clear' || cmd === 'cls') {
        out.innerHTML = '';
        return;
      }
      if (cmd === 'whoami' || cmd === 'halit' || cmd === 'haking') {
        appendLine('Halit Güneş (HaKING / HaKING06 / halitguns06)', 'cli-line-accent');
        if (IS_EN) {
          appendLine('Role      : Full-Stack Web, C++20/Win32 Systems, AI & 3D Product Architect');
          appendLine('University: Istanbul Kultur University — Computer Programming (2025–)');
          appendLine('HighSchool: S.B. Ismail Erez MTAL — Information Technologies (Grad)');
          appendLine('Location  : Istanbul, Turkey · 20 Open-Source Products · 19 Live Services');
          appendLine('Links     : <a href="hakkimda.html">About</a> · <a href="https://g.dev/halitgunes" target="_blank" rel="noopener">g.dev/halitgunes (24 Badges) ↗</a> · <a href="https://www.linkedin.com/in/halitg%C3%BCne%C5%9F06/" target="_blank" rel="noopener">LinkedIn ↗</a> · <a href="https://bionluk.com/halitguns06" target="_blank" rel="noopener">Bionluk ↗</a>', 'cli-line-ok');
        } else {
          appendLine('Rol       : Full-Stack Web, C++20/Win32 Sistem, AI & 3D Ürün Mimarı');
          appendLine('Üniversite: İstanbul Kültür Üniversitesi — Bilgisayar Programcılığı (2025–)');
          appendLine('Lise      : Şehit Büyükelçi İsmail Erez MTAL — Bilişim Teknolojileri (Mezun)');
          appendLine('Konum     : İstanbul, Türkiye · 20 Açık Kaynak Proje · 19 Canlı Servis');
          appendLine('Profil    : <a href="hakkimda.html">hakkimda.html</a> · <a href="https://g.dev/halitgunes" target="_blank" rel="noopener">g.dev/halitgunes (24 Rozet) ↗</a> · <a href="https://www.linkedin.com/in/halitg%C3%BCne%C5%9F06/" target="_blank" rel="noopener">LinkedIn ↗</a> · <a href="https://bionluk.com/halitguns06" target="_blank" rel="noopener">Bionluk ↗</a>', 'cli-line-ok');
        }
        return;
      }
      if (cmd.startsWith('project') || cmd === 'ls' || cmd === 'projeler') {
        appendLine(
          IS_EN ? 'Flagship 2027 live releases (20 active products):' : 'Öne çıkan Ocak 2027 canlı sürümleri (20 aktif ürün):',
          'cli-line-ok'
        );
        appendLine('  • Ritavo            v1.4.0  → <a href="proje-ritavo.html">ritavo.haking.tr</a> (473 KB C++20 Win32 + Web v1.6.0 D1)');
        appendLine('  • CS2 Studio        v0.20.0 → <a href="proje-cs2studio.html">cs2studio.haking.tr</a> (25 langs, 15,496 pages, 3D Spray v3, Map Veto 2027)');
        appendLine('  • TUVAL Web Studio  v21.0   → <a href="proje-tuval.html">web.haking.tr</a> (102 blocks, 21 inspectors, Hover/Parallax, /s/)');
        appendLine('  • SPREAD            v14.3.1 → <a href="proje-spread.html">spread.haking.tr</a> (12 strategies, Knapsack DP, /cashout, D1 backtest)');
        appendLine('  • TO by HaKING      v0.6.1  → <a href="proje-to.html">to.haking.tr</a> (74 tools, MODNet FP16 ONNX + PDF Studio)');
        appendLine('  • HaKING AI         v1.23.2 → <a href="proje-haking-ai.html">ai.haking.tr</a> (Gemini 3.8 / Groq GPT-OSS-120B + Prompt Mode)');
        appendLine(IS_EN ? 'Full catalog: <a href="projects.html">projects.html →</a>' : 'Tam katalog: <a href="projects.html">projects.html →</a>', 'cli-line-dim');
        return;
      }
      if (cmd === 'stack' || cmd === 'tech') {
        appendLine((IS_EN ? 'Systems  : ' : 'Sistem   : ') + 'C++20, Win32 API, GDI+, Static-CRT x64, Python 3.13 + Qt, GitHub Provenance', 'cli-line-ok');
        appendLine('Frontend : ES2024 JS, TypeScript, Astro 5 (25 Langs), React 19 + Vite 7, GSAP 3, View Transitions');
        appendLine('AI & ML  : ONNX Web Worker (MODNet FP16 / U²-Net), Gemini 3.8 Flash, Groq GPT-OSS-120B & Qwen 3.8');
        appendLine('Edge/3D  : Cloudflare Workers, D1 SQLite, Durable Objects, Knapsack DP, Three.js PBR, FastAPI, Node 22');
        return;
      }
      if (cmd === 'ping' || cmd === 'status' || cmd === 'durum') {
        runLivePing();
        return;
      }
      if (cmd === 'hire' || cmd === 'bionluk' || cmd === 'contact' || cmd === 'iletisim' || cmd === 'site-yaptir' || cmd === 'hizmetler') {
        appendLine(IS_EN ? 'Custom Web & Software Engineering Channels:' : 'Web Sitesi Yaptır & Özel Yazılım Kanalları:', 'cli-line-ok');
        appendLine(
          IS_EN
            ? '  • Estimator: <a href="proje-yaptir.html#kapsam-hesapla">haking.tr/en/proje-yaptir.html (Live Scope & ETA) →</a>'
            : '  • Hesapla  : <a href="proje-yaptir.html#kapsam-hesapla">haking.tr/proje-yaptir.html (Canlı Kapsam & Süre) →</a>'
        );
        appendLine('  • Bionluk  : <a href="https://bionluk.com/halitguns06" target="_blank" rel="noopener">bionluk.com/halitguns06 ↗</a>');
        appendLine('  • LinkedIn : <a href="https://www.linkedin.com/in/halitg%C3%BCne%C5%9F06/" target="_blank" rel="noopener">linkedin.com/in/halitgüneş06 ↗</a>');
        appendLine((IS_EN ? '  • Contact  : ' : '  • İletişim : ') + '<a href="iletisim.html">iletisim.html</a> · <a href="mailto:merhaba@haking.tr">merhaba@haking.tr</a>');
        return;
      }
      if (cmd === 'theme' || cmd === 'tema') {
        toggleTheme(true);
        appendLine(IS_EN ? 'Theme toggled ✓' : 'Tema değiştirildi ✓', 'cli-line-ok');
        return;
      }
      if (cmd === 'sound' || cmd === 'ses') {
        if (toggleSoundFn) toggleSoundFn();
        appendLine(IS_EN ? 'Web Audio micro-synth toggled ✓' : 'Web Audio mikro ses sentezleyici değiştirildi ✓', 'cli-line-ok');
        return;
      }
      if (cmd === 'help' || cmd === '?') {
        if (IS_EN) {
          appendLine('Available commands:', 'cli-line-ok');
          appendLine('  whoami   — Halit Gunes (HaKING) identity & education summary');
          appendLine('  projects — List flagship 2027 open-source releases');
          appendLine('  stack    — Languages, edge infrastructure & 3D stack');
          appendLine('  ping     — Run live RTT check on *.haking.tr services');
          appendLine('  hire     — Custom website / AI engineering & Bionluk links');
          appendLine('  sound    — Toggle Web Audio micro-synth · theme — Switch theme · clear');
        } else {
          appendLine('Kullanılabilir komutlar:', 'cli-line-ok');
          appendLine('  whoami      — Halit Güneş (HaKING) kimlik ve eğitim özeti');
          appendLine('  projects    — Son sürüm açık kaynak projeleri listele');
          appendLine('  stack       — Kullanılan diller, altyapı ve 3D teknolojileri');
          appendLine('  ping        — Canlı *.haking.tr servislerine anlık RTT testi yap');
          appendLine('  site-yaptir — Web sitesi / özel yazılım teklif & Bionluk bağlantıları');
          appendLine('  sound       — Web Audio mikro ses efektlerini aç/kapat');
          appendLine('  theme       — Koyu / Açık tema geçişi · clear — Ekranı temizle');
        }
        return;
      }
      appendLine(
        IS_EN
          ? `Unknown command: "${escHtml(raw)}". Type "help" for available commands.`
          : `Bilinmeyen komut: "${escHtml(raw)}". Yardım için "help" yazın.`,
        'cli-line-accent'
      );
    };

    appendLine('HaKING Interactive Console v11.0 — Halit Güneş (haking.tr)', 'cli-line-ok');
    appendLine(
      IS_EN
        ? 'Click a quick command below or type "whoami", "projects", "hire", "ping".'
        : 'Aşağıdaki hızlı komutlara tıklayın veya "whoami", "projects", "site-yaptir", "ping" yazın.',
      'cli-line-dim'
    );

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      exec(val);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' && history.length) {
        e.preventDefault();
        histPos = Math.max(0, histPos - 1);
        input.value = history[histPos] || '';
      } else if (e.key === 'ArrowDown' && history.length) {
        e.preventDefault();
        histPos = Math.min(history.length, histPos + 1);
        input.value = history[histPos] || '';
      }
    });
    $$('[data-cli-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => exec(btn.dataset.cliCmd));
    });
  }

  /* -----------------------------------------------------------------------
     8. Global Command Search Palette (Ctrl+K / / + Scope Tabs + Quick Actions)
     ----------------------------------------------------------------------- */
  let searchData = null;
  async function loadSearchIndex() {
    if (searchData) return searchData;
    try {
      const res = await fetch('search-index.json', { cache: 'default' });
      if (!res.ok) throw new Error('index');
      searchData = await res.json();
    } catch {
      searchData = [];
    }
    return searchData;
  }

  function initSearchModal() {
    const modal = $('#search-modal');
    if (!modal) return;
    const input = $('#global-search-input', modal);
    const list = $('#global-search-results', modal);
    const countEl = $('#global-search-count', modal);
    const scopeBtns = $$('[data-cmd-scope]', modal);
    let activeIdx = 0;
    let activeScope = 'all';

    const QUICK_ACTIONS = IS_AR
      ? [
          { title: '⚡ اطلب مشروعك الآن — بطاقة طلب فورية (20 ثانية)', desc: 'اختر نوع الموقع أو التطبيق وأرسل الطلب عبر Bionluk أو البريد', type: 'طلب', action: 'order' },
          { title: 'حاسبة نطاق المشروع والمدة التقديرية', desc: 'خطّط موقعك أو تطبيقك خلال 30 ثانية واحصل على ملخص جاهز', type: 'أمر', url: 'proje-yaptir.html#kapsam-hesapla' },
          { title: 'تبديل المظهر (ليلي / نهاري)', desc: 'تبديل فوري للمظهر (الاختصار: T)', type: 'أمر', action: 'theme' },
          { title: 'المؤثرات الصوتية الخفيفة (Web Audio)', desc: 'تفعيل أو إيقاف النقرات الصوتية التفاعلية', type: 'أمر', action: 'sound' },
          { title: 'فتح طرفية HaKING CLI', desc: 'الانتقال إلى وحدة التحكم التفاعلية في الصفحة الرئيسية', type: 'أمر', action: 'cli' },
          { title: 'مقارنة مشروعين جنباً إلى جنب', desc: 'مقارنة معمارية وتقنية بين جميع المنتجات الـ 20', type: 'أمر', url: 'projects.html#karsilastir' },
          { title: 'ملف Google Developer (24 شارة موثّقة)', desc: 'عضوية Google Developer Premium وGDG Istanbul', type: 'أمر', url: 'https://g.dev/halitgunes', ext: true },
          { title: 'ملف Bionluk للعمل الحر (bionluk.com/halitguns06)', desc: 'اطلب مشروعك بأمان عبر Bionluk', type: 'أمر', url: 'https://bionluk.com/halitguns06', ext: true },
          { title: 'الحالة الحية للخدمات واختبار RTT', desc: 'قياس سرعة الاستجابة لجميع خدمات *.haking.tr الـ 20', type: 'أمر', url: 'durum.html' },
        ]
      : IS_EN
        ? [
            { title: '⚡ Quick Project Order & Direct Contact (20s)', desc: 'Build a structured order ticket for Bionluk, Email, or LinkedIn right here', type: 'Order', action: 'order' },
            { title: 'Hire Me — Interactive Scope & Timeline Estimator', desc: 'Plan your web app or site in 30 seconds and export a ready brief', type: 'Action', url: 'proje-yaptir.html#kapsam-hesapla' },
            { title: 'Toggle Theme (Dark Obsidian / Light Paper)', desc: 'Instant color scheme switch (Shortcut: T)', type: 'Action', action: 'theme' },
            { title: 'Web Audio Micro-Synth Sounds', desc: 'Toggle zero-asset procedural UI click sounds', type: 'Action', action: 'sound' },
            { title: 'Open HaKING CLI Console', desc: 'Switch to the interactive developer terminal on Home', type: 'Action', action: 'cli' },
            { title: 'Compare Two Products Side by Side', desc: 'Architectural comparison across all 20 open-source products', type: 'Action', url: 'projects.html#karsilastir' },
            { title: 'Google Developer Profile (g.dev/halitgunes · 24 Badges)', desc: 'Google Developer Program Premium, GDG Istanbul & 24 badges', type: 'Action', url: 'https://g.dev/halitgunes', ext: true },
            { title: 'Bionluk Freelance Profile (bionluk.com/halitguns06)', desc: 'Order custom web/AI projects via escrow', type: 'Action', url: 'https://bionluk.com/halitguns06', ext: true },
            { title: 'LinkedIn Profile (linkedin.com/in/halitgüneş06)', desc: 'Professional experience & network', type: 'Action', url: 'https://www.linkedin.com/in/halitg%C3%BCne%C5%9F06/', ext: true },
            { title: 'Live Service Status & RTT Ping Test', desc: 'Measure live browser RTT to all 20 haking.tr endpoints', type: 'Action', url: 'durum.html' },
          ]
        : [
            { title: '⚡ Hızlı Proje Siparişi & Doğrudan İletişim (20 sn)', desc: 'Siteden çıkmadan sipariş kartı oluştur; Bionluk, E-posta veya LinkedIn’e aktar', type: 'Sipariş', action: 'order' },
            { title: 'Web Sitesi Yaptır — Canlı Kapsam & Süre Hesaplayıcı', desc: '30 saniyede proje planı çıkar ve teklif / Bionluk briefi hazırla', type: 'Komut', url: 'proje-yaptir.html#kapsam-hesapla' },
            { title: 'Temayı Değiştir (Koyu Obsidyen / Açık Kâğıt)', desc: 'Anlık tema geçişi (Kısayol: T)', type: 'Komut', action: 'theme' },
            { title: 'Web Audio Mikro Ses Efektleri', desc: 'Sıfır dosyalı prosedürel etkileşim seslerini aç/kapat', type: 'Komut', action: 'sound' },
            { title: 'HaKING CLI Terminalini Aç', desc: 'Ana sayfadaki etkileşimli geliştirici konsoluna geç', type: 'Komut', action: 'cli' },
            { title: 'İki Projeyi Yan Yana Karşılaştır', desc: '20 açık kaynak HaKING ürününün mimari ve teknoloji kıyaslaması', type: 'Komut', url: 'projects.html#karsilastir' },
            { title: 'Google Developer Profilini Aç (g.dev/halitgunes · 24 Rozet)', desc: 'Google Developer Program Premium, GDG Istanbul ve 24 doğrulanmış rozet', type: 'Komut', url: 'https://g.dev/halitgunes', ext: true },
            { title: 'Bionluk Freelance Profilini Aç (bionluk.com/halitguns06)', desc: 'Halit Güneş üzerinden güvenli freelance sipariş oluştur', type: 'Komut', url: 'https://bionluk.com/halitguns06', ext: true },
            { title: 'LinkedIn Profilini Aç (linkedin.com/in/halitgüneş06)', desc: 'Profesyonel bağlantı ve özgeçmiş profili', type: 'Komut', url: 'https://www.linkedin.com/in/halitg%C3%BCne%C5%9F06/', ext: true },
            { title: 'Canlı Servis Durumu & RTT Ping Testi', desc: 'Tüm 20 haking.tr servisini tarayıcından ölç', type: 'Komut', url: 'durum.html' },
          ];

    const close = () => {
      modal.hidden = true;
      syncBodyScrollLock();
    };

    const renderResults = (items) => {
      list.innerHTML = '';
      activeIdx = 0;
      if (countEl) countEl.textContent = tr3(`${items.length} sonuç`, `${items.length} results`, `${items.length} نتيجة`);
      if (!items.length) {
        list.innerHTML = `<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:0.9rem;">${tr3(
          'Eşleşen sayfa, proje veya komut bulunamadı.',
          'No matching page, product, or action found.',
          'لم يتم العثور على صفحة أو مشروع أو أمر مطابق.'
        )}</div>`;
        return;
      }
      items.slice(0, 15).forEach((it, idx) => {
        if (it.action) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'search-result-item' + (idx === 0 ? ' is-selected' : '');
          btn.style.cssText = 'width:100%;border:0;background:transparent;text-align:start;';
          btn.innerHTML = `<span><strong>${escHtml(it.title)}</strong><small>${escHtml(it.desc)}</small></span><span class="tag tag-accent">${escHtml(it.type)}</span>`;
          btn.addEventListener('click', () => {
            close();
            if (it.action === 'order' && openOrderModalFn) openOrderModalFn();
            else if (it.action === 'theme') toggleTheme(true);
            else if (it.action === 'sound' && toggleSoundFn) toggleSoundFn();
            else if (it.action === 'cli') {
              if (switchHeroStageMode) {
                switchHeroStageMode('cli');
                smoothScrollToTarget(0);
              } else {
                window.location.href = 'index.html';
              }
            }
          });
          list.appendChild(btn);
          return;
        }
        const a = document.createElement('a');
        a.href = it.url;
        if (it.ext) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        a.className = 'search-result-item' + (idx === 0 ? ' is-selected' : '');
        a.innerHTML = `<span><strong>${escHtml(it.title)}</strong><small>${escHtml(it.desc)}</small></span><span class="tag">${escHtml(it.type)}</span>`;
        list.appendChild(a);
      });
    };

    const runQuery = async () => {
      const data = await loadSearchIndex();
      const q = trLower(input.value);
      let pool = [];
      if (activeScope === 'action') {
        pool = QUICK_ACTIONS;
      } else if (activeScope === 'Proje') {
        pool = data.filter((x) => ['Proje', 'Product', 'منتج'].includes(x.type));
      } else if (activeScope === 'yazi') {
        pool = data.filter((x) => !['Proje', 'Product', 'منتج', 'Katalog', 'Catalog', 'الكتالوج', 'Durum', 'Status', 'الحالة'].includes(x.type));
      } else {
        pool = [...data, ...QUICK_ACTIONS];
      }

      if (!q) {
        renderResults(pool.slice(0, 12));
        return;
      }
      const tokens = q.split(/\s+/).filter(Boolean);
      const scored = pool
        .map((item) => {
          const hay = trLower(`${item.title} ${item.desc} ${(item.tags || []).join(' ')} ${item.type}`);
          let score = 0;
          for (const t of tokens) {
            if (!hay.includes(t)) return null;
            const titleL = trLower(item.title);
            if (titleL.startsWith(t)) score += 6;
            else if (titleL.includes(t)) score += 3;
            else score += 1;
          }
          if (item.type === 'HaKING' || item.type === 'Halit Güneş') score += 3;
          return { item, score };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.item);
      renderResults(scored);
    };

    const open = () => {
      closeMobileDrawerIfOpen();
      modal.hidden = false;
      syncBodyScrollLock();
      runQuery();
      setTimeout(() => input.focus({ preventScroll: true }), 20);
    };

    scopeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        activeScope = b.dataset.cmdScope || 'all';
        scopeBtns.forEach((x) => x.classList.toggle('is-active', x === b));
        runQuery();
      });
    });

    $$('[data-open-search]').forEach((b) => b.addEventListener('click', open));
    $$('[data-close-search]', modal).forEach((b) => b.addEventListener('click', close));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    input.addEventListener('input', runQuery);

    input.addEventListener('keydown', (e) => {
      const items = $$('.search-result-item', list);
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % items.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + items.length) % items.length;
      } else if (e.key === 'Enter') {
        e.preventDefault();
        items[activeIdx]?.click();
        return;
      } else return;
      items.forEach((el, i) => el.classList.toggle('is-selected', i === activeIdx));
      const selEl = items[activeIdx];
      if (selEl && list) {
        const elTop = selEl.offsetTop;
        const elBottom = elTop + selEl.offsetHeight;
        if (elTop < list.scrollTop) list.scrollTop = elTop - 8;
        else if (elBottom > list.scrollTop + list.clientHeight) list.scrollTop = elBottom - list.clientHeight + 8;
      }
    });

    document.addEventListener('keydown', (e) => {
      const ae = document.activeElement;
      const inField = /INPUT|TEXTAREA|SELECT/.test(ae?.tagName || '') || Boolean(ae?.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        modal.hidden ? open() : close();
      } else if (e.key === '/' && !inField && !isAnyModalOpen()) {
        e.preventDefault();
        open();
      } else if (e.key.toLowerCase() === 't' && !inField && !e.ctrlKey && !e.metaKey && !e.altKey && !isAnyModalOpen()) {
        toggleTheme(true);
      } else if (e.key === 'Escape' && !modal.hidden) {
        close();
      }
    });
  }

  /* -----------------------------------------------------------------------
     9. Interactive Project Quick-Inspect Drawer & Mobile Swipe-Down Sheets
     ----------------------------------------------------------------------- */
  let quickViewData = null;
  async function loadQuickViewData() {
    if (quickViewData) return quickViewData;
    try {
      const res = await fetch('projects-quickview.json', { cache: 'default' });
      if (!res.ok) throw new Error('qv');
      const arr = await res.json();
      quickViewData = new Map(arr.map((p) => [p.slug, p]));
    } catch {
      quickViewData = new Map();
    }
    return quickViewData;
  }

  function initProjectQuickView() {
    const modal = $('#project-quickview-modal');
    if (!modal) return;
    const badgesEl = $('#qv-badges', modal);
    const bodyEl = $('#qv-body', modal);
    const footEl = $('#qv-foot', modal);
    let lastFocus = null;

    const close = () => {
      modal.hidden = true;
      syncBodyScrollLock();
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
    };

    const openSlug = async (slug) => {
      const map = await loadQuickViewData();
      const p = map.get(slug);
      if (!p) return;
      closeMobileDrawerIfOpen();
      lastFocus = document.activeElement;

      badgesEl.innerHTML = `
        <span class="tag tag-accent">${escHtml(p.category)}</span>
        <span class="tag tag-forest">${escHtml(p.version)}</span>
        <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${escHtml(p.updated)} · ${escHtml(p.license)}</span>
      `;

      const whatsNewHtml = (p.whatsNew || []).length
        ? `<div class="quickview-box-block">
            <h4>${tr3(`Son Sürüm Yenilikleri (${escHtml(p.version)})`, `Latest Release Highlights (${escHtml(p.version)})`, `أبرز جديد الإصدار (${escHtml(p.version)})`)}</h4>
            <ul>${p.whatsNew.map((w) => `<li>${escHtml(w)}</li>`).join('')}</ul>
          </div>`
        : '';

      bodyEl.innerHTML = `
        <div class="quickview-hero">
          <img src="${escHtml(p.image)}" alt="${escHtml(p.imageAlt)}" width="1200" height="675">
          <div>
            <h3 id="qv-title" style="font-size:1.42rem;margin-bottom:4px;">${escHtml(p.name)}</h3>
            <div class="project-level-line mono" style="margin-bottom:8px;">${escHtml(p.level)}</div>
            <p style="font-size:0.92rem;margin-bottom:10px;">${escHtml(p.tagline)}</p>
            <div class="spec-pills-row">${(p.metrics || []).map((m) => `<span class="spec-pill mono">${escHtml(m)}</span>`).join('')}</div>
          </div>
        </div>
        <div class="grid-2" style="gap:12px;">
          <div class="quickview-box-block">
            <h4>${tr3('Hangi İşler İçin Kullanılır?', 'What It Solves', 'ما المشكلة التي يحلها؟')}</h4>
            <p style="font-size:0.88rem;margin:0;">${escHtml(p.useCase)}</p>
          </div>
          <div class="quickview-box-block">
            <h4>${tr3('Hedef Kitle &amp; Teknoloji Yığını', 'Audience &amp; Tech Stack', 'الجمهور والتقنيات المستخدمة')}</h4>
            <p style="font-size:0.86rem;margin:0 0 8px;">${escHtml(p.audience)}</p>
            <div class="chips">${(p.stack || []).map((s) => `<span class="chip">${escHtml(s)}</span>`).join('')}</div>
          </div>
        </div>
        ${whatsNewHtml}
      `;

      const liveBtn = p.liveUrl
        ? `<a class="btn btn-accent btn-sm" href="${escHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${escHtml(p.downloadLabel || tr3('Canlı Siteye Git', 'Launch Live App', 'افتح الموقع الحي'))} ↗</a>`
        : '';
      const secBtn = p.secondaryLiveUrl
        ? `<a class="btn btn-forest btn-sm" href="${escHtml(p.secondaryLiveUrl)}" target="_blank" rel="noopener noreferrer">${escHtml(p.secondaryLiveLabel || tr3('Özel Sayfa', 'Explore', 'استكشف'))} ↗</a>`
        : '';

      footEl.innerHTML = `
        ${liveBtn}
        ${secBtn}
        <a class="btn btn-secondary btn-sm" href="${escHtml(p.page)}">${tr3('Tam Teknik İnceleme →', 'Full Technical Breakdown →', 'التحليل التقني الكامل ←')}</a>
        <a class="text-link" href="${escHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" style="margin-inline-start:auto;font-size:0.85rem;">${tr3('GitHub Deposu ↗', 'GitHub Repo ↗', 'مستودع GitHub ↗')}</a>
      `;

      modal.hidden = false;
      bodyEl.scrollTop = 0;
      syncBodyScrollLock();
      $('[data-close-quickview]', modal)?.focus({ preventScroll: true });
    };
    openQuickViewSlugFn = openSlug;

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-quickview]');
      if (trigger) {
        e.preventDefault();
        openSlug(trigger.dataset.quickview);
      }
    });

    $$('[data-close-quickview]', modal).forEach((b) => b.addEventListener('click', close));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
  }

  function initMobileBottomSheets() {
    $$('.sheet-backdrop').forEach((backdrop) => {
      const box = $('.sheet-box', backdrop);
      const dragZones = [$('.sheet-handle', backdrop), $('.quickview-head', backdrop), $('.modal-search-bar', backdrop)].filter(Boolean);
      if (!box || !dragZones.length) return;
      let startY = 0;
      let curDy = 0;
      let dragging = false;

      dragZones.forEach((zone) => {
        zone.addEventListener('touchstart', (e) => {
          if (e.target.closest('input, button, a')) return;
          startY = e.touches[0].clientY;
          curDy = 0;
          dragging = true;
          box.style.transition = 'none';
        }, { passive: true });
        zone.addEventListener('touchmove', (e) => {
          if (!dragging) return;
          curDy = Math.max(0, e.touches[0].clientY - startY);
          if (curDy > 4) box.style.transform = `translateY(${Math.min(260, curDy).toFixed(0)}px)`;
        }, { passive: true });
        zone.addEventListener('touchend', () => {
          if (!dragging) return;
          dragging = false;
          box.style.transition = '';
          box.style.transform = '';
          if (curDy > 56) {
            backdrop.hidden = true;
            syncBodyScrollLock();
          }
        }, { passive: true });
      });
    });
  }

  /* -----------------------------------------------------------------------
     10. Local Reading List / Bookmarks Drawer
     ----------------------------------------------------------------------- */
  function getBookmarks() {
    try { return JSON.parse(localStorage.getItem(STORAGE_BOOKMARKS) || '[]'); }
    catch { return []; }
  }
  function saveBookmarks(items) {
    localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(items));
    updateBookmarkUI();
  }
  function updateBookmarkUI() {
    const list = getBookmarks();
    $$('[data-bookmark-count]').forEach((el) => {
      el.textContent = String(list.length);
      el.hidden = list.length === 0;
    });
    $$('[data-bookmark-toggle]').forEach((btn) => {
      const url = btn.dataset.url;
      const saved = list.some((x) => x.url === url);
      const compact = btn.classList.contains('mini-util-btn') || btn.classList.contains('proj-util-chip');
      btn.setAttribute('aria-pressed', String(saved));
      if (IS_AR) {
        btn.textContent = compact
          ? (saved ? '★ محفوظ' : '☆ حفظ')
          : (saved ? '★ في قائمة القراءة' : '☆ حفظ للقراءة');
      } else if (IS_EN) {
        btn.textContent = compact
          ? (saved ? '★ Saved' : '☆ Save')
          : (saved ? '★ In reading list' : '☆ Save to reading list');
      } else {
        btn.textContent = compact
          ? (saved ? '★ Kayıtlı' : '☆ Kaydet')
          : (saved ? '★ Okuma listesinde' : '☆ Okuma listesine ekle');
      }
    });
    const drawerList = $('#bookmarks-list');
    if (drawerList) {
      if (!list.length) {
        drawerList.innerHTML = `<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:0.9rem;">${tr3(
          'Henüz kaydettiğiniz yazı veya proje yok. Makale ve proje sayfalarındaki “Okuma listesine ekle” düğmesini kullanabilirsiniz.',
          'Your saved list is empty. Use the Save button on any product or guide page.',
          'قائمة المحفوظات فارغة حالياً. يمكنك الحفظ من أي صفحة مشروع أو مقال.'
        )}</div>`;
      } else {
        drawerList.innerHTML = list.map((it) => `
          <div class="search-result-item" style="cursor:default;">
            <a href="${escHtml(it.url)}" style="flex:1;text-decoration:none;">
              <strong>${escHtml(it.title)}</strong>
              <small>${escHtml(it.type || tr3('İçerik', 'Saved', 'محفوظ'))}</small>
            </a>
            <button type="button" class="btn btn-secondary btn-sm" data-remove-bookmark="${escHtml(it.url)}">${tr3('Kaldır', 'Remove', 'حذف')}</button>
          </div>
        `).join('');
        $$('[data-remove-bookmark]', drawerList).forEach((b) => {
          b.addEventListener('click', () => {
            saveBookmarks(getBookmarks().filter((x) => x.url !== b.dataset.removeBookmark));
            showToast(tr3('Okuma listesinden kaldırıldı', 'Removed from saved list', 'تم الحذف من قائمة القراءة'));
          });
        });
      }
    }
  }
  function initBookmarks() {
    updateBookmarkUI();
    $$('[data-bookmark-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const url = btn.dataset.url;
        const title = btn.dataset.title || document.title;
        const type = btn.dataset.type || tr3('Makale', 'Item', 'محتوى');
        const list = getBookmarks();
        const exists = list.some((x) => x.url === url);
        saveBookmarks(exists ? list.filter((x) => x.url !== url) : [{ url, title, type }, ...list]);
        showToast(
          exists
            ? tr3('Okuma listesinden çıkarıldı', 'Removed from saved list', 'تمت الإزالة من القائمة')
            : tr3('Okuma listesine kaydedildi ★', 'Saved to reading list ★', 'تم الحفظ في قائمة القراءة ★')
        );
      });
    });
    const modal = $('#bookmarks-modal');
    if (!modal) return;
    const closeBookmarks = () => {
      modal.hidden = true;
      syncBodyScrollLock();
    };
    $$('[data-open-bookmarks]').forEach((b) => b.addEventListener('click', () => {
      closeMobileDrawerIfOpen();
      updateBookmarkUI();
      modal.hidden = false;
      syncBodyScrollLock();
    }));
    $$('[data-close-bookmarks]', modal).forEach((b) => b.addEventListener('click', closeBookmarks));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeBookmarks();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeBookmarks();
    });
  }

  /* -----------------------------------------------------------------------
     11. Global Scroll Choreography, Reading Progress, TOC & Copy Controls
     ----------------------------------------------------------------------- */
  function initReadingUX() {
    const bar = $('.reading-progress');
    const header = $('[data-site-header]');
    const article = $('.article-shell .prose');

    const updateScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 18);
      if (bar) {
        let ratio = 0;
        if (article) {
          const rect = article.getBoundingClientRect();
          const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.6);
          const passed = Math.min(total, Math.max(0, -rect.top + 80));
          ratio = passed / total;
        } else {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          ratio = Math.min(1, Math.max(0, y / maxScroll));
        }
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    updateScroll();

    const tocLinks = $$('.toc-list a[href^="#"]');
    const jumpLinks = $$('.proj-jump-pill[href^="#"]');
    const jumpInner = $('.proj-jump-inner');
    const allNavLinks = [...tocLinks, ...jumpLinks];
    if (allNavLinks.length && 'IntersectionObserver' in window) {
      const ids = [...new Set(allNavLinks.map((a) => a.getAttribute('href').slice(1)))];
      const targets = ids.map((id) => document.getElementById(id)).filter(Boolean);
      const syncActiveId = (id) => {
        tocLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + id));
        jumpLinks.forEach((l) => {
          const on = l.getAttribute('href') === '#' + id;
          l.classList.toggle('is-active', on);
          if (on && jumpInner && jumpInner.scrollWidth > jumpInner.clientWidth + 4) {
            const left = Math.max(0, Math.min(jumpInner.scrollWidth - jumpInner.clientWidth, l.offsetLeft - (jumpInner.clientWidth - l.offsetWidth) / 2));
            jumpInner.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          }
        });
      };
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) syncActiveId(en.target.id);
        });
      }, { rootMargin: '-18% 0px -68% 0px' });
      targets.forEach((t) => obs.observe(t));
    }

    $$('[data-copy-code]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const pre = btn.closest('.code-block')?.querySelector('pre');
        if (!pre) return;
        try {
          await navigator.clipboard.writeText(pre.innerText);
          const orig = btn.textContent;
          btn.textContent = tr3('Kopyalandı ✓', 'Copied ✓', 'تم النسخ ✓');
          showToast(tr3('Kod panoya kopyalandı ✓', 'Code copied to clipboard ✓', 'تم نسخ الكود ✓'));
          setTimeout(() => { btn.textContent = orig; }, 1600);
        } catch {}
      });
    });

    $$('[data-copy-text]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copyText);
          const orig = btn.textContent;
          btn.textContent = tr3('Kopyalandı ✓', 'Copied ✓', 'تم النسخ ✓');
          showToast(tr3('Panoya kopyalandı ✓', 'Copied to clipboard ✓', 'تم النسخ للحافظة ✓'));
          setTimeout(() => { btn.textContent = orig; }, 1600);
        } catch {}
      });
    });
  }

  /* -----------------------------------------------------------------------
     12. Filterable + Level-Filterable + Sortable Grid + Tech Chip Filtering
     ----------------------------------------------------------------------- */
  function initFilterableGrid(config) {
    const cards = $$(config.cardSelector);
    if (!cards.length) return;
    const pills = $$(config.pillSelector);
    const searchInput = $(config.searchSelector);
    const levelSelect = config.levelSelector ? $(config.levelSelector) : null;
    const sortSelect = config.sortSelector ? $(config.sortSelector) : null;
    const resetBtn = config.resetSelector ? $(config.resetSelector) : null;
    const countEl = $(config.countSelector);
    const emptyEl = $(config.emptySelector);
    const parent = cards[0].parentElement;
    const originalOrder = [...cards];
    let activeCat = 'all';

    const urlQ = new URLSearchParams(window.location.search).get('q');
    if (urlQ && searchInput) searchInput.value = urlQ;

    const applySort = () => {
      if (!sortSelect || !parent) return;
      const mode = sortSelect.value;
      const sorted = [...originalOrder];
      if (mode === 'newest') {
        sorted.sort((a, b) => (b.dataset.updated || '').localeCompare(a.dataset.updated || ''));
      } else if (mode === 'name') {
        sorted.sort((a, b) => (a.dataset.name || '').localeCompare(b.dataset.name || '', 'tr-TR'));
      }
      sorted.forEach((c) => parent.appendChild(c));
    };

    const update = () => {
      const q = trLower(searchInput?.value || '');
      const lvl = levelSelect?.value || 'all';
      let shown = 0;
      cards.forEach((card) => {
        const cat = card.dataset.category || '';
        const cardLvl = card.dataset.level || '';
        const matchCat = activeCat === 'all' || cat === activeCat;
        const matchLvl = lvl === 'all' || cardLvl === lvl;
        const matchQ = !q || trLower(card.textContent).includes(q);
        const ok = matchCat && matchLvl && matchQ;
        card.hidden = !ok;
        if (ok) {
          shown += 1;
          if (activeCat !== 'all' || lvl !== 'all' || q) {
            card.style.opacity = '1';
            card.style.transform = '';
          }
        }
      });
      if (countEl) countEl.textContent = `${shown} ${config.unit}`;
      if (emptyEl) emptyEl.hidden = shown > 0;
      if (resetBtn) resetBtn.hidden = !(activeCat !== 'all' || lvl !== 'all' || Boolean(q));
      if (typeof window.ScrollTrigger !== 'undefined') window.ScrollTrigger.refresh();
    };

    pills.forEach((p) => {
      p.addEventListener('click', () => {
        activeCat = p.dataset.filter || 'all';
        pills.forEach((x) => x.classList.toggle('is-active', x === p));
        update();
      });
    });
    if (searchInput) searchInput.addEventListener('input', update);
    if (levelSelect) levelSelect.addEventListener('change', update);
    if (sortSelect) sortSelect.addEventListener('change', () => { applySort(); update(); });
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCat = 'all';
        pills.forEach((x, idx) => x.classList.toggle('is-active', idx === 0));
        if (levelSelect) levelSelect.value = 'all';
        if (searchInput) searchInput.value = '';
        update();
        showToast(tr3('Filtreler sıfırlandı', 'Filters reset', 'تمت إعادة تعيين الفلاتر'));
      });
    }

    if (config.enableChipFilters && searchInput) {
      document.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-chip-filter]');
        if (!chip) return;
        const tech = chip.dataset.chipFilter;
        activeCat = 'all';
        pills.forEach((x, idx) => x.classList.toggle('is-active', idx === 0));
        if (levelSelect) levelSelect.value = 'all';
        searchInput.value = tech;
        update();
        const projSec = $('#projeler') || $('#project-grid-root');
        if (projSec) smoothScrollToTarget(projSec);
        showToast(tr3(`Teknoloji filtresi: ${tech}`, `Tech filter: ${tech}`, `تصفية بالتقنية: ${tech}`));
      });
    }
    update();
  }

  /* -----------------------------------------------------------------------
     13. Interactive Tools (Prompt Comparator, Brief, Contact, Grade, Valve, Color, SERP)
     ----------------------------------------------------------------------- */
  function initPromptComparator() {
    const root = $('[data-prompt-comparator]');
    if (!root) return;
    const tabs = $$('[data-pm-tab]', root);
    const rawEl = $('[data-pm-raw]', root);
    const outEl = $('[data-pm-out]', root);
    const copyBtn = $('[data-pm-copy]', root);

    const CASES = {
      kod: {
        raw: 'Mevcut web oyunuma bir sonuç ekranı ekle.',
        out: `AMAÇ: Mevcut tarayıcı oyununa tur sonu sonuç ekranı ekle.\n\n1. ÖN İNCELEME\n- Önce mevcut tur bitiş akışını ve skor state yönetimini incele.\n\n2. ZORUNLU GEREKSİNİMLER\n- Tur sonunda toplam skor, geçen süre ve "Yeniden Başlat" düğmesini göster.\n- Mevcut klavye/fare oyun kontrollerini ve skor kurallarını koru.\n- Yeni SQL veritabanı veya harici sunucu servisi ekleme.\n\n3. KABUL VE TEST ÖLÇÜTLERİ\n- Kazanma, kaybetme ve yeniden başlatma akışlarını uçtan uca test et.\n- Teslim özetinde değişen dosyaları ve çalıştırılan kontrolleri listele.`
      },
      oyun: {
        raw: 'Codex için 3D çok oyunculu tarayıcı oyunu yaptırmak istiyorum, ücretsiz yayınlansın.',
        out: `AMAÇ: İki istemcinin aynı maçta oynayıp yeniden başlatabildiği 3D tarayıcı oyunu.\n\n1. ARAŞTIRMA SIRASI\n- Konsept ve oyun adı kesinleşmeden önce Steam benzer tür mekaniklerini incele.\n\n2. ALTYAPI VE DEVREDİLEN KARARLAR\n- Ön yüz: statik dağıtım (Cloudflare Pages / Workers).\n- Gerçek zamanlı oda katmanı: ücretsiz katmanlı pilot doğrulaması yap, SQL ekleme.\n\n3. KABUL TESTİ\n- İki ayrı tarayıcı oturumu aynı odaya katılsın, maçı tamamlasın ve temiz biçimde rövanş başlatsın.`
      },
      sunum: {
        raw: 'Yatırımcılar için ürünümüzü anlatan kısa bir sunum hazırla.',
        out: `AMAÇ: 8 slaytlık, düzenlenebilir yatırımcı sunumu taslağı.\n\nSLAYT YAPISI\n1. Tek cümlelik değer önerisi ve hedef pazar\n2. Problem (ölçülebilir kullanıcı sürtünmesi)\n3. Çalışan ürün akışı ve ekran kurgusu\n4. Teknik mimari ve ölçeklenme avantajı\n5. Gelir / dağıtım modeli\n6. Yol haritası (90 günlük teslimatlar)\n\nKISITLAR: Doğrulanmamış pazar payı veya hayali kullanıcı rakamı uydurma; yer tutucu gereken alanları açıkça [VERİ GEREKİR] olarak işaretle.`
      },
      gorsel: {
        raw: 'Sitem için güzel bir teknoloji afişi çiz.',
        out: `AMAÇ: 16:9 yatay editoryal kapak görseli (sıfır metin, sıfır mor neon).\n\nRENK PALETİ\n- Zemin: Sıcak arşiv kâğıdı (#F6F3EC)\n- Ana yapı: Mimari kömür (#161819)\n- Vurgu: Kiremit (#B83B1A) ve çam yeşili (#165C45)\n\nKOMPOZİSYON VE KISITLAR\n- İsviçre editoryal baskı estetiği, ince teknik ızgara ve geometrik modüller.\n- Görsel içinde hiçbir harf, sayı, logo veya bulanık neon ışık kullanma.`
      }
    };

    const show = (key) => {
      const c = CASES[key] || CASES.kod;
      tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.pmTab === key));
      rawEl.textContent = c.raw;
      outEl.textContent = c.out;
      if (copyBtn) copyBtn.dataset.copyText = c.out;
    };
    tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.pmTab)));
    show('kod');
  }

  function initProjectBriefBuilder() {
    const form = $('#brief-builder-form');
    if (!form) return;
    const preview = $('#brief-preview');
    const mailBtn = $('#brief-mailto');
    const copyBtn = $('#brief-copy');
    const status = $('#brief-status');

    const buildBrief = () => {
      const type = $('#brief-type')?.value || tr3('Web Uygulaması', 'Web Application', 'تطبيق ويب');
      const timeline = $('#brief-timeline')?.value || tr3('Esnek', 'Flexible', 'مرن');
      const name = $('#brief-name')?.value.trim() || tr3('[Adınız]', '[Your Name]', '[اسمك]');
      const email = $('#brief-email')?.value.trim() || tr3('[E-posta]', '[Email]', '[البريد]');
      const notes = $('#brief-notes')?.value.trim() || tr3('Ayrıntıları görüşmede netleştirebiliriz.', 'We can refine the details on a quick discovery message.', 'يمكننا مناقشة التفاصيل في رسالة قصيرة.');
      const features = $$('input[name="feature"]:checked', form).map((c) => `- ${c.value}`);

      const text = IS_AR
        ? [
            `طلب مشروع — خالط غونيش (haking.tr)`,
            `────────────────────────`,
            `المرسل: ${name} (${email})`,
            `نوع المشروع: ${type}`,
            `الجدول الزمني: ${timeline}`,
            `الميزات المطلوبة:`,
            features.length ? features.join('\n') : '- تُحدد أثناء النقاش',
            ``,
            `ملخص المشروع والأهداف:`,
            notes,
          ].join('\n')
        : IS_EN
          ? [
              `PROJECT INQUIRY — Halit Gunes (haking.tr)`,
              `────────────────────────`,
              `From: ${name} (${email})`,
              `Project Type: ${type}`,
              `Target Timeline: ${timeline}`,
              `Priority Scope:`,
              features.length ? features.join('\n') : '- To be finalized during discovery',
              ``,
              `Project Summary & Goals:`,
              notes,
            ].join('\n')
          : [
              `PROJE TALEBİ — Halit Güneş (haking.tr)`,
              `────────────────────────`,
              `Gönderen: ${name} (${email})`,
              `Proje Türü: ${type}`,
              `Hedef Zaman Çizelgesi: ${timeline}`,
              `Öncelikli Kapsam:`,
              features.length ? features.join('\n') : '- Keşif görüşmesinde belirlenecek',
              ``,
              `Proje Özeti & Hedefler:`,
              notes,
            ].join('\n');

      if (preview) preview.textContent = text;
      if (copyBtn) copyBtn.dataset.copyText = text;
      if (mailBtn) {
        const subj = encodeURIComponent(`${tr3('Proje Talebi', 'Project Inquiry', 'طلب مشروع')}: ${type} — ${name}`);
        const body = encodeURIComponent(text);
        mailBtn.href = `mailto:merhaba@haking.tr?subject=${subj}&body=${body}`;
      }
      return text;
    };

    form.addEventListener('input', buildBrief);
    form.addEventListener('change', buildBrief);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      buildBrief();
      if (status) {
        status.textContent = tr3(
          'Proje özeti hazırlandı. E-posta uygulamanızla gönderebilir veya Bionluk için metni kopyalayabilirsiniz.',
          'Project brief is ready. Send via your email client or copy for Bionluk.',
          'ملخص المشروع جاهز. يمكنك الإرسال عبر بريدك أو نسخه إلى Bionluk.'
        );
      }
      if (mailBtn) window.location.href = mailBtn.href;
    });
    buildBrief();
  }

  function initHireConfigurator() {
    const root = $('[data-hire-configurator]');
    if (!root) return;
    const typeBtns = $$('[data-hc-type]', root);
    const addonInputs = $$('[data-hc-addon]', root);
    const titleEl = $('[data-hc-title]', root);
    const etaEl = $('[data-hc-eta]', root);
    const stackEl = $('[data-hc-stack]', root);
    const listEl = $('[data-hc-deliverables]', root);
    const applyBtn = $('[data-hc-apply]', root);

    const TYPES = IS_AR
      ? {
          kurumsal: {
            title: 'موقع شركة / معرض أعمال',
            briefType: 'موقع تعريفي / شركة وSEO',
            baseDays: [5, 9],
            stack: 'HTML5 · Modern CSS · ES2024 · Cloudflare Pages',
            baseItems: ['تصميم فريد وتجاوب كامل للجوال (360px–4K)', 'ملفات سريعة وتسليم %100 من الكود ومستودع Git'],
          },
          webapp: {
            title: 'تطبيق ويب مخصص / SaaS',
            briefType: 'تطبيق ويب مخصص / أداة SaaS',
            baseDays: [14, 26],
            stack: 'React / Astro · FastAPI / Node.js · PostgreSQL / Workers',
            baseItems: ['لوحة تحكم تفاعلية وسير عمل متكامل بقاعدة بيانات', 'دعم PWA واختبارات آلية وتوثيق هندسي نظيف'],
          },
          ai: {
            title: 'مساعد ذكاء اصطناعي وأتمتة',
            briefType: 'دمج ذكاء اصطناعي / شات بوت API',
            baseDays: [10, 18],
            stack: 'FastAPI SSE · Gemini / Groq / OpenAI · ONNX Web Worker',
            baseItems: ['محادثة متدفقة (SSE) أو نموذج ONNX يعمل داخل المتصفح', 'ضوابط أمان للأوامر وإدارة الحصص وتوجيه ذكي'],
          },
          extension: {
            title: 'إضافة متصفح (Chrome / Edge / Firefox)',
            briefType: 'إضافة متصفح (Chrome / Edge / Firefox)',
            baseDays: [7, 14],
            stack: 'Manifest V3 · ES2024 · Shadow DOM · WebExtensions API',
            baseItems: ['حزمة Manifest V3 خفيفة بأقل الأذونات لعدة متصفحات', 'تجهيز للنشر في المتجر وتخزين محلي يحمي الخصوصية'],
          },
          '3d': {
            title: 'موقع WebGL 3D تفاعلي',
            briefType: 'عرض منتجات ثلاثي الأبعاد Three.js',
            baseDays: [12, 21],
            stack: 'Three.js · GSAP ScrollTrigger · Lenis · GLTF/PBR',
            baseItems: ['مشهد تفاعلي ثلاثي الأبعاد بسرعة 60 FPS داخل المتصفح', 'تحسين أداء GPU وتجربة سلسة على الهواتف'],
          },
          revamp: {
            title: 'تحديث موقع وتحسين SEO',
            briefType: 'تحديث موقع حالي وتحسين السرعة',
            baseDays: [4, 8],
            stack: 'Modern CSS/JS · Core Web Vitals · Schema.org · Cloudflare',
            baseItems: ['تحديث التصميم وإصلاح مشاكل الجوال ومضاعفة السرعة', 'إعداد SEO تقني كامل وJSON-LD وخريطة XML'],
          },
        }
      : IS_EN
        ? {
            kurumsal: {
              title: 'Corporate / Portfolio Website',
              briefType: 'Corporate / Portfolio Website & SEO',
              baseDays: [5, 9],
              stack: 'HTML5 · Modern CSS · ES2024 · Cloudflare Pages',
              baseItems: ['Bespoke layout architecture & full mobile responsiveness (360px–4K)', 'Fast static output, 100% source code & Git repository handoff'],
            },
            webapp: {
              title: 'Custom Web App / SaaS',
              briefType: 'Custom Web Application / SaaS Tool',
              baseDays: [14, 26],
              stack: 'React / Astro · FastAPI / Node.js · PostgreSQL / Workers',
              baseItems: ['Interactive dashboard, workflows & real-time state management', 'PWA readiness, automated checks & clean handoff documentation'],
            },
            ai: {
              title: 'AI Assistant & Workflow Tool',
              briefType: 'AI Chat / LLM API Integration',
              baseDays: [10, 18],
              stack: 'FastAPI SSE · Gemini / Groq / OpenAI · ONNX Web Worker',
              baseItems: ['Streaming (SSE) chat or on-device ONNX Web Worker integration', 'Prompt guardrails, quota control & resilient multi-provider routing'],
            },
            extension: {
              title: 'Browser Extension (Chrome / Edge / Firefox)',
              briefType: 'Browser Extension (Chrome / Edge / Firefox)',
              baseDays: [7, 14],
              stack: 'Manifest V3 · ES2024 · Shadow DOM · WebExtensions API',
              baseItems: ['Least-privilege Manifest V3 cross-browser package', 'Store-ready zip build & privacy-first local storage'],
            },
            '3d': {
              title: '3D WebGL & Interactive Launch',
              briefType: '3D WebGL / Three.js Product Stage',
              baseDays: [12, 21],
              stack: 'Three.js · GSAP ScrollTrigger · Lenis · GLTF/PBR',
              baseItems: ['Smooth 60 FPS interactive 3D showcase inside the browser', 'Mobile fallback tuning & GPU performance optimization'],
            },
            revamp: {
              title: 'Site Redesign & Speed/SEO Audit',
              briefType: 'Site Modernization & Speed Optimization',
              baseDays: [4, 8],
              stack: 'Modern CSS/JS · Core Web Vitals · Schema.org · Cloudflare',
              baseItems: ['UI modernization, mobile overflow fixes & performance tuning', 'Technical SEO, canonicals, JSON-LD & XML sitemap setup'],
            },
          }
        : {
            kurumsal: {
              title: 'Kurumsal / Portfolyo Web Sitesi',
              briefType: 'Kurumsal / Portfolyo Web Sitesi & SEO',
              baseDays: [5, 9],
              stack: 'HTML5 · Modern CSS · ES2024 · Cloudflare Pages',
              baseItems: ['Özgün sayfa mimarisi & tam mobil uyumluluk (360px–4K)', 'Hızlı statik çıktı, %100 kaynak kod ve Git deposu teslimi'],
            },
            webapp: {
              title: 'Özel Web Uygulaması / SaaS',
              briefType: 'Özel Web Uygulaması / SaaS Aracı',
              baseDays: [14, 26],
              stack: 'React / Astro · FastAPI / Node.js · PostgreSQL / Workers',
              baseItems: ['Etkileşimli kullanıcı paneli, araç ve veri iş akışı', 'PWA desteği, otomatik test ve temiz dokümantasyon'],
            },
            ai: {
              title: 'Yapay Zekâ & Chatbot Aracı',
              briefType: 'Yapay Zekâ Sohbet / API Entegrasyonu',
              baseDays: [10, 18],
              stack: 'FastAPI SSE · Gemini / Groq / OpenAI · ONNX Web Worker',
              baseItems: ['Akışlı (SSE) sohbet veya cihaz içi ONNX AI entegrasyonu', 'Prompt güvenliği, kota yönetimi ve hata toleranslı yönlendirme'],
            },
            extension: {
              title: 'Tarayıcı Eklentisi (Chrome / Edge / Firefox)',
              briefType: 'Tarayıcı Eklentisi (Chrome / Edge / Firefox)',
              baseDays: [7, 14],
              stack: 'Manifest V3 · ES2024 · Shadow DOM · WebExtensions API',
              baseItems: ['Minimum izinli Manifest V3 çoklu tarayıcı derlemesi', 'Mağaza paketleme ve gizlilik dostu yerel depolama'],
            },
            '3d': {
              title: '3D WebGL & İnteraktif Lansman',
              briefType: '3D WebGL / Three.js Ürün Vitrini',
              baseDays: [12, 21],
              stack: 'Three.js 0.187 · GSAP ScrollTrigger · Lenis · GLTF/PBR',
              baseItems: ['Tarayıcı içi 60 FPS etkileşimli 3D sahne & ürün vitrini', 'Mobilde akıcı fallback ve GPU performans optimizasyonu'],
            },
            revamp: {
              title: 'Mevcut Site Yenileme & SEO',
              briefType: 'Mevcut Site Yenileme & Hız Optimizasyonu',
              baseDays: [4, 8],
              stack: 'Modern CSS/JS · Core Web Vitals · Schema.org · Cloudflare',
              baseItems: ['Arayüz modernizasyonu, mobil taşma & hız hatalarının giderilmesi', 'Teknik SEO, canonical, JSON-LD ve XML sitemap yapılandırması'],
            },
          };

    const ADDONS = IS_AR
      ? {
          design: { days: [1, 2], label: 'نظام تصميم مخصص بالمظهر الليلي والنهاري' },
          seo: { days: [1, 2], label: 'SEO تقني كامل وSchema.org JSON-LD وخريطة XML' },
          motion: { days: [1, 2], label: 'حركات تمرير سينمائية بـ GSAP / Scroll Cinema' },
          api: { days: [4, 7], label: 'خلفية API وقاعدة بيانات ولوحة إدارة' },
          i18n: { days: [2, 4], label: 'واجهة متعددة اللغات (AR / EN / TR) مع hreflang' },
          deploy: { days: [0, 1], label: 'ربط النطاق الخاص وشهادة SSL والنشر على Cloudflare' },
        }
      : IS_EN
        ? {
            design: { days: [1, 2], label: 'Custom Dark & Light theme design system' },
            seo: { days: [1, 2], label: 'Technical SEO, Schema.org JSON-LD & Sitemap' },
            motion: { days: [1, 2], label: 'GSAP / Scroll Cinema kinetic choreography' },
            api: { days: [4, 7], label: 'Backend API, database & admin integration' },
            i18n: { days: [2, 4], label: 'Multi-language (TR/EN/AR) with hreflang SEO' },
            deploy: { days: [0, 1], label: 'Custom domain (DNS), SSL & Cloudflare Edge launch' },
          }
        : {
            design: { days: [1, 2], label: 'Özgün koyu/açık tema tasarım sistemi' },
            seo: { days: [1, 2], label: 'Teknik SEO, Schema.org JSON-LD, Sitemap & Google Search Console' },
            motion: { days: [1, 2], label: 'GSAP / Scroll Cinema kaydırma animasyonları' },
            api: { days: [4, 7], label: 'Backend API, veritabanı & yönetim entegrasyonu' },
            i18n: { days: [2, 4], label: 'Çok dilli arayüz ve hreflang SEO yapısı (TR/EN/AR)' },
            deploy: { days: [0, 1], label: 'Özel alan adı (DNS), SSL & Cloudflare yüksek hızlı yayın' },
          };

    let currentType = 'kurumsal';

    const formatEta = (minD, maxD) => {
      if (maxD <= 12) return tr3(`${minD} – ${maxD} Gün`, `${minD} – ${maxD} Days`, `${minD} – ${maxD} أيام`);
      const w1 = Math.max(1, Math.round(minD / 7));
      const w2 = Math.max(w1 + 1, Math.round(maxD / 7));
      return tr3(`${w1} – ${w2} Hafta`, `${w1} – ${w2} Weeks`, `${w1} – ${w2} أسابيع`);
    };

    const render = () => {
      const cfg = TYPES[currentType] || TYPES.kurumsal;
      let minD = cfg.baseDays[0];
      let maxD = cfg.baseDays[1];
      const items = [...cfg.baseItems];
      const selectedAddons = addonInputs.filter((i) => i.checked).map((i) => i.dataset.hcAddon);

      selectedAddons.forEach((key) => {
        const a = ADDONS[key];
        if (!a) return;
        minD += a.days[0];
        maxD += a.days[1];
        items.push(a.label);
      });

      if (titleEl) titleEl.textContent = cfg.title;
      if (etaEl) etaEl.textContent = formatEta(minD, maxD);
      if (stackEl) stackEl.textContent = cfg.stack;
      if (listEl) listEl.innerHTML = items.map((it) => `<li>${escHtml(it)}</li>`).join('');
    };

    const syncToBrief = (scrollAfter = true) => {
      const cfg = TYPES[currentType] || TYPES.kurumsal;
      const typeSel = $('#brief-type');
      const timeSel = $('#brief-timeline');
      const form = $('#brief-builder-form');
      if (typeSel) {
        const opt = [...typeSel.options].find((o) => o.textContent.trim() === cfg.briefType);
        if (opt) typeSel.value = opt.value;
      }
      if (timeSel) {
        const etaTxt = etaEl?.textContent || '';
        if (etaTxt.includes('Gün') || etaTxt.includes('Day')) timeSel.selectedIndex = 0;
        else if (etaTxt.startsWith('1')) timeSel.selectedIndex = 1;
        else timeSel.selectedIndex = 2;
      }
      if (form) {
        const onAddons = new Set(addonInputs.filter((i) => i.checked).map((i) => i.dataset.hcAddon));
        $$('input[name="feature"]', form).forEach((cb) => {
          const val = cb.value;
          if (val.includes('Özgün UI/UX') || val.includes('Custom UI/UX')) cb.checked = onAddons.has('design') || onAddons.has('motion');
          else if (val.includes('Teknik SEO') || val.includes('Technical SEO')) cb.checked = onAddons.has('seo');
          else if (val.includes('Backend API')) cb.checked = onAddons.has('api') || currentType === 'webapp';
          else if (val.includes('Yapay Zekâ') || val.includes('AI / LLM')) cb.checked = currentType === 'ai';
          else if (val.includes('Çok dilli') || val.includes('Bilingual')) cb.checked = onAddons.has('i18n');
          else if (val.includes('Tam mobil') || val.includes('Mobile')) cb.checked = true;
        });
        form.dispatchEvent(new Event('input', { bubbles: true }));
      }
      playSynthFn('tick');
      showToast(tr3('Seçtiğin plan brief formuna aktarıldı ✓', 'Selected scope synced to your brief ✓', 'تمت مزامنة الخطة مع نموذج الطلب ✓'));
      if (scrollAfter) {
        const target = $('#brief-olustur');
        if (target) smoothScrollToTarget(target);
      }
    };

    typeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentType = btn.dataset.hcType || 'kurumsal';
        typeBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        render();
        playSynthFn('tick');
      });
    });

    addonInputs.forEach((inp) => inp.addEventListener('change', render));
    if (applyBtn) applyBtn.addEventListener('click', () => syncToBrief(true));

    // Package tier quick-select buttons
    $$('[data-pick-package]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.pickPackage;
        currentType = p === 'webapp' ? 'webapp' : p === 'ai3d' ? 'ai' : 'kurumsal';
        typeBtns.forEach((b) => {
          const on = b.dataset.hcType === currentType;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        addonInputs.forEach((inp) => {
          const k = inp.dataset.hcAddon;
          if (k === 'api') inp.checked = currentType === 'webapp';
          if (k === 'seo' || k === 'design' || k === 'deploy') inp.checked = true;
        });
        render();
        syncToBrief(true);
      });
    });

    render();
  }

  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;
    const status = $('#form-status');
    const topicInput = $('#c-topic', form);
    const subjInput = $('#c-subject', form);
    const copyBtn = $('#contact-copy-btn', form);
    const topicPills = $$('[data-contact-topic]', form);

    topicPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        topicPills.forEach((x) => x.classList.toggle('is-active', x === pill));
        if (topicInput) topicInput.value = pill.dataset.contactTopic || 'Genel';
        if (subjInput && pill.dataset.contactSubj) subjInput.value = pill.dataset.contactSubj;
        playSynthFn('tick');
      });
    });

    const buildText = () => {
      const fd = new FormData(form);
      const topic = fd.get('topic') || 'Genel';
      const subject = fd.get('subject') || 'İletişim';
      const name = fd.get('name') || '[Ad Soyad]';
      const email = fd.get('email') || '[E-posta]';
      const msg = fd.get('message') || '';
      return {
        topic,
        subject,
        body: `Ad Soyad: ${name}\nE-posta: ${email}\nKategori: ${topic}\nKonu: ${subject}\n\n${msg}`,
      };
    };

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const { body } = buildText();
        try {
          await navigator.clipboard.writeText(body);
          showToast(tr3('Mesaj panoya kopyalandı ✓', 'Message copied to clipboard ✓', 'تم نسخ الرسالة للحافظة ✓'));
          if (status) {
            status.textContent = tr3(
              'Mesaj kopyalandı. Bionluk, LinkedIn veya e-posta üzerinden yapıştırıp gönderebilirsiniz.',
              'Copied! Paste it into Bionluk, LinkedIn, or your email client.',
              'تم النسخ! يمكنك لصقها في Bionluk أو LinkedIn أو البريد الإلكتروني.'
            );
          }
        } catch {}
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const { topic, subject, body } = buildText();
      const mailSubject = encodeURIComponent(`[HaKING · ${topic}] ${subject}`);
      const mailBody = encodeURIComponent(body);
      if (status) {
        status.textContent = tr3(
          'E-posta taslağı hazırlanıyor. Gönderimi kendi e-posta uygulamanızda onaylayın.',
          'Preparing your email draft. Confirm delivery in your email app.',
          'جارٍ تجهيز مسودة البريد الإلكتروني. أكّد الإرسال من تطبيق البريد.'
        );
      }
      window.location.href = `mailto:merhaba@haking.tr?subject=${mailSubject}&body=${mailBody}`;
    });
  }

  function initGradeSimulator() {
    const box = $('[data-grade-sim]');
    if (!box) return;
    const vizeEl = $('#sim-vize', box);
    const vizeWEl = $('#sim-vize-w', box);
    const odevEl = $('#sim-odev', box);
    const odevWEl = $('#sim-odev-w', box);
    const hedefEl = $('#sim-hedef', box);
    const outEl = $('#sim-result', box);

    const calc = () => {
      const v = Math.min(100, Math.max(0, Number(vizeEl.value) || 0));
      const vw = Math.min(100, Math.max(0, Number(vizeWEl.value) || 0));
      const o = Math.min(100, Math.max(0, Number(odevEl.value) || 0));
      const ow = Math.min(100, Math.max(0, Number(odevWEl.value) || 0));
      const target = Math.min(100, Math.max(0, Number(hedefEl.value) || 60));
      const finalW = 100 - vw - ow;

      if (finalW <= 0) {
        outEl.innerHTML = IS_EN
          ? '<strong style="color:var(--accent);">Error:</strong> Midterm and homework weights must sum to less than 100%.'
          : '<strong style="color:var(--accent);">Hata:</strong> Vize ve ödev ağırlıkları toplamı 100\'den küçük olmalıdır.';
        return;
      }
      const current = (v * vw + o * ow) / 100;
      const needed = (target - current) / (finalW / 100);
      if (needed <= 0) {
        outEl.innerHTML = IS_EN
          ? `Current contribution: <strong>${current.toFixed(1)}</strong> pts. Final weight <strong>${finalW}%</strong> — target (${target}) is already secured.`
          : `Mevcut katkı: <strong>${current.toFixed(1)}</strong> puan. Final ağırlığı <strong>%${finalW}</strong>; hedef (${target}) şimdiden karşılandı.`;
      } else if (needed > 100) {
        outEl.innerHTML = IS_EN
          ? `Current contribution: <strong>${current.toFixed(1)}</strong> pts. With <strong>${finalW}%</strong> final weight, reaching <strong>${target}</strong> requires <strong>${needed.toFixed(1)}</strong> (>100).`
          : `Mevcut katkı: <strong>${current.toFixed(1)}</strong> puan. Final ağırlığı <strong>%${finalW}</strong> iken <strong>${target}</strong> için gereken final <strong>${needed.toFixed(1)}</strong> (100 üstü).`;
      } else {
        outEl.innerHTML = IS_EN
          ? `Current contribution: <strong>${current.toFixed(1)}</strong> pts · Final weight: <strong>${finalW}%</strong> · Minimum final needed: <strong style="color:var(--forest);font-size:1.15em;">${Math.ceil(needed)}</strong> (${needed.toFixed(2)}).`
          : `Mevcut katkı: <strong>${current.toFixed(1)}</strong> puan · Final ağırlığı: <strong>%${finalW}</strong> · Gereken minimum final: <strong style="color:var(--forest);font-size:1.15em;">${Math.ceil(needed)}</strong> (${needed.toFixed(2)}).`;
      }
    };

    [vizeEl, vizeWEl, odevEl, odevWEl, hedefEl].forEach((el) => el?.addEventListener('input', calc));
    calc();
  }

  function initValveCalc() {
    const box = $('[data-valve-sim]');
    if (!box) return;
    const buyEl = $('#vc-buy', box);
    const sellEl = $('#vc-sell', box);
    const qtyEl = $('#vc-qty', box);
    const outEl = $('#vc-result', box);

    const netFromBuyerCents = (buyerCents) => {
      let lo = 1;
      let hi = Math.max(1, buyerCents - 2);
      let best = 1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        const sf = Math.max(1, Math.floor(mid * 0.05));
        const gf = Math.max(1, Math.floor(mid * 0.10));
        if (mid + sf + gf <= buyerCents) { best = mid; lo = mid + 1; }
        else hi = mid - 1;
      }
      return { net: best, feeTotal: buyerCents - best };
    };

    const calc = () => {
      const buy = Math.max(0.01, Number(buyEl.value) || 0);
      const sell = Math.max(0.03, Number(sellEl.value) || 0);
      const qty = Math.max(1, Math.min(500, Math.round(Number(qtyEl.value) || 1)));
      const res = netFromBuyerCents(Math.round(sell * 100));
      const netPerUnit = res.net / 100;
      const feePerUnit = res.feeTotal / 100;
      const effFeePct = (feePerUnit / sell) * 100;
      const totalCost = buy * qty;
      const totalNet = netPerUnit * qty;
      const profit = totalNet - totalCost;
      const roi = totalCost > 0 ? (profit / totalCost) * 100 : 0;
      const color = profit >= 0 ? 'var(--forest)' : 'var(--accent)';

      outEl.innerHTML = IS_EN
        ? `Valve fee per unit: <strong>$${feePerUnit.toFixed(2)}</strong> (${effFeePct.toFixed(2)}%) · Net Steam wallet payout: <strong>$${netPerUnit.toFixed(2)}</strong> (${qty}x total <strong>$${totalNet.toFixed(2)}</strong>)<br>Net result: <strong style="color:${color};font-size:1.12em;">${profit >= 0 ? '+' : ''}$${profit.toFixed(2)} (${roi >= 0 ? '+' : ''}${roi.toFixed(2)}%)</strong> · Multiplier: <strong>${(totalNet / totalCost).toFixed(4)}x</strong>`
        : `Adet başı Valve kesintisi: <strong>$${feePerUnit.toFixed(2)}</strong> (%${effFeePct.toFixed(2)}) · Steam cüzdanına geçen net: <strong>$${netPerUnit.toFixed(2)}</strong> (${qty} adet toplam <strong>$${totalNet.toFixed(2)}</strong>)<br>Net sonuç: <strong style="color:${color};font-size:1.12em;">${profit >= 0 ? '+' : ''}$${profit.toFixed(2)} (${roi >= 0 ? '+' : ''}%${roi.toFixed(2)})</strong> · Çarpan: <strong>${(totalNet / totalCost).toFixed(4)}x</strong>`;

      const beEl = $('#vc-breakeven', box);
      if (beEl) {
        const t = Math.round(buy * 100);
        const breakEvenBuyer = (t + Math.max(1, Math.floor(t * 0.05)) + Math.max(1, Math.floor(t * 0.10))) / 100;
        beEl.innerHTML = IS_EN
          ? `Break-even (0% loss) minimum Steam buyer listing price: <strong>$${breakEvenBuyer.toFixed(2)}</strong>.`
          : `Başa baş (0% zarar) minimum Steam alıcı satış fiyatı: <strong>$${breakEvenBuyer.toFixed(2)}</strong>.`;
      }
    };

    [buyEl, sellEl, qtyEl].forEach((el) => el?.addEventListener('input', calc));
    calc();
  }

  function initPromptBuilder() {
    const root = $('[data-prompt-builder]');
    if (!root) return;
    const agentEl = $('#pb-agent', root);
    const typeEl = $('#pb-type', root);
    const goalEl = $('#pb-goal', root);
    const outEl = $('#pb-output', root);
    const copyBtn = $('#pb-copy-btn', root);

    const build = () => {
      const agent = agentEl?.value || 'AI Agent';
      const type = typeEl?.value || (IS_EN ? 'Feature' : 'Özellik');
      const goal = (goalEl?.value || '').trim() || (IS_EN ? 'No goal entered yet.' : 'Görev tanımı girilmedi.');
      const rules = $$('input[name="pb-rule"]:checked', root).map((c) => `- ${c.value}`);
      const text = IS_EN
        ? [
            `TARGET AGENT: ${agent}`,
            `TASK TYPE: ${type}`,
            ``,
            `1. OBJECTIVE`,
            goal,
            ``,
            `2. MANDATORY GUARDRAILS`,
            ...(rules.length ? rules : ['- Preserve existing working behavior without breaking anything.']),
            ``,
            `3. ACCEPTANCE CRITERIA`,
            `- Deliver an end-to-end verified implementation rather than partial stubs.`,
            `- State any unknown or unverified constraints explicitly without guessing.`,
          ].join('\n')
        : [
            `HEDEF AGENT: ${agent}`,
            `GÖREV TÜRÜ: ${type}`,
            ``,
            `1. AMAÇ`,
            goal,
            ``,
            `2. ZORUNLU KORUMA VE SINIRLAR`,
            ...(rules.length ? rules : ['- Mevcut çalışan kodu bozmadan ilerle.']),
            ``,
            `3. ÇIKTI VE KABUL ÖLÇÜTÜ`,
            `- Çözümü parça parça değil, uçtan uca doğrulanmış biçimde tamamla.`,
            `- Bilinmeyen veya doğrulanmamış varsayımları uydurma; net belirt.`,
          ].join('\n');
      if (outEl) outEl.textContent = text;
      if (copyBtn) copyBtn.dataset.copyText = text;
    };

    root.addEventListener('input', build);
    root.addEventListener('change', build);
    build();
  }

  function initColorStudio() {
    const root = $('[data-color-studio]');
    if (!root) return;
    const fgPick = $('#cs-fg-pick', root);
    const fgHex = $('#cs-fg-hex', root);
    const bgPick = $('#cs-bg-pick', root);
    const bgHex = $('#cs-bg-hex', root);
    const preview = $('#cs-preview', root);
    const ratioEl = $('#cs-ratio', root);
    const badgesEl = $('#cs-badges', root);
    const copyBtn = $('#cs-copy-css', root);

    const normalizeHex = (v) => {
      const m = String(v || '').trim().match(/^#?([0-9a-f]{6})$/i);
      return m ? `#${m[1].toUpperCase()}` : null;
    };
    const hexToRgb = (hex) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
    const srgbToLin = (c) => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const relLum = ([r, g, b]) => 0.2126 * srgbToLin(r) + 0.7152 * srgbToLin(g) + 0.0722 * srgbToLin(b);
    const rgbToHsl = ([r, g, b]) => {
      const rn = r / 255, gn = g / 255, bn = b / 255;
      const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
      const l = (max + min) / 2;
      let h = 0, s = 0;
      if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
        else if (max === gn) h = ((bn - rn) / d + 2) * 60;
        else h = ((rn - gn) / d + 4) * 60;
      }
      return `hsl(${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%)`;
    };
    const rgbToOklch = ([r, g, b]) => {
      const lr = srgbToLin(r), lg = srgbToLin(g), lb = srgbToLin(b);
      const l_ = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
      const m_ = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
      const s_ = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
      const L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
      const A = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
      const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;
      const C = Math.hypot(A, B);
      let H = (Math.atan2(B, A) * 180) / Math.PI;
      if (H < 0) H += 360;
      return `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${C < 0.002 ? 0 : Math.round(H)})`;
    };

    const render = (fg, bg) => {
      const fRgb = hexToRgb(fg), bRgb = hexToRgb(bg);
      const l1 = relLum(fRgb), l2 = relLum(bRgb);
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      if (preview) { preview.style.color = fg; preview.style.backgroundColor = bg; }
      if (ratioEl) ratioEl.textContent = `${ratio.toFixed(2)} : 1`;
      if (badgesEl) {
        const badge = (lbl, ok) =>
          `<span class="tag ${ok ? 'tag-forest' : 'tag-accent'}">${lbl}: ${ok ? (IS_EN ? 'PASS ✓' : 'GEÇTİ ✓') : (IS_EN ? 'FAIL ✕' : 'KALDI ✕')}</span>`;
        badgesEl.innerHTML =
          badge('AA Normal (4.5)', ratio >= 4.5) +
          badge('AAA (7.0)', ratio >= 7) +
          badge(IS_EN ? 'AA Large (3.0)' : 'AA Büyük (3.0)', ratio >= 3);
      }
      const fOklch = rgbToOklch(fRgb), bOklch = rgbToOklch(bRgb);
      const set = (id, v) => { const el = $(id, root); if (el) el.textContent = v; };
      set('#cs-fg-rgb', `rgb(${fRgb.join(', ')})`); set('#cs-bg-rgb', `rgb(${bRgb.join(', ')})`);
      set('#cs-fg-hsl', rgbToHsl(fRgb)); set('#cs-bg-hsl', rgbToHsl(bRgb));
      set('#cs-fg-oklch', fOklch); set('#cs-bg-oklch', bOklch);
      if (copyBtn) copyBtn.dataset.copyText = `:root {\n  --ink: ${fg}; /* ${fOklch} */\n  --surface: ${bg}; /* ${bOklch} */\n  /* WCAG 2.1 Contrast: ${ratio.toFixed(2)}:1 */\n}`;
    };

    const syncFromPickers = () => {
      const fg = fgPick.value.toUpperCase(), bg = bgPick.value.toUpperCase();
      fgHex.value = fg; bgHex.value = bg; render(fg, bg);
    };
    const syncFromHex = () => {
      const fg = normalizeHex(fgHex.value), bg = normalizeHex(bgHex.value);
      if (fg) fgPick.value = fg;
      if (bg) bgPick.value = bg;
      if (fg && bg) render(fg, bg);
    };
    fgPick?.addEventListener('input', syncFromPickers);
    bgPick?.addEventListener('input', syncFromPickers);
    fgHex?.addEventListener('input', syncFromHex);
    bgHex?.addEventListener('input', syncFromHex);
    $$('[data-cs-preset]', root).forEach((b) => b.addEventListener('click', () => {
      const [fg, bg] = b.dataset.csPreset.split('|');
      fgPick.value = fg; bgPick.value = bg; syncFromPickers();
    }));
    $('#cs-swap', root)?.addEventListener('click', () => {
      const tmp = fgPick.value; fgPick.value = bgPick.value; bgPick.value = tmp; syncFromPickers();
    });
    syncFromPickers();
  }

  function initSerpTool() {
    const root = $('[data-serp-tool]');
    if (!root) return;
    const tIn = $('#serp-title', root), uIn = $('#serp-url', root), dIn = $('#serp-desc', root), bIn = $('#serp-body', root);
    const tStat = $('#serp-title-stat', root), dStat = $('#serp-desc-stat', root);
    const tOut = $('#serp-out-title', root), uOut = $('#serp-out-url', root), dOut = $('#serp-out-desc', root), metOut = $('#serp-metrics', root);

    const update = () => {
      const title = tIn.value.trim(), desc = dIn.value.trim(), url = uIn.value.trim() || 'https://haking.tr/';
      const words = (bIn.value.trim().match(/\S+/g) || []).length;
      const readMin = Math.max(1, Math.ceil(words / 210));
      const tOk = title.length >= 30 && title.length <= 60;
      const dOk = desc.length >= 110 && desc.length <= 160;
      if (tStat) {
        tStat.textContent = `${title.length} / 60 ${tOk ? '✓' : title.length > 60 ? (IS_EN ? '(may truncate)' : '(kesilebilir)') : (IS_EN ? '(short)' : '(kısa)')}`;
        tStat.style.color = tOk ? 'var(--forest)' : 'var(--accent)';
      }
      if (dStat) {
        dStat.textContent = `${desc.length} / 155 ${dOk ? '✓' : desc.length > 160 ? (IS_EN ? '(may truncate)' : '(kesilebilir)') : (IS_EN ? '(short)' : '(kısa)')}`;
        dStat.style.color = dOk ? 'var(--forest)' : 'var(--accent)';
      }
      if (tOut) tOut.textContent = title.length > 62 ? `${title.slice(0, 60)}…` : title || (IS_EN ? 'Page Title' : 'Sayfa Başlığı');
      if (uOut) uOut.textContent = url;
      if (dOut) dOut.textContent = desc.length > 160 ? `${desc.slice(0, 158)}…` : desc || (IS_EN ? 'Meta description preview...' : 'Meta açıklama önizlemesi...');
      if (metOut) {
        metOut.innerHTML = IS_EN
          ? `<span class="callout-title">Copy &amp; SEO Summary</span><p style="margin:0;font-size:0.9rem;">Words: <strong>${words}</strong> · Characters: <strong>${bIn.value.length}</strong> · Reading time: <strong>${readMin} min</strong> · Title: <strong>${tOk ? 'Ideal' : 'Needs tuning'}</strong> · Meta: <strong>${dOk ? 'Ideal' : 'Needs tuning'}</strong>.</p>`
          : `<span class="callout-title">İçerik &amp; SEO Özeti</span><p style="margin:0;font-size:0.9rem;">Kelime: <strong>${words}</strong> · Karakter: <strong>${bIn.value.length}</strong> · Okuma süresi: <strong>${readMin} dk</strong> · Başlık: <strong>${tOk ? 'İdeal' : 'İyileştirilebilir'}</strong> · Meta: <strong>${dOk ? 'İdeal' : 'İyileştirilebilir'}</strong>.</p>`;
      }
    };
    [tIn, uIn, dIn, bIn].forEach((el) => el?.addEventListener('input', update));
    update();
  }

  function initGitHubRefresh() {
    const btn = $('#gh-live-refresh');
    if (!btn) return;
    const status = $('#gh-live-status');
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      if (status) status.textContent = IS_EN ? 'Fetching live repository data from GitHub API…' : 'GitHub API üzerinden güncel depo verileri çekiliyor…';
      try {
        const res = await fetch('https://api.github.com/users/HaKING06/repos?per_page=100&sort=updated');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const repos = await res.json();
        const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
        let updatedCount = 0;
        $$('[data-gh-repo]').forEach((row) => {
          const r = byName.get(row.dataset.ghRepo.toLowerCase());
          if (!r) return;
          updatedCount += 1;
          const upd = $('[data-gh-updated]', row);
          const stars = $('[data-gh-stars]', row);
          if (upd) upd.textContent = r.updated_at.slice(0, 10);
          if (stars) stars.textContent = String(r.stargazers_count);
        });
        if (status) status.textContent = IS_EN ? `${updatedCount} open-source repositories verified live via GitHub API.` : `${updatedCount} açık kaynak depo GitHub API ile canlı doğrulandı.`;
        showToast(IS_EN ? `${updatedCount} repos verified via GitHub API ✓` : `${updatedCount} depo GitHub API ile doğrulandı ✓`);
      } catch {
        if (status) status.textContent = IS_EN ? 'GitHub API rate limit reached; showing verified embedded metadata.' : 'GitHub API oran sınırına ulaşıldı; sayfadaki gömülü güncel veriler gösteriliyor.';
      } finally {
        btn.disabled = false;
      }
    });
  }

  function initStatusPing() {
    const btn = $('#status-ping-all');
    if (!btn) return;
    const summary = $('#status-ping-summary');
    const rows = $$('[data-ping-row]');

    btn.addEventListener('click', async () => {
      btn.disabled = true;
      let okCount = 0;
      if (summary) summary.textContent = IS_EN ? `Testing ${rows.length} services in parallel from your browser…` : `${rows.length} servis tarayıcınızdan paralel olarak test ediliyor…`;

      await Promise.all(
        rows.map(async (row) => {
          const url = row.dataset.pingUrl;
          const cell = $('[data-ping-cell]', row);
          if (cell) { cell.textContent = IS_EN ? 'Measuring…' : 'Ölçülüyor…'; cell.style.color = 'var(--ochre)'; }
          const t0 = performance.now();
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 7000);
          try {
            await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal });
            const ms = Math.max(1, Math.round(performance.now() - t0));
            okCount += 1;
            if (cell) { cell.textContent = IS_EN ? `● Reachable · ${ms} ms` : `● Erişilebilir · ${ms} ms`; cell.style.color = 'var(--forest)'; }
          } catch {
            if (cell) { cell.textContent = IS_EN ? '✕ Timeout / Blocked' : '✕ Zaman aşımı / Engel'; cell.style.color = 'var(--accent)'; }
          } finally {
            clearTimeout(timer);
          }
        })
      );

      if (summary) summary.textContent = IS_EN ? `Completed: ${okCount}/${rows.length} endpoints responded from your browser.` : `Test tamamlandı: ${okCount}/${rows.length} servis tarayıcınızdan erişilebilir yanıt verdi.`;
      showToast(IS_EN ? `${okCount}/${rows.length} services reachable` : `${okCount}/${rows.length} servis aktif yanıt verdi`);
      btn.disabled = false;
    });
  }

  function initProjectFinder() {
    const root = $('[data-project-finder]');
    if (!root) return;
    const pills = $$('[data-finder]', root);
    const out = $('[data-finder-out]', root);

    const RECS = IS_AR
      ? {
          sistem: [
            { slug: 'ritavo', name: 'Ritavo (v1.4.0 · C++20)', desc: 'برنامج نقر وماكرو أصلي لنظام ويندوز بحجم 473 KB (1 مللي ثانية–60 ثانية، 256 نقطة) ومسجل ماكرو F7.', live: 'https://ritavo.haking.tr/', page: 'proje-ritavo.html' },
            { slug: 'ai-desktop', name: 'HaKING AI Desktop (v0.4.0)', desc: 'محلل سجلات أخطاء بدون إنترنت بـ Python 3.13 + Qt مع بحث BM25 + TF-IDF.', live: 'https://ai.haking.tr/download.html', page: 'proje-ai-desktop.html', liveLabel: 'تحميل ↗' },
            { slug: 'to-converter', name: 'TO by HaKING (v0.6.1)', desc: '74 أداة لتحويل الملفات (52 محلياً داخل المتصفح + 22 HTTPS) واستوديو PDF مرئي.', live: 'https://to.haking.tr/', page: 'proje-to.html' }
          ],
          ai: [
            { slug: 'to-converter', name: 'TO by HaKING (v0.6.1)', desc: 'إزالة خلفية الصور بالذكاء الاصطناعي MODNet FP16 ONNX محلياً مع 74 أداة.', live: 'https://to.haking.tr/remove-background/', page: 'proje-to.html' },
            { slug: 'haking-ai', name: 'HaKING AI (v1.23.2)', desc: 'توجيه نماذج Gemini 3.8 Flash وGroq GPT-OSS-120B مع وضع البرومبت وبحث الوثائق.', live: 'https://ai.haking.tr/', page: 'proje-haking-ai.html' },
            { slug: 'ai-desktop', name: 'HaKING AI Desktop (v0.4.0)', desc: 'مصحح أخطاء وسجلات يعمل دون إنترنت مع فهرسة BM25 + TF-IDF.', live: 'https://ai.haking.tr/download.html', page: 'proje-ai-desktop.html', liveLabel: 'تحميل ↗' }
          ],
          web: [
            { slug: 'tuval-web', name: 'TUVAL Web Studio (v21.0)', desc: '102 كتلة و21 محرراً مخصصاً واستوديو Hover/Parallax ونشر فوري متعدد الصفحات /s/.', live: 'https://web.haking.tr/', page: 'proje-tuval.html' },
            { slug: 'vectra', name: 'VECTRA Gen-2 (v2.1)', desc: 'محاكاة مدينة ذكية Three.js ثلاثية الأبعاد مع تحكم بالجوال عبر Durable Object.', live: 'https://vectra.haking.tr/', page: 'proje-vectra.html' },
            { slug: 'copyhex', name: 'CopyHex (v1.0.6)', desc: 'أكثر من 6,000 لون HEX ومولد تدرجات OKLCH وفحص تباين WCAG AA/AAA.', live: 'https://copyhex.haking.tr/', page: 'proje-copyhex.html' }
          ],
          cs2: [
            { slug: 'cs2studio', name: 'CS2 Studio (v0.20.0)', desc: '25 لغة و15,496 صفحة وساحة Spray ثلاثية الأبعاد v3.0 وأرشيف 25 بطولة Major.', live: 'https://cs2studio.haking.tr/spray-arena/', page: 'proje-cs2studio.html' },
            { slug: 'spread', name: 'SPREAD (v14.3.1)', desc: '12 استراتيجية ومُحسِّن Knapsack DP ومخطط /cashout واختبار خلفي عبر D1.', live: 'https://spread.haking.tr/', page: 'proje-spread.html' },
            { slug: 'csell', name: 'CSELL (v1.2.1)', desc: 'مخطط أرباح تراكمي لـ 12 شهراً وتتبع العائد ROI وقفل التداول لـ 8 أيام.', live: 'https://csell.haking.tr/', page: 'proje-csell.html' }
          ],
          topluluk: [
            { slug: 'haking-chat', name: 'Haking Chat (v2.0.2)', desc: 'دردشة Socket.IO فورية وغرف صوت WebRTC وألعاب Okey/طاولة ثلاثية الأبعاد.', live: 'https://chat.haking.tr/', page: 'proje-haking-chat.html' },
            { slug: 'cosmic', name: 'COSMIC Universe (v12.0)', desc: '60 لعبة فضاء متصفح جاهزة فوراً بدون تثبيت مع حملة قصة من 24 فصلاً.', live: 'https://cosmic.haking.tr/', page: 'proje-cosmic.html' },
            { slug: 'haking-3d', name: 'HaKING 3D Vault (v2.6.2)', desc: 'معرض Three.js WebGL تفاعلي وفاحص نماذج GLB محلي بدون خادم.', live: 'https://3d.haking.tr/', page: 'proje-haking-3d.html' }
          ],
          arac: [
            { slug: 'vod-studio', name: 'VOD Studio for Kick (v2.0.7)', desc: 'تحكم دقيق بالسرعة 0.01x ومضاعفة 2x بزر المسافة واستئناف موثّق لبثوث Kick.', live: 'https://vod.haking.tr/', page: 'proje-vod-studio.html' },
            { slug: 'notmatik', name: 'NotMatik (v3.0)', desc: 'حاسبة المعدل الجامعي وتقدير درجة الامتحان النهائي كتطبيق PWA.', live: 'https://notmatik.haking.tr/', page: 'proje-notmatik.html' },
            { slug: 'qr-scanner', name: 'QR Scanner & CevirmenX', desc: 'ماسح ومولد QR محلي بدقة 2048px وإضافة ترجمة فورية لـ 18 لغة.', live: 'https://qr.haking.tr/', page: 'proje-qr-scanner.html' }
          ]
        }
      : IS_EN
      ? {
          sistem: [
            { slug: 'ritavo', name: 'Ritavo (v1.4.0 · C++20)', desc: '473 KB single-file native Windows auto clicker (1 ms–60 s, 256 points) & F7 mouse macro recorder.', live: 'https://ritavo.haking.tr/', page: 'proje-ritavo.html' },
            { slug: 'ai-desktop', name: 'HaKING AI Desktop (v0.4.0)', desc: 'Python 3.13 + Qt 100% offline error log / traceback analyzer with BM25 + TF-IDF search.', live: 'https://ai.haking.tr/download.html', page: 'proje-ai-desktop.html', liveLabel: 'Download ↗' },
            { slug: 'to-converter', name: 'TO by HaKING (v0.6.1)', desc: '74 universal file converters (52 100% on-device + 22 HTTPS) and visual PDF studio.', live: 'https://to.haking.tr/', page: 'proje-to.html' }
          ],
          ai: [
            { slug: 'to-converter', name: 'TO by HaKING (v0.6.1)', desc: 'On-device Web Worker MODNet FP16 ONNX background remover, brush mask editor & 74 tools.', live: 'https://to.haking.tr/remove-background/', page: 'proje-to.html' },
            { slug: 'haking-ai', name: 'HaKING AI (v1.23.2)', desc: 'Gemini 3.8 Flash & Groq GPT-OSS-120B routing, Prompt Mode & grounded documentation search.', live: 'https://ai.haking.tr/', page: 'proje-haking-ai.html' },
            { slug: 'ai-desktop', name: 'HaKING AI Desktop (v0.4.0)', desc: 'Qt offline error log / traceback debugger with local BM25 + TF-IDF indexing.', live: 'https://ai.haking.tr/download.html', page: 'proje-ai-desktop.html', liveLabel: 'Download ↗' }
          ],
          web: [
            { slug: 'tuval-web', name: 'TUVAL Web Studio (v21.0)', desc: '102 blocks, 21 widget inspectors, Hover/Parallax studio, multi-page /s/ hosting & AES-256-GCM.', live: 'https://web.haking.tr/', page: 'proje-tuval.html' },
            { slug: 'vectra', name: 'VECTRA Gen-2 (v2.1)', desc: 'Three.js 3D C-V2X city simulation paired with Cloudflare Durable Object mobile remote.', live: 'https://vectra.haking.tr/', page: 'proje-vectra.html' },
            { slug: 'copyhex', name: 'CopyHex (v1.0.6)', desc: '6,000+ HEX colors, OKLCH 50–950 scale generator, WCAG AA/AAA audit & 12-lang PWA.', live: 'https://copyhex.haking.tr/', page: 'proje-copyhex.html' }
          ],
          cs2: [
            { slug: 'cs2studio', name: 'CS2 Studio (v0.20.0)', desc: '25 langs, 15,496 pages, 3D Spray Arena v3.0, Map Veto 2027, 35 Utility Lineups & 25 Majors.', live: 'https://cs2studio.haking.tr/spray-arena/', page: 'proje-cs2studio.html' },
            { slug: 'spread', name: 'SPREAD (v14.3.1)', desc: '12 strategies, Knapsack DP optimizer, dedicated /cashout planner & D1 walk-forward backtests.', live: 'https://spread.haking.tr/', page: 'proje-spread.html' },
            { slug: 'csell', name: 'CSELL (v1.2.1)', desc: '12-month cumulative profit chart, ROI tracking, hold time & 8-day trade-hold ledger.', live: 'https://csell.haking.tr/', page: 'proje-csell.html' }
          ],
          topluluk: [
            { slug: 'haking-chat', name: 'Haking Chat (v2.0.2)', desc: 'Socket.IO real-time messaging, WebRTC voice rooms & server-verified 3D Okey/Backgammon.', live: 'https://chat.haking.tr/', page: 'proje-haking-chat.html' },
            { slug: 'cosmic', name: 'COSMIC Universe (v12.0)', desc: '60 zero-install playable browser space games with a 24-chapter story campaign.', live: 'https://cosmic.haking.tr/', page: 'proje-cosmic.html' },
            { slug: 'haking-3d', name: 'HaKING 3D Vault (v2.6.2)', desc: 'Interactive Three.js WebGL 3D gallery, live lighting rig & zero-cloud GLB model inspector.', live: 'https://3d.haking.tr/', page: 'proje-haking-3d.html' }
          ],
          arac: [
            { slug: 'vod-studio', name: 'VOD Studio for Kick (v2.0.7)', desc: '0.01x precision speed, hold Spacebar for 2x & verified resume playback for Kick VODs.', live: 'https://vod.haking.tr/', page: 'proje-vod-studio.html' },
            { slug: 'notmatik', name: 'NotMatik (v3.0)', desc: 'University weighted GPA calculator, target final exam estimator & offline PWA.', live: 'https://notmatik.haking.tr/', page: 'proje-notmatik.html' },
            { slug: 'qr-scanner', name: 'QR Scanner & CevirmenX', desc: 'On-device 2048px QR studio and Alt+T in-page 18-language browser translation extensions.', live: 'https://qr.haking.tr/', page: 'proje-qr-scanner.html' }
          ]
        }
      : {
          sistem: [
            { slug: 'ritavo', name: 'Ritavo (v1.4.0 · C++20)', desc: '473 KB tek dosya Windows otomatik tıklayıcı (1 ms–60 sn, 256 nokta) ve F7 fare makro kaydedici.', live: 'https://ritavo.haking.tr/tr/', page: 'proje-ritavo.html' },
            { slug: 'ai-desktop', name: 'HaKING AI Desktop (v0.4.0)', desc: 'Python 3.13 + Qt tabanlı %100 çevrimdışı hata günlüğü / traceback inceleyici ve BM25 + TF-IDF arama.', live: 'https://ai.haking.tr/download.html', page: 'proje-ai-desktop.html', liveLabel: 'İndir ↗' },
            { slug: 'to-converter', name: 'TO by HaKING (v0.6.1)', desc: '74 araçlı evrensel dönüştürücü (52 %100 cihaz içi + 22 HTTPS) ve sıfırdan görsel PDF stüdyosu.', live: 'https://to.haking.tr/tr/', page: 'proje-to.html' }
          ],
          ai: [
            { slug: 'to-converter', name: 'TO by HaKING (v0.6.1)', desc: 'Cihaz içi Web Worker MODNet FP16 ONNX arka plan kaldırma, fırça maske editörü ve 74 dönüştürücü.', live: 'https://to.haking.tr/tr/arka-plan-kaldir/', page: 'proje-to.html' },
            { slug: 'haking-ai', name: 'HaKING AI (v1.23.2)', desc: 'Gemini 3.8 Flash & Groq GPT-OSS-120B yönlendirmesi, Prompt Modu ve resmî kaynaklı Çılgın Mod.', live: 'https://ai.haking.tr/', page: 'proje-haking-ai.html' },
            { slug: 'ai-desktop', name: 'HaKING AI Desktop (v0.4.0)', desc: 'Qt tabanlı çevrimdışı hata günlüğü / traceback inceleyici ve BM25 + TF-IDF arama.', live: 'https://ai.haking.tr/download.html', page: 'proje-ai-desktop.html', liveLabel: 'İndir ↗' }
          ],
          web: [
            { slug: 'tuval-web', name: 'TUVAL Web Studio (v21.0)', desc: '102 blok, 21 bileşene özel düzenleyici, Hover/Parallax stüdyosu, çok sayfalı /s/ ve AES-256-GCM.', live: 'https://web.haking.tr/', page: 'proje-tuval.html' },
            { slug: 'vectra', name: 'VECTRA Gen-2 (v2.1)', desc: 'Three.js 3D C-V2X şehir simülasyonu ve Cloudflare Durable Object mobil sunum kumandası.', live: 'https://vectra.haking.tr/', page: 'proje-vectra.html' },
            { slug: 'copyhex', name: 'CopyHex (v1.0.6)', desc: '6.000+ HEX renk, OKLCH 50–950 tema üretici, WCAG AA/AAA denetimi ve 12 dil PWA.', live: 'https://copyhex.haking.tr/', page: 'proje-copyhex.html' }
          ],
          cs2: [
            { slug: 'cs2studio', name: 'CS2 Studio (v0.20.0)', desc: '25 dil, 15.496 sayfa, 3D Spray Arena v3.0, Map Veto 2027, 35 Utility Lineup, 149+ CVar ve 25 Major.', live: 'https://cs2studio.haking.tr/tr/spray-arena/', page: 'proje-cs2studio.html' },
            { slug: 'spread', name: 'SPREAD (v14.3.1)', desc: '12 strateji, Knapsack DP optimizatör, ayrılmış /cashout sayfası, Aktif Döngü Editörü ve D1 backtest.', live: 'https://spread.haking.tr/', page: 'proje-spread.html' },
            { slug: 'csell', name: 'CSELL (v1.2.1)', desc: '12 aylık kümülatif kâr grafiği, ROI, satış süresi ve 8 günlük takas kilidi günlüğü.', live: 'https://csell.haking.tr/', page: 'proje-csell.html' }
          ],
          topluluk: [
            { slug: 'haking-chat', name: 'Haking Chat (v2.0.2)', desc: 'Socket.IO gerçek zamanlı sohbet, WebRTC sesli oda ve sunucu doğrulamalı 3D Okey/Tavla.', live: 'https://chat.haking.tr/', page: 'proje-haking-chat.html' },
            { slug: 'cosmic', name: 'COSMIC Universe (v12.0)', desc: 'Kurulumsuz 60 oynanabilir uzay tarayıcı oyunu ve 24 bölümlük hikâye modu.', live: 'https://cosmic.haking.tr/', page: 'proje-cosmic.html' },
            { slug: 'haking-3d', name: 'HaKING 3D Vault (v2.6.2)', desc: 'Tarayıcı içi Three.js WebGL 3D vitrin, canlı stüdyo aydınlatması ve GLB model inceleyici.', live: 'https://3d.haking.tr/', page: 'proje-haking-3d.html' }
          ],
          arac: [
            { slug: 'vod-studio', name: 'VOD Studio for Kick (v2.0.7)', desc: 'Kick yayın tekrarları için 0,01x hız ayarı, basılı Boşluk 2x ve doğrulamalı kaldığın yerden devam.', live: 'https://vod.haking.tr/', page: 'proje-vod-studio.html' },
            { slug: 'notmatik', name: 'NotMatik (v3.0)', desc: 'Üniversite vize/final ağırlıklı ortalama, hedef final hesabı ve çevrimdışı PWA.', live: 'https://notmatik.haking.tr/', page: 'proje-notmatik.html' },
            { slug: 'qr-scanner', name: 'QR Scanner & ÇevirmenX', desc: 'Cihaz içi 2048px QR tarayıcı/üretici ve Alt+T sayfa içi 18 dilli çeviri uzantıları.', live: 'https://qr.haking.tr/', page: 'proje-qr-scanner.html' }
          ]
        };

    const show = (key) => {
      pills.forEach((p) => p.classList.toggle('is-active', p.dataset.finder === key));
      const items = RECS[key] || RECS.sistem;
      out.innerHTML = items.map((it) => `
        <div class="finder-card">
          <strong>${escHtml(it.name)}</strong>
          <p>${escHtml(it.desc)}</p>
          <div class="finder-card-foot">
            <a class="btn btn-accent btn-sm" href="${escHtml(it.live)}" target="_blank" rel="noopener noreferrer">${escHtml(it.liveLabel || tr3('Canlı Site ↗', 'Open Live ↗', 'فتح مباشر ↗'))}</a>
            <button type="button" class="btn btn-secondary btn-sm" data-quickview="${escHtml(it.slug)}">${tr3('Önizle', 'Preview', 'معاينة')}</button>
            <a class="text-link" href="${escHtml(it.page)}" style="font-size:0.8rem;margin-inline-start:auto;">${tr3('Detay →', 'Details →', 'تفاصيل ←')}</a>
          </div>
        </div>
      `).join('');
    };

    pills.forEach((p) => p.addEventListener('click', () => show(p.dataset.finder)));
    show('sistem');
  }

  /* -----------------------------------------------------------------------
     14. Staggered Scroll Reveals, Font Scale, Back-to-Top & Cookie Notice
     ----------------------------------------------------------------------- */
  function initReadingScaleAndScrollUI() {
    const KEY = 'haking_font_scale';
    const setScale = (val) => {
      const clamped = Math.min(1.24, Math.max(0.88, Math.round(val * 100) / 100));
      document.documentElement.style.setProperty('--prose-scale', String(clamped));
      localStorage.setItem(KEY, String(clamped));
    };
    const getScale = () => Number(localStorage.getItem(KEY)) || 1;
    $$('[data-font-inc]').forEach((b) => b.addEventListener('click', () => setScale(getScale() + 0.08)));
    $$('[data-font-dec]').forEach((b) => b.addEventListener('click', () => setScale(getScale() - 0.08)));
    $$('[data-font-reset]').forEach((b) => b.addEventListener('click', () => setScale(1)));

    const btt = $('#back-to-top');
    const mobileBar = $('#mobile-sticky-bar');
    if (btt) btt.addEventListener('click', () => smoothScrollToTarget(0));
    const onScroll = () => {
      const y = window.scrollY;
      const showMobileBar = Boolean(mobileBar) && y >= 340 && !isAnyModalOpen();
      if (mobileBar) mobileBar.hidden = !showMobileBar;
      const hideBttForMobileBar = showMobileBar && window.innerWidth <= 880;
      if (btt) btt.hidden = y < 520 || hideBttForMobileBar;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    // Only use native IntersectionObserver reveals if GSAP ScrollTrigger isn't orchestrating them
    const hasGsapST = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
    if (!hasGsapST && 'IntersectionObserver' in window && !prefersReducedMotion()) {
      const els = $$('[data-reveal]');
      const obs = new IntersectionObserver(
        (entries) => {
          let batchIndex = 0;
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.style.setProperty('--reveal-delay', `${Math.min(batchIndex * 55, 240)}ms`);
              batchIndex += 1;
              en.target.classList.add('is-revealed');
              en.target.classList.remove('will-reveal');
              obs.unobserve(en.target);
            }
          });
        },
        { rootMargin: '0px 0px -36px 0px', threshold: 0.04 }
      );
      els.forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight * 0.94) {
          el.classList.add('will-reveal');
          obs.observe(el);
        }
      });
    }
  }

  /* -----------------------------------------------------------------------
     15. GSAP 3 + ScrollTrigger + Lenis Inertial Motion Engine
     ----------------------------------------------------------------------- */
  function initMotionEngine() {
    if (prefersReducedMotion()) return;
    const hasGsap = typeof window.gsap !== 'undefined';
    const hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
    if (hasST) window.gsap.registerPlugin(window.ScrollTrigger);

    // Lenis inertial smooth scroll on desktop fine-pointer devices (native touch inertia on mobile!)
    if (hasFinePointer() && typeof window.Lenis === 'function') {
      try {
        lenisInstance = new window.Lenis({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.5,
          prevent: (node) => {
            if (!node || !(node instanceof HTMLElement)) return false;
            if (node.closest('.modal-backdrop, .nav-links.is-open, .cli-output, .table-scroll, .code-block pre')) return true;
            const oy = window.getComputedStyle(node).overflowY;
            if ((oy === 'auto' || oy === 'scroll') && node.scrollHeight > node.clientHeight + 2) return true;
            return false;
          },
        });
        document.documentElement.classList.add('lenis-active');

        if (hasST) {
          lenisInstance.on('scroll', window.ScrollTrigger.update);
          window.gsap.ticker.add((time) => {
            lenisInstance.raf(time * 1000);
          });
          window.gsap.ticker.lagSmoothing(0);
        } else {
          const raf = (time) => {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
          };
          requestAnimationFrame(raf);
        }

        // Smooth Lenis anchor navigation without fighting native CSS scroll-behavior
        document.addEventListener('click', (e) => {
          const a = e.target.closest('a[href^="#"]');
          if (!a) return;
          const href = a.getAttribute('href');
          if (!href || href === '#') return;
          const target = document.getElementById(href.slice(1));
          if (!target) return;
          e.preventDefault();
          smoothScrollToTarget(target);
        });
      } catch {}
    }

    if (!hasST) return;
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;

    // Gentle above-the-fold hero micro-choreography (never hides LCP heading!)
    const heroBoxes = $$('.hero-meta-strip .metric-box');
    if (heroBoxes.length) {
      gsap.from(heroBoxes, {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.065,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // Batched cinematic scroll reveals for below-the-fold cards & panels
    const revealEls = $$('[data-reveal]').filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.94);
    if (revealEls.length) {
      gsap.set(revealEls, { opacity: 0, y: 24 });
      ST.batch(revealEls, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        },
      });
    }

    // Scrubbed subtle Apple/Rockstar parallax depth on editorial studio artwork frames
    if (hasFinePointer()) {
      $$('[data-parallax]').forEach((img) => {
        const container = img.closest('.craft-media, .studio-banner-media') || img.parentElement;
        if (!container) return;
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }

    // v9.0 Scroll-Scrubbed Kinetic Word-Highlight Manifesto
    const manifestoRoot = $('[data-word-scrub]');
    if (manifestoRoot) {
      const words = $$('.scrub-word', manifestoRoot);
      if (words.length) {
        document.documentElement.classList.add('js-scrub-ready');
        gsap.to(words, {
          opacity: 1,
          color: 'var(--scrub-lit)',
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: manifestoRoot,
            start: 'top 82%',
            end: 'bottom 42%',
            scrub: 0.45,
          },
        });
      }
    }
  }

  /* -----------------------------------------------------------------------
     16. v9.0 Scroll Cinema (Sticky 4-Chapter Choreography + Spine Progress)
     ----------------------------------------------------------------------- */
  function initScrollCinema() {
    const cinema = $('[data-scroll-cinema]');
    if (!cinema) return;
    const steps = $$('[data-cinema-step]', cinema);
    const slides = $$('[data-cinema-slide]', cinema);
    const jumps = $$('[data-cinema-jump]', cinema);
    const spineFill = $('[data-cinema-spine]', cinema);
    const hudEngine = $('[data-cinema-hud-engine]', cinema);
    const hudScale = $('[data-cinema-hud-scale]', cinema);
    const hudMeta = IS_AR
      ? [
          ['C++20 · WIN32 + D1', '473 KB · بدون تتبع'],
          ['ASTRO 5 · 25 لغة', '29 خريطة موقع'],
          ['محلي أولاً + ONNX', '102 كتلة · 74 أداة'],
          ['QUANT V14 + AI', '19 خدمة حية'],
        ]
      : IS_EN
        ? [
            ['C++20 · WIN32 + D1', '473 KB · 0 TELEMETRY'],
            ['ASTRO 5 · 25 LANGS', '29 SUB-SITEMAPS'],
            ['LOCAL-FIRST + ONNX', '102 BLOCKS · 74 TOOLS'],
            ['QUANT V14 + AI', '19 LIVE SERVICES'],
          ]
        : [
            ['C++20 · WIN32 + D1', '473 KB · 0 TELEMETRİ'],
            ['ASTRO 5 · 25 DİL', '29 ALT SİTEMAP'],
            ['LOCAL-FIRST + ONNX', '102 BLOK · 74 ARAÇ'],
            ['QUANT V14 + AI', '19 CANLI SERVİS'],
          ];

    let activeIndex = 0;
    const activate = (idx, fromUser = false) => {
      const next = Math.max(0, Math.min(steps.length - 1, idx));
      if (next === activeIndex && !fromUser) return;
      activeIndex = next;
      steps.forEach((s, i) => s.classList.toggle('is-active', i === next));
      slides.forEach((sl, i) => sl.classList.toggle('is-active', i === next));
      jumps.forEach((j, i) => j.classList.toggle('is-active', i === next));
      if (hudEngine && hudMeta[next]) hudEngine.textContent = hudMeta[next][0];
      if (hudScale && hudMeta[next]) hudScale.textContent = hudMeta[next][1];
      if (fromUser) playSynthFn('tick');
    };

    jumps.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.cinemaJump) || 0;
        activate(idx, true);
        if (window.innerWidth >= 1060 && steps[idx]) {
          smoothScrollToTarget(steps[idx]);
        }
      });
    });

    const hasST = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
    if (hasST && !prefersReducedMotion()) {
      const ST = window.ScrollTrigger;
      steps.forEach((step, idx) => {
        ST.create({
          trigger: step,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => activate(idx),
          onEnterBack: () => activate(idx),
        });
      });
      if (spineFill) {
        window.gsap.fromTo(
          spineFill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: cinema,
              start: 'top 65%',
              end: 'bottom 65%',
              scrub: 0.35,
            },
          }
        );
      }
    } else if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              const idx = Number(en.target.dataset.cinemaStep) || 0;
              activate(idx);
            }
          });
        },
        { rootMargin: '-34% 0px -46% 0px', threshold: 0.1 }
      );
      steps.forEach((s) => io.observe(s));
    }
  }

  /* -----------------------------------------------------------------------
     17. v9.0 3D Metallic Holographic Flip Developer Pass (Halit Güneş)
     ----------------------------------------------------------------------- */
  function initHoloCards() {
    const cards = $$('[data-holo-card]');
    if (!cards.length) return;

    cards.forEach((scene) => {
      const card = $('.holo-card', scene);
      if (!card) return;

      const toggleFlip = () => {
        const flipped = scene.classList.toggle('is-flipped');
        scene.setAttribute('aria-pressed', String(flipped));
        playSynthFn('flip');
      };

      scene.addEventListener('click', (e) => {
        if (e.target.closest('a, button, [data-holo-stop]')) return;
        toggleFlip();
      });

      scene.addEventListener('keydown', (e) => {
        if (e.target.closest('a, button')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      });

      if (hasFinePointer() && !prefersReducedMotion()) {
        let frame = 0;
        scene.addEventListener('pointermove', (e) => {
          if (frame) return;
          frame = requestAnimationFrame(() => {
            frame = 0;
            const r = scene.getBoundingClientRect();
            const nx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
            const ny = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)));
            scene.style.setProperty('--hx', `${(nx * 100).toFixed(1)}%`);
            scene.style.setProperty('--hy', `${(ny * 100).toFixed(1)}%`);
            const rx = (0.5 - ny) * 11;
            const ry = (nx - 0.5) * 12;
            scene.style.setProperty('--hrx', `${rx.toFixed(2)}deg`);
            scene.style.setProperty('--hry', `${ry.toFixed(2)}deg`);
          });
        }, { passive: true });

        scene.addEventListener('pointerleave', () => {
          if (frame) { cancelAnimationFrame(frame); frame = 0; }
          scene.style.setProperty('--hx', '50%');
          scene.style.setProperty('--hy', '50%');
          scene.style.setProperty('--hrx', '0deg');
          scene.style.setProperty('--hry', '0deg');
        });
      }
    });
  }

  /* -----------------------------------------------------------------------
     18. v9.2 Apple-Style Glassmorphism Artwork Lightbox & 2-Project Comparator
     ----------------------------------------------------------------------- */
  function initLightbox() {
    const modal = $('#lightbox-modal');
    if (!modal) return;
    const imgEl = $('#lightbox-img', modal);
    const badgeEl = $('#lightbox-badge', modal);
    const titleEl = $('#lightbox-title', modal);
    const descEl = $('#lightbox-desc', modal);
    const actionsEl = $('#lightbox-actions', modal);
    const counterEl = $('#lightbox-counter', modal);
    const prevBtn = $('#lightbox-prev', modal);
    const nextBtn = $('#lightbox-next', modal);
    const stageEl = $('#lightbox-stage', modal);

    let activeList = [];
    let currentIdx = 0;

    const render = () => {
      const btn = activeList[currentIdx];
      if (!btn) return;
      if (imgEl) {
        imgEl.src = btn.dataset.lbSrc || '';
        imgEl.alt = btn.dataset.lbAlt || btn.dataset.lbTitle || 'Görsel';
      }
      if (badgeEl) badgeEl.textContent = btn.dataset.lbBadge || tr3('VİTRİN', 'SHOWCASE', 'معرض');
      if (titleEl) titleEl.textContent = btn.dataset.lbTitle || tr3('Görsel Önizleme', 'Preview', 'معاينة مرئية');
      if (descEl) descEl.textContent = btn.dataset.lbDesc || '';
      if (counterEl) counterEl.textContent = `${currentIdx + 1} / ${activeList.length}`;
      const multi = activeList.length > 1;
      if (prevBtn) prevBtn.hidden = !multi;
      if (nextBtn) nextBtn.hidden = !multi;
      if (counterEl) counterEl.hidden = !multi;
      if (actionsEl) {
        const live = btn.dataset.lbLive;
        const href = btn.dataset.lbHref;
        actionsEl.innerHTML =
          (live ? `<a class="btn btn-accent btn-sm" href="${escHtml(live)}" target="_blank" rel="noopener noreferrer">${tr3('Canlı Aç ↗', 'Open Live ↗', 'فتح مباشر ↗')}</a>` : '') +
          (href ? `<a class="btn btn-secondary btn-sm" href="${escHtml(href)}">${tr3('Teknik İnceleme →', 'Technical Breakdown →', 'التحليل التقني ←')}</a>` : '');
      }
    };

    const close = () => {
      modal.hidden = true;
      syncBodyScrollLock();
    };

    const openFrom = (trigger) => {
      const group = trigger.closest('[data-lightbox-group]');
      activeList = group ? $$('[data-lightbox]', group) : [trigger];
      currentIdx = Math.max(0, activeList.indexOf(trigger));
      render();
      closeMobileDrawerIfOpen();
      modal.hidden = false;
      syncBodyScrollLock();
      playSynthFn('tick');
    };

    const step = (dir) => {
      if (activeList.length < 2) return;
      currentIdx = (currentIdx + dir + activeList.length) % activeList.length;
      render();
      playSynthFn('tick');
    };

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox]');
      if (trigger) {
        e.preventDefault();
        openFrom(trigger);
      }
    });
    prevBtn?.addEventListener('click', () => step(-1));
    nextBtn?.addEventListener('click', () => step(1));
    $$('[data-close-lightbox]', modal).forEach((b) => b.addEventListener('click', close));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });

    if (stageEl) {
      let sx = 0;
      stageEl.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
      stageEl.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
      }, { passive: true });
    }
  }

  function initProjectComparator() {
    const root = $('[data-project-compare]');
    if (!root) return;
    const selA = $('[data-compare-a]', root);
    const selB = $('[data-compare-b]', root);
    const swapBtn = $('[data-compare-swap]', root);
    const out = $('[data-compare-out]', root);
    if (!selA || !selB || !out) return;

    const renderCard = (p, label) => {
      if (!p) return '';
      const liveBtn = p.liveUrl
        ? `<a class="btn btn-accent btn-sm" href="${escHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${escHtml(p.downloadLabel || (IS_EN ? 'Open Live ↗' : 'Canlı Site ↗'))}</a>`
        : `<a class="btn btn-accent btn-sm" href="${escHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`;
      return `<article class="compare-card">
        <div class="compare-card-top">
          <span class="tag tag-accent">${escHtml(label)} · ${escHtml(p.category)}</span>
          <span class="mono" style="font-size:0.74rem;color:var(--forest);">${escHtml(p.version)} · ${escHtml(p.updated)}</span>
        </div>
        <a class="compare-thumb" href="${escHtml(p.page)}">
          <img src="${escHtml(p.image)}" alt="${escHtml(p.imageAlt)}" width="1200" height="675" loading="lazy">
        </a>
        <h3><a href="${escHtml(p.page)}">${escHtml(p.name)}</a></h3>
        <div class="project-level-line mono">${escHtml(p.level)}</div>
        <p class="compare-tagline">${escHtml(p.tagline)}</p>
        <dl class="compare-specs">
          <div><dt class="mono">${tr3('KULLANIM AMACI', 'PRIMARY USE CASE', 'حالة الاستخدام')}</dt><dd>${escHtml(p.useCase)}</dd></div>
          <div><dt class="mono">${tr3('HEDEF KİTLE', 'TARGET AUDIENCE', 'الفئة المستهدفة')}</dt><dd>${escHtml(p.audience)}</dd></div>
          <div><dt class="mono">${tr3('ÖLÇEK / METRİK', 'SCALE / METRICS', 'المؤشرات')}</dt><dd>${(p.metrics || []).map((m) => `<span class="spec-pill mono">${escHtml(m)}</span>`).join(' ') || escHtml(p.language)}</dd></div>
          <div><dt class="mono">${tr3('TEKNOLOJİ YIĞINI', 'TECH STACK', 'التقنيات')}</dt><dd class="chips">${(p.stack || []).map((s) => `<span class="chip">${escHtml(s)}</span>`).join('')}</dd></div>
        </dl>
        <div class="actions" style="margin-top:auto;padding-top:12px;">
          ${liveBtn}
          <a class="btn btn-secondary btn-sm" href="${escHtml(p.page)}">${tr3('Teknik İnceleme →', 'Technical Breakdown →', 'التحليل التقني ←')}</a>
        </div>
      </article>`;
    };

    const update = async () => {
      const map = await loadQuickViewData();
      const a = map.get(selA.value);
      const b = map.get(selB.value);
      out.innerHTML = renderCard(a, tr3('ÜRÜN A', 'PRODUCT A', 'المنتج أ')) + renderCard(b, tr3('ÜRÜN B', 'PRODUCT B', 'المنتج ب'));
    };

    selA.addEventListener('change', () => { update(); playSynthFn('tick'); });
    selB.addEventListener('change', () => { update(); playSynthFn('tick'); });
    swapBtn?.addEventListener('click', () => {
      const tmp = selA.value;
      selA.value = selB.value;
      selB.value = tmp;
      update();
      playSynthFn('flip');
    });
    update();
  }

  function initGoogleDevBadges() {
    const root = $('[data-gdev-showcase]');
    if (!root) return;
    const pills = $$('[data-gdev-filter]', root);
    const cards = $$('[data-gdev-card]', root);
    const countEl = $('[data-gdev-count]', root);
    const toggleAllBtn = $('[data-gdev-toggle-all]', root);
    const total = cards.length;
    let activeFilter = 'featured';

    const apply = (filter, play = false) => {
      activeFilter = filter;
      let shown = 0;
      cards.forEach((c) => {
        const cat = c.dataset.gdevCat;
        const feat = c.dataset.gdevFeatured === 'true';
        const show =
          filter === 'all' ? true : filter === 'featured' ? feat : cat === filter;
        c.hidden = !show;
        if (show) shown += 1;
      });
      pills.forEach((p) => {
        const on = p.dataset.gdevFilter === filter;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-selected', String(on));
      });
      if (countEl) countEl.textContent = tr3(`${shown} / ${total} rozet gösteriliyor`, `Showing ${shown} / ${total} badges`, `عرض ${shown} / ${total} شارة`);
      if (toggleAllBtn) {
        toggleAllBtn.textContent =
          filter === 'all'
            ? tr3('Yalnızca Öne Çıkanları Göster ↑', 'Show Featured Only ↑', 'عرض المميزة فقط ↑')
            : tr3(`Tüm ${total} Rozeti Göster ↓`, `Show All ${total} Badges ↓`, `عرض جميع الشارات (${total}) ↓`);
      }
      if (play) playSynthFn('tick');
      if (typeof window.ScrollTrigger !== 'undefined') window.ScrollTrigger.refresh();
    };

    pills.forEach((p) => p.addEventListener('click', () => apply(p.dataset.gdevFilter, true)));
    toggleAllBtn?.addEventListener('click', () => apply(activeFilter === 'all' ? 'featured' : 'all', true));
    apply('featured', false);
  }

  function initVelocityMarquee() {
    if (prefersReducedMotion()) return;
    const track = $('.marquee-track');
    if (!track || typeof track.getAnimations !== 'function') return;
    let lastY = window.scrollY;
    let resetTimer = 0;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const dy = Math.min(120, Math.abs(y - lastY));
      lastY = y;
      const anim = track.getAnimations()[0];
      if (!anim) return;
      const rate = 1 + (dy / 120) * 1.9;
      try { anim.playbackRate = rate; } catch {}
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        try { anim.playbackRate = 1; } catch {}
      }, 140);
    }, { passive: true });
  }

  /* -----------------------------------------------------------------------
     19. Opt-In Procedural Web Audio Micro-Synth (0 KB External Audio)
     ----------------------------------------------------------------------- */
  function initMicroSynth() {
    const btns = $$('[data-sound-toggle]');
    let enabled = localStorage.getItem(STORAGE_SOUND) === 'on';
    let audioCtx = null;

    const getCtx = () => {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    };

    const play = (type = 'tick') => {
      if (!enabled) return;
      const ctx = getCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === 'flip') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(320, now);
          osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
          gain.gain.setValueAtTime(0.055, now);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);
          osc.start(now);
          osc.stop(now + 0.15);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(680, now);
          osc.frequency.exponentialRampToValueAtTime(380, now + 0.045);
          gain.gain.setValueAtTime(0.032, now);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.055);
          osc.start(now);
          osc.stop(now + 0.06);
        }
      } catch {}
    };

    playSynthFn = play;

    const syncUI = () => {
      btns.forEach((b) => {
        b.classList.toggle('is-active', enabled);
        b.setAttribute('aria-pressed', String(enabled));
      });
    };

    toggleSoundFn = () => {
      enabled = !enabled;
      localStorage.setItem(STORAGE_SOUND, enabled ? 'on' : 'off');
      syncUI();
      if (enabled) play('flip');
      showToast(
        enabled
          ? tr3('Web Audio mikro ses efektleri açık', 'Web Audio micro-synth enabled', 'تم تفعيل المؤثرات الصوتية الخفيفة')
          : tr3('Mikro ses efektleri kapatıldı', 'Micro-synth sounds muted', 'تم كتم المؤثرات الصوتية')
      );
    };

    btns.forEach((b) => b.addEventListener('click', toggleSoundFn));
    syncUI();

    document.addEventListener('click', (e) => {
      if (!enabled) return;
      if (e.target.closest('button, .btn, .social-pill, .stage-tab, .filter-pill, .finder-pill')) {
        if (!e.target.closest('[data-sound-toggle], [data-holo-card]')) {
          play('tick');
        }
      }
    }, { passive: true });
  }

  /* -----------------------------------------------------------------------
     20. Cipher Text Scramble (Subtle 1-Shot Mechanical Decode on Eyebrows)
     ----------------------------------------------------------------------- */
  function initScrambleText() {
    if (IS_AR) return;
    const els = $$('[data-scramble]');
    if (!els.length || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';

    const decode = (el) => {
      const original = el.dataset.scrambleOrig || el.textContent;
      el.dataset.scrambleOrig = original;
      let iter = 0;
      const total = Math.min(18, Math.max(10, Math.round(original.length * 0.38)));
      const step = () => {
        iter += 1;
        const revealCount = Math.floor((iter / total) * original.length);
        let out = '';
        for (let i = 0; i < original.length; i += 1) {
          const ch = original[i];
          if (i < revealCount || ch === ' ' || ch === '·' || ch === '(' || ch === ')') {
            out += ch;
          } else {
            out += GLYPHS[(i + iter * 3) % GLYPHS.length];
          }
        }
        el.textContent = out;
        if (iter < total) requestAnimationFrame(step);
        else el.textContent = original;
      };
      requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            decode(en.target);
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    els.forEach((el) => obs.observe(el));
  }

  /* -----------------------------------------------------------------------
     21. Lazy-Loaded Interactive 3D Ecosystem Topology (Three.js r170)
     ----------------------------------------------------------------------- */
  function initEcosystem3D() {
    const root = $('[data-eco3d-root]');
    if (!root) return;
    let mounted = false;

    const boot3D = async () => {
      if (mounted) return;
      mounted = true;
      try {
        const [mod, map] = await Promise.all([
          import('./ecosystem-3d.js?v=20270101-3'),
          loadQuickViewData(),
        ]);
        const list = [...map.values()];
        await mod.mountEcosystem3D(root, list, (slug) => {
          if (openQuickViewSlugFn) openQuickViewSlugFn(slug);
        });
      } catch {
        const statusEl = $('[data-eco3d-status]', root);
        if (statusEl) {
          statusEl.textContent = tr3(
            '3D harita yüklenemedi — tüm 20 projeyi aşağıdaki katalogdan inceleyebilirsiniz.',
            '3D map unavailable — explore all 20 products in the interactive catalog below.',
            'خريطة 3D غير متوفرة حالياً — استعرض جميع المشاريع الـ 20 في الكتالوج أدناه.'
          );
        }
      }
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            io.disconnect();
            boot3D();
          }
        },
        { rootMargin: '280px 0px' }
      );
      io.observe(root);
    } else {
      boot3D();
    }
  }

  /* -----------------------------------------------------------------------
     22. v12.0 Sleek Glass Globe Language Menu & Scroll-Preserving Sync
     ----------------------------------------------------------------------- */
  function computeLangRestoreY(d) {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (d.anchorId) {
      const target = document.getElementById(d.anchorId);
      if (target) {
        const y = Math.round(target.getBoundingClientRect().top + window.scrollY - (Number(d.anchorOffset) || 0));
        return Math.max(0, Math.min(maxScroll, y));
      }
    }
    if (typeof d.ratio === 'number' && d.ratio > 0) {
      return Math.max(0, Math.min(maxScroll, Math.round(d.ratio * maxScroll)));
    }
    return Math.max(0, Math.min(maxScroll, Number(d.scrollY) || 0));
  }

  function applyPendingLangScroll(announce = false) {
    if (!pendingLangScrollData) {
      document.documentElement.classList.remove('lang-restoring');
      return;
    }
    const y = computeLangRestoreY(pendingLangScrollData);
    if (lenisInstance && typeof lenisInstance.scrollTo === 'function') {
      lenisInstance.scrollTo(y, { immediate: true });
    } else {
      window.scrollTo(0, y);
    }
    // Ensure elements already above or in viewport are fully visible
    $$('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 1.05) {
        el.style.opacity = '1';
        el.style.transform = '';
        el.classList.add('is-revealed');
        el.classList.remove('will-reveal');
      }
    });
    if (typeof window.ScrollTrigger !== 'undefined') {
      try { window.ScrollTrigger.refresh(); } catch {}
    }
    document.documentElement.classList.remove('lang-restoring');
    if (announce) {
      showToast(
        tr3(
          'Dil değiştirildi · Kaldığınız yerden devam ediliyor ✓',
          'Language switched · Continuing right where you left off ✓',
          'تم تغيير اللغة · متابعة من نفس موضع القراءة ✓'
        )
      );
    }
  }

  function initLanguageMenuAndScrollSync() {
    // 1. Read any scroll-handoff payload saved before cross-language navigation
    try {
      const raw = sessionStorage.getItem(STORAGE_LANG_SCROLL);
      if (raw) {
        sessionStorage.removeItem(STORAGE_LANG_SCROLL);
        const parsed = JSON.parse(raw);
        if (
          parsed &&
          Date.now() - parsed.ts < 8000 &&
          parsed.pageKey === document.documentElement.dataset.pageKey &&
          (parsed.scrollY > 36 || parsed.anchorId)
        ) {
          pendingLangScrollData = parsed;
          applyPendingLangScroll(true);
        }
      }
    } catch {}
    document.documentElement.classList.remove('lang-restoring');

    // 2. Wire sleek glass globe dropdown trigger + outside click + Escape
    const menu = $('[data-lang-menu]');
    const trigger = $('[data-lang-trigger]');
    const popover = $('[data-lang-popover]');

    const setMenuOpen = (open) => {
      if (!menu || !trigger || !popover) return;
      menu.classList.toggle('is-open', open);
      popover.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    };

    if (menu && trigger && popover) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = popover.hidden;
        setMenuOpen(next);
        playSynthFn('tick');
      });
      document.addEventListener('click', (e) => {
        if (!popover.hidden && !e.target.closest('[data-lang-menu]')) setMenuOpen(false);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !popover.hidden) {
          setMenuOpen(false);
          trigger.focus({ preventScroll: true });
        }
      });
    }

    // 3. Save exact scroll position & section anchor before switching TR <-> EN <-> AR
    const captureScrollAnchor = () => {
      const y = Math.round(window.scrollY);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Number((y / maxScroll).toFixed(5));
      let anchorId = '';
      let anchorOffset = 0;
      if (y > 40) {
        const candidates = $$('main section[id], main header[id], main h2[id], main article[id]');
        for (const el of candidates) {
          if (el.hidden || el.offsetParent === null) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= 165) {
            anchorId = el.id;
            anchorOffset = Math.round(top);
          } else {
            break;
          }
        }
      }
      return { anchorId, anchorOffset, scrollY: y, ratio };
    };

    $$('[data-lang-choice]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const choiceLang = link.dataset.langChoice;
        const targetKey = link.dataset.targetKey || '';
        if (choiceLang === LANG && targetKey === document.documentElement.dataset.pageKey) {
          e.preventDefault();
          setMenuOpen(false);
          return;
        }
        try {
          const snap = captureScrollAnchor();
          sessionStorage.setItem(
            STORAGE_LANG_SCROLL,
            JSON.stringify({ ...snap, pageKey: targetKey, ts: Date.now() })
          );
        } catch {}
      });
    });
  }

  /* -----------------------------------------------------------------------
     23. v12.0 Global Quick Order & Direct Contact Modal (#order-modal)
     ----------------------------------------------------------------------- */
  function initQuickOrderModal() {
    const modal = $('#order-modal');
    if (!modal) return;
    const form = $('#quick-order-form', modal);
    const serviceBtns = $$('[data-order-service]', modal);
    const budgetEl = $('#qo-budget', modal);
    const timelineEl = $('#qo-timeline', modal);
    const nameEl = $('#qo-name', modal);
    const contactEl = $('#qo-contact', modal);
    const notesEl = $('#qo-notes', modal);
    const ticketIdEl = $('#qo-ticket-id', modal);
    const previewEl = $('#qo-preview', modal);
    const statusEl = $('#qo-status', modal);
    const copyBtn = $('#qo-copy-btn', modal);
    const mailtoBtn = $('#qo-mailto-btn', modal);
    const bionlukBtn = $('#qo-bionluk-btn', modal);
    const linkedinBtn = $('#qo-linkedin-btn', modal);

    const ticketCode = `HK-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    if (ticketIdEl) ticketIdEl.textContent = `TICKET #${ticketCode}`;

    let selectedBtn = serviceBtns.find((b) => b.classList.contains('is-active')) || serviceBtns[0];
    let lastFocus = null;
    let lastAutoNote = '';

    const buildOrderText = () => {
      const svcLabel = selectedBtn?.dataset.orderLabel || tr3('Özel Web / Yazılım', 'Custom Web / Software', 'موقع أو تطبيق مخصص');
      const svcEta = selectedBtn?.dataset.orderEta || '';
      const budget = budgetEl?.value || '';
      const timeline = timelineEl?.value || '';
      const name = nameEl?.value.trim() || tr3('[Adınız / Marka]', '[Your Name / Brand]', '[الاسم / العلامة التجارية]');
      const contact = contactEl?.value.trim() || tr3('[E-posta / Kanal]', '[Email / Handle]', '[البريد / وسيلة التواصل]');
      const notes = notesEl?.value.trim() || tr3('Kısa görüşmede kapsamı netleştirmek istiyorum.', 'Let’s align on exact goals in a quick message.', 'أرغب في مناقشة التفاصيل بسرعة.');

      const text = IS_AR
        ? [
            `بطاقة طلب مشروع #${ticketCode} — Halit Güneş (haking.tr)`,
            `─────────────────────────────`,
            `الخدمة: ${svcLabel}${svcEta ? ` (${svcEta})` : ''}`,
            `الباقة: ${budget}`,
            `المدة المطلوبة: ${timeline}`,
            `العميل: ${name} · ${contact}`,
            `الملاحظات: ${notes}`,
          ].join('\n')
        : IS_EN
          ? [
              `PROJECT ORDER #${ticketCode} — Halit Gunes (haking.tr)`,
              `─────────────────────────────`,
              `Service: ${svcLabel}${svcEta ? ` (${svcEta})` : ''}`,
              `Tier: ${budget}`,
              `Timeline: ${timeline}`,
              `Client: ${name} · ${contact}`,
              `Summary: ${notes}`,
            ].join('\n')
          : [
              `PROJE SİPARİŞİ #${ticketCode} — Halit Güneş (haking.tr)`,
              `─────────────────────────────`,
              `Hizmet: ${svcLabel}${svcEta ? ` (${svcEta})` : ''}`,
              `Paket: ${budget}`,
              `Teslim Hedefi: ${timeline}`,
              `Müşteri: ${name} · ${contact}`,
              `Not: ${notes}`,
            ].join('\n');

      if (previewEl) previewEl.textContent = text;
      if (mailtoBtn) {
        const subj = encodeURIComponent(`[HaKING #${ticketCode}] ${svcLabel} — ${name}`);
        mailtoBtn.href = `mailto:merhaba@haking.tr?subject=${subj}&body=${encodeURIComponent(text)}`;
      }
      return text;
    };

    const close = () => {
      modal.hidden = true;
      syncBodyScrollLock();
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
    };

    const open = (opts = {}) => {
      closeMobileDrawerIfOpen();
      lastFocus = document.activeElement;
      if (opts.preset) {
        const targetBtn = serviceBtns.find((b) => b.dataset.orderService === opts.preset);
        if (targetBtn) {
          selectedBtn = targetBtn;
          serviceBtns.forEach((b) => {
            const on = b === targetBtn;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-pressed', String(on));
          });
        }
      }
      if (opts.ref && notesEl && (!notesEl.value.trim() || notesEl.value === lastAutoNote)) {
        lastAutoNote = tr3(
          `${opts.ref} projesi kalitesinde ve hızında benzer bir özel çözüm yaptırmak istiyorum.`,
          `I’d like to commission a custom build inspired by ${opts.ref}.`,
          `أرغب في طلب مشروع مخصص بمستوى وجودة ${opts.ref}.`
        );
        notesEl.value = lastAutoNote;
      }
      buildOrderText();
      if (statusEl) statusEl.textContent = '';
      modal.hidden = false;
      const bodyScroll = $('.order-modal-body', modal);
      if (bodyScroll) bodyScroll.scrollTop = 0;
      syncBodyScrollLock();
      playSynthFn('tick');
      $('[data-close-order]', modal)?.focus({ preventScroll: true });
    };
    openOrderModalFn = open;

    serviceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedBtn = btn;
        serviceBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        buildOrderText();
        playSynthFn('tick');
      });
    });

    form?.addEventListener('input', buildOrderText);
    form?.addEventListener('change', buildOrderText);
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      buildOrderText();
      if (mailtoBtn) window.location.href = mailtoBtn.href;
    });

    const copySummary = async (channelName = '') => {
      const txt = buildOrderText();
      try {
        await navigator.clipboard.writeText(txt);
        const msg = channelName
          ? tr3(
              `Sipariş özeti (#${ticketCode}) kopyalandı — ${channelName} mesajına yapıştırabilirsiniz ✓`,
              `Order summary (#${ticketCode}) copied — ready to paste in ${channelName} ✓`,
              `تم نسخ ملخص الطلب (#${ticketCode}) — جاهز للصق في ${channelName} ✓`
            )
          : tr3(
              `Sipariş kartı (#${ticketCode}) panoya kopyalandı ✓`,
              `Order ticket (#${ticketCode}) copied to clipboard ✓`,
              `تم نسخ بطاقة الطلب (#${ticketCode}) للحافظة ✓`
            );
        if (statusEl) statusEl.textContent = msg;
        showToast(msg);
      } catch {}
    };

    copyBtn?.addEventListener('click', () => copySummary(''));
    bionlukBtn?.addEventListener('click', () => copySummary('Bionluk'));
    linkedinBtn?.addEventListener('click', () => copySummary('LinkedIn'));

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-order]');
      if (!trigger) return;
      e.preventDefault();
      open({
        ref: trigger.dataset.orderRef || '',
        preset: trigger.dataset.orderPreset || '',
      });
    });

    $$('[data-close-order]', modal).forEach((b) => b.addEventListener('click', close));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });

    buildOrderText();
  }

  function initCookieBanner() {
    const bar = $('#cookie-bar');
    if (!bar) return;
    if (!localStorage.getItem(STORAGE_COOKIE)) bar.hidden = false;
    $$('[data-cookie-choice]', bar).forEach((btn) => {
      btn.addEventListener('click', () => {
        localStorage.setItem(STORAGE_COOKIE, btn.dataset.cookieChoice);
        bar.hidden = true;
      });
    });
    $$('[data-open-cookie-settings]').forEach((btn) => {
      btn.addEventListener('click', () => { bar.hidden = false; });
    });
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguageMenuAndScrollSync();
    initNav();
    initHeroCanvas();
    initKineticPointers();
    initAnimatedCounters();
    initSectionRail();
    initHeroStage();
    initHakingCLI();
    initSearchModal();
    initProjectQuickView();
    initQuickOrderModal();
    initMobileBottomSheets();
    initBookmarks();
    initReadingUX();
    initValveCalc();
    initPromptBuilder();
    initColorStudio();
    initSerpTool();
    initStatusPing();
    initProjectFinder();
    initReadingScaleAndScrollUI();
    initFilterableGrid({
      cardSelector: '[data-project-card]',
      pillSelector: '[data-project-filter]',
      levelSelector: '#project-level-filter',
      sortSelector: '#project-sort',
      searchSelector: '#project-search',
      resetSelector: '#project-filter-reset',
      countSelector: '#project-count',
      emptySelector: '#project-empty',
      enableChipFilters: true,
      unit: tr3('proje', 'projects', 'مشروع')
    });
    initFilterableGrid({
      cardSelector: '[data-reading-card]',
      pillSelector: '[data-reading-filter]',
      searchSelector: '#reading-search',
      countSelector: '#reading-count',
      emptySelector: '#reading-empty',
      unit: tr3('yazı', 'articles', 'مقال')
    });
    initPromptComparator();
    initProjectBriefBuilder();
    initHireConfigurator();
    initContactForm();
    initGradeSimulator();
    initGitHubRefresh();
    initCookieBanner();
    initMotionEngine();
    if (pendingLangScrollData) {
      let userTouchedScroll = false;
      const markTouched = () => { userTouchedScroll = true; };
      window.addEventListener('wheel', markTouched, { once: true, passive: true });
      window.addEventListener('touchstart', markTouched, { once: true, passive: true });
      applyPendingLangScroll(false);
      requestAnimationFrame(() => { if (!userTouchedScroll) applyPendingLangScroll(false); });
      document.fonts?.ready.then(() => { if (!userTouchedScroll) applyPendingLangScroll(false); });
      setTimeout(() => { pendingLangScrollData = null; }, 1200);
    }
    initScrollCinema();
    initHoloCards();
    initLightbox();
    initProjectComparator();
    initGoogleDevBadges();
    initVelocityMarquee();
    initMicroSynth();
    initScrambleText();
    initEcosystem3D();
    $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
  });
})();
