/* HaKING (haking.tr) — Interactive 3D WebGL Ecosystem Topology (Three.js r170, Lazy-Loaded) */
import * as THREE from './vendor/three.module.min.js';

const LANG = document.documentElement.lang === 'en' ? 'en' : document.documentElement.lang === 'ar' ? 'ar' : 'tr';
const tr3 = (tr, en, ar) => (LANG === 'ar' ? ar : LANG === 'en' ? en : tr);

const CAT_COLORS = {
  'Masaüstü & Sistem': 0x2dd4bf,
  'Desktop & Systems': 0x2dd4bf,
  'الأنظمة وسطح المكتب': 0x2dd4bf,
  'Yapay Zekâ': 0xef6f48,
  'AI & ML': 0xef6f48,
  'الذكاء الاصطناعي': 0xef6f48,
  'Tasarım & Web': 0x3dd19b,
  'Design & Web': 0x3dd19b,
  'التصميم والويب': 0x3dd19b,
  'CS2 Ekonomi & Oyun': 0xf2b94b,
  'CS2 Economy & Gaming': 0xf2b94b,
  'CS2 والألعاب': 0xf2b94b,
  'Tarayıcı Eklentileri': 0x5eb8e5,
  'Browser Extensions': 0x5eb8e5,
  'إضافات المتصفح': 0x5eb8e5,
  'Eğitim & Topluluk': 0xe2a878,
  'Education & Community': 0xe2a878,
  'التعليم والمجتمع': 0xe2a878,
};

const CAT_HEX = {
  'Masaüstü & Sistem': '#2dd4bf',
  'Desktop & Systems': '#2dd4bf',
  'الأنظمة وسطح المكتب': '#2dd4bf',
  'Yapay Zekâ': '#ef6f48',
  'AI & ML': '#ef6f48',
  'الذكاء الاصطناعي': '#ef6f48',
  'Tasarım & Web': '#3dd19b',
  'Design & Web': '#3dd19b',
  'التصميم والويب': '#3dd19b',
  'CS2 Ekonomi & Oyun': '#f2b94b',
  'CS2 Economy & Gaming': '#f2b94b',
  'CS2 والألعاب': '#f2b94b',
  'Tarayıcı Eklentileri': '#5eb8e5',
  'Browser Extensions': '#5eb8e5',
  'إضافات المتصفح': '#5eb8e5',
  'Eğitim & Topluluk': '#e2a878',
  'Education & Community': '#e2a878',
  'التعليم والمجتمع': '#e2a878',
};

function catColor(cat) {
  return CAT_COLORS[cat] || 0xef6f48;
}
function catHex(cat) {
  return CAT_HEX[cat] || '#ef6f48';
}

export async function mountEcosystem3D(root, projects, onSelectSlug) {
  const stage = root.querySelector('[data-eco3d-canvas-wrap]');
  const tooltip = root.querySelector('[data-eco3d-tooltip]');
  const statusEl = root.querySelector('[data-eco3d-status]');
  const filterBtns = [...root.querySelectorAll('[data-eco3d-filter]')];
  const pauseBtn = root.querySelector('[data-eco3d-pause]');
  const resetBtn = root.querySelector('[data-eco3d-reset]');
  if (!stage || !projects?.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer = null;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    mountCanvasFallback(stage, tooltip, statusEl, filterBtns, projects, onSelectSlug);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.className = 'eco3d-webgl-canvas';
  renderer.domElement.setAttribute('aria-label', `HaKING ${projects.length} proje etkileşimli 3D yörünge haritası`);
  stage.innerHTML = '';
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
  const DEFAULT_YAW = 0.42;
  const DEFAULT_PITCH = 0.34;
  let targetYaw = DEFAULT_YAW;
  let targetPitch = DEFAULT_PITCH;
  let curYaw = DEFAULT_YAW;
  let curPitch = DEFAULT_PITCH;
  let camRadius = 11.4;

  // Lights tuned for warm obsidian + copper + jade aesthetic
  scene.add(new THREE.AmbientLight(0xf6f3ec, 0.72));
  const keyLight = new THREE.PointLight(0xef6f48, 3.2, 30);
  keyLight.position.set(6, 5, 7);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight(0x3dd19b, 2.6, 30);
  rimLight.position.set(-7, -3, -5);
  scene.add(rimLight);
  const goldLight = new THREE.PointLight(0xf2b94b, 1.8, 24);
  goldLight.position.set(0, 7, -4);
  scene.add(goldLight);

  const world = new THREE.Group();
  scene.add(world);

  // Central HaKING Geodesic Core + Wireframe Halo
  const coreGeom = new THREE.IcosahedronGeometry(1.18, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x1a1e23,
    metalness: 0.78,
    roughness: 0.28,
    flatShading: true,
    emissive: 0x26120b,
    emissiveIntensity: 0.65,
  });
  const coreMesh = new THREE.Mesh(coreGeom, coreMat);
  world.add(coreMesh);

  const coreWire = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.24, 1)),
    new THREE.LineBasicMaterial({ color: 0xef6f48, transparent: true, opacity: 0.55 })
  );
  world.add(coreWire);

  // 3 Precision Orbital Rings
  const ringConfigs = [
    { r: 2.95, color: 0xef6f48, rx: Math.PI / 2 - 0.18, rz: 0.12, op: 0.34 },
    { r: 4.35, color: 0x3dd19b, rx: Math.PI / 2 + 0.22, rz: -0.2, op: 0.28 },
    { r: 5.65, color: 0xf2b94b, rx: Math.PI / 2 - 0.12, rz: 0.28, op: 0.24 },
  ];
  const ringMeshes = ringConfigs.map((rc) => {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(rc.r, 0.016, 12, 128),
      new THREE.MeshBasicMaterial({ color: rc.color, transparent: true, opacity: rc.op })
    );
    mesh.rotation.x = rc.rx;
    mesh.rotation.z = rc.rz;
    world.add(mesh);
    return mesh;
  });

  // Subtle background star-dust particles
  const starPos = new Float32Array(180 * 3);
  for (let i = 0; i < 180; i += 1) {
    const r = 7 + Math.random() * 10;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    starPos[i * 3 + 1] = r * Math.cos(ph);
    starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starField = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xd8d3c8, size: 0.045, transparent: true, opacity: 0.42 })
  );
  world.add(starField);

  // Place all 19 projects across 3 distinct orbital rings
  const nodeEntries = [];
  const pickMeshes = [];
  const nodeGeo = new THREE.SphereGeometry(0.24, 24, 24);
  const haloGeo = new THREE.RingGeometry(0.32, 0.37, 32);

  projects.forEach((p, idx) => {
    const ringIdx = idx < 6 ? 0 : idx < 13 ? 1 : 2;
    const ringTotal = ringIdx === 0 ? 6 : ringIdx === 1 ? 7 : Math.max(1, projects.length - 13);
    const localIdx = ringIdx === 0 ? idx : ringIdx === 1 ? idx - 6 : idx - 13;
    const rc = ringConfigs[ringIdx];
    const baseAngle = (localIdx / ringTotal) * Math.PI * 2 + ringIdx * 0.55;
    const col = catColor(p.category);

    const mat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.52,
      metalness: 0.35,
      roughness: 0.25,
      transparent: true,
      opacity: 0.96,
    });
    const mesh = new THREE.Mesh(nodeGeo, mat);
    mesh.userData = { project: p, idx };

    const haloMat = new THREE.MeshBasicMaterial({
      color: col,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    mesh.add(halo);

    // Tether line from center core to node
    const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0)]);
    const lineMat = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.16 });
    const tether = new THREE.Line(lineGeo, lineMat);

    world.add(tether);
    world.add(mesh);
    pickMeshes.push(mesh);
    nodeEntries.push({
      project: p,
      mesh,
      mat,
      halo,
      haloMat,
      tether,
      lineGeo,
      lineMat,
      ringRadius: rc.r,
      ringRx: rc.rx,
      ringRz: rc.rz,
      baseAngle,
      speed: ringIdx === 0 ? 0.14 : ringIdx === 1 ? -0.1 : 0.075,
    });
  });

  // Compute node position on tilted orbital plane
  const tmpVec = new THREE.Vector3();
  const tmpEuler = new THREE.Euler();
  const updateNodePositions = (timeSec) => {
    for (const n of nodeEntries) {
      const angle = n.baseAngle + timeSec * n.speed;
      tmpVec.set(Math.cos(angle) * n.ringRadius, Math.sin(angle) * n.ringRadius, 0);
      tmpEuler.set(n.ringRx, 0, n.ringRz);
      tmpVec.applyEuler(tmpEuler);
      n.mesh.position.copy(tmpVec);
      n.halo.lookAt(camera.position);

      const posAttr = n.lineGeo.attributes.position;
      posAttr.setXYZ(1, tmpVec.x, tmpVec.y, tmpVec.z);
      posAttr.needsUpdate = true;
    }
  };

  let activeFilter = 'all';
  let hoveredEntry = null;
  let paused = prefersReduced;
  let inView = true;
  let simTime = 0;
  let lastFrame = performance.now();
  let rafId = 0;

  const applyFilterVisuals = () => {
    let matched = 0;
    for (const n of nodeEntries) {
      const ok = activeFilter === 'all' || n.project.category === activeFilter || n.project.categoryId === activeFilter;
      if (ok) matched += 1;
      const isHov = hoveredEntry === n;
      const targetScale = isHov ? 1.55 : ok ? 1.05 : 0.56;
      n.mesh.scale.setScalar(targetScale);
      n.mat.opacity = ok ? 1 : 0.22;
      n.mat.emissiveIntensity = isHov ? 1.15 : ok ? 0.55 : 0.08;
      n.haloMat.opacity = isHov ? 0.85 : ok ? 0.34 : 0.05;
      n.lineMat.opacity = isHov ? 0.62 : ok ? 0.18 : 0.03;
    }
    if (statusEl) {
      statusEl.textContent =
        activeFilter === 'all'
          ? tr3(
              `${projects.length} ürün yörüngede · Sürükle & döndür, bir düğüme tıkla`,
              `${projects.length} products in orbit · Drag to rotate, click any node`,
              `${projects.length} منتجاً في المدار · اسحب للتدوير وانقر أي عقدة للمعاينة`
            )
          : tr3(
              `${matched} proje vurgulandı (${activeFilter}) · İncelemek için tıkla`,
              `${matched} projects highlighted · Click any node to inspect`,
              `تم تمييز ${matched} مشاريع · انقر أي عقدة للمعاينة`
            );
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.eco3dFilter || 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      applyFilterVisuals();
    });
  });

  if (pauseBtn) {
    const syncPause = () => {
      pauseBtn.textContent = paused
        ? tr3('▶ Başlat', '▶ Resume', '▶ استئناف')
        : tr3('❚❚ Duraklat', '❚❚ Pause', '❚❚ إيقاف');
    };
    pauseBtn.addEventListener('click', () => {
      paused = !paused;
      syncPause();
    });
    syncPause();
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      targetYaw = DEFAULT_YAW;
      targetPitch = DEFAULT_PITCH;
      activeFilter = 'all';
      filterBtns.forEach((b, i) => b.classList.toggle('is-active', i === 0));
      applyFilterVisuals();
    });
  }

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(300, Math.round(rect.height));
    camera.aspect = w / h;
    camRadius = w < 560 ? 14.2 : 11.4;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };

  // Drag orbit + raycast picking (without ever blocking vertical page scroll)
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2(-99, -99);
  let dragging = false;
  let moved = 0;
  let downX = 0;
  let downY = 0;

  const updatePointer = (clientX, clientY) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    return { x: clientX - rect.left, y: clientY - rect.top, rect };
  };

  const renderTooltip = (entry, localX, localY, rect) => {
    if (!tooltip) return;
    if (!entry) {
      tooltip.hidden = true;
      return;
    }
    const p = entry.project;
    const host = (p.liveUrl || p.repoUrl || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
    tooltip.innerHTML = `
      <div class="eco3d-tip-top">
        <span class="eco3d-tip-dot" style="background:${catHex(p.category)}"></span>
        <span class="mono">${p.version}</span>
        <span class="eco3d-tip-cat">${p.category}</span>
      </div>
      <strong>${p.name}</strong>
      <small class="mono">${host}</small>
      <span class="eco3d-tip-cta">${tr3('Tıkla: Hızlı İnceleme →', 'Click: Quick View →', 'انقر للمعاينة السريعة ←')}</span>
    `;
    tooltip.hidden = false;
    const clampedX = Math.min(rect.width - 230, Math.max(12, localX + 16));
    const clampedY = Math.min(rect.height - 110, Math.max(12, localY - 18));
    tooltip.style.transform = `translate3d(${clampedX.toFixed(0)}px, ${clampedY.toFixed(0)}px, 0)`;
  };

  renderer.domElement.addEventListener('pointerdown', (e) => {
    dragging = true;
    moved = 0;
    downX = e.clientX;
    downY = e.clientY;
  });

  window.addEventListener('pointermove', (e) => {
    if (dragging) {
      const dx = e.clientX - downX;
      const dy = e.clientY - downY;
      moved += Math.abs(dx) + Math.abs(dy);
      downX = e.clientX;
      downY = e.clientY;
      targetYaw -= dx * 0.0075;
      targetPitch = Math.max(-1.05, Math.min(1.05, targetPitch + dy * 0.0065));
    }
  }, { passive: true });

  window.addEventListener('pointerup', () => {
    dragging = false;
  }, { passive: true });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (dragging) return;
    const pos = updatePointer(e.clientX, e.clientY);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(pickMeshes, false);
    const found = hits.length ? nodeEntries[hits[0].object.userData.idx] : null;
    if (found !== hoveredEntry) {
      hoveredEntry = found;
      renderer.domElement.style.cursor = found ? 'pointer' : 'grab';
      applyFilterVisuals();
    }
    renderTooltip(found, pos.x, pos.y, pos.rect);
  }, { passive: true });

  renderer.domElement.addEventListener('pointerleave', () => {
    hoveredEntry = null;
    if (tooltip) tooltip.hidden = true;
    applyFilterVisuals();
  });

  renderer.domElement.addEventListener('click', (e) => {
    if (moved > 10) return;
    updatePointer(e.clientX, e.clientY);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(pickMeshes, false);
    if (hits.length) {
      const slug = hits[0].object.userData.project?.slug;
      if (slug && onSelectSlug) onSelectSlug(slug);
    }
  });

  const animate = (now) => {
    if (!inView || document.hidden) {
      rafId = 0;
      return;
    }
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (!paused) {
      simTime += dt;
      if (!dragging) targetYaw += dt * 0.085;
    }

    curYaw += (targetYaw - curYaw) * 0.08;
    curPitch += (targetPitch - curPitch) * 0.08;

    camera.position.set(
      Math.cos(curPitch) * Math.sin(curYaw) * camRadius,
      Math.sin(curPitch) * camRadius,
      Math.cos(curPitch) * Math.cos(curYaw) * camRadius
    );
    camera.lookAt(0, 0, 0);

    coreMesh.rotation.y += dt * (paused ? 0 : 0.28);
    coreMesh.rotation.x += dt * (paused ? 0 : 0.14);
    coreWire.rotation.y -= dt * (paused ? 0 : 0.18);
    starField.rotation.y += dt * (paused ? 0 : 0.02);
    ringMeshes[0].rotation.z += dt * (paused ? 0 : 0.06);
    ringMeshes[1].rotation.z -= dt * (paused ? 0 : 0.045);

    updateNodePositions(simTime);
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  };

  const start = () => {
    if (!rafId && inView && !document.hidden) {
      lastFrame = performance.now();
      rafId = requestAnimationFrame(animate);
    }
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) start();
      },
      { threshold: 0.02 }
    );
    io.observe(root);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });
  window.addEventListener('resize', resize, { passive: true });
  resize();
  applyFilterVisuals();
  updateNodePositions(0);
  renderer.render(scene, camera);
  start();
}

/* Lightweight 2D Interactive Fallback when WebGL is disabled */
function mountCanvasFallback(stage, tooltip, statusEl, filterBtns, projects, onSelectSlug) {
  const wrap = document.createElement('div');
  wrap.className = 'eco3d-fallback-grid';
  const render = (cat) => {
    const list = cat === 'all' ? projects : projects.filter((p) => p.category === cat || p.categoryId === cat);
    wrap.innerHTML = list
      .map(
        (p) => `<button type="button" class="eco3d-fallback-pill" data-slug="${p.slug}">
          <span class="eco3d-tip-dot" style="background:${catHex(p.category)}"></span>
          <strong>${p.name}</strong>
          <span class="mono">${p.version}</span>
        </button>`
      )
      .join('');
    wrap.querySelectorAll('[data-slug]').forEach((b) => {
      b.addEventListener('click', () => onSelectSlug?.(b.dataset.slug));
    });
    if (statusEl) {
      statusEl.textContent = tr3(
        `${list.length} ürün listelendi · Hızlı inceleme için tıklayın`,
        `${list.length} products listed · Click any item for Quick View`,
        `تم عرض ${list.length} منتجاً · انقر أي عنصر للمعاينة`
      );
    }
  };
  stage.innerHTML = '';
  stage.appendChild(wrap);
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      render(btn.dataset.eco3dFilter || 'all');
    });
  });
  render('all');
}
