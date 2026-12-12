'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import {
  duration,
  ease,
  imageRevealScale,
  viewportOnce,
} from '../../lib/motion';

/** Editorial image: a bottom-up mask wipe, a 1.08 → 1 settle, then gentle scroll drift. */
export default function MediaReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ['0%', '0%'] : ['-5%', '5%'],
  );

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={viewportOnce}
      transition={{ duration: duration.image + 0.25, ease: ease.wipe }}
    >
      <motion.div className="media-drift" style={{ y }}>
        <motion.div
          initial={{ scale: imageRevealScale + 0.06 }}
          whileInView={{ scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.7, ease: ease.editorial }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
