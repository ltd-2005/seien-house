import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  bindPointerInteractions,
  mountStandardReveals,
  prefersReduced,
  resetCursor,
  scrollToTarget,
  scrollToTopInstant,
  startScroll,
  stopScroll,
} from './motion';

export interface PageModule {
  title: string;
  description: string;
  label: string;
  kicker: string;
  render: () => string;
  mount: (root: HTMLElement) => void | (() => void);
}

export type RouteResolver = (pathname: string) => PageModule;

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function stripBase(rawPath: string): string {
  let p = rawPath || '/';
  if (BASE_PREFIX && p.startsWith(BASE_PREFIX)) {
    p = p.slice(BASE_PREFIX.length) || '/';
  }
  if (p.endsWith('.html')) return '/';
  return p.startsWith('/') ? p : `/${p}`;
}

function withBase(appPath: string): string {
  const clean = appPath.startsWith('/') ? appPath : `/${appPath}`;
  if (!BASE_PREFIX) return clean;
  return clean === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${clean}`;
}

export class AppRouter {
  private appRoot: HTMLElement;
  private resolve: RouteResolver;
  private currentPath = '';
  private navCount = 0;
  private isTransitioning = false;
  private currentCtx: gsap.Context | null = null;
  private pageCleanup: (() => void) | null = null;
  private pointerCleanup: (() => void) | null = null;
  private onBeforeNav?: () => void;

  constructor(appRoot: HTMLElement, resolve: RouteResolver, onBeforeNav?: () => void) {
    this.appRoot = appRoot;
    this.resolve = resolve;
    this.onBeforeNav = onBeforeNav;

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[data-link]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      e.preventDefault();
      this.navigate(href);
    });

    window.addEventListener('popstate', () => {
      const target = `${stripBase(window.location.pathname)}${window.location.hash}`;
      this.navigate(target, { push: false });
    });
  }

  public mountInitial(): void {
    const pathname = stripBase(window.location.pathname);
    const hash = window.location.hash;
    this.currentPath = pathname;
    const mod = this.resolve(pathname);
    this.swapContent(mod, false);
    if (hash) {
      window.setTimeout(() => scrollToTarget(hash), 180);
    }
  }

  public async navigate(urlStr: string, opts: { push?: boolean } = {}): Promise<void> {
    const push = opts.push !== false;
    this.onBeforeNav?.();

    const base =
      window.location.origin && window.location.origin !== 'null'
        ? window.location.origin
        : 'https://seien.local';
    const url = new URL(urlStr, base);
    const pathname = stripBase(url.pathname);
    const hash = url.hash;

    // Same-page hash navigation
    if (pathname === this.currentPath && hash) {
      if (push) {
        try {
          history.pushState({}, '', `${withBase(pathname)}${hash}`);
        } catch {
          // sandboxed iframe origin
        }
      }
      scrollToTarget(hash);
      return;
    }

    if (pathname === this.currentPath && !hash) {
      scrollToTarget(0);
      return;
    }

    if (this.isTransitioning) return;
    this.isTransitioning = true;
    resetCursor();

    const mod = this.resolve(pathname);
    if (push) {
      try {
        history.pushState({}, '', `${withBase(pathname)}${hash}`);
      } catch {
        // sandboxed iframe origin
      }
    }
    this.currentPath = pathname;

    const curtain = document.getElementById('route-curtain');
    const cTitle = document.getElementById('route-curtain-title');
    const cKicker = document.getElementById('route-curtain-kicker');

    if (prefersReduced() || !curtain) {
      await gsap.to(this.appRoot, { opacity: 0, duration: 0.14 });
      this.swapContent(mod, true);
      scrollToTopInstant();
      await gsap.to(this.appRoot, { opacity: 1, duration: 0.16 });
      if (hash) scrollToTarget(hash);
      this.isTransitioning = false;
      return;
    }

    stopScroll();
    this.navCount += 1;
    const speedFactor = this.navCount > 2 ? 0.78 : 1;

    if (cKicker) cKicker.textContent = mod.kicker;
    if (cTitle) cTitle.textContent = mod.label;

    gsap.set(curtain, { visibility: 'visible', clipPath: 'inset(100% 0% 0% 0%)', pointerEvents: 'all' });
    if (cTitle) gsap.set(cTitle, { yPercent: 105, opacity: 0 });
    if (cKicker) gsap.set(cKicker, { opacity: 0, y: 10 });

    await new Promise<void>((done) => {
      const tl = gsap.timeline({ onComplete: done });
      tl.to(curtain, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.48 * speedFactor,
        ease: 'power4.inOut',
      })
        .to(cKicker, { opacity: 1, y: 0, duration: 0.28 * speedFactor, ease: 'expo.out' }, '-=0.16')
        .to(cTitle, { yPercent: 0, opacity: 1, duration: 0.38 * speedFactor, ease: 'expo.out' }, '-=0.2')
        .to({}, { duration: 0.22 * speedFactor });
    });

    this.swapContent(mod, true);
    scrollToTopInstant();

    await new Promise<void>((done) => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(curtain, { pointerEvents: 'none', visibility: 'hidden' });
          done();
        },
      });
      tl.to(cTitle, { yPercent: -100, opacity: 0, duration: 0.3 * speedFactor, ease: 'power3.in' })
        .to(cKicker, { opacity: 0, duration: 0.2 * speedFactor }, '<')
        .to(
          curtain,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.52 * speedFactor,
            ease: 'power4.inOut',
          },
          '-=0.12'
        );
    });

    startScroll();
    if (!hash) scrollToTopInstant();
    ScrollTrigger.refresh();
    if (hash) {
      window.setTimeout(() => scrollToTarget(hash), 80);
    }
    this.isTransitioning = false;
  }

  private swapContent(mod: PageModule, announce: boolean): void {
    // Cleanup previous page context & listeners
    this.currentCtx?.revert();
    this.currentCtx = null;
    this.pageCleanup?.();
    this.pageCleanup = null;
    this.pointerCleanup?.();
    this.pointerCleanup = null;

    document.title = mod.title;
    const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (desc) desc.content = mod.description;

    this.appRoot.innerHTML = mod.render();

    const maybeCleanup = mod.mount(this.appRoot);
    if (typeof maybeCleanup === 'function') {
      this.pageCleanup = maybeCleanup;
    }

    this.currentCtx = mountStandardReveals(this.appRoot);
    this.pointerCleanup = bindPointerInteractions(this.appRoot);

    if (announce) {
      const announcer = document.getElementById('route-announcer');
      if (announcer) announcer.textContent = `Opened ${mod.label}`;
      this.appRoot.focus({ preventScroll: true });
    }

    window.setTimeout(() => ScrollTrigger.refresh(), 60);
  }
}
