import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Phone-only UI helpers. Everything here is inert above 767px:
 *  - [data-m-collapse="N"] containers show N children plus a "Show all" button
 *  - footer link columns become accordions
 */
const mq = window.matchMedia('(max-width: 767px)');

function applyCollapse(box: HTMLElement): void {
  const limit = Number(box.dataset.mCollapse) || 4;
  const items = Array.from(box.children).filter((el) => !el.classList.contains('m-more')) as HTMLElement[];

  // A re-render (e.g. menu filter) swaps the children: collapse again.
  if (box.dataset.mFirst !== undefined && (box as any)._mFirst !== items[0]) box.dataset.mOpen = '0';
  (box as any)._mFirst = items[0];
  box.dataset.mFirst = '1';

  const open = box.dataset.mOpen === '1';
  items.forEach((el, i) => el.classList.toggle('m-extra', !open && i >= limit));

  let btn = box.nextElementSibling as HTMLButtonElement | null;
  if (!btn || !btn.classList.contains('m-more')) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tool-pill m-more';
    btn.addEventListener('click', () => {
      box.dataset.mOpen = box.dataset.mOpen === '1' ? '0' : '1';
      applyCollapse(box);
      ScrollTrigger.refresh();
    });
    box.after(btn);
  }
  const noun = box.dataset.mNoun || 'items';
  btn.hidden = items.length <= limit;
  btn.setAttribute('aria-expanded', String(open));
  btn.textContent = open ? 'Show fewer' : `Show all ${items.length} ${noun}`;
}

function scan(): void {
  document.querySelectorAll<HTMLElement>('[data-m-collapse]').forEach(applyCollapse);
}

function bindFooterAccordion(): void {
  document.querySelectorAll<HTMLElement>('.footer-col:not(.footer-col--lead)').forEach((col) => {
    const head = col.querySelector<HTMLElement>('.footer-col__head');
    if (!head || head.dataset.mBound) return;
    head.dataset.mBound = '1';
    const toggle = () => {
      if (!mq.matches) return;
      const open = col.classList.toggle('is-open');
      head.setAttribute('aria-expanded', String(open));
    };
    head.addEventListener('click', toggle);
    head.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
  syncFooterA11y();
}

function syncFooterA11y(): void {
  document.querySelectorAll<HTMLElement>('.footer-col:not(.footer-col--lead) .footer-col__head').forEach((head) => {
    if (mq.matches) {
      head.setAttribute('role', 'button');
      head.tabIndex = 0;
      head.setAttribute('aria-expanded', String(head.parentElement?.classList.contains('is-open') ?? false));
    } else {
      head.removeAttribute('role');
      head.removeAttribute('tabindex');
      head.removeAttribute('aria-expanded');
    }
  });
}

export function initMobileUi(): void {
  bindFooterAccordion();
  scan();
  const app = document.getElementById('app');
  if (app) {
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    }).observe(app, { childList: true, subtree: true });
  }
  mq.addEventListener('change', syncFooterA11y);
}
