'use client';

import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { workflow } from '../content';
import { duration, ease, scrollToTarget } from '../lib/motion';
import {
  edgeOpacity,
  layouts,
  NODE_COUNT,
  round,
} from '../lib/workflow-layout';
import RevealText from './motion/RevealText';
import { Reveal } from './motion/Reveal';

const BG = '#f7f7f5';
const DARK = '#101010';
const morph = { duration: 1.1, ease: ease.wipe };

function Visual({ step }: { step: number }) {
  const pts = layouts[step];
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle cx="200" cy="200" r="138" className="wf-orbit" />
      {Array.from({ length: NODE_COUNT }, (_, k) => {
        const a = pts[k];
        const b = pts[(k + 1) % NODE_COUNT];
        const o =
          k === NODE_COUNT - 1
            ? step === 2
              ? edgeOpacity[2]
              : 0
            : edgeOpacity[step];
        return (
          <motion.line
            key={k}
            className="wf-edge"
            initial={false}
            animate={{
              x1: round(a.x),
              y1: round(a.y),
              x2: round(b.x),
              y2: round(b.y),
              opacity: o,
            }}
            transition={{ ...morph, delay: k * 0.012 }}
          />
        );
      })}
      {pts.map((p, k) => (
        <motion.circle
          key={k}
          className={k % 6 === 0 ? 'wf-node wf-node-accent' : 'wf-node'}
          initial={false}
          animate={{
            cx: round(p.x),
            cy: round(p.y),
            r: step === 2 ? 4.5 : step === 1 ? 4 : 3,
          }}
          transition={{ ...morph, delay: k * 0.012 }}
        />
      ))}
      <AnimatePresence>
        {step === 2 && (
          <motion.g
            key="pulse"
            className="wf-pulse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.9, duration: 0.6 } }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
            <circle r="7" className="wf-pulse-dot">
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path="M200 62 a138 138 0 1 1 -0.01 0"
              />
            </circle>
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  );
}

function Step({
  s,
  i,
  active,
  onActivate,
  onSelect,
}: {
  s: (typeof workflow.steps)[number];
  i: number;
  active: boolean;
  onActivate: (i: number) => void;
  onSelect: (i: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // Mobile activation: a step becomes current as it crosses the viewport's middle band.
  const centred = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {
    if (centred) onActivate(i);
  }, [centred, i, onActivate]);
  return (
    <li ref={ref} className={`wf-step${active ? ' is-active' : ''}`}>
      <button
        type="button"
        className="wf-step-btn"
        onClick={() => onSelect(i)}
        aria-current={active ? 'step' : undefined}
      >
        <span className="wf-step-n">{s.n}</span>
        <span className="wf-step-title">{s.title}</span>
      </button>
      <motion.div
        className="wf-step-body"
        initial={false}
        animate={{ opacity: active ? 1 : 0.38 }}
        transition={{ duration: duration.standard, ease: ease.ui }}
      >
        <p className="wf-step-text">{s.text}</p>
      </motion.div>
    </li>
  );
}

export default function WorkflowSection() {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
    );
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Light → dark → light: the page colour itself shifts as the chapter arrives and leaves.
  const { scrollYProgress: enter } = useScroll({
    target: wrapRef,
    offset: ['start end', 'start start'],
  });
  const { scrollYProgress: leave } = useScroll({
    target: wrapRef,
    offset: ['end end', 'end start'],
  });
  const enterBg = useTransform(enter, [0.35, 0.9], [BG, DARK]);
  const leaveBg = useTransform(leave, [0.15, 0.75], [DARK, BG]);
  const background = useTransform(() =>
    reduced ? DARK : leave.get() > 0 ? leaveBg.get() : enterBg.get(),
  );
  const contentOpacity = useTransform(() =>
    reduced
      ? 1
      : Math.min(Math.max((enter.get() - 0.55) / 0.35, 0), 1) *
        (1 - Math.min(Math.max((leave.get() - 0.1) / 0.4, 0), 1)),
  );

  // Desktop: scroll position through the tall track selects the stage.
  const { scrollYProgress: progress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const rail = useTransform(progress, [0, 1], [0, 1]);
  useMotionValueEvent(progress, 'change', (v) => {
    if (!pinned) return;
    const i = Math.min(2, Math.floor(v * 3));
    setStep((prev) => (prev === i ? prev : i));
  });

  const activate = useCallback(
    (i: number) => {
      if (!pinned) setStep(i);
    },
    [pinned],
  );
  const select = (i: number) => {
    if (!pinned || !trackRef.current) return setStep(i);
    const top = trackRef.current.getBoundingClientRect().top + window.scrollY;
    const span = trackRef.current.offsetHeight - window.innerHeight;
    scrollToTarget(top + span * ((i + 0.5) / 3));
  };

  return (
    <motion.section
      id="process"
      ref={wrapRef}
      className="wf"
      data-surface="dark"
      style={{ backgroundColor: background }}
      aria-labelledby="wf-title"
    >
      <div ref={trackRef} className={`wf-track${pinned ? ' is-pinned' : ''}`}>
        <motion.div
          className="wf-stage container"
          style={{ opacity: contentOpacity }}
        >
          <div className="wf-head">
            <Reveal variant="track" as="p" className="eyebrow eyebrow-dark">
              <span className="eyebrow-index">03</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              Process
            </Reveal>
            <RevealText
              as="h2"
              id="wf-title"
              className="h2"
              text={workflow.headline}
            />
            <Reveal variant="fade" as="p" className="wf-intro" delay={0.25}>
              {workflow.intro}
            </Reveal>
          </div>

          <div className="wf-steps-wrap">
            <div className="wf-rail" aria-hidden="true">
              <motion.span
                style={pinned ? { scaleY: rail } : undefined}
                animate={pinned ? undefined : { scaleY: (step + 1) / 3 }}
                transition={{ duration: duration.reveal, ease: ease.editorial }}
              />
            </div>
            <ol className="wf-steps">
              {workflow.steps.map((s, i) => (
                <Step
                  key={s.n}
                  s={s}
                  i={i}
                  active={step === i}
                  onActivate={activate}
                  onSelect={select}
                />
              ))}
            </ol>
          </div>

          <div className="wf-visual">
            <Visual step={step} />
            <p className="wf-count" aria-hidden="true">
              <span className="wf-count-mask">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={step}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-100%' }}
                    transition={{
                      duration: duration.standard,
                      ease: ease.editorial,
                    }}
                  >
                    {String(step + 1).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
              </span>{' '}
              / 03
            </p>
            <div className="wf-panel" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: duration.reveal,
                      ease: ease.editorial,
                      delay: 0.15,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    y: -8,
                    transition: { duration: duration.fast, ease: ease.exit },
                  }}
                >
                  <span className="label">{workflow.steps[step].title}</span>
                  <ul>
                    {workflow.steps[step].detail.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
