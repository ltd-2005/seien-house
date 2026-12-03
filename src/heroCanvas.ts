// Pointer-reactive Tsukubai Water Ripple & Shoji Light Canvas for SEIEN Hero

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  speed: number;
  width: number;
}

export interface HeroCanvasHandle {
  destroy: () => void;
  spawnBurst: (clientX: number, clientY: number) => void;
}

export function mountHeroCanvas(stage: HTMLElement, canvas: HTMLCanvasElement): HeroCanvasHandle {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { destroy: () => {}, spawnBurst: () => {} };
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lowPower =
    (navigator.hardwareConcurrency || 8) <= 4 ||
    ((navigator as unknown as { deviceMemory?: number }).deviceMemory || 8) <= 4;
  const dprCap = lowPower ? 1.25 : 1.75;

  let width = 0;
  let height = 0;
  let rafId = 0;
  let visible = true;
  let lastSpawn = 0;
  let lastPointerMove = performance.now();
  let lastIdleDrop = performance.now();

  const pointer = { x: 0.52, y: 0.45, tx: 0.52, ty: 0.45 };
  const ripples: Ripple[] = [];

  const mainCard = stage.querySelector<HTMLElement>('.hero-main-card');
  const insetCard = stage.querySelector<HTMLElement>('.hero-inset-card');

  const readColors = () => {
    const styles = getComputedStyle(document.documentElement);
    return {
      accent: styles.getPropertyValue('--accent').trim() || '#2f6b4f',
      ink: styles.getPropertyValue('--ink').trim() || '#111614',
      line: styles.getPropertyValue('--line').trim() || '#cfd6d2',
    };
  };

  let colors = readColors();

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (prefersReduced) drawFrame(performance.now());
  };

  const addRipple = (x: number, y: number, strong = false) => {
    if (ripples.length > (lowPower ? 14 : 26)) ripples.shift();
    ripples.push({
      x,
      y,
      r: strong ? 10 : 6,
      maxR: strong ? Math.min(width, height) * 0.46 : Math.min(width, height) * 0.24,
      alpha: strong ? 0.36 : 0.22,
      speed: strong ? 2.1 : 1.35,
      width: strong ? 1.5 : 1.0,
    });
  };

  const spawnBurst = (clientX: number, clientY: number) => {
    if (prefersReduced) return;
    const rect = stage.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    addRipple(x, y, true);
    window.setTimeout(() => addRipple(x, y, false), 140);
    window.setTimeout(() => addRipple(x, y, false), 290);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    pointer.tx = Math.max(0, Math.min(1, nx));
    pointer.ty = Math.max(0, Math.min(1, ny));

    const now = performance.now();
    lastPointerMove = now;
    if (now - lastSpawn > (lowPower ? 170 : 95)) {
      addRipple(e.clientX - rect.left, e.clientY - rect.top, false);
      lastSpawn = now;
    }

    // Subtle pointer tilt on hero courtyard plates
    const dx = (pointer.tx - 0.5) * 2;
    const dy = (pointer.ty - 0.5) * 2;
    if (mainCard) {
      mainCard.style.transform = `perspective(1200px) rotateY(${(dx * 3.2).toFixed(2)}deg) rotateX(${(-dy * 2.6).toFixed(2)}deg) translate3d(${(dx * 8).toFixed(1)}px, ${(dy * 6).toFixed(1)}px, 0)`;
    }
    if (insetCard) {
      insetCard.style.transform = `translate3d(${(-dx * 16).toFixed(1)}px, ${(-dy * 14).toFixed(1)}px, 0)`;
    }
  };

  const onPointerLeave = () => {
    if (mainCard) mainCard.style.transform = '';
    if (insetCard) insetCard.style.transform = '';
  };

  const onClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && target.closest('a, button')) return;
    spawnBurst(e.clientX, e.clientY);
  };

  const drawFrame = (now: number) => {
    ctx.clearRect(0, 0, width, height);

    // Smooth pointer spring
    pointer.x += (pointer.tx - pointer.x) * 0.065;
    pointer.y += (pointer.ty - pointer.y) * 0.065;

    // Gentle idle raindrop ripple after 3.2s of calm
    if (!prefersReduced && now - lastPointerMove > 3200 && now - lastIdleDrop > 2600) {
      const ix = width * (0.35 + Math.sin(now * 0.0007) * 0.28);
      const iy = height * (0.42 + Math.cos(now * 0.0005) * 0.2);
      addRipple(ix, iy, false);
      lastIdleDrop = now;
    }

    // 1. Soft shoji daylight wash drifting against the pointer
    const lx = width * (0.68 - (pointer.x - 0.5) * 0.22);
    const ly = height * (0.32 - (pointer.y - 0.5) * 0.18);
    const grad = ctx.createRadialGradient(lx, ly, 16, lx, ly, Math.max(width, height) * 0.62);
    grad.addColorStop(0, `${colors.accent}24`);
    grad.addColorStop(0.5, `${colors.accent}0b`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // 2. Architectural cedar-lattice shoji shadow verticals shifting with pointer
    const cols = lowPower ? 7 : 11;
    const shiftX = (pointer.x - 0.5) * 28;
    ctx.save();
    ctx.strokeStyle = colors.line;
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 1;
    for (let i = 1; i < cols; i++) {
      const x = (width / cols) * i + shiftX * (0.4 + (i / cols) * 0.6);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x - 18, height);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Expanding tsukubai stone-basin water rings
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += rp.speed;
      const progress = rp.r / rp.maxR;
      const a = rp.alpha * (1 - progress);
      if (progress >= 1 || a <= 0.004) {
        ripples.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = colors.accent;
      ctx.globalAlpha = a;
      ctx.lineWidth = rp.width;
      ctx.stroke();

      // Secondary inner echo ring
      if (rp.r > 18) {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = colors.ink;
        ctx.globalAlpha = a * 0.35;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
      ctx.restore();
    }

    // 4. Subtle concentric basin anchor mark around pointer on fine screens
    if (!prefersReduced) {
      const px = pointer.x * width;
      const py = pointer.y * height;
      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, 44, 0, Math.PI * 2);
      ctx.strokeStyle = colors.accent;
      ctx.globalAlpha = 0.14;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
  };

  const loop = (now: number) => {
    if (!visible || document.hidden || prefersReduced) return;
    drawFrame(now);
    rafId = requestAnimationFrame(loop);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible && !prefersReduced && !rafId) {
        rafId = requestAnimationFrame(loop);
      } else if (!visible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.05 }
  );
  io.observe(stage);

  const onThemeChange = () => {
    colors = readColors();
    if (prefersReduced) drawFrame(performance.now());
  };

  const onVisibility = () => {
    if (!document.hidden && visible && !prefersReduced && !rafId) {
      rafId = requestAnimationFrame(loop);
    } else if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  stage.addEventListener('pointermove', onPointerMove, { passive: true });
  stage.addEventListener('pointerleave', onPointerLeave);
  stage.addEventListener('click', onClick);
  window.addEventListener('seien:theme', onThemeChange);
  document.addEventListener('visibilitychange', onVisibility);

  // Opening calm water drop
  if (!prefersReduced) {
    window.setTimeout(() => {
      addRipple(width * 0.62, height * 0.44, true);
    }, 350);
    rafId = requestAnimationFrame(loop);
  } else {
    drawFrame(performance.now());
  }

  return {
    spawnBurst,
    destroy: () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('click', onClick);
      window.removeEventListener('seien:theme', onThemeChange);
      document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
