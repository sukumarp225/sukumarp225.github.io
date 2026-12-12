'use client';

import { motion } from 'framer-motion';
import { site } from '../../content';
import { ease, heroTimeline } from '../../lib/motion';
import { buildWordmark } from '../../lib/wordmark';

const mark = buildWordmark();

type Props = {
  /** Rendered height in px; width follows the lettering's proportions. */
  height?: number;
  /** Stroke in design units (54-unit tall canvas). Slightly heavier when small. */
  weight?: number;
  /** Play the draw-on reveal at load (nav), or render static (footer). */
  reveal?: boolean;
  delay?: number;
  className?: string;
};

/**
 * The brand wordmark. On reveal each glyph draws along its own stroke while
 * the tracking tightens from slightly open to set — then the full stop lands.
 */
export default function Wordmark({
  height = 24,
  weight = 5,
  reveal = false,
  delay = heroTimeline.nav,
  className,
}: Props) {
  const width = (mark.width / mark.height) * height;
  const n = mark.glyphs.length;
  return (
    <span className={`wordmark ${className ?? ''}`}>
      <span className="sr-only">{site.name}</span>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${mark.width} ${mark.height}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={weight}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        {mark.glyphs.map((g, i) => (
          <motion.g
            key={i}
            initial={reveal ? { x: (i - n / 2) * 1.6, opacity: 0 } : false}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              duration: 0.9,
              ease: ease.editorial,
              delay: delay + i * 0.045,
            }}
          >
            <motion.path
              d={g.d}
              initial={reveal ? { pathLength: 0 } : false}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 0.7,
                ease: [0.65, 0, 0.35, 1],
                delay: delay + i * 0.045,
              }}
            />
          </motion.g>
        ))}
        <motion.circle
          className="wordmark-dot"
          cx={mark.dot.cx}
          cy={mark.dot.cy}
          r={mark.dot.r}
          stroke="none"
          initial={reveal ? { scale: 0 } : false}
          animate={{ scale: 1 }}
          transition={{
            duration: 0.45,
            ease: ease.editorial,
            delay: delay + n * 0.045 + 0.35,
          }}
          style={{ transformOrigin: `${mark.dot.cx}px ${mark.dot.cy}px` }}
        />
      </svg>
    </span>
  );
}
