'use client';

import { motion } from 'framer-motion';
import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ElementType,
} from 'react';
import { CANVAS, setWord } from '../../lib/lettering';
import { duration, ease, stagger } from '../../lib/motion';

/** 1 lettering unit in em. x-height (20u) ≈ 0.5em, so it sits like a display face. */
const UNIT = 0.025;
const WEIGHT = 3.5; // stroke, in lettering units
const TRACK = 3.6; // display tracking — tighter than the wordmark's small-size setting

type Props = {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  delay?: number;
};

/**
 * Headline set in the custom monoline lettering. Each word is its own inline
 * SVG sized in em, so the line still wraps like real text and scales with the
 * heading's font-size. Screen readers get the plain sentence.
 *
 * Entrance: lines lift through a mask in sequence while every stroke draws
 * itself — the lettering appears to be written as it rises.
 */
export default function LetteredHeadline({
  text,
  as: Tag = 'h1',
  id,
  className,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = useMemo(
    () => text.split(' ').map((w) => setWord(w, TRACK, true)),
    [text],
  );
  const [lines, setLines] = useState<number[]>(() => words.map(() => 0));

  // Group words by rendered line so each line reveals as a unit (re-measured on resize).
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const masks = Array.from(
        el.querySelectorAll<HTMLElement>('[data-lt-word]'),
      );
      let line = -1;
      let lastTop = -Infinity;
      const next = masks.map((m) => {
        if (m.offsetTop > lastTop + 4) {
          line += 1;
          lastTop = m.offsetTop;
        }
        return line;
      });
      setLines((prev) =>
        prev.length === next.length && prev.every((v, i) => v === next[i])
          ? prev
          : next,
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  return (
    <Tag ref={ref} id={id} className={`lettered ${className ?? ''}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const line = lines[i] ?? 0;
          const firstInLine = lines.indexOf(line);
          const t = delay + line * stagger.loose + (i - firstInLine) * 0.03;
          return (
            <span key={i}>
              <span className="lt-mask" data-lt-word>
                <motion.svg
                  className="lt-word"
                  viewBox={`0 ${CANVAS.top} ${w.width + WEIGHT} ${CANVAS.height}`}
                  style={{
                    width: `${(w.width + WEIGHT) * UNIT}em`,
                    height: `${CANVAS.height * UNIT}em`,
                  }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={WEIGHT}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: duration.hero,
                    ease: ease.editorial,
                    delay: t,
                  }}
                >
                  <g transform={`translate(${WEIGHT / 2} 0)`}>
                    {w.paths.map((p, k) => (
                      <motion.path
                        key={k}
                        d={p.d}
                        className={p.accent ? 'lt-accent' : undefined}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: 0.9,
                          ease: [0.65, 0, 0.35, 1],
                          delay: t + 0.08 + k * 0.025,
                        }}
                      />
                    ))}
                  </g>
                </motion.svg>
              </span>
              {i < words.length - 1 ? ' ' : null}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
