'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Plus, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { allProjects, site } from '../content';
import { cascade, duration, ease, lockScroll, stagger } from '../lib/motion';
import ProjectVisual from './ProjectVisual';

type Props = {
  id: string;
  shared: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
};

const content = {
  hidden: {},
  show: { transition: cascade(stagger.tight, 0.18) },
};
const line = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.reveal, ease: ease.editorial },
  },
};

/** Expandable detail row — Plus rotates into a close mark, height eases open. */
function Expandable({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = `po-x-${title.toLowerCase().replace(/\W+/g, '-')}`;
  return (
    <motion.section className="po-section po-expand" variants={line}>
      <h3>
        <button
          type="button"
          className="po-expand-toggle"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{title}</span>
          <motion.span
            className="po-expand-icon"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: duration.standard, ease: ease.editorial }}
            aria-hidden="true"
          >
            <Plus size={18} strokeWidth={1.5} />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={bodyId}
            className="po-expand-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: 'auto',
              opacity: 1,
              transition: {
                height: { duration: 0.5, ease: ease.editorial },
                opacity: { duration: 0.35, delay: 0.1 },
              },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: {
                height: { duration: 0.4, ease: ease.editorial },
                opacity: { duration: 0.2 },
              },
            }}
          >
            <div className="po-expand-inner">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

export default function ProjectOverlay({
  id,
  shared,
  onClose,
  onNavigate,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const p = allProjects.find((x) => x.id === id);
  const idx = allProjects.findIndex((x) => x.id === id);
  const next = allProjects[(idx + 1) % allProjects.length];

  // Modal behaviour: lock page scroll, make the page inert, trap focus, Esc to close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const outside = Array.from(
      document.querySelectorAll<HTMLElement>(
        'main, header.nav, footer.footer, .side-index, .to-top, .skip-link',
      ),
    );
    lockScroll(true);
    outside.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const f = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      outside.forEach((el) => (el.inert = false));
      lockScroll(false);
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  // A different project inside the open view starts at the top.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [id]);

  if (!p) return null;

  return (
    // A native <dialog> lives in the top layer, where AnimatePresence can't run its exit;
    // role="dialog" + aria-modal + focus trap + inert page give the same semantics.
    <motion.div
      ref={dialogRef}
      className="po"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="dialog"
      aria-modal="true"
      aria-labelledby="po-title"
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { duration: duration.standard, ease: ease.ui },
      }}
      exit={{
        opacity: 0,
        transition: { duration: duration.standard, ease: ease.ui, delay: 0.1 },
      }}
    >
      <div className="po-scroll" ref={scrollRef} data-lenis-prevent>
        <motion.div
          className="po-panel"
          // With a shared image, the sheet materialises around it (no clip/opacity on the
          // parent, which would hide the morph); otherwise it opens as a masked sheet.
          initial={
            shared
              ? { backgroundColor: 'rgba(247,247,245,0)' }
              : { clipPath: 'inset(7% 2.5% 0% 2.5% round 32px)', opacity: 0 }
          }
          animate={
            shared
              ? {
                  backgroundColor: 'rgba(247,247,245,1)',
                  transition: { duration: 0.6, ease: ease.ui },
                }
              : {
                  clipPath: 'inset(0% 0% 0% 0% round 32px)',
                  opacity: 1,
                  transition: { duration: 0.85, ease: ease.editorial },
                }
          }
          exit={{
            clipPath: 'inset(5% 2% 0% 2% round 32px)',
            opacity: 0,
            transition: { duration: 0.45, ease: ease.exit },
          }}
        >
          <div className="po-bar">
            <p className="po-crumb">
              <span>{String(idx + 1).padStart(2, '0')}</span>
              <span className="po-crumb-sep" aria-hidden="true" />
              {p.category}
            </p>
            <motion.button
              type="button"
              className="po-close"
              onClick={onClose}
              autoFocus
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: duration.standard, ease: ease.editorial }}
            >
              <span className="sr-only">Close project</span>
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </motion.button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={p.id}
              className="po-content"
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: duration.reveal, ease: ease.editorial },
              }}
              exit={{
                opacity: 0,
                y: -10,
                transition: { duration: duration.fast, ease: ease.exit },
              }}
            >
              <motion.header
                className="po-head container-narrow"
                variants={content}
                initial="hidden"
                animate="show"
              >
                <motion.p className="label" variants={line}>
                  {p.context}
                </motion.p>
                <h2 id="po-title" className="po-title">
                  <span className="po-title-mask">
                    <motion.span
                      className="po-title-inner"
                      initial={{ y: '105%' }}
                      animate={{
                        y: '0%',
                        transition: {
                          duration: duration.reveal + 0.1,
                          ease: ease.editorial,
                          delay: 0.2,
                        },
                      }}
                    >
                      {p.title}
                    </motion.span>
                  </span>
                </h2>
                <motion.p className="po-summary" variants={line}>
                  {p.summary}
                </motion.p>
                <motion.dl className="po-facts" variants={line}>
                  <div>
                    <dt>Category</dt>
                    <dd>{p.category}</dd>
                  </div>
                  <div>
                    <dt>Context</dt>
                    <dd>{p.context}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>
                      <span className="po-status" />
                      {p.status}
                    </dd>
                  </div>
                  <div>
                    <dt>Stack &amp; methods</dt>
                    <dd>{p.tags.join(' · ')}</dd>
                  </div>
                </motion.dl>
              </motion.header>

              <div className="po-hero">
                <motion.div
                  className="po-hero-media"
                  layoutId={shared ? `media-${p.id}` : undefined}
                  transition={{ duration: 0.8, ease: ease.editorial }}
                  initial={shared ? false : { opacity: 0, scale: 1.04 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    transition: {
                      duration: duration.image,
                      ease: ease.editorial,
                    },
                  }}
                >
                  <ProjectVisual
                    kind={p.visual}
                    uid={`po-${p.id}`}
                    tone={p.tone}
                  />
                </motion.div>
              </div>

              <motion.div
                className="po-body container-narrow"
                variants={content}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, root: scrollRef }}
              >
                <motion.section className="po-section" variants={line}>
                  <h3>Overview</h3>
                  <p>{p.overview}</p>
                </motion.section>
                <motion.section className="po-section" variants={line}>
                  <h3>Problem</h3>
                  <p>{p.problem}</p>
                </motion.section>
                <motion.section className="po-section" variants={line}>
                  <h3>Solution</h3>
                  <p>{p.solution}</p>
                </motion.section>
                <Expandable title="Architecture" defaultOpen>
                  <ol className="po-flow">
                    {p.architecture.map((a, i) => (
                      <li key={a}>
                        <span>{String(i + 1).padStart(2, '0')}</span>
                        {a}
                      </li>
                    ))}
                  </ol>
                </Expandable>
                <Expandable title="Implementation">
                  <ol className="po-steps">
                    {p.implementation.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </Expandable>
                <motion.section className="po-section" variants={line}>
                  <h3>Visual gallery</h3>
                  <div className="po-gallery">
                    <figure
                      className="po-shot po-shot-zoom"
                      data-cursor="Detail"
                    >
                      <ProjectVisual
                        kind={p.visual}
                        uid={`pz-${p.id}`}
                        tone={p.tone}
                      />
                      <figcaption>
                        {p.visualData === 'verified'
                          ? 'Verified engagement figures; interface reconstructed for this portfolio.'
                          : p.visualData === 'sample'
                            ? 'Interface concept with sample data — not production figures.'
                            : 'Concept composition — illustrative, not product data.'}
                      </figcaption>
                    </figure>
                    <figure className="po-shot po-shot-placeholder">
                      <div>
                        <span className="label">Placeholder</span>
                        <p>Product screenshots to be supplied</p>
                      </div>
                      <figcaption>
                        Reserved for real interface imagery.
                      </figcaption>
                    </figure>
                  </div>
                  {p.visualCredit && (
                    <p className="po-credit">
                      <a
                        className="link-underline"
                        href={p.visualCredit.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {p.visualCredit.text}
                      </a>
                    </p>
                  )}
                </motion.section>
                <motion.section className="po-section" variants={line}>
                  <h3>Outcomes</h3>
                  {p.outcomes.length > 0 ? (
                    <ul className="po-outcomes">
                      {p.outcomes.map((o) => (
                        <li key={o}>{o}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="po-note">
                      Verified outcomes for this work haven’t been published
                      yet.
                    </p>
                  )}
                </motion.section>
              </motion.div>

              <footer className="po-foot container-narrow">
                <a
                  className="btn btn-dark"
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Re: ${p.title}`)}`}
                >
                  <span>Discuss a similar problem</span>
                  <ArrowUpRight
                    className="btn-arrow btn-arrow-diag"
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
                <button
                  type="button"
                  className="po-next"
                  onClick={() => onNavigate(next.id)}
                >
                  <span className="label">Next project</span>
                  <span className="po-next-title">
                    {next.title}
                    <ArrowRight
                      className="po-next-arrow"
                      size={22}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </footer>
            </motion.article>
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
