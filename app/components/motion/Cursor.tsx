'use client';

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { useEffect, useState } from 'react';
import { duration, ease, followSpring } from '../../lib/motion';

/**
 * Contextual cursor: invisible until the pointer is over an element that
 * declares `data-cursor="Label"` (project imagery). Fine pointers only —
 * never rendered on touch devices. The native cursor stays in place.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, followSpring);
  const sy = useSpring(y, followSpring);

  useEffect(() => {
    const mq = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let current: string | null = null;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const next =
        (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]')?.dataset
          .cursor ?? null;
      if (next !== current) {
        current = next;
        setLabel(next); // state changes only on enter/leave, not per frame
      }
    };
    const leave = () => {
      current = null;
      setLabel(null);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div className="cursor" style={{ x: sx, y: sy }} aria-hidden="true">
      <AnimatePresence>
        {label && (
          <motion.span
            key="disc"
            className="cursor-disc"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              transition: { duration: duration.standard, ease: ease.editorial },
            }}
            exit={{
              scale: 0.4,
              opacity: 0,
              transition: { duration: duration.fast, ease: ease.exit },
            }}
          >
            <span>{label}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
