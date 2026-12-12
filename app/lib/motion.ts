import type Lenis from 'lenis';
import {
  stagger as fmStagger,
  type Transition,
  type Variants,
} from 'framer-motion';

/* ─────────────────────────────────────────────────────────────────────────────
   Motion design tokens — the single source for timing, easing and distance.
   Different interactions intentionally draw different tokens; nothing shares
   one generic "fade in".
   ───────────────────────────────────────────────────────────────────────────── */

export const ease = {
  /** Editorial deceleration — long tail, used for reveals and text. */
  editorial: [0.22, 1, 0.36, 1] as const,
  /** Symmetric, for masks/wipes that both open and travel. */
  wipe: [0.76, 0, 0.24, 1] as const,
  /** Quick settle for UI state changes. */
  ui: [0.25, 0.1, 0.25, 1] as const,
  /** Exits accelerate away. */
  exit: [0.55, 0, 0.75, 0.06] as const,
};

export const duration = {
  fast: 0.22, // 180–250ms — hovers, colour, focus
  standard: 0.38, // 300–450ms — buttons, menus, small state
  reveal: 0.72, // 550–850ms — text & block reveals
  image: 1.05, // image masks
  hero: 1.15, // 900–1200ms — hero choreography
};

export const stagger = {
  tight: 0.06,
  base: 0.085,
  loose: 0.12,
};

export const distance = {
  subtle: 12,
  base: 20,
  pronounced: 28,
};

export const imageRevealScale = 1.08;

/** Critically damped spring — physical, never overshoots. For pointer-follow only. */
export const followSpring = { stiffness: 170, damping: 26, mass: 0.6 };
export const magneticSpring = { stiffness: 220, damping: 22, mass: 0.5 };

export const t = {
  fast: { duration: duration.fast, ease: ease.ui } satisfies Transition,
  standard: {
    duration: duration.standard,
    ease: ease.editorial,
  } satisfies Transition,
  reveal: {
    duration: duration.reveal,
    ease: ease.editorial,
  } satisfies Transition,
  image: { duration: duration.image, ease: ease.wipe } satisfies Transition,
  hero: { duration: duration.hero, ease: ease.editorial } satisfies Transition,
};

/* Hero timeline (seconds from first paint). One place to tune the sequence. */
export const heroTimeline = {
  canvas: 0,
  nav: 0.15,
  portrait: 0.25,
  headline: 0.7,
  statement: 1.05,
  ctas: 1.15,
  status: 1.4,
};

/* Reusable variants ─────────────────────────────────────────────────────────── */

export const rise: Variants = {
  hidden: { opacity: 0, y: distance.base },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...t.reveal, delay },
  }),
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: duration.reveal, ease: ease.ui, delay },
  }),
};

export const slideIn: Variants = {
  hidden: { opacity: 0, x: -distance.base },
  show: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { ...t.reveal, delay },
  }),
};

/** Small labels: tracking closes from open to set as the label settles. */
export const track: Variants = {
  hidden: { opacity: 0, letterSpacing: '0.22em', x: -6 },
  show: (delay: number = 0) => ({
    opacity: 1,
    letterSpacing: '0.01em',
    x: 0,
    transition: {
      duration: duration.reveal + 0.1,
      ease: ease.editorial,
      delay,
    },
  }),
};

export const clipUp: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  show: (delay: number = 0) => ({
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { ...t.image, delay },
  }),
};

/** Transition fragment that cascades children: `gap` apart, after `delay`. */
export const cascade = (
  gap: number = stagger.base,
  delay = 0,
  from: 'first' | 'last' = 'first',
) => ({
  delayChildren: fmStagger(gap, { startDelay: delay, from }),
});

/** Staggered container — children use `item` variants. */
export const staggerContainer = (gap = stagger.base, delay = 0): Variants => ({
  hidden: {},
  show: { transition: cascade(gap, delay) },
});

export const item: Variants = {
  hidden: { opacity: 0, y: distance.subtle },
  show: { opacity: 1, y: 0, transition: t.reveal },
};

export const viewportOnce = { once: true, margin: '0px 0px -12% 0px' } as const;

/* Smooth-scroll runtime ─────────────────────────────────────────────────────── */

export const runtime: { lenis: Lenis | null } = { lenis: null };

export function navOffset() {
  return -(
    (document.querySelector<HTMLElement>('.nav-inner')?.offsetHeight ?? 64) - 1
  );
}

export function scrollToTarget(
  target: string | HTMLElement | number,
  opts: { immediate?: boolean } = {},
) {
  const el =
    typeof target === 'string'
      ? document.querySelector<HTMLElement>(target)
      : target;
  if (el === null) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (runtime.lenis) {
    runtime.lenis.scrollTo(el, {
      offset: typeof el === 'number' ? 0 : navOffset(),
      duration: 1.4,
      immediate: opts.immediate,
      force: true,
    });
    return;
  }
  const top =
    typeof el === 'number'
      ? el
      : el.getBoundingClientRect().top + window.scrollY + navOffset();
  window.scrollTo({
    top,
    behavior: reduced || opts.immediate ? 'auto' : 'smooth',
  });
}

export function lockScroll(lock: boolean) {
  if (runtime.lenis) {
    if (lock) runtime.lenis.stop();
    else runtime.lenis.start();
  }
  document.documentElement.classList.toggle('is-locked', lock);
}
