import gsap from 'gsap';
import { PhotoSlot, escapeHtml, renderPlaceholder } from './data';
import { bindPointerInteractions, prefersReduced, resetCursor, startScroll, stopScroll } from './motion';

export interface MorphDialogPayload {
  kicker: string;
  title: string;
  subtitle?: string;
  price?: string;
  photo?: PhotoSlot;
  chips?: string[];
  specs?: { label: string; value: string }[];
  paragraphs: string[];
  primaryCta?: { label: string; href?: string; onClick?: () => void };
  secondaryCta?: { label: string; onClick: () => void };
}

let isOpen = false;
let isAnimating = false;
let activeOrigin: HTMLElement | null = null;
let lastFocus: HTMLElement | null = null;
let pointerCleanup: (() => void) | null = null;

function getEls() {
  const overlay = document.getElementById('morph-overlay');
  const scrim = overlay?.querySelector<HTMLElement>('.morph-scrim') || null;
  const shell = overlay?.querySelector<HTMLElement>('.morph-shell') || null;
  const ghost = overlay?.querySelector<HTMLElement>('.morph-photo-ghost') || null;
  return { overlay, scrim, shell, ghost };
}

export function isMorphDialogOpen(): boolean {
  return isOpen;
}

export function initMorphDialog(): void {
  const { overlay, scrim } = getEls();
  if (!overlay) return;

  scrim?.addEventListener('click', () => closeMorphDialog());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      closeMorphDialog();
    }
  });
}

export function openMorphDialog(originEl: HTMLElement, payload: MorphDialogPayload): void {
  const { overlay, scrim, shell, ghost } = getEls();
  if (!overlay || !scrim || !shell || !ghost || isAnimating) return;

  isAnimating = true;
  isOpen = true;
  activeOrigin = originEl;
  lastFocus = document.activeElement as HTMLElement | null;

  const originRect = originEl.getBoundingClientRect();
  const originPhoto = originEl.querySelector<HTMLElement>('.ph');
  const originPhotoRect = originPhoto ? originPhoto.getBoundingClientRect() : null;

  resetCursor();
  stopScroll();

  // Render expanded dialog content
  shell.innerHTML = `
    <div class="morph-shell__head">
      <span class="mono-label">${escapeHtml(payload.kicker)}</span>
      <div style="display:flex;align-items:center;gap:10px">
        ${payload.price ? `<span class="mono-label" style="color:var(--accent)">${escapeHtml(payload.price)}</span>` : ''}
        <button type="button" class="tool-pill" data-morph-close aria-label="Close detail dialog">↳ Close</button>
      </div>
    </div>

    <div class="morph-shell__grid${payload.photo ? '' : ' morph-shell__grid--single'}">
      ${
        payload.photo
          ? `<div class="morph-shell__media" data-morph-media>${renderPlaceholder(payload.photo, { showCaption: true })}</div>`
          : ''
      }
      <div class="morph-shell__body">
        <div class="morph-stagger">
          <h2 class="t-h2">${escapeHtml(payload.title)}</h2>
          ${payload.subtitle ? `<p class="mono-label" style="margin-top:6px">${escapeHtml(payload.subtitle)}</p>` : ''}
        </div>

        ${
          payload.chips?.length
            ? `<div class="tasting-pills morph-stagger">${payload.chips
                .map((c) => `<span class="tasting-chip">${escapeHtml(c)}</span>`)
                .join('')}</div>`
            : ''
        }

        ${
          payload.specs?.length
            ? `<div class="morph-specs morph-stagger">${payload.specs
                .map(
                  (s) => `
                    <div class="morph-spec-cell">
                      <span class="mono-label">${escapeHtml(s.label)}</span>
                      <strong>${escapeHtml(s.value)}</strong>
                    </div>
                  `
                )
                .join('')}</div>`
            : ''
        }

        <div class="morph-prose morph-stagger">
          ${payload.paragraphs.map((p) => `<p class="t-body" style="font-size:0.94rem">${escapeHtml(p)}</p>`).join('')}
        </div>

        <div class="morph-actions morph-stagger">
          ${
            payload.primaryCta
              ? payload.primaryCta.href
                ? `<a href="${payload.primaryCta.href}" data-link class="cta-pill" data-morph-primary data-magnetic>
                    <span class="cta-pill__bg"></span>
                    <span class="cta-pill__text">${escapeHtml(payload.primaryCta.label)}</span>
                  </a>`
                : `<button type="button" class="cta-pill" data-morph-primary data-magnetic>
                    <span class="cta-pill__bg"></span>
                    <span class="cta-pill__text">${escapeHtml(payload.primaryCta.label)}</span>
                  </button>`
              : ''
          }
          ${
            payload.secondaryCta
              ? `<button type="button" class="text-arrow-btn" data-morph-secondary>${escapeHtml(payload.secondaryCta.label)}</button>`
              : ''
          }
        </div>
      </div>
    </div>
  `;

  // Wire close & CTA callbacks
  shell.querySelector('[data-morph-close]')?.addEventListener('click', () => closeMorphDialog());
  const primBtn = shell.querySelector<HTMLElement>('[data-morph-primary]');
  if (primBtn && payload.primaryCta) {
    if (payload.primaryCta.onClick) {
      primBtn.addEventListener('click', () => {
        closeMorphDialog({ instant: true });
        payload.primaryCta?.onClick?.();
      });
    } else if (payload.primaryCta.href) {
      primBtn.addEventListener('click', () => {
        closeMorphDialog({ instant: true, keepScrollLocked: true });
      });
    }
  }
  const secBtn = shell.querySelector<HTMLElement>('[data-morph-secondary]');
  if (secBtn && payload.secondaryCta) {
    secBtn.addEventListener('click', () => {
      closeMorphDialog({ instant: true });
      payload.secondaryCta?.onClick();
    });
  }

  pointerCleanup?.();
  pointerCleanup = bindPointerInteractions(shell);

  // Reveal overlay at target layout to measure exact destination bounds
  overlay.hidden = false;
  gsap.set(shell, { clearProps: 'transform,opacity' });
  const targetRect = shell.getBoundingClientRect();
  const targetMedia = shell.querySelector<HTMLElement>('[data-morph-media] .ph');
  const targetPhotoRect = targetMedia ? targetMedia.getBoundingClientRect() : null;
  const staggerEls = shell.querySelectorAll<HTMLElement>('.morph-stagger, .morph-shell__head');

  if (prefersReduced()) {
    gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.14 });
    gsap.fromTo(
      shell,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.16,
        onComplete: () => {
          isAnimating = false;
          shell.querySelector<HTMLElement>('[data-morph-close]')?.focus({ preventScroll: true });
        },
      }
    );
    return;
  }

  // Visually detach origin card from grid so it feels like the card itself expanded
  originEl.style.visibility = 'hidden';

  const dx = originRect.left - targetRect.left;
  const dy = originRect.top - targetRect.top;
  const sx = Math.max(0.18, originRect.width / Math.max(1, targetRect.width));
  const sy = Math.max(0.18, originRect.height / Math.max(1, targetRect.height));

  // Optional shared-element photo morph ghost
  let usePhotoGhost = false;
  if (payload.photo && originPhotoRect && targetPhotoRect && targetMedia) {
    usePhotoGhost = true;
    ghost.innerHTML = renderPlaceholder(payload.photo, { showCaption: false });
    ghost.style.display = 'block';
    gsap.set(ghost, {
      left: originPhotoRect.left,
      top: originPhotoRect.top,
      width: originPhotoRect.width,
      height: originPhotoRect.height,
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      transformOrigin: '0 0',
    });
    gsap.set(targetMedia, { opacity: 0 });
  } else {
    ghost.style.display = 'none';
  }

  gsap.set(scrim, { opacity: 0 });
  gsap.set(shell, {
    transformOrigin: '0 0',
    x: dx,
    y: dy,
    scaleX: sx,
    scaleY: sy,
    opacity: 0.92,
  });
  gsap.set(staggerEls, { opacity: 0, y: 16 });

  const tl = gsap.timeline({
    onComplete: () => {
      if (usePhotoGhost && targetMedia) {
        gsap.set(targetMedia, { opacity: 1 });
        ghost.style.display = 'none';
      }
      gsap.set(shell, { clearProps: 'transform' });
      isAnimating = false;
      shell.querySelector<HTMLElement>('[data-morph-close]')?.focus({ preventScroll: true });
    },
  });

  tl.to(scrim, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0)
    .to(
      shell,
      {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        opacity: 1,
        duration: 0.56,
        ease: 'expo.out',
      },
      0
    );

  if (usePhotoGhost && originPhotoRect && targetPhotoRect) {
    tl.to(
      ghost,
      {
        left: targetPhotoRect.left,
        top: targetPhotoRect.top,
        width: targetPhotoRect.width,
        height: targetPhotoRect.height,
        duration: 0.54,
        ease: 'expo.out',
      },
      0
    );
  }

  tl.to(
    staggerEls,
    {
      opacity: 1,
      y: 0,
      duration: 0.44,
      stagger: 0.045,
      ease: 'expo.out',
      clearProps: 'transform,opacity',
    },
    0.16
  );
}

export function closeMorphDialog(opts?: { instant?: boolean; keepScrollLocked?: boolean }): void {
  const { overlay, scrim, shell, ghost } = getEls();
  if (!overlay || !scrim || !shell || !ghost || !isOpen) return;

  const finish = () => {
    overlay.hidden = true;
    ghost.style.display = 'none';
    if (activeOrigin) activeOrigin.style.visibility = '';
    pointerCleanup?.();
    pointerCleanup = null;
    isOpen = false;
    isAnimating = false;
    if (!opts?.keepScrollLocked) {
      startScroll();
      lastFocus?.focus({ preventScroll: true });
    }
    activeOrigin = null;
  };

  if (opts?.instant || prefersReduced() || !activeOrigin || !document.body.contains(activeOrigin)) {
    gsap.killTweensOf([scrim, shell, ghost]);
    finish();
    return;
  }

  if (isAnimating) return;
  isAnimating = true;

  const targetRect = shell.getBoundingClientRect();
  const originRect = activeOrigin.getBoundingClientRect();
  const dx = originRect.left - targetRect.left;
  const dy = originRect.top - targetRect.top;
  const sx = Math.max(0.18, originRect.width / Math.max(1, targetRect.width));
  const sy = Math.max(0.18, originRect.height / Math.max(1, targetRect.height));

  const staggerEls = shell.querySelectorAll<HTMLElement>('.morph-stagger, .morph-shell__head');

  const tl = gsap.timeline({ onComplete: finish });
  tl.to(staggerEls, { opacity: 0, y: 8, duration: 0.16, ease: 'power2.in' }, 0)
    .to(
      shell,
      {
        transformOrigin: '0 0',
        x: dx,
        y: dy,
        scaleX: sx,
        scaleY: sy,
        opacity: 0.35,
        duration: 0.42,
        ease: 'power3.inOut',
      },
      0.06
    )
    .to(scrim, { opacity: 0, duration: 0.34, ease: 'power2.inOut' }, 0.1);
}
