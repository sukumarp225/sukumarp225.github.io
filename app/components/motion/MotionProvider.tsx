'use client';

import { MotionGlobalConfig } from 'framer-motion';
import Lenis from 'lenis';
import { useEffect, type ReactNode } from 'react';
import { runtime, scrollToTarget } from '../../lib/motion';
import Cursor from './Cursor';

const REDUCE = '(prefers-reduced-motion: reduce)';

// Decide before hydration so reduced-motion visitors never see a single transition:
// every Framer animation resolves instantly to its final state.
if (typeof window !== 'undefined') {
  MotionGlobalConfig.skipAnimations = window.matchMedia(REDUCE).matches;
}

/**
 * App-level motion runtime:
 *  - Lenis smooth scrolling (native window scroll underneath, so Framer's
 *    useScroll reads it directly — no proxying needed).
 *  - Anchor navigation with nav offset, plus `#project-…` deep links.
 *  - The contextual gallery cursor (fine pointers only).
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mq = window.matchMedia(REDUCE);
    let lenis: Lenis | null = null;

    const start = () => {
      MotionGlobalConfig.skipAnimations = mq.matches;
      lenis?.destroy();
      lenis = null;
      runtime.lenis = null;
      if (mq.matches) return;
      lenis = new Lenis({
        duration: 1.1,
        easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
        autoRaf: true,
      });
      runtime.lenis = lenis;
    };
    start();
    mq.addEventListener('change', start);

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      )
        return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!a) return;
      const hash = a.getAttribute('href') ?? '';
      if (hash.startsWith('#project-')) {
        e.preventDefault();
        window.dispatchEvent(
          new CustomEvent('portfolio:open-project', { detail: hash.slice(9) }),
        );
        return;
      }
      if (hash === '#' || hash === '#top') {
        e.preventDefault();
        scrollToTarget(0);
        history.replaceState(history.state, '', location.pathname);
        return;
      }
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target);
      history.replaceState(history.state, '', hash);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    document.addEventListener('click', onClick);

    return () => {
      mq.removeEventListener('change', start);
      document.removeEventListener('click', onClick);
      lenis?.destroy();
      runtime.lenis = null;
    };
  }, []);

  return (
    <>
      {children}
      <Cursor />
    </>
  );
}
