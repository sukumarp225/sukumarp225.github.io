'use client';

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { capabilities, foundations } from '../content';
import { cascade, duration, ease, stagger, viewportOnce } from '../lib/motion';
import CapabilityCard from './CapabilityCard';
import { Reveal } from './motion/Reveal';

const noopSubscribe = () => () => {};

const TITLE =
  'Technology should not just solve problems. It should create new possibilities.';
const enter = {
  hidden: { opacity: 0, x: 48 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.reveal, ease: ease.editorial },
  },
};

/** One word whose ink fills in as its slice of the scroll range passes. */
function Word({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  children: ReactNode;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/**
 * The section's heading reads itself in: words fill from grey to ink as the
 * section scrolls into place — deliberately different from the masked line
 * reveals used elsewhere.
 */
function ScrollTitle({ reduced: prefersReduced }: { reduced: boolean | null }) {
  const ref = useRef<HTMLHeadingElement>(null);
  // The server can't know the motion preference, so match its markup on the
  // first client render and only swap to static words after mount.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const reduced = mounted && prefersReduced;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 92%', 'start 30%'],
  });
  const words = TITLE.split(' ');
  return (
    <h2 ref={ref} id="expertise-title" className="h2 xp-title">
      <span className="sr-only">{TITLE}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            {reduced ? (
              <span>{w}</span>
            ) : (
              <Word
                progress={scrollYProgress}
                range={[i / words.length, (i + 1) / words.length]}
              >
                {w}
              </Word>
            )}
            {i < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </h2>
  );
}

/**
 * Depth while travelling: the card nearest the focus line is fully present,
 * neighbours recede a touch. Positions are read from refs, so this never re-renders.
 */
function DepthItem({
  x,
  horizontal,
  children,
  className,
}: {
  x: MotionValue<number>;
  horizontal: boolean;
  children: ReactNode;
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const focus = useTransform(x, (v) => {
    const el = ref.current;
    if (!el) return 0;
    const centre = el.offsetLeft + el.offsetWidth / 2 + v;
    const line = window.innerWidth * 0.38;
    return Math.min(Math.abs(centre - line) / (window.innerWidth * 0.75), 1);
  });
  const scale = useTransform(focus, [0, 1], [1, 0.94]);
  const opacity = useTransform(focus, [0, 1], [1, 0.5]);
  return (
    <motion.div className={className} variants={enter}>
      <motion.div
        ref={ref}
        className="xp-depth"
        style={horizontal ? { scale, opacity } : undefined}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Horizontal storytelling — the one sideways moment on the page.
 * Desktop: the section is as tall as the track is wide; vertical scroll maps to
 * horizontal travel while the stage stays pinned (CSS sticky, no scroll hijack).
 * Mobile / reduced motion: a normal vertical card stack.
 */
export default function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [travel, setTravel] = useState(0);
  const [wide, setWide] = useState(false);
  const [index, setIndex] = useState(1);
  // The single sideways row only exists when it can actually travel; otherwise
  // (narrow screens, reduced motion) the cards fall back to an aligned grid.
  const row = wide && !reduced;
  const horizontal = row && travel > 0;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const measure = () => {
      setWide(mq.matches);
      const track = trackRef.current;
      if (!track || !mq.matches || reduced) return setTravel(0);
      const viewport = track.parentElement?.clientWidth ?? window.innerWidth;
      setTravel(Math.max(0, track.scrollWidth - viewport));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    mq.addEventListener('change', measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener('change', measure);
    };
  }, [reduced, wide]); // re-measure once the row layout has been applied

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  // A light spring takes the edge off wheel steps without lagging behind the scroll.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 40,
    mass: 0.4,
  });
  const x = useTransform(smooth, [0, 1], [0, -travel]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(
      capabilities.length,
      Math.max(1, Math.round(v * (capabilities.length - 1)) + 1),
    );
    setIndex((prev) => (prev === i ? prev : i));
  });

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className={`section expertise${row ? ' is-row' : ''}${horizontal ? ' is-horizontal' : ''}`}
      aria-labelledby="expertise-title"
      style={horizontal ? { height: `calc(100vh + ${travel}px)` } : undefined}
    >
      <div className="xp-stage">
        <div className="container xp-head">
          <div className="section-heading section-heading-wide">
            <Reveal variant="track" as="p" className="eyebrow">
              <span className="eyebrow-index">02</span>
              <span className="eyebrow-rule" aria-hidden="true" />
              Expertise
            </Reveal>
            <ScrollTitle reduced={reduced} />
          </div>

          {horizontal && (
            <div className="xp-progress" aria-hidden="true">
              <span className="xp-count">
                <motion.span
                  key={index}
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: duration.standard,
                    ease: ease.editorial,
                  }}
                >
                  {String(index).padStart(2, '0')}
                </motion.span>
              </span>
              <span className="xp-dots">
                {capabilities.map((c, i) => (
                  <motion.span
                    key={c.id}
                    className="xp-dot"
                    initial={false}
                    animate={{
                      width: i + 1 === index ? 28 : 6,
                      opacity: i + 1 <= index ? 1 : 0.3,
                    }}
                    transition={{
                      duration: duration.standard,
                      ease: ease.editorial,
                    }}
                  />
                ))}
              </span>
              <span className="xp-total">
                {String(capabilities.length).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>

        <div className="xp-viewport">
          <motion.div
            ref={trackRef}
            className="xp-track container"
            style={horizontal ? { x } : undefined}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={{ show: { transition: cascade(stagger.base) } }}
          >
            {capabilities.map((c, i) => (
              <DepthItem
                key={c.id}
                x={x}
                horizontal={horizontal}
                className="xp-item"
              >
                <CapabilityCard capability={c} index={i} />
              </DepthItem>
            ))}
            <DepthItem
              x={x}
              horizontal={horizontal}
              className="xp-item xp-item-foundations"
            >
              <div className="xp-foundations">
                <span className="label">Foundations in every engagement</span>
                <ul>
                  {foundations.map((f, i) => (
                    <motion.li
                      key={f}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: duration.standard,
                        ease: ease.editorial,
                        delay: 0.1 + i * 0.05,
                      }}
                    >
                      {f}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </DepthItem>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
