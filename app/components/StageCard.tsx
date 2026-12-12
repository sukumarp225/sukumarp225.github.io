/*
 * From Uiverse.io by juyi_2230 - https://uiverse.io/juyi_2230/hot-moth-33
 * MIT License, Copyright (c) juyi_2230 (Camille Ferros), juyi_2230 (Camille Ferros)
 *
 * Adapted from the "meeting card": same soft surface, pill selector, day strip
 * with a highlighted active item and dashed indicator line. Here it carries a
 * project's real architecture stages instead of calendar days. Classes are
 * prefixed `sc-` to stay clear of the site's existing styles.
 */
'use client';

import { motion } from 'framer-motion';
import { ChevronDown, Layers } from 'lucide-react';
import { useId, useState } from 'react';
import type { Project } from '../content';
import { duration, ease } from '../lib/motion';

type Props = { project: Project; index: number; onOpen: (id: string) => void };

export default function StageCard({ project: p, index, onOpen }: Props) {
  const stages = p.stages ?? p.architecture.map((a) => a.split(' ')[0]);
  // Delivered work rests on its final stage; ventures start at the first —
  // the highlight marks a selection, never a claim of progress.
  const [active, setActive] = useState(
    p.status === 'Delivered' ? stages.length - 1 : 0,
  );
  const uid = useId();
  const n = String(index).padStart(2, '0');

  return (
    <motion.article
      className="sc-card"
      aria-labelledby={`${uid}-title`}
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: duration.reveal, ease: ease.editorial },
        },
      }}
      whileHover={{
        y: -4,
        transition: { duration: duration.standard, ease: ease.editorial },
      }}
    >
      <div className="sc-header">
        <h3 className="sc-title" id={`${uid}-title`}>
          <span className="sc-index">{n}</span>
          <button
            type="button"
            className="sc-title-btn"
            onClick={() => onOpen(p.id)}
          >
            {p.title}
          </button>
        </h3>
        <button
          type="button"
          className="sc-selector"
          onClick={() => onOpen(p.id)}
          aria-label={`${p.status} — open ${p.title}`}
        >
          <span>{p.status}</span>
          <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <p className="sc-info">
        <Layers size={18} strokeWidth={1.5} aria-hidden="true" />
        <span>
          {p.category} • {p.context}
        </span>
      </p>

      <div className="sc-nav-and-indicators">
        <fieldset className="sc-nav">
          <legend className="sr-only">{p.title} stages</legend>
          {stages.map((s, i) => (
            <button
              key={s}
              type="button"
              className={`sc-day${i === active ? ' sc-day-active' : ''}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {i === active && (
                <motion.span
                  layoutId={`${uid}-hl`}
                  className="sc-day-hl"
                  transition={{ duration: 0.45, ease: ease.editorial }}
                />
              )}
              <span className="sc-day-number">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="sc-day-name">{s}</span>
            </button>
          ))}
        </fieldset>

        <div className="sc-indicators" aria-hidden="true">
          <div className="sc-indicator-line" />
          {stages.map((s, i) => (
            <div key={s} className="sc-dot-slot">
              <div className="sc-dot" />
              {i === active && (
                <motion.div
                  layoutId={`${uid}-dot`}
                  className="sc-dot sc-dot-active"
                  transition={{ duration: 0.45, ease: ease.editorial }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <p className="sc-stage" aria-live="polite">
        <span>{String(active + 1).padStart(2, '0')}</span>{' '}
        {p.architecture[active] ?? stages[active]}
      </p>
    </motion.article>
  );
}
