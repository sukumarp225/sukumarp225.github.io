'use client';

import { motion, useInView, type Variants } from 'framer-motion';
import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ElementType,
} from 'react';
import { duration, ease, stagger, viewportOnce } from '../../lib/motion';

type Mode = 'lines' | 'words' | 'chars';

type Props = {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  /** Seconds before the first line moves. */
  delay?: number;
  /** 'mount' plays immediately (hero); 'view' waits for the viewport. */
  trigger?: 'mount' | 'view';
  /**
   * lines — words grouped by their rendered line and lifted together (editorial headings)
   * words — gentle per-word stagger (short statements)
   * chars — per-character fade, reserved for small hero moments
   */
  mode?: Mode;
  speed?: 'hero' | 'reveal';
};

const maskVariants: Variants = {
  hidden: { y: '108%' },
  show: ({ delay, d }: { delay: number; d: number }) => ({
    y: '0%',
    transition: { duration: d, ease: ease.editorial, delay },
  }),
};

const charVariants: Variants = {
  hidden: { opacity: 0, y: '0.35em' },
  show: ({ delay }: { delay: number }) => ({
    opacity: 1,
    y: '0em',
    transition: { duration: duration.standard, ease: ease.editorial, delay },
  }),
};

/**
 * Accessible, masked text choreography. Screen readers get the plain string;
 * the animated copy is aria-hidden. Line grouping is measured after layout and
 * re-measured on resize, so the reveal always follows the real line breaks.
 */
export default function RevealText({
  text,
  as: Tag = 'p',
  id,
  className,
  delay = 0,
  trigger = 'view',
  mode = 'lines',
  speed = 'reveal',
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, viewportOnce);
  const words = useMemo(() => text.split(' '), [text]);
  const [lines, setLines] = useState<number[]>(() => words.map(() => 0));
  const play = trigger === 'mount' || inView;
  const d = speed === 'hero' ? duration.hero : duration.reveal;

  useLayoutEffect(() => {
    if (mode !== 'lines' || !ref.current) return;
    const el = ref.current;
    const measure = () => {
      const masks = Array.from(
        el.querySelectorAll<HTMLElement>('[data-rt-word]'),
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
  }, [mode, text]);

  let charIndex = 0;

  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className="rt"
        initial="hidden"
        animate={play ? 'show' : 'hidden'}
      >
        {words.map((word, i) => {
          if (mode === 'chars') {
            return (
              <span key={i} className="rt-word-chars">
                {Array.from(word).map((ch, k) => {
                  const idx = charIndex++;
                  return (
                    <motion.span
                      key={k}
                      className="rt-char"
                      variants={charVariants}
                      custom={{ delay: delay + idx * 0.018 }}
                    >
                      {ch}
                    </motion.span>
                  );
                })}
                {i < words.length - 1 ? ' ' : null}
              </span>
            );
          }
          const line = lines[i] ?? 0;
          const firstInLine = lines.indexOf(line);
          const lag =
            mode === 'lines'
              ? delay + line * stagger.base + (i - firstInLine) * 0.012
              : delay + i * 0.035;
          return (
            <span key={i}>
              <span className="rt-mask" data-rt-word>
                <motion.span
                  className="rt-word"
                  variants={maskVariants}
                  custom={{ delay: lag, d }}
                >
                  {word}
                </motion.span>
              </span>
              {i < words.length - 1 ? ' ' : null}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}
