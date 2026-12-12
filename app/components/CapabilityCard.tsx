'use client';

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  CodeXml,
  LayoutGrid,
  Network,
  ScanEye,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { useRef, type PointerEvent } from 'react';
import type { Capability } from '../content';
import { duration, ease } from '../lib/motion';
import CapabilityVisual from './CapabilityVisual';

const glyphs: Record<Capability['glyph'], LucideIcon> = {
  agents: Network,
  flow: Workflow,
  code: CodeXml,
  pulse: Activity,
  vision: ScanEye,
  grid: LayoutGrid,
};

const tiltSpring = { stiffness: 180, damping: 22, mass: 0.6 };

export default function CapabilityCard({
  capability: c,
  index,
}: {
  capability: Capability;
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  // Scenes only loop while their card is actually on screen.
  const inView = useInView(ref, { margin: '0px -5% 0px -5%' });
  const active = inView && !reduced;
  const Icon = glyphs[c.glyph];

  // Desktop pointer response: a restrained tilt plus a spotlight that follows the cursor.
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, tiltSpring);
  const rotateY = useSpring(ry, tiltSpring);
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || reduced) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    ry.set((px - 0.5) * 6);
    rx.set((0.5 - py) * 5);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      ref={ref}
      className={`cc${c.featured ? ' cc-featured' : ''}`}
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={{ rest: { y: 0 }, hover: { y: -6 } }}
      transition={{ duration: 0.5, ease: ease.editorial }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="cc-visual">
        <span className="cc-index">{String(index + 1).padStart(2, '0')}</span>
        <motion.span
          className="cc-glyph"
          variants={{ rest: { rotate: 0 }, hover: { rotate: -8 } }}
          transition={{ duration: duration.standard, ease: ease.editorial }}
        >
          <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
        </motion.span>
        <CapabilityVisual kind={c.glyph} active={active} />
      </div>
      <h3 className="cc-title">{c.title}</h3>
      <p className="cc-desc">{c.description}</p>
      <ul className="cc-items">
        {c.items.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: duration.standard,
              ease: ease.editorial,
              delay: 0.25 + i * 0.06,
            }}
          >
            {item}
          </motion.li>
        ))}
      </ul>
      <a className="cc-link" href={`#project-${c.related.id}`}>
        <span>
          <span className="cc-link-label">Related work</span>
          <span className="cc-link-text">{c.related.label}</span>
        </span>
        <motion.span
          className="cc-link-icon"
          aria-hidden="true"
          variants={{ rest: { rotate: 0 }, hover: { rotate: 45 } }}
          transition={{ duration: duration.standard, ease: ease.editorial }}
        >
          <ArrowUpRight size={18} strokeWidth={1.5} />
        </motion.span>
      </a>
    </motion.article>
  );
}
