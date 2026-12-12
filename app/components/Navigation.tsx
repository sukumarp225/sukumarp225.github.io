'use client';

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navItems, site } from '../content';
import {
  cascade,
  duration,
  ease,
  heroTimeline,
  lockScroll,
  stagger,
} from '../lib/motion';
import Magnetic from './motion/Magnetic';
import Wordmark from './motion/Wordmark';

const sectionIds = navItems.map((i) => i.id);

const navIn = {
  hidden: { opacity: 0, y: -14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.reveal,
      ease: ease.editorial,
      delay: heroTimeline.nav + i * stagger.tight,
    },
  }),
};

export default function Navigation() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const { scrollY } = useScroll();
  // Background and hairline fade in over the first 80px of scroll.
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Active section + dark-surface detection. setState only fires on change.
  useMotionValueEvent(scrollY, 'change', () => {
    const line = window.innerHeight * 0.4;
    let current: string | null = null;
    for (const id of sectionIds) {
      const r = document.getElementById(id)?.getBoundingClientRect();
      if (r && r.top <= line && r.bottom > line) current = id;
    }
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
    )
      current = 'contact';
    setActive((prev) => (prev === current ? prev : current));
    const dark = document
      .querySelector('[data-surface="dark"]')
      ?.getBoundingClientRect();
    const isDark = !!dark && dark.top <= 32 && dark.bottom >= 32;
    setOnDark((prev) => (prev === isDark ? prev : isDark));
  });

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`nav${open ? ' is-open' : ''}${onDark && !open ? ' is-dark' : ''}`}
    >
      <motion.div
        className="nav-bg"
        style={{ opacity: bgOpacity }}
        aria-hidden="true"
      />
      <div className="nav-inner">
        <motion.a
          href="#top"
          className="nav-brand"
          onClick={close}
          aria-label={`${site.name} — back to top`}
          variants={navIn}
          custom={0}
          initial="hidden"
          animate="show"
        >
          <Wordmark height={22} weight={5.2} reveal />
        </motion.a>

        <nav aria-label="Primary" className="nav-links">
          {navItems.map((item, i) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : undefined}
              aria-current={active === item.id ? 'location' : undefined}
              variants={navIn}
              custom={i + 1}
              initial="hidden"
              animate="show"
            >
              {item.label}
              {active === item.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="nav-underline"
                  transition={{ duration: 0.5, ease: ease.editorial }}
                />
              )}
            </motion.a>
          ))}
        </nav>

        <motion.div
          className="nav-cta"
          variants={navIn}
          custom={navItems.length + 1}
          initial="hidden"
          animate="show"
        >
          <Magnetic strength={0.2}>
            <a href="#contact" className="btn btn-dark btn-sm">
              <span>Let’s Talk</span>
              <ArrowRight
                className="btn-arrow"
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </Magnetic>
        </motion.div>

        <motion.button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          variants={navIn}
          custom={1}
          initial="hidden"
          animate="show"
          whileTap={{ scale: 0.94 }}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? 'x' : 'menu'}
              className="nav-toggle-icon"
              initial={{ opacity: 0, rotate: open ? -45 : 45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: open ? 45 : -45 }}
              transition={{ duration: duration.fast, ease: ease.ui }}
            >
              {open ? (
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
              )}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{
              clipPath: 'inset(0% 0% 0% 0%)',
              transition: { duration: 0.7, ease: ease.wipe },
            }}
            exit={{
              clipPath: 'inset(0% 0% 100% 0%)',
              transition: { duration: 0.5, ease: ease.wipe, delay: 0.1 },
            }}
          >
            <motion.nav
              aria-label="Mobile"
              className="menu-links"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                show: { transition: cascade(stagger.tight, 0.25) },
                exit: { transition: cascade(0.03, 0, 'last') },
              }}
            >
              {navItems.map((item, i) => (
                <div key={item.id} className="menu-mask">
                  <motion.a
                    href={`#${item.id}`}
                    onClick={close}
                    variants={{
                      hidden: { y: '105%' },
                      show: {
                        y: '0%',
                        transition: {
                          duration: duration.reveal,
                          ease: ease.editorial,
                        },
                      },
                      exit: {
                        y: '-105%',
                        transition: {
                          duration: duration.standard,
                          ease: ease.exit,
                        },
                      },
                    }}
                  >
                    <span className="menu-index">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </motion.a>
                </div>
              ))}
            </motion.nav>
            <motion.div
              className="menu-foot"
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  delay: 0.5,
                  duration: duration.reveal,
                  ease: ease.editorial,
                },
              }}
              exit={{ opacity: 0, transition: { duration: duration.fast } }}
            >
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <div>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
