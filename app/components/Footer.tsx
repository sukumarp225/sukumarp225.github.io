'use client';

import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navItems, site } from '../content';
import { duration, ease, scrollToTarget } from '../lib/motion';
import Magnetic from './motion/Magnetic';
import Wordmark from './motion/Wordmark';

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: site.timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <time suppressHydrationWarning>{time ?? '—'}</time>;
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Wordmark height={28} weight={4.8} />
          <span>{site.role}</span>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          {navItems.map((i) => (
            <a key={i.id} href={`#${i.id}`} className="link-underline">
              {i.label}
            </a>
          ))}
        </nav>
        <p className="footer-time">
          <span className="label">Bengaluru</span> <LocalTime /> IST
        </p>
        <Magnetic strength={0.3}>
          <motion.button
            type="button"
            className="footer-top"
            onClick={() => scrollToTarget(0)}
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.94 }}
            animate="rest"
          >
            <span className="sr-only">Back to top</span>
            {/* The arrow exits upward and re-enters from below — a small loop of travel. */}
            <span className="footer-top-mask" aria-hidden="true">
              <motion.span
                variants={{
                  rest: { y: '0%' },
                  hover: { y: ['0%', '-140%', '140%', '0%'] },
                }}
                transition={{
                  duration: 0.55,
                  ease: ease.editorial,
                  times: [0, 0.45, 0.46, 1],
                }}
              >
                <ArrowUp size={18} strokeWidth={1.5} />
              </motion.span>
            </span>
          </motion.button>
        </Magnetic>
      </div>
      <div className="container footer-base">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: duration.reveal }}
        >
          Designed &amp; built with care.
        </motion.span>
      </div>
    </footer>
  );
}
