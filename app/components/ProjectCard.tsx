'use client';

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef, type PointerEvent } from 'react';
import type { Project } from '../content';
import {
  cascade,
  distance,
  duration,
  ease,
  followSpring,
  imageRevealScale,
  viewportOnce,
} from '../lib/motion';
import ProjectVisual from './ProjectVisual';

type Props = {
  project: Project;
  index: number;
  onOpen: (id: string) => void;
  hidden?: boolean;
};

const card = {
  hidden: {},
  show: (i: number) => ({ transition: cascade(0.07, (i % 2) * 0.12) }),
};
// Image first: the mask opens and the picture settles from 1.08 → 1.
const mediaReveal = {
  hidden: { clipPath: 'inset(16% 7% 0% 7% round 28px)', opacity: 0 },
  show: {
    clipPath: 'inset(0% 0% 0% 0% round 28px)',
    opacity: 1,
    transition: {
      duration: duration.image + 0.15,
      ease: ease.wipe,
      opacity: { duration: 0.3 },
    },
  },
};
const zoomReveal = {
  hidden: { scale: imageRevealScale },
  show: { scale: 1, transition: { duration: 1.5, ease: ease.editorial } },
};
// Metadata follows once the image has mostly opened.
const metaReveal = {
  hidden: { opacity: 0, y: distance.subtle },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.reveal,
      ease: ease.editorial,
      delay: 0.45,
    },
  },
};
const labelReveal = {
  hidden: { opacity: 0, x: -8 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.reveal, ease: ease.editorial, delay: 0.6 },
  },
};

export default function ProjectCard({
  project: p,
  index,
  onOpen,
  hidden,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Scroll drift — the picture moves slightly inside its frame.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const drift = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ['0%', '0%'] : ['-4%', '4%'],
  );

  // Pointer response — the image leans a few pixels toward the cursor (desktop only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, followSpring);
  const sy = useSpring(py, followSpring);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * -14);
    py.set(((e.clientY - r.top) / r.height - 0.5) * -10);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const n = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      ref={ref}
      className="pc"
      variants={card}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      whileHover="hover"
      aria-labelledby={`pc-${p.id}`}
    >
      <motion.div
        className="pc-media"
        variants={mediaReveal}
        data-cursor="View"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <motion.div className="pc-drift" style={{ y: drift }}>
          <motion.div className="pc-zoom" variants={zoomReveal}>
            <motion.div
              className="pc-hover"
              style={{ x: sx, y: sy }}
              variants={{
                hover: {
                  scale: 1.035,
                  transition: { duration: 0.9, ease: ease.editorial },
                },
              }}
              transition={{ duration: 0.7, ease: ease.editorial }}
            >
              {/* Shared element: morphs into the detail view's hero. */}
              <motion.div
                className="pc-visual"
                layoutId={`media-${p.id}`}
                style={{ visibility: hidden ? 'hidden' : 'visible' }}
              >
                <ProjectVisual
                  kind={p.visual}
                  uid={`card-${p.id}`}
                  tone={p.tone}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div
          className="pc-overlay"
          aria-hidden="true"
          variants={{ hover: { opacity: 1 } }}
          initial={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: ease.ui }}
        />
        <motion.span
          className="pc-status"
          aria-hidden="true"
          variants={labelReveal}
        >
          <i />
          {p.status}
        </motion.span>
      </motion.div>

      <div className="pc-meta">
        <motion.p className="pc-row" variants={labelReveal}>
          <span className="pc-index">{n}</span>
          <span>{p.category}</span>
          <span className="pc-context">{p.context}</span>
        </motion.p>
        <motion.h3 className="pc-title" id={`pc-${p.id}`} variants={metaReveal}>
          <motion.button
            type="button"
            className="pc-link"
            onClick={() => onOpen(p.id)}
            variants={{ hover: { y: -3 } }}
            transition={{ duration: duration.standard, ease: ease.editorial }}
          >
            {p.title}
          </motion.button>
          <span className="pc-arrow" aria-hidden="true">
            <motion.span
              variants={{ hover: { x: 5 } }}
              transition={{ duration: duration.standard, ease: ease.editorial }}
            >
              <ArrowUpRight size={20} strokeWidth={1.5} />
            </motion.span>
          </span>
        </motion.h3>
        <motion.p className="pc-summary" variants={metaReveal}>
          {p.summary}
        </motion.p>
        <motion.ul
          className="tags"
          variants={metaReveal}
          aria-label="Technologies"
        >
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </motion.ul>
      </div>
    </motion.article>
  );
}
