'use client';

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef } from 'react';
import { distance, duration, ease } from '../lib/motion';

// Stands in for TestimonialCard: there are no testimonials on record, so this
// presents verified outcomes from the resume instead — never invented quotes.
type Props = {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
  source: string;
  index: number;
};

export default function HighlightCard({
  value,
  prefix,
  suffix,
  label,
  source,
  index,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const count = useMotionValue(0);
  const shown = useTransform(count, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, {
      duration: 1.6,
      ease: ease.editorial,
      delay: 0.15 + index * 0.08,
    });
    return () => controls.stop();
  }, [inView, count, value, index]);

  return (
    <motion.figure
      ref={ref}
      className="hl"
      initial={{ opacity: 0, y: distance.pronounced }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: duration.reveal,
        ease: ease.editorial,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -4,
        transition: { duration: duration.standard, ease: ease.editorial },
      }}
    >
      <p className="hl-value" aria-label={`${prefix}${value}${suffix}`}>
        <span aria-hidden="true">
          {prefix}
          <motion.span>{shown}</motion.span>
          {suffix}
        </span>
      </p>
      <motion.span
        className="hl-rule"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : undefined}
        transition={{
          duration: 0.9,
          ease: ease.wipe,
          delay: 0.35 + index * 0.08,
        }}
      />
      <blockquote className="hl-text">{label}</blockquote>
      <figcaption className="hl-source">
        <span className="hl-index">{String(index + 1).padStart(2, '0')}</span>
        {source}
      </figcaption>
    </motion.figure>
  );
}
