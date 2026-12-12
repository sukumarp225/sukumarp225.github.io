'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { hero, site } from '../content';
import {
  cascade,
  distance,
  duration,
  ease,
  heroTimeline,
  imageRevealScale,
  stagger,
} from '../lib/motion';
import Magnetic from './motion/Magnetic';
import LetteredHeadline from './motion/LetteredHeadline';
import RevealText from './motion/RevealText';

const after = (delay: number, y: number = distance.subtle) => ({
  initial: { opacity: 0, y },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.reveal, ease: ease.editorial, delay },
  },
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Understated depth: the portrait trails the page, settles smaller, and its
  // lower half dissolves further into the background as you leave the hero.
  const portraitY = useTransform(p, [0, 1], ['0%', reduced ? '0%' : '14%']);
  const portraitScale = useTransform(p, [0, 1], [1, reduced ? 1 : 0.94]);
  const mask = useTransform(p, [0, 1], [0, reduced ? 0 : 1], { clamp: true });
  const maskImage = useTransform(
    mask,
    (m) =>
      `linear-gradient(180deg, #000 0%, #000 ${50 - m * 22}%, rgba(0,0,0,.55) ${66 - m * 24}%, transparent ${84 - m * 26}%)`,
  );
  const copyY = useTransform(p, [0.25, 1], [0, reduced ? 0 : -56]);
  const copyOpacity = useTransform(p, [0.35, 1], [1, reduced ? 1 : 0.2]);
  const cueOpacity = useTransform(p, [0, 0.12], [1, 0]);

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <motion.div
        className="hero-bg"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: {
            duration: 0.9,
            ease: ease.ui,
            delay: heroTimeline.canvas,
          },
        }}
      />
      <div className="hero-meta container">
        <div>
          <RevealText
            as="p"
            className="label"
            text={site.name}
            mode="chars"
            trigger="mount"
            delay={0.55}
          />
          <motion.p {...after(0.7, 8)}>{site.role}</motion.p>
        </div>
        <motion.p className="hero-meta-end" {...after(0.8, 8)}>
          <span className="label">Based in</span>
          <span>{site.location}</span>
        </motion.p>
      </div>

      <motion.figure
        className="hero-portrait"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{
          clipPath: 'inset(0% 0% 0% 0%)',
          transition: {
            duration: duration.hero + 0.2,
            ease: ease.wipe,
            delay: heroTimeline.portrait,
          },
        }}
      >
        <motion.div
          className="hero-portrait-drift"
          style={{
            y: portraitY,
            scale: portraitScale,
            maskImage,
            WebkitMaskImage: maskImage,
          }}
        >
          <picture>
            <source
              type="image/avif"
              srcSet="/images/portrait-640.avif 640w, /images/portrait-960.avif 960w, /images/portrait-1312.avif 1312w"
              sizes="(min-width: 900px) 62vw, 120vw"
            />
            <source
              type="image/webp"
              srcSet="/images/portrait-640.webp 640w, /images/portrait-960.webp 960w, /images/portrait-1312.webp 1312w"
              sizes="(min-width: 900px) 62vw, 120vw"
            />
            <motion.img
              src="/images/portrait-1312.jpg"
              width={1312}
              height={1199}
              alt="Portrait of Sukumar Patra in a navy blazer and glasses, smiling"
              fetchPriority="high"
              decoding="async"
              initial={{ scale: imageRevealScale }}
              animate={{
                scale: 1,
                transition: {
                  duration: duration.hero + 0.7,
                  ease: ease.editorial,
                  delay: heroTimeline.portrait,
                },
              }}
            />
          </picture>
        </motion.div>
      </motion.figure>

      <motion.div
        className="hero-copy container"
        style={{ y: copyY, opacity: copyOpacity }}
      >
        <div className="hero-lead">
          <motion.p
            className="status"
            initial={{ opacity: 0, x: -10 }}
            animate={{
              opacity: 1,
              x: 0,
              transition: {
                duration: duration.reveal,
                ease: ease.editorial,
                delay: heroTimeline.status,
              },
            }}
          >
            <span className="status-dot" aria-hidden="true" />
            {hero.status}
          </motion.p>
          <LetteredHeadline
            as="h1"
            id="hero-title"
            className="hero-title"
            text={hero.headline}
            delay={heroTimeline.headline}
          />
        </div>
        <div className="hero-aside">
          <motion.p
            className="hero-statement"
            {...after(heroTimeline.statement, distance.base)}
          >
            {hero.statement}
          </motion.p>
          <motion.div
            className="hero-actions"
            initial="hidden"
            animate="show"
            variants={{
              show: { transition: cascade(stagger.loose, heroTimeline.ctas) },
            }}
          >
            {[
              {
                href: '#contact',
                label: 'Let’s Talk',
                cls: 'btn-dark',
                Icon: ArrowRight,
              },
              {
                href: '#work',
                label: 'Explore My Work',
                cls: 'btn-ghost',
                Icon: ArrowDown,
              },
            ].map(({ href, label, cls, Icon }) => (
              <motion.div
                key={href}
                variants={{
                  hidden: { opacity: 0, y: distance.subtle },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: duration.reveal,
                      ease: ease.editorial,
                    },
                  },
                }}
              >
                <Magnetic strength={0.22}>
                  <a href={href} className={`btn ${cls}`}>
                    <span>{label}</span>
                    <Icon
                      className={`btn-arrow${Icon === ArrowDown ? ' btn-arrow-down' : ''}`}
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Custom scroll indicator — a single travelling tick, gone once you scroll. */}
      <motion.a
        href="#work"
        className="scroll-cue"
        style={{ opacity: cueOpacity }}
        aria-label="Scroll to selected work"
      >
        <motion.span className="scroll-cue-inner" {...after(1.6, 0)}>
          <span className="scroll-cue-label">Scroll</span>
          <span className="scroll-cue-track" aria-hidden="true">
            <span className="scroll-cue-tick" />
          </span>
        </motion.span>
      </motion.a>
    </section>
  );
}
