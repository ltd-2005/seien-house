/* ==========================================================================
   SEIEN SOUND: SOFT ACOUSTIC UI SOUNDS, SYNTHESISED WITH WEB AUDIO
   No audio files. Wood taps, bamboo knocks, plucked koto-style strings and a
   temple-bell chime, all on a Japanese pentatonic (hirajoshi) scale.
   - Audio only starts after the first user gesture (autoplay rules).
   - Hover sounds are much quieter than clicks, and heavily throttled.
   - One delegated listener per event type: no per-element binding, no
     scroll work, nothing on the animation frame loop.
   ========================================================================== */

const KEY = 'seien-sound';

// D hirajoshi across two octaves (Hz): D E F A Bb
const SCALE = [293.66, 329.63, 349.23, 440.0, 466.16, 587.33, 659.25, 698.46, 880.0, 932.33];

const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;
let enabled = readPref();
let lastHover = 0;
let lastClick = 0;
let lastScroll = 0;
let lastHoverEl: Element | null = null;
let step = 0;

function readPref(): boolean {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'on') return true;
    if (v === 'off') return false;
  } catch {
    // storage unavailable: fall through to default
  }
  // No saved choice: stay silent for people who asked for reduced motion.
  return !reducedMq.matches;
}

function ensureCtx(): AudioContext | null {
  if (ctx) return ctx;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  try {
    ctx = new AC({ latencyHint: 'interactive' });
  } catch {
    return null;
  }
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 5200;
  lp.Q.value = 0.4;
  master = ctx.createGain();
  master.gain.value = 0.55;
  master.connect(lp).connect(ctx.destination);
  // 0.12s of noise, shared by every knock
  noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.12), ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}

function resume(): AudioContext | null {
  const c = ensureCtx();
  if (c && c.state === 'suspended') void c.resume();
  return c;
}

function nextNote(): number {
  // gentle random walk so repeated hovers sound like a melody, not a repeated beep
  step = Math.max(0, Math.min(SCALE.length - 1, step + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 2))));
  return SCALE[step];
}

function env(g: GainNode, t: number, peak: number, attack: number, decay: number): void {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function osc(c: AudioContext, type: OscillatorType, freq: number, t: number, peak: number, attack: number, decay: number, out: AudioNode): void {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  env(g, t, peak, attack, decay);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + attack + decay + 0.05);
}

function knock(c: AudioContext, t: number, freq: number, peak: number, decay: number): void {
  // band-passed noise burst: the woody "tok"
  if (!noiseBuf || !master) return;
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = freq;
  bp.Q.value = 5;
  const g = c.createGain();
  env(g, t, peak, 0.002, decay);
  src.connect(bp).connect(g).connect(master);
  src.start(t);
  src.stop(t + decay + 0.03);
}

/** Very quiet bamboo tick for hover. */
function playHover(): void {
  const c = ctx;
  if (!c || !master) return;
  const t = c.currentTime;
  const f = nextNote();
  osc(c, 'sine', f * 2, t, 0.018, 0.003, 0.09, master);
  knock(c, t, 1800, 0.012, 0.025);
}

/** Soft wood tap + plucked string for click. */
function playClick(): void {
  const c = ctx;
  if (!c || !master) return;
  const t = c.currentTime;
  const f = nextNote();
  knock(c, t, 900, 0.09, 0.05);
  osc(c, 'sine', 180, t, 0.08, 0.002, 0.07, master);
  // koto-like pluck: triangle fundamental plus a bright, fast-fading 2nd/3rd partial
  osc(c, 'triangle', f, t + 0.01, 0.1, 0.004, 0.55, master);
  osc(c, 'sine', f * 2, t + 0.01, 0.035, 0.003, 0.22, master);
  osc(c, 'sine', f * 3, t + 0.01, 0.015, 0.003, 0.12, master);
}

/** Small temple-bell chime for primary actions (reserve, enquiry send). */
function playChime(): void {
  const c = ctx;
  if (!c || !master) return;
  const t = c.currentTime;
  const f = SCALE[3];
  [1, 2.76, 5.4].forEach((r, i) => osc(c, 'sine', f * r, t, [0.09, 0.035, 0.012][i], 0.004, [1.5, 0.9, 0.4][i], master as GainNode));
  knock(c, t, 1400, 0.04, 0.03);
}

/** Two falling/rising notes so toggling sound itself gives feedback. */
function playToggle(on: boolean): void {
  const c = ctx;
  if (!c || !master) return;
  const t = c.currentTime;
  const [a, b] = on ? [SCALE[0], SCALE[3]] : [SCALE[3], SCALE[0]];
  osc(c, 'triangle', a, t, 0.08, 0.004, 0.3, master);
  osc(c, 'triangle', b, t + 0.09, 0.08, 0.004, 0.4, master);
}

const HOVER_SEL = 'a[href], button, [role="button"], .card-tilt, .search-hit, summary';
const CHIME_SEL = '.cta-pill, [data-open-reserve], button[type="submit"]';

function canHover(): boolean {
  return enabled && !reducedMq.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function syncButton(btn: HTMLElement | null): void {
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(enabled));
  btn.setAttribute('aria-label', enabled ? 'Sound on. Turn sound off' : 'Sound off. Turn sound on');
  btn.classList.toggle('is-muted', !enabled);
}

export function initSound(): void {
  const btn = document.getElementById('btn-sound');
  syncButton(btn);

  window.addEventListener('scroll', () => { lastScroll = performance.now(); }, { passive: true });

  // Unlock on the first gesture. Done once, capture phase so nothing can stop it.
  const unlock = () => {
    if (enabled) resume();
  };
  ['pointerdown', 'keydown', 'touchend'].forEach((n) => window.addEventListener(n, unlock, { capture: true, once: true, passive: true }));

  document.addEventListener(
    'pointerover',
    (e) => {
      if (!canHover() || !ctx || ctx.state !== 'running') return;
      const el = (e.target as Element | null)?.closest?.(HOVER_SEL);
      if (!el || el === lastHoverEl || el.id === 'btn-sound') {
        lastHoverEl = el ?? lastHoverEl;
        return;
      }
      lastHoverEl = el;
      const now = performance.now();
      // never while scrolling, never faster than ~7 per second
      if (now - lastHover < 140 || now - lastScroll < 200) return;
      lastHover = now;
      playHover();
    },
    { passive: true }
  );
  document.addEventListener('pointerout', (e) => {
    if (!(e.relatedTarget as Element | null)?.closest?.(HOVER_SEL)) lastHoverEl = null;
  }, { passive: true });

  document.addEventListener(
    'click',
    (e) => {
      const target = e.target as Element | null;
      const soundBtn = target?.closest?.('#btn-sound');
      if (soundBtn) {
        enabled = !enabled;
        try { localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch { /* ignore */ }
        syncButton(btn);
        if (resume()) playToggle(enabled);
        return;
      }
      if (!enabled) return;
      const el = target?.closest?.(HOVER_SEL);
      if (!el) return;
      const c = resume();
      if (!c) return;
      const now = performance.now();
      if (now - lastClick < 90) return;
      lastClick = now;
      if (el.matches(CHIME_SEL)) playChime();
      else playClick();
    },
    { passive: true }
  );
}
