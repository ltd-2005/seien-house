import '@fontsource/syne/500.css';
import '@fontsource/syne/600.css';
import '@fontsource/syne/700.css';
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/500.css';
import '@fontsource/hanken-grotesk/600.css';
import '@fontsource/hanken-grotesk/700.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/mobile.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BRAND,
  CRAFTS,
  DRINKS,
  HERO_PHOTOS,
  HOUSES,
  JOURNAL,
  READY_PHOTOS,
  escapeHtml,
  photoFormatReady,
  photoSizes,
  photoSrcset,
  photoUrl,
  renderPlaceholder,
  slowNet,
} from './data';
import {
  bindPointerInteractions,
  initCustomCursor,
  initFooterWordmark,
  initSmoothScroll,
  playWelcomeIntro,
  prefersReduced,
  scrollToTarget,
  startScroll,
  stopScroll,
} from './motion';
import { aboutPage, catalogPage, craftPage, drinkPage, housePage, journalPage } from './pages/details';
import { homePage } from './pages/home';
import { closeMorphDialog, initMorphDialog } from './morphDialog';
import { initMobileUi } from './mobileUi';
import { initScrollbar } from './scrollbar';
import { initSound } from './sound';
import { AppRouter } from './router';

/* ==========================================================================
   OVERLAY CONTROLLER (SMOOTH EASE-IN / EASE-OUT, FOCUS RESTORE, ZERO SHIFT)
   ========================================================================== */
let activeOverlayId: string | null = null;
let lastFocusEl: HTMLElement | null = null;

function openOverlay(id: string): void {
  if (activeOverlayId && activeOverlayId !== id) closeOverlay(activeOverlayId, true);
  const el = document.getElementById(id);
  if (!el) return;
  lastFocusEl = document.activeElement as HTMLElement | null;
  el.hidden = false;
  activeOverlayId = id;
  stopScroll();
  if (id === 'nav-drawer') {
    document.getElementById('btn-menu')?.setAttribute('aria-expanded', 'true');
  }

  const scrim = el.querySelector<HTMLElement>('.drawer-scrim');
  const sheet = el.querySelector<HTMLElement>('.drawer-sheet');
  if (!prefersReduced() && scrim && sheet) {
    gsap.killTweensOf([scrim, sheet]);
    const isSide = sheet.classList.contains('drawer-sheet--side');
    gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.34, ease: 'power2.out' });
    gsap.fromTo(
      sheet,
      isSide ? { x: 40, opacity: 0 } : { y: 18, scale: 0.98, opacity: 0 },
      { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.44, ease: 'expo.out', clearProps: 'transform,opacity' }
    );
  }

  const firstFocusable = el.querySelector<HTMLElement>('input, select, button, a[href]');
  window.setTimeout(() => firstFocusable?.focus({ preventScroll: true }), 40);
}

function closeOverlay(id?: string, instant = false): void {
  const targetId = id || activeOverlayId;
  if (!targetId) return;
  const el = document.getElementById(targetId);
  if (targetId === 'nav-drawer') {
    document.getElementById('btn-menu')?.setAttribute('aria-expanded', 'false');
  }
  if (activeOverlayId === targetId) activeOverlayId = null;

  const finish = () => {
    if (el) el.hidden = true;
    startScroll();
    lastFocusEl?.focus({ preventScroll: true });
  };

  const scrim = el?.querySelector<HTMLElement>('.drawer-scrim');
  const sheet = el?.querySelector<HTMLElement>('.drawer-sheet');
  if (!el || instant || prefersReduced() || !scrim || !sheet) {
    finish();
    return;
  }

  gsap.killTweensOf([scrim, sheet]);
  const isSide = sheet.classList.contains('drawer-sheet--side');
  const tl = gsap.timeline({ onComplete: finish });
  tl.to(
    sheet,
    isSide
      ? { x: 32, opacity: 0, duration: 0.24, ease: 'power2.in' }
      : { y: 12, scale: 0.985, opacity: 0, duration: 0.22, ease: 'power2.in' },
    0
  ).to(scrim, { opacity: 0, duration: 0.24, ease: 'power2.in' }, 0);
}

/* Loading ahead: photos arrive before the scroll does, and the first screen comes first.
   1. Photos whose frame is on screen start at once, at high priority.
   2. Every other photo is held back (srcset parked in data-hold-srcset) until those are in, 2.5 s at most,
      so a slow link spends its bandwidth on what the visitor is looking at.
   3. Held photos then load as they come within two screens, and a held photo that scrolls into view is
      released immediately.
   4. After window load the rest are fetched nearest-first, 3 at a time. Save-Data / 2G only get step 3.
   5. On slow links everything loads at 1x first, then sharpens to 2x, nearest first. */
function preloadAllPhotos(): void {
  const HOLD = 'data-hold-srcset';
  const HOLD_SRC = 'data-hold-src';
  const dpr = window.devicePixelRatio || 1;
  const fetched = new WeakMap<HTMLImageElement, Promise<void>>();
  const seen = new WeakSet<HTMLImageElement>();

  const settle = (img: HTMLImageElement): Promise<void> =>
    new Promise((res) => {
      const done = () => (img.naturalWidth && img.decode ? img.decode().then(() => res(), () => res()) : res());
      if (img.complete && img.currentSrc) done();
      else {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', () => res(), { once: true });
      }
    });
  const frameWidth = (img: HTMLImageElement): number =>
    (img.closest('.ph') as HTMLElement | null)?.clientWidth || img.parentElement?.clientWidth || 0;
  const setSizes = (img: HTMLImageElement, sharp: boolean) => {
    const w = frameWidth(img);
    if (w < 60 || !img.hasAttribute('data-fit') || !img.closest('.ph')) return;
    const px = photoSizes(w, sharp);
    img.parentElement?.querySelectorAll('source').forEach((s) => (s.sizes = px));
    img.sizes = px;
  };
  const hold = (img: HTMLImageElement) => {
    if (!img.hasAttribute('srcset') || img.hasAttribute(HOLD)) return;
    img.setAttribute(HOLD, img.getAttribute('srcset') || '');
    img.setAttribute(HOLD_SRC, img.getAttribute('src') || '');
    img.removeAttribute('srcset');
    img.removeAttribute('src');
  };
  const release = (img: HTMLImageElement) => {
    if (!img.hasAttribute(HOLD)) return;
    setSizes(img, !slowNet);
    img.setAttribute('srcset', img.getAttribute(HOLD) || '');
    img.setAttribute('src', img.getAttribute(HOLD_SRC) || '');
    img.removeAttribute(HOLD);
    img.removeAttribute(HOLD_SRC);
  };
  const onScreen = (img: HTMLImageElement): boolean => {
    const r = (img.closest('.ph') || img).getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  };
  const themeOk = (img: HTMLImageElement): boolean => {
    const t = img.dataset.themeImg;
    if (!t) return true;
    const cur =
      document.documentElement.getAttribute('data-theme') ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    return t === cur;
  };
  const fetchNow = (img: HTMLImageElement, high = false): Promise<void> => {
    let p = fetched.get(img);
    if (!p) {
      release(img);
      img.fetchPriority = high ? 'high' : 'low';
      img.loading = 'eager';
      p = settle(img);
      fetched.set(img, p);
    } else if (high) img.fetchPriority = 'high';
    return p;
  };

  let firstDone: Promise<unknown> = Promise.resolve();
  let firstScreen = true;
  const near = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const img = e.target as HTMLImageElement;
        if (!e.isIntersecting) return;
        if (!themeOk(img)) return; // the other theme's map waits until the theme flips
        near.unobserve(img);
        if (onScreen(img)) void fetchNow(img, true);
        else void firstDone.then(() => fetchNow(img));
      }),
    { rootMargin: '200% 200% 200% 200%' }
  );

  const manage = (root: ParentNode) => {
    const fresh: HTMLImageElement[] = [];
    root.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
      if (seen.has(img)) return;
      seen.add(img);
      if (img.hasAttribute('srcset')) img.setAttribute('data-fit', '');
      fresh.push(img);
    });
    if (!fresh.length) return;
    const now = firstScreen ? fresh.filter((i) => onScreen(i) && themeOk(i)) : [];
    fresh.forEach((i) => {
      if (!now.includes(i)) hold(i);
    });
    if (firstScreen) {
      firstScreen = false;
      firstDone = Promise.race([
        Promise.all(now.map((i) => fetchNow(i, true))),
        new Promise((r) => window.setTimeout(r, 2500)),
      ]);
    }
    fresh.forEach((i) => {
      if (!now.includes(i)) near.observe(i);
    });
  };
  manage(document);
  // Pages are rendered by the router, so pick up images added later.
  new MutationObserver((muts) => {
    muts.forEach((m) =>
      m.addedNodes.forEach((n) => {
        if (n instanceof HTMLElement) manage(n);
      })
    );
  }).observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  // A theme flip makes the other map visible: let it through.
  new MutationObserver(() =>
    document.querySelectorAll<HTMLImageElement>('img[data-theme-img]').forEach((img) => {
      if (!fetched.has(img) && themeOk(img)) {
        near.unobserve(img);
        near.observe(img);
      }
    })
  ).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const verySlow = !!conn?.saveData || /2g/.test(conn?.effectiveType || '');
  if (verySlow) return;

  const run = () => {
    const mid = window.innerHeight / 2;
    const jobs: { d: number; run: () => Promise<void> }[] = [];
    document.querySelectorAll<HTMLImageElement>('img[data-fit]').forEach((img) => {
      if (fetched.has(img) || !themeOk(img)) return;
      const r = img.getBoundingClientRect();
      jobs.push({ d: Math.abs(r.top + r.height / 2 - mid), run: () => fetchNow(img) });
    });
    // Photos that are not in the DOM yet (carousels, dialogs, other pages): warm the cache last.
    // Slow links skip this and spend the bandwidth on sharpening instead.
    if (!slowNet) {
      const warm = new Set<string>();
      document.querySelectorAll<HTMLImageElement>('img[data-fit]').forEach((img) => {
        const u = (img.getAttribute('src') || img.getAttribute(HOLD_SRC) || '').replace(/-\d+(\.\w+)$/, '$1');
        if (u) warm.add(u);
      });
      Object.keys(READY_PHOTOS).forEach((code) => {
        const url = photoUrl(code);
        if (!url || warm.has(url)) return;
        warm.add(url);
        const srcset = photoSrcset(code);
        jobs.push({
          d: 1e6,
          run: () =>
            new Promise<void>((res) => {
              const img = new Image();
              img.decoding = 'async';
              img.onload = img.onerror = () => res();
              img.sizes = photoSizes(Math.min(innerWidth * 0.45, 700));
              if (srcset) img.srcset = srcset;
              img.src = url;
            }),
        });
      });
    }
    jobs.sort((x, y) => x.d - y.d);
    const next = (): void => {
      const j = jobs.shift();
      if (j) j.run().then(next, next);
    };
    const kick = () => {
      for (let k = 0; k < 3; k++) next();
    };
    firstDone.then(kick);
  };
  const idle = (cb: () => void) => {
    const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: object) => number })
      .requestIdleCallback;
    if (typeof ric === 'function') ric(cb, { timeout: 400 });
    else globalThis.setTimeout(cb, 50);
  };
  if (document.readyState === 'complete') idle(run);
  else window.addEventListener('load', () => idle(run), { once: true });

  // Slow link: everything was fetched at 1x, so sharpen to 2x one photo at a time, nearest first.
  if (slowNet && dpr > 1) {
    const sharpen = async () => {
      const mid = innerHeight / 2;
      const list = [...document.querySelectorAll<HTMLImageElement>('img[data-fit]')]
        .filter((i) => fetched.has(i) && i.currentSrc)
        .map((i) => ({ i, d: Math.abs(i.getBoundingClientRect().top - mid) }))
        .sort((a, b) => a.d - b.d);
      for (const { i } of list) {
        const before = i.currentSrc;
        setSizes(i, true);
        if (i.currentSrc !== before) await settle(i);
      }
    };
    window.addEventListener('load', () => window.setTimeout(() => void sharpen(), 4000), { once: true });
  }
}

/* ==========================================================================
   SIXTY-SECOND FILM STUDY
   ========================================================================== */
function openFilmModal(): void {
  const stage = document.getElementById('film-stage');
  if (stage) {
    stage.innerHTML = HERO_PHOTOS.filmFrames
      .map(
        (frame) => `
          <div>
            ${renderPlaceholder(frame, { showCaption: true })}
            <p class="mono-label" style="margin-top:8px">${escapeHtml(frame.label)}</p>
          </div>
        `
      )
      .join('');
  }
  openOverlay('film-modal');
}

/* ==========================================================================
   RESERVATION DRAWER
   ========================================================================== */
function openReserveDrawer(yard?: string, experience?: string): void {
  const yardSel = document.getElementById('res-yard') as HTMLSelectElement | null;
  const expSel = document.getElementById('res-experience') as HTMLSelectElement | null;
  const dateInput = document.getElementById('res-date') as HTMLInputElement | null;
  const feedback = document.getElementById('reserve-feedback');
  if (feedback) feedback.classList.remove('is-visible');

  if (dateInput && !dateInput.value) {
    const tomorrow = new Date(Date.now() + 86400000);
    dateInput.value = tomorrow.toISOString().split('T')[0];
  }
  if (yard && yardSel) {
    const match = Array.from(yardSel.options).find((o) =>
      o.value.toLowerCase().includes(yard.toLowerCase().split(' ')[0])
    );
    if (match) yardSel.value = match.value;
  }
  if (experience && expSel) {
    const existing = Array.from(expSel.options).find((o) => o.value === experience);
    if (!existing) {
      const opt = document.createElement('option');
      opt.value = experience;
      opt.textContent = experience;
      expSel.appendChild(opt);
    }
    expSel.value = experience;
  }
  openOverlay('reserve-drawer');
}

/* ==========================================================================
   LIVE SEARCH ACROSS HOUSES, DRINKS, CRAFTS & JOURNAL
   ========================================================================== */
interface SearchDoc {
  title: string;
  sub: string;
  kind: string;
  href: string;
  tokens: string;
}

const SEARCH_DOCS: SearchDoc[] = [
  ...HOUSES.map((h) => ({
    title: h.name,
    sub: `${h.district} · ${h.role}`,
    kind: 'Yard',
    href: `/house/${h.slug}`,
    tokens: `${h.name} ${h.district} ${h.role} ${h.tagline}`.toLowerCase(),
  })),
  ...DRINKS.map((d) => ({
    title: d.name,
    sub: `${d.category} · ${d.origin} · ${d.price}`,
    kind: 'Menu',
    href: `/drink/${d.slug}`,
    tokens: `${d.name} ${d.category} ${d.origin} ${d.shortLine} ${d.tastingNotes.join(' ')}`.toLowerCase(),
  })),
  ...CRAFTS.map((c) => ({
    title: c.name,
    sub: `${c.lead} · ${c.shortSpec}`,
    kind: 'Craft',
    href: `/craft/${c.slug}`,
    tokens: `${c.name} ${c.lead} ${c.summary} ${c.vessels}`.toLowerCase(),
  })),
  ...JOURNAL.map((j) => ({
    title: j.title,
    sub: `${j.tag} · ${j.date}`,
    kind: 'Journal',
    href: `/journal/${j.slug}`,
    tokens: `${j.title} ${j.tag} ${j.excerpt} ${j.author}`.toLowerCase(),
  })),
];

function initSearch(): void {
  const input = document.getElementById('global-search-input') as HTMLInputElement | null;
  const list = document.getElementById('search-results-list');
  if (!input || !list) return;

  const render = (q: string) => {
    const clean = q.trim().toLowerCase();
    const hits = clean
      ? SEARCH_DOCS.filter((d) => d.tokens.includes(clean))
      : SEARCH_DOCS.slice(0, 8);

    if (!hits.length) {
      list.innerHTML = `<p class="drawer-note" style="padding:18px 0">No matches for "${escapeHtml(q)}". Try Kawabata, matcha, flannel, vinyl, or wagashi.</p>`;
      return;
    }

    list.innerHTML = hits
      .slice(0, 10)
      .map(
        (h) => `
          <a href="${h.href}" data-link class="search-hit">
            <div>
              <span class="search-hit__title">${escapeHtml(h.title)}</span>
              <span class="search-hit__sub">${escapeHtml(h.sub)}</span>
            </div>
            <span class="mono-label">${escapeHtml(h.kind)} ↳</span>
          </a>
        `
      )
      .join('');
  };

  input.addEventListener('input', () => render(input.value));
  render('');
}

/* ==========================================================================
   THEME TOGGLE & LIVE KUROTANI BAY CLOCK
   ========================================================================== */
function initTheme(): void {
  const btn = document.getElementById('btn-theme');
  const lbl = document.getElementById('theme-label');

  const getEffective = (): 'light' | 'dark' => {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const syncLabel = () => {
    const mode = getEffective();
    if (lbl) lbl.textContent = mode === 'dark' ? 'Light' : 'Dark';
  };

  btn?.addEventListener('click', () => {
    const next = getEffective() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('seien-theme', next);
    } catch {
      // ignore storage failure
    }
    syncLabel();
    window.dispatchEvent(new CustomEvent('seien:theme', { detail: next }));
  });

  syncLabel();
}

function initCityClock(): void {
  const clockEl = document.getElementById('city-clock');
  const stateEl = document.getElementById('city-open-state');
  if (!clockEl || !stateEl) return;

  const update = () => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);
    const hh = Number(parts.find((p) => p.type === 'hour')?.value || '12');
    const mm = Number(parts.find((p) => p.type === 'minute')?.value || '00');
    const decimalHour = hh + mm / 60;

    clockEl.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')} JST`;
    const openCount = HOUSES.filter((h) => decimalHour >= h.openHour && decimalHour < h.closeHour).length;
    if (openCount === 3) stateEl.textContent = 'All three yards open';
    else if (openCount > 0) stateEl.textContent = `${openCount} ${openCount === 1 ? 'yard' : 'yards'} open now`;
    else stateEl.textContent = 'Yards reopen at 07:30';
  };

  update();
  window.setInterval(update, 30000);
}

/* ==========================================================================
   BOOT APPLICATION
   ========================================================================== */
async function boot(): Promise<void> {
  initTheme();
  initSound();
  initScrollbar();
  initSmoothScroll();
  initCustomCursor();
  initMobileUi();
  initSearch();
  initCityClock();
  initMorphDialog();

  const footerBgImg = document.getElementById('footer-bg-img') as HTMLImageElement | null;
  void photoFormatReady.then(() => {
  const footerPhoto = photoUrl('FOOTER-01');
  if (footerBgImg && footerPhoto) {
    // The footer backdrop is scrimmed and far below the fold: a mid-size file, loaded lazily with the others.
    footerBgImg.loading = 'lazy';
    footerBgImg.decoding = 'async';
    const set = photoSrcset('FOOTER-01');
    if (set) {
      footerBgImg.srcset = set;
      footerBgImg.sizes = '(max-width: 767px) 100vw, 70vw';
    }
    footerBgImg.src = footerPhoto;
  }
  });

  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  const router = new AppRouter(
    appRoot,
    (pathname) => {
      const clean = pathname.replace(/\/+$/, '') || '/';
      if (clean === '/') return homePage(openReserveDrawer, openFilmModal);
      if (clean === '/index') return catalogPage();
      if (clean === '/about') return aboutPage();
      if (clean.startsWith('/house/')) {
        return housePage(clean.replace('/house/', ''), openReserveDrawer);
      }
      if (clean.startsWith('/drink/')) {
        return drinkPage(clean.replace('/drink/', ''), openReserveDrawer);
      }
      if (clean.startsWith('/craft/')) {
        return craftPage(clean.replace('/craft/', ''));
      }
      if (clean.startsWith('/journal/')) {
        return journalPage(clean.replace('/journal/', ''));
      }
      return homePage(openReserveDrawer, openFilmModal);
    },
    () => {
      closeOverlay(undefined, true);
      closeMorphDialog({ instant: true, keepScrollLocked: true });
    }
  );

  // Wire global buttons
  document.getElementById('btn-menu')?.addEventListener('click', () => openOverlay('nav-drawer'));
  document.getElementById('btn-search')?.addEventListener('click', () => openOverlay('search-modal'));
  document.getElementById('btn-back-top')?.addEventListener('click', () => scrollToTarget(0));
  document.getElementById('btn-replay-intro')?.addEventListener('click', () => {
    scrollToTarget(0);
    window.setTimeout(() => playWelcomeIntro(true), 240);
  });

  document.querySelectorAll<HTMLElement>('[data-open-reserve]').forEach((btn) => {
    btn.addEventListener('click', () => openReserveDrawer());
  });

  document.querySelectorAll<HTMLElement>('[data-close-overlay]').forEach((el) => {
    el.addEventListener('click', () => closeOverlay(el.dataset.closeOverlay));
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeOverlayId) {
      closeOverlay();
    }
  });

  // Reservation form validation
  const resForm = document.getElementById('reserve-form') as HTMLFormElement | null;
  resForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const dateEl = document.getElementById('res-date') as HTMLInputElement | null;
    const nameEl = document.getElementById('res-name') as HTMLInputElement | null;
    const emailEl = document.getElementById('res-email') as HTMLInputElement | null;
    const yardEl = document.getElementById('res-yard') as HTMLSelectElement | null;
    const fb = document.getElementById('reserve-feedback');

    let ok = true;
    const check = (inp: HTMLInputElement | null, errId: string, msg: string, pass: boolean) => {
      const err = document.getElementById(errId);
      if (!inp || !err) return;
      if (!pass) {
        ok = false;
        inp.setAttribute('aria-invalid', 'true');
        err.textContent = msg;
        inp.classList.remove('shake-error');
        void inp.offsetWidth;
        inp.classList.add('shake-error');
      } else {
        inp.removeAttribute('aria-invalid');
        err.textContent = '';
      }
    };

    check(dateEl, 'err-res-date', 'Choose a preferred visit date.', Boolean(dateEl?.value));
    check(nameEl, 'err-res-name', 'Enter your name for the yard host.', Boolean(nameEl?.value.trim()));
    check(
      emailEl,
      'err-res-email',
      'Enter a valid email address.',
      Boolean(emailEl?.value.includes('@') && emailEl.value.includes('.'))
    );

    if (!ok || !fb) return;
    fb.textContent = `Seat request noted for ${nameEl?.value.trim()} at ${yardEl?.value} on ${dateEl?.value}. Because this build is not connected to a live booking table yet, please confirm by email at ${BRAND.email}.`;
    fb.classList.add('is-visible');
  });

  // Wait for fonts (capped at 2s) before measuring wordmark & starting intro
  await Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((r) => window.setTimeout(r, 2000)),
  ]);

  await photoFormatReady;
  router.mountInitial();
  preloadAllPhotos();
  bindPointerInteractions(document.getElementById('site-header') || document);
  bindPointerInteractions(document.getElementById('site-footer') || document);
  initFooterWordmark();

  await playWelcomeIntro(true);
  ScrollTrigger.refresh();
}

boot();

// Photo cache worker (see public/sw.js): top-level pages over https or localhost only.
window.addEventListener(
  'load',
  () => {
    try {
      const ok = location.protocol === 'https:' || location.hostname === 'localhost';
      if (ok && 'serviceWorker' in navigator && window.top === window) {
        void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
      }
    } catch {
      /* storage or worker blocked */
    }
  },
  { once: true }
);
