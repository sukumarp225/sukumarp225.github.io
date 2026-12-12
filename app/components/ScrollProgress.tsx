'use client';

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useState } from 'react';
import { duration, ease, scrollToTarget } from '../lib/motion';

/**
 * Two readings of the same value:
 *  - a hairline across the top (linear — it reports, it doesn't perform)
 *  - a back-to-top control whose ring fills with progress, shown after the hero.
 */
export default function ScrollProgress() {
  const { scrollYProgress, scrollY } = useScroll();
  const ring = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    mass: 0.3,
  });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => {
    // After the hero, and out of the way at the very end where the footer has its own control.
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const show =
      v > window.innerHeight * 1.1 && v < max - window.innerHeight * 0.85;
    setVisible((prev) => (prev === show ? prev : show));
  });

  return (
    <>
      <div className="progress" aria-hidden="true">
        <motion.span
          className="progress-bar"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            className="to-top"
            onClick={() => scrollToTarget(0)}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: duration.standard, ease: ease.editorial },
            }}
            exit={{
              opacity: 0,
              y: 12,
              scale: 0.9,
              transition: { duration: duration.fast, ease: ease.exit },
            }}
            whileHover="hover"
            whileTap={{ scale: 0.92 }}
          >
            <span className="sr-only">Back to top</span>
            <svg viewBox="0 0 48 48" className="to-top-ring" aria-hidden="true">
              <circle cx="24" cy="24" r="22" className="to-top-track" />
              <motion.circle
                cx="24"
                cy="24"
                r="22"
                className="to-top-fill"
                style={{ pathLength: ring }}
                transform="rotate(-90 24 24)"
              />
            </svg>
            <motion.span
              className="to-top-icon"
              variants={{ hover: { y: -2 } }}
              transition={{ duration: duration.fast, ease: ease.ui }}
            >
              <ArrowUp size={18} strokeWidth={1.5} aria-hidden="true" />
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
