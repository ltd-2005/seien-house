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
let isClosing = false;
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

export function openMorphDialog(_originEl: HTMLElement, payload: MorphDialogPayload): void {
  const { overlay, scrim, shell, ghost } = getEls();
  if (!overlay || !scrim || !shell || !ghost || (isOpen && !isClosing)) return;

  gsap.killTweensOf([scrim, shell, ghost]);
  if (ghost) ghost.style.display = 'none';

  const wasAlreadyOpen = isOpen;
  isClosing = false;
  isOpen = true;
  lastFocus = document.activeElement as HTMLElement | null;

  resetCursor();
  if (!wasAlreadyOpen) stopScroll();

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
          ? `<div class="morph-shell__media" data-morph-media>${renderPlaceholder(payload.photo, { showCaption: true, eager: true })}</div>`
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
                ? `<a href="${payload.primaryCta.href}" data-link class="cta-pill" data-morph-primary>
                    <span class="cta-pill__bg"></span>
                    <span class="cta-pill__text">${escapeHtml(payload.primaryCta.label)}</span>
                  </a>`
                : `<button type="button" class="cta-pill" data-morph-primary>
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

  overlay.hidden = false;
  shell.scrollTop = 0;

  if (prefersReduced()) {
    gsap.set([scrim, shell], { clearProps: 'transform,opacity' });
    shell.querySelector<HTMLElement>('[data-morph-close]')?.focus({ preventScroll: true });
    return;
  }

  const staggerEls = shell.querySelectorAll<HTMLElement>('.morph-stagger, .morph-shell__head, [data-morph-media]');
  gsap.set(scrim, { opacity: 0 });
  gsap.set(shell, { opacity: 0, y: 16, scale: 0.97, transformOrigin: '50% 50%' });
  gsap.set(staggerEls, { opacity: 0, y: 8 });

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(shell, { clearProps: 'transform' });
      shell.querySelector<HTMLElement>('[data-morph-close]')?.focus({ preventScroll: true });
    },
  });

  tl.to(scrim, { opacity: 1, duration: 0.32, ease: 'power2.out' }, 0)
    .to(
      shell,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.42,
        ease: 'expo.out',
      },
      0
    )
    .to(
      staggerEls,
      {
        opacity: 1,
        y: 0,
        duration: 0.36,
        stagger: 0.028,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
      0.06
    );
}

export function closeMorphDialog(opts?: { instant?: boolean; keepScrollLocked?: boolean }): void {
  const { overlay, scrim, shell, ghost } = getEls();
  if (!overlay || !scrim || !shell || !ghost || !isOpen) return;

  const finish = () => {
    overlay.hidden = true;
    ghost.style.display = 'none';
    gsap.set([scrim, shell], { clearProps: 'transform,opacity' });
    pointerCleanup?.();
    pointerCleanup = null;
    isOpen = false;
    isClosing = false;
    if (!opts?.keepScrollLocked) {
      startScroll();
      lastFocus?.focus({ preventScroll: true });
    }
  };

  if (opts?.instant || prefersReduced()) {
    gsap.killTweensOf([scrim, shell, ghost]);
    finish();
    return;
  }

  if (isClosing) return;
  isClosing = true;

  const staggerEls = shell.querySelectorAll<HTMLElement>('.morph-stagger, .morph-shell__head, [data-morph-media]');
  gsap.killTweensOf([scrim, shell, ghost, ...Array.from(staggerEls)]);

  const tl = gsap.timeline({ onComplete: finish });
  tl.to(
    shell,
    {
      opacity: 0,
      y: 12,
      scale: 0.975,
      duration: 0.24,
      ease: 'power2.inOut',
    },
    0
  ).to(scrim, { opacity: 0, duration: 0.24, ease: 'power2.inOut' }, 0);
}
