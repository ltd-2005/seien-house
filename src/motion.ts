import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.config({ force3D: true });

export const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isFinePointer = () =>
  window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches;

let lenisInstance: Lenis | null = null;
let lastScrollY = 0;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function initSmoothScroll(): void {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');

  if (prefersReduced()) {
    header?.classList.add('is-frosted');
    return;
  }

  lenisInstance = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.92,
    smoothWheel: true,
  });

  lenisInstance.on('scroll', ({ scroll, limit }: { scroll: number; limit: number }) => {
    ScrollTrigger.update();
    if (Math.abs(scroll - lastScrollY) > 6) resetCursor();

    if (progressBar && limit > 0) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scroll / limit))})`;
    }

    if (header) {
      if (scroll > 54) {
        header.classList.add('is-frosted');
      } else {
        header.classList.remove('is-frosted');
      }
      if (scroll > 220 && scroll - lastScrollY > 14) {
        header.classList.add('is-hidden');
      } else if (lastScrollY - scroll > 6 || scroll <= 140) {
        header.classList.remove('is-hidden');
      }
    }
    lastScrollY = scroll;
  });

  gsap.ticker.add((time) => {
    lenisInstance?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

let scrollLockDepth = 0;
let lockedScrollY = 0;

const LOCKED_SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

function findScrollableOverlayContainer(target: EventTarget | null): HTMLElement | null {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    if (
      node.matches('.morph-shell, .drawer-sheet, .search-results-list') &&
      node.scrollHeight > node.clientHeight + 1
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

function preventLockedWheel(e: WheelEvent): void {
  if (scrollLockDepth <= 0 || e.ctrlKey) return;
  const scroller = findScrollableOverlayContainer(e.target);
  if (scroller) {
    const atTop = scroller.scrollTop <= 0 && e.deltaY < 0;
    const atBottom =
      scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1 && e.deltaY > 0;
    if (!atTop && !atBottom) return;
  }
  if (e.cancelable) e.preventDefault();
}

function preventLockedTouch(e: TouchEvent): void {
  if (scrollLockDepth <= 0) return;
  if (findScrollableOverlayContainer(e.target)) return;
  if (e.cancelable) e.preventDefault();
}

function preventLockedKeys(e: KeyboardEvent): void {
  if (scrollLockDepth <= 0 || !LOCKED_SCROLL_KEYS.has(e.key)) return;
  const target = e.target as HTMLElement | null;
  if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
  if (e.key === ' ' && target?.closest('button, a')) return;
  if (findScrollableOverlayContainer(target)) return;
  e.preventDefault();
}

function keepLockedScrollPosition(): void {
  if (scrollLockDepth <= 0) return;
  if (Math.abs(window.scrollY - lockedScrollY) > 0.5) {
    window.scrollTo(0, lockedScrollY);
  }
}

export function isScrollLocked(): boolean {
  return scrollLockDepth > 0;
}

export function stopScroll(): void {
  scrollLockDepth += 1;
  if (scrollLockDepth > 1) return;
  lenisInstance?.stop();
  lockedScrollY = window.scrollY;
  window.addEventListener('wheel', preventLockedWheel, { passive: false, capture: true });
  window.addEventListener('touchmove', preventLockedTouch, { passive: false, capture: true });
  window.addEventListener('keydown', preventLockedKeys, { capture: true });
  window.addEventListener('scroll', keepLockedScrollPosition, { passive: true });
}

export function startScroll(): void {
  if (scrollLockDepth > 0) scrollLockDepth -= 1;
  if (scrollLockDepth > 0) return;
  window.removeEventListener('wheel', preventLockedWheel, true);
  window.removeEventListener('touchmove', preventLockedTouch, true);
  window.removeEventListener('keydown', preventLockedKeys, true);
  window.removeEventListener('scroll', keepLockedScrollPosition);
  lenisInstance?.start();
}

export function scrollToTopInstant(): void {
  const header = document.getElementById('site-header');
  header?.classList.remove('is-hidden', 'is-frosted');
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) progressBar.style.transform = 'scaleX(0)';

  lockedScrollY = 0;
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true, force: true });
  }
  lastScrollY = 0;
}

export function resetCursor(): void {
  const cursor = document.getElementById('custom-cursor');
  cursor?.classList.remove('is-disc', 'is-link');
}

export function scrollToTarget(target: string | HTMLElement | number): void {
  if (lenisInstance && !prefersReduced()) {
    lenisInstance.scrollTo(target, { offset: -74, duration: 1.2 });
  } else if (typeof target === 'number') {
    window.scrollTo(0, target);
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
  } else {
    target.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
  }
}

/* ==========================================================================
   WELCOME NOREN COURTYARD CURTAIN INTRO
   ========================================================================== */
export function playWelcomeIntro(force = false): Promise<void> {
  return new Promise((resolve) => {
    const curtain = document.getElementById('welcome-curtain');
    if (!curtain) {
      resolve();
      return;
    }

    const seen = !force && sessionStorage.getItem('seien-intro-seen') === '1';
    if (prefersReduced() || seen) {
      curtain.classList.add('is-done');
      resolve();
      return;
    }

    sessionStorage.setItem('seien-intro-seen', '1');
    curtain.classList.remove('is-done');
    stopScroll();

    const counterEl = document.getElementById('welcome-counter');
    const fillEl = document.getElementById('welcome-bar-fill');
    const archEl = curtain.querySelector<HTMLElement>('.welcome-curtain__arch');
    const draws = curtain.querySelectorAll<SVGGeometryElement>('.mon-draw');
    const letters = curtain.querySelectorAll<HTMLElement>('.welcome-wordmark span');
    const sub = curtain.querySelector<HTMLElement>('.welcome-sub');

    gsap.set(curtain, { yPercent: 0 });
    if (archEl) gsap.set(archEl, { scaleY: 1 });
    gsap.set(draws, { strokeDashoffset: 1 });
    gsap.set(letters, { yPercent: 115 });
    if (sub) gsap.set(sub, { opacity: 0, y: 10 });
    if (fillEl) gsap.set(fillEl, { scaleX: 0 });

    let resolved = false;
    const finish = () => {
      if (resolved) return;
      resolved = true;
      curtain.classList.add('is-done');
      startScroll();
      resolve();
    };

    // Hard failsafe at 3.1s so the page is never blocked
    const failsafe = window.setTimeout(finish, 3100);

    const progress = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        window.clearTimeout(failsafe);
        finish();
      },
    });

    tl.to(draws, {
      strokeDashoffset: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.inOut',
    })
      .to(
        letters,
        {
          yPercent: 0,
          duration: 0.62,
          stagger: 0.04,
          ease: 'expo.out',
        },
        0.08
      )
      .to(
        sub,
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power2.out',
        },
        0.32
      )
      .to(
        progress,
        {
          v: 100,
          duration: 0.9,
          ease: 'power2.inOut',
          onUpdate: () => {
            const n = Math.round(progress.v);
            if (counterEl) counterEl.textContent = String(n).padStart(2, '0');
            if (fillEl) fillEl.style.transform = `scaleX(${n / 100})`;
          },
        },
        0.04
      )
      .addLabel('lift', '+=0.14')
      .to(
        curtain,
        {
          yPercent: -112,
          duration: 1.0,
          ease: 'power4.inOut',
        },
        'lift'
      )
      .to(
        archEl,
        {
          scaleY: 0,
          duration: 0.9,
          ease: 'power4.inOut',
        },
        'lift'
      );
  });
}

/* ==========================================================================
   CUSTOM FINE-POINTER CURSOR (DESKTOP 1024px+ ONLY)
   ========================================================================== */
export function initCustomCursor(): void {
  const cursor = document.getElementById('custom-cursor');
  const label = document.getElementById('cursor-label');
  if (!cursor || !label || prefersReduced() || !isFinePointer()) return;

  document.body.classList.add('has-custom-cursor');
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let cx = mx;
  let cy = my;
  let active = false;

  const tick = () => {
    cx += (mx - cx) * 0.28;
    cy += (my - cy) * 0.28;
    cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    if (active) requestAnimationFrame(tick);
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!active) {
        active = true;
        cursor.classList.add('is-visible');
        requestAnimationFrame(tick);
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('input, textarea, select')) {
        cursor.classList.remove('is-visible', 'is-disc', 'is-link');
        return;
      }
      cursor.classList.add('is-visible');

      const discHost = target.closest<HTMLElement>('[data-cursor]');
      if (discHost) {
        label.textContent = discHost.dataset.cursor || 'View';
        cursor.classList.add('is-disc');
        cursor.classList.remove('is-link');
      } else if (target.closest('a, button, .map-node, .mat-panel')) {
        cursor.classList.add('is-link');
        cursor.classList.remove('is-disc');
      } else {
        cursor.classList.remove('is-link', 'is-disc');
      }
    },
    { passive: true }
  );

  document.addEventListener('pointerleave', () => {
    cursor.classList.remove('is-visible');
    active = false;
  });
}

/* ==========================================================================
   POINTER GLINT & CARD MICRO-TILT
   ========================================================================== */
export function bindPointerInteractions(root: ParentNode): () => void {
  if (prefersReduced() || !isFinePointer()) return () => {};
  const cleanups: (() => void)[] = [];

  // Pointer glint + micro-tilt on photo placeholder plates
  root.querySelectorAll<HTMLElement>('.ph').forEach((plate) => {
    const onMove = (e: PointerEvent) => {
      const r = plate.getBoundingClientRect();
      const x = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
      const y = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
      plate.style.setProperty('--mx', `${x.toFixed(1)}%`);
      plate.style.setProperty('--my', `${y.toFixed(1)}%`);
    };
    plate.addEventListener('pointermove', onMove, { passive: true });
    cleanups.push(() => plate.removeEventListener('pointermove', onMove));
  });

  // 3D micro-tilt on showcase cards (clears transform on rest for crisp subpixel rendering)
  root.querySelectorAll<HTMLElement>('.card-tilt').forEach((card) => {
    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
      const dy = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
      gsap.to(card, {
        rotateY: dx * 5.2,
        rotateX: -dy * 4.2,
        transformPerspective: 920,
        duration: 0.38,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };
    const onLeave = () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.65,
        ease: 'expo.out',
        overwrite: 'auto',
        clearProps: 'transform',
      });
    };
    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave);
    cleanups.push(() => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    });
  });

  // Mouse-reactive botanical spotlight on editorial fact tiles, cards & yard links
  root.querySelectorAll<HTMLElement>('.fact-tile, .gathering-card, .yard-mini-card').forEach((tile) => {
    const onMove = (e: PointerEvent) => {
      const r = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
      tile.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
    };
    tile.addEventListener('pointermove', onMove, { passive: true });
    cleanups.push(() => tile.removeEventListener('pointermove', onMove));
  });

  return () => cleanups.forEach((fn) => fn());
}

/* ==========================================================================
   PAGE-SCOPED GSAP SCROLL CHOREOGRAPHY
   ========================================================================== */
export function mountStandardReveals(root: HTMLElement): gsap.Context {
  const ctx = gsap.context(() => {
    if (prefersReduced()) return;

    // 1. Masked display lines rise smoothly
    gsap.utils.toArray<HTMLElement>('[data-reveal="mask"]').forEach((el) => {
      const spans = el.querySelectorAll<HTMLElement>('.mask-line > span');
      const targets = spans.length ? spans : [el];
      const immediate = el.hasAttribute('data-immediate');

      gsap.from(targets, {
        yPercent: 112,
        opacity: 0,
        duration: 1.05,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        ...(immediate
          ? { delay: 0.1 }
          : {
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }),
      });
    });

    // 2. Fade-up prose & blocks
    gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el) => {
      const immediate = el.hasAttribute('data-immediate');
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.82,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        ...(immediate
          ? { delay: 0.24 }
          : {
              scrollTrigger: {
                trigger: el,
                start: 'top 89%',
                once: true,
              },
            }),
      });
    });

    // 3. Clip-path architectural photo reveals + crisp 1:1 inner image settle
    gsap.utils.toArray<HTMLElement>('[data-reveal="clip-up"]').forEach((el) => {
      const inner = el.querySelector<HTMLElement>('.ph-in');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
      tl.fromTo(
        el,
        { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.25 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05, ease: 'power4.inOut', clearProps: 'clipPath,opacity' }
      );
      if (inner) {
        tl.fromTo(
          inner,
          { scale: 1.08 },
          { scale: 1, duration: 1.2, ease: 'expo.out', clearProps: 'transform' },
          0
        );
      }
    });

    // 4. Staggered groups
    gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
      if (!items.length) return;
      gsap.from(items, {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // 5. Hairline dividers draw across
    gsap.utils.toArray<HTMLElement>('.hairline-rule').forEach((rule) => {
      gsap.from(rule, {
        scaleX: 0,
        duration: 0.95,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: rule,
          start: 'top 92%',
          once: true,
        },
      });
    });

    // 6. Self-drawing SVG paths on Kurotani Bay city map
    gsap.utils.toArray<SVGGeometryElement>('[data-draw-svg]').forEach((path) => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: path.closest('svg') || path,
          start: 'top 82%',
          once: true,
        },
      });
    });

    // 7. Gentle vertical parallax on asymmetric yard plates
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || '0.08');
      gsap.to(el, {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    // 8. Pinned Horizontal Photo & Drink Showcase (Desktop >= 768px only)
    const hWrap = root.querySelector<HTMLElement>('#h-gallery-wrap');
    const hTrack = root.querySelector<HTMLElement>('#h-gallery-track');
    const hFill = root.querySelector<HTMLElement>('#h-gallery-fill');
    const hCounter = root.querySelector<HTMLElement>('#h-gallery-counter');

    if (hWrap && hTrack) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const slides = gsap.utils.toArray<HTMLElement>('.drink-slide', hTrack);
        const getDist = () => Math.max(0, hTrack.scrollWidth - window.innerWidth + 48);

        // Edge falloff: slides dim and shrink slightly towards the left/right edges.
        // Applied at setup and on every refresh (not only while the pin is active), so
        // the soft edges are already in place before the section scrolls into view
        // instead of popping in the moment the pin engages.
        // Slide centres are measured once per refresh (offset* is layout-relative to the track);
        // during scroll only the track's current x is read, so no layout is forced per frame.
        let centres: number[] = [];
        let trackLeft = 0;
        const measure = () => {
          centres = slides.map((slide) => slide.offsetLeft + slide.offsetWidth * 0.5);
          trackLeft = hTrack.getBoundingClientRect().left - ((gsap.getProperty(hTrack, 'x') as number) || 0);
        };
        const applyEdgeFalloff = (measureFirst = false) => {
          if (measureFirst || centres.length !== slides.length) measure();
          const viewMid = window.innerWidth * 0.5;
          const trackX = (gsap.getProperty(hTrack, 'x') as number) || 0;
          slides.forEach((slide, i) => {
            const center = trackLeft + trackX + centres[i];
            const distNorm = Math.min(1, Math.abs(center - viewMid) / (window.innerWidth * 0.65));
            slide.style.transform = `scale(${(1 - distNorm * 0.08).toFixed(3)})`;
            slide.style.opacity = (1 - distNorm * 0.34).toFixed(3);
          });
        };
        applyEdgeFalloff();

        gsap.to(hTrack, {
          x: () => -getDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: hWrap,
            start: 'top top',
            end: () => `+=${getDist()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onRefresh: () => applyEdgeFalloff(true),
            onUpdate: (self) => {
              if (hFill) hFill.style.transform = `scaleX(${self.progress})`;
              if (hCounter && slides.length) {
                const idx = Math.min(slides.length, Math.max(1, Math.round(self.progress * (slides.length - 1)) + 1));
                hCounter.textContent = `${String(idx).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
              }
              applyEdgeFalloff();
            },
          },
        });

        // Leaving the desktop layout (e.g. resizing to phone): drop the inline falloff.
        return () => {
          slides.forEach((slide) => {
            slide.style.transform = '';
            slide.style.opacity = '';
          });
        };
      });
    }

    // 8B. Pinned Scroll Word-Split Expand (#roastery-lab, Desktop >= 768px)
    const wsePin = root.querySelector<HTMLElement>('#wse-pin');
    const wseWin = root.querySelector<HTMLElement>('#wse-window');
    const wseLeft = root.querySelector<HTMLElement>('#wse-word-left');
    const wseRight = root.querySelector<HTMLElement>('#wse-word-right');
    const wseLayerA = root.querySelector<HTMLElement>('#wse-layer-a');
    const wseLayerB = root.querySelector<HTMLElement>('#wse-layer-b');
    const wseScrim = root.querySelector<HTMLElement>('#wse-scrim');
    const wseCaption = root.querySelector<HTMLElement>('#wse-caption');

    if (wsePin && wseWin && wseLeft && wseRight) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.set(wseCaption, { opacity: 0, y: 28 });
        gsap.set(wseLayerA, { scale: 1.08 });
        gsap.set(wseLayerB, { scale: 1.06, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wsePin,
            start: 'top top',
            end: '+=190%',
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          wseWin,
          {
            width: () => window.innerWidth,
            height: () => window.innerHeight,
            borderRadius: 0,
            duration: 1,
            ease: 'power2.inOut',
          },
          0
        )
          .to(wseLeft, { xPercent: -140, opacity: 0.08, duration: 0.85, ease: 'power2.in' }, 0)
          .to(wseRight, { xPercent: 140, opacity: 0.08, duration: 0.85, ease: 'power2.in' }, 0)
          .to(wseLayerA, { scale: 1.0, duration: 1, ease: 'none' }, 0)
          .to(wseLayerB, { opacity: 1, scale: 1.0, duration: 0.65, ease: 'power1.inOut' }, 0.55)
          .to(wseScrim, { opacity: 0.82, duration: 0.5 }, 0.6)
          .to(wseCaption, { opacity: 1, y: 0, duration: 0.45, ease: 'expo.out' }, 0.72);
      });
    }

    // 9. Canonical Sticky Scroll-Stack for Daily Ritual Collections (Desktop >= 861px)
    const stackWrap = root.querySelector<HTMLElement>('#rituals-stack');
    if (stackWrap) {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 861px)', () => {
        const stages = gsap.utils.toArray<HTMLElement>('.ritual-card-stage', stackWrap);
        stages.forEach((stage, i) => {
          if (i === stages.length - 1) return;
          const card = stage.querySelector<HTMLElement>('.ritual-card');
          const veil = stage.querySelector<HTMLElement>('.ritual-card__veil');
          if (!card) return;

          gsap.to(card, {
            scale: 0.92,
            ease: 'none',
            scrollTrigger: {
              trigger: stages[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          });

          if (veil) {
            gsap.to(veil, {
              opacity: 0.38,
              ease: 'none',
              scrollTrigger: {
                trigger: stages[i + 1],
                start: 'top bottom',
                end: 'top top',
                scrub: true,
              },
            });
          }
        });
      });
    }
  }, root);

  return ctx;
}

/* ==========================================================================
   GIANT SELF-FITTING FOOTER WORDMARK
   ========================================================================== */
export function initFooterWordmark(): void {
  const wrap = document.getElementById('footer-wordmark-wrap');
  const word = document.getElementById('footer-wordmark');
  if (!wrap || !word) return;

  const fit = () => {
    const target = wrap.clientWidth;
    if (!target) return;
    word.style.fontSize = '120px';
    const current = word.scrollWidth;
    if (current > 0) {
      const next = Math.max(48, Math.min(340, (target * 0.985 / current) * 120));
      word.style.fontSize = `${next.toFixed(1)}px`;
    }
  };

  const ro = new ResizeObserver(fit);
  ro.observe(wrap);
  document.fonts?.ready.then(fit);
  fit();

  if (!prefersReduced()) {
    const chars = word.querySelectorAll<HTMLElement>('.fw-char');
    gsap.from(chars, {
      yPercent: 105,
      opacity: 0,
      duration: 0.9,
      stagger: 0.045,
      ease: 'expo.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: wrap,
        start: 'top 92%',
        once: true,
      },
    });
  }
}
