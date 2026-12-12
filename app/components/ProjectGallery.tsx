'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { createPortal } from 'react-dom';
import { allProjects, moreProjects, projects } from '../content';
import { duration, ease, staggerContainer, viewportOnce } from '../lib/motion';
import ProjectCard from './ProjectCard';
import ProjectOverlay from './ProjectOverlay';
import StageCard from './StageCard';

const exists = (id: string) => allProjects.some((p) => p.id === id);
const noopSubscribe = () => () => {};

export default function ProjectGallery() {
  const [openId, setOpenId] = useState<string | null>(null);
  // Shared-element morph only when opened straight from its card.
  const [fromCard, setFromCard] = useState(false);
  const pushed = useRef(false);
  // Overlay renders at <body> level (the page behind it is made inert while open).
  // Server snapshot is null, so hydration matches; the client then picks up <body>.
  const portalTarget = useSyncExternalStore(
    noopSubscribe,
    () => document.body,
    () => null,
  );

  const open = useCallback((id: string, viaCard = false) => {
    if (!exists(id)) return;
    setFromCard(viaCard);
    setOpenId(id);
    history.pushState({ project: id }, '', `#project-${id}`);
    pushed.current = true;
  }, []);

  const close = useCallback(() => {
    if (pushed.current) {
      history.back(); // popstate below clears state — Back button and close stay in sync
      return;
    }
    setOpenId(null);
    history.replaceState(null, '', `${location.pathname}${location.search}`);
  }, []);

  const navigate = useCallback((id: string) => {
    setFromCard(false);
    setOpenId(id);
    history.replaceState({ project: id }, '', `#project-${id}`);
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const id = location.hash.startsWith('#project-')
        ? location.hash.slice(9)
        : null;
      if (id && exists(id)) {
        setFromCard(false);
        setOpenId(id);
      } else {
        setOpenId(null);
        pushed.current = false;
      }
    };
    const onEvent = (e: Event) => open((e as CustomEvent<string>).detail);
    if (location.hash.startsWith('#project-')) fromHash();
    window.addEventListener('popstate', fromHash);
    window.addEventListener('portfolio:open-project', onEvent);
    return () => {
      window.removeEventListener('popstate', fromHash);
      window.removeEventListener('portfolio:open-project', onEvent);
    };
  }, [open]);

  return (
    <>
      <div className="pg-grid">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            index={i}
            onOpen={(id) => open(id, true)}
            hidden={fromCard && openId === p.id}
          />
        ))}
      </div>

      <div className="pg-index">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: duration.reveal, ease: ease.editorial }}
        >
          <span className="eyebrow-index">+</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          More work &amp; ventures
        </motion.p>
        <motion.div
          className="sc-grid"
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {moreProjects.map((p, i) => (
            <StageCard
              key={p.id}
              project={p}
              index={projects.length + i + 1}
              onOpen={(id) => open(id)}
            />
          ))}
        </motion.div>
      </div>

      {portalTarget &&
        createPortal(
          <AnimatePresence>
            {openId && (
              <ProjectOverlay
                key="overlay"
                id={openId}
                shared={fromCard}
                onClose={close}
                onNavigate={navigate}
              />
            )}
          </AnimatePresence>,
          portalTarget,
        )}
    </>
  );
}
