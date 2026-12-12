'use client';

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { useState } from 'react';
import { duration, ease } from '../lib/motion';

const sections = [
  { id: 'work', label: 'Work' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'highlights', label: 'Record' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Animated section progress indicator — a quiet column of ticks on wide screens.
 * The current section's tick extends; names reveal on hover/focus. It inverts
 * over the dark chapter and steps aside for the full-bleed horizontal showcase. Purely a navigation aid: every item is a real anchor.
 */
export default function SectionIndex() {
  const { scrollY } = useScroll();
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, 'change', () => {
    const line = window.innerHeight * 0.5;
    let current: string | null = null;
    for (const s of sections) {
      const r = document.getElementById(s.id)?.getBoundingClientRect();
      if (r && r.top <= line && r.bottom > line) current = s.id;
    }
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
    )
      current = 'contact';
    setActive((prev) => (prev === current ? prev : current));
  });

  return (
    <AnimatePresence>
      {active && active !== 'expertise' && (
        <motion.nav
          aria-label="Section progress"
          className={`side-index${active === 'process' ? ' is-dark' : ''}`}
          initial={{ opacity: 0, x: 12 }}
          animate={{
            opacity: 1,
            x: 0,
            transition: { duration: duration.standard, ease: ease.editorial },
          }}
          exit={{ opacity: 0, x: 12, transition: { duration: duration.fast } }}
        >
          <ol>
            {sections.map((s) => {
              const on = s.id === active;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={on ? 'location' : undefined}
                    className={on ? 'is-active' : undefined}
                  >
                    {/* Names stay out of the content gutter until the index is hovered or focused. */}
                    <span className="side-index-label">{s.label}</span>
                    <motion.span
                      className="side-index-tick"
                      animate={{ width: on ? 28 : 12, opacity: on ? 1 : 0.35 }}
                      transition={{
                        duration: duration.standard,
                        ease: ease.editorial,
                      }}
                    />
                  </a>
                </li>
              );
            })}
          </ol>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
