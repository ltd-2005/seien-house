import { getLenis, isScrollLocked } from './motion';

/**
 * Site-wide custom scrollbar.
 *
 * The native page scrollbar is hidden (see base.css) and replaced with a
 * fixed overlay, so it takes no layout space. That means nothing can shift
 * when sections, dialogs or drawers open and close, in any browser.
 * It lives in index.html's shell, so it is present on every route.
 */
export function initScrollbar(): void {
  if (document.getElementById('site-scrollbar')) return;

  const track = document.createElement('div');
  track.id = 'site-scrollbar';
  track.className = 'site-scrollbar';
  track.setAttribute('aria-hidden', 'true');
  const thumb = document.createElement('div');
  thumb.className = 'site-scrollbar__thumb';
  track.appendChild(thumb);
  document.body.appendChild(track);

  const root = document.documentElement;
  const MIN_THUMB = 44;
  let raf = 0;
  let dragging = false;
  let dragStartY = 0;
  let dragStartScroll = 0;

  const metrics = () => {
    const view = root.clientHeight;
    const total = Math.max(root.scrollHeight, view);
    const max = Math.max(0, total - view);
    const trackH = track.clientHeight;
    const thumbH = Math.min(trackH, Math.max(MIN_THUMB, (view / total) * trackH));
    return { max, trackH, thumbH, room: Math.max(0, trackH - thumbH) };
  };

  const render = () => {
    raf = 0;
    const { max, thumbH, room } = metrics();
    const y = max > 0 ? (window.scrollY / max) * room : 0;
    thumb.style.height = `${thumbH}px`;
    thumb.style.transform = `translate3d(0, ${y}px, 0)`;
    track.classList.toggle('is-idle', max <= 0);
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(render);
  };

  const setScroll = (y: number, immediate = true) => {
    if (isScrollLocked()) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { immediate, force: true });
    else window.scrollTo(0, y);
  };

  thumb.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || isScrollLocked()) return;
    dragging = true;
    dragStartY = e.clientY;
    dragStartScroll = window.scrollY;
    thumb.setPointerCapture(e.pointerId);
    track.classList.add('is-dragging');
    e.preventDefault();
    e.stopPropagation();
  });
  thumb.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const { max, room } = metrics();
    if (room <= 0) return;
    setScroll(dragStartScroll + ((e.clientY - dragStartY) / room) * max);
  });
  const endDrag = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    track.classList.remove('is-dragging');
    if (thumb.hasPointerCapture(e.pointerId)) thumb.releasePointerCapture(e.pointerId);
  };
  thumb.addEventListener('pointerup', endDrag);
  thumb.addEventListener('pointercancel', endDrag);

  // Click on the empty track: jump so the thumb centres on the pointer.
  track.addEventListener('pointerdown', (e) => {
    if (e.target !== track || e.button !== 0) return;
    const { max, room, thumbH } = metrics();
    if (room <= 0) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientY - rect.top - thumbH / 2) / room));
    setScroll(ratio * max, false);
  });

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  // Page height changes when sections expand/collapse or routes swap.
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    ro.observe(root);
  }
  render();
}
