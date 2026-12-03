import '@fontsource/syne/500.css';
import '@fontsource/syne/600.css';
import '@fontsource/syne/700.css';
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/500.css';
import '@fontsource/hanken-grotesk/600.css';
import '@fontsource/hanken-grotesk/700.css';
import '@fontsource/spline-sans-mono/400.css';
import '@fontsource/spline-sans-mono/500.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BRAND,
  CRAFTS,
  DRINKS,
  HERO_PHOTOS,
  HOUSES,
  JOURNAL,
  PhotoSlot,
  escapeHtml,
  renderPlaceholder,
} from './data';
import {
  bindPointerInteractions,
  initCustomCursor,
  initFooterWordmark,
  initSmoothScroll,
  playWelcomeIntro,
  scrollToTarget,
  startScroll,
  stopScroll,
} from './motion';
import { aboutPage, catalogPage, craftPage, drinkPage, housePage, journalPage } from './pages/details';
import { homePage } from './pages/home';
import { closeMorphDialog, initMorphDialog } from './morphDialog';
import { AppRouter } from './router';

/* ==========================================================================
   OVERLAY CONTROLLER (FOCUS RESTORE, ESCAPE, LENIS PAUSE)
   ========================================================================== */
let activeOverlayId: string | null = null;
let lastFocusEl: HTMLElement | null = null;

function openOverlay(id: string): void {
  if (activeOverlayId && activeOverlayId !== id) closeOverlay(activeOverlayId);
  const el = document.getElementById(id);
  if (!el) return;
  lastFocusEl = document.activeElement as HTMLElement | null;
  el.hidden = false;
  activeOverlayId = id;
  stopScroll();
  if (id === 'nav-drawer') {
    document.getElementById('btn-menu')?.setAttribute('aria-expanded', 'true');
  }
  const firstFocusable = el.querySelector<HTMLElement>('input, select, button, a[href]');
  window.setTimeout(() => firstFocusable?.focus(), 40);
}

function closeOverlay(id?: string): void {
  const targetId = id || activeOverlayId;
  if (!targetId) return;
  const el = document.getElementById(targetId);
  if (el) el.hidden = true;
  if (targetId === 'nav-drawer') {
    document.getElementById('btn-menu')?.setAttribute('aria-expanded', 'false');
  }
  if (activeOverlayId === targetId) activeOverlayId = null;
  startScroll();
  lastFocusEl?.focus();
}

/* ==========================================================================
   LIGHTBOX GALLERY & SIXTY-SECOND FILM STUDY
   ========================================================================== */
let lightboxPlates: PhotoSlot[] = [];
let lightboxIndex = 0;

function renderLightbox(): void {
  const stage = document.getElementById('lightbox-stage');
  const thumbs = document.getElementById('lightbox-thumbs');
  const count = document.getElementById('lightbox-count');
  const plate = lightboxPlates[lightboxIndex];
  if (!stage || !thumbs || !count || !plate) return;

  count.textContent = `${lightboxIndex + 1} of ${lightboxPlates.length}`;
  stage.innerHTML = renderPlaceholder(plate, { showCaption: true });
  thumbs.innerHTML = lightboxPlates
    .map(
      (p, i) => `
        <button type="button" class="lightbox-thumb-btn${i === lightboxIndex ? ' is-active' : ''}" data-lb-idx="${i}" aria-label="View plate ${i + 1}">
          ${renderPlaceholder(p, { showCaption: false })}
        </button>
      `
    )
    .join('');

  thumbs.querySelectorAll<HTMLButtonElement>('[data-lb-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lightboxIndex = Number(btn.dataset.lbIdx || 0);
      renderLightbox();
    });
  });
}

function openLightbox(title: string, plates: PhotoSlot[], startIdx = 0): void {
  lightboxPlates = plates;
  lightboxIndex = startIdx;
  const titleEl = document.getElementById('lightbox-title');
  if (titleEl) titleEl.textContent = title;
  renderLightbox();
  openOverlay('lightbox-modal');
}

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
  initSmoothScroll();
  initCustomCursor();
  initSearch();
  initCityClock();
  initMorphDialog();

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
        return housePage(clean.replace('/house/', ''), openReserveDrawer, openLightbox);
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
      closeOverlay();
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

  // Lightbox navigation
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxPlates.length) % lightboxPlates.length;
    renderLightbox();
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxPlates.length;
    renderLightbox();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeOverlayId) {
      closeOverlay();
    } else if (activeOverlayId === 'lightbox-modal' && e.key === 'ArrowRight') {
      lightboxIndex = (lightboxIndex + 1) % lightboxPlates.length;
      renderLightbox();
    } else if (activeOverlayId === 'lightbox-modal' && e.key === 'ArrowLeft') {
      lightboxIndex = (lightboxIndex - 1 + lightboxPlates.length) % lightboxPlates.length;
      renderLightbox();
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

  router.mountInitial();
  bindPointerInteractions(document.getElementById('site-header') || document);
  bindPointerInteractions(document.getElementById('site-footer') || document);
  initFooterWordmark();

  await playWelcomeIntro(false);
  ScrollTrigger.refresh();
}

boot();
