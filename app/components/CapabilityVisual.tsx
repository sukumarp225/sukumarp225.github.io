'use client';

import { motion, type Transition } from 'framer-motion';
import type { Capability } from '../content';

/*
 * Miniature, looping scenes — one per discipline. Each loop tells the
 * capability's story in a couple of seconds and only runs while its card is
 * on screen (`active`); otherwise it rests on a meaningful still frame.
 * Drawn on a 280×120 canvas; colours come from CSS so the featured card can
 * invert them.
 */

type Props = { kind: Capability['glyph']; active: boolean };

const loop = (
  duration: number,
  delay = 0,
  extra: Partial<Transition> = {},
): Transition => ({
  duration,
  delay,
  repeat: Infinity,
  ease: 'easeInOut',
  ...extra,
});

/** Agents: an orchestrator dispatches work; every result passes a human check. */
function Agents({ active }: { active: boolean }) {
  const O = { x: 140, y: 24 };
  const A = { x: 56, y: 90 };
  const B = { x: 224, y: 90 };
  const H = { x: 140, y: 90 };
  const packet = (via: { x: number; y: number }, delay: number) => (
    <motion.circle
      r={4}
      className="cv-accent"
      initial={false}
      animate={
        active
          ? {
              cx: [O.x, via.x, H.x],
              cy: [O.y, via.y, H.y],
              opacity: [0, 1, 1, 0],
            }
          : { cx: O.x, cy: O.y, opacity: 0 }
      }
      transition={
        active
          ? loop(2.6, delay, {
              times: [0, 0.5, 1],
              opacity: {
                duration: 2.6,
                delay,
                repeat: Infinity,
                times: [0, 0.1, 0.9, 1],
              },
            })
          : { duration: 0.3 }
      }
    />
  );
  return (
    <>
      {[A, B].map((n, i) => (
        <g key={i}>
          <line x1={O.x} y1={O.y} x2={n.x} y2={n.y} className="cv-line" />
          <line x1={n.x} y1={n.y} x2={H.x} y2={H.y} className="cv-line" />
        </g>
      ))}
      <circle cx={O.x} cy={O.y} r={9} className="cv-node-strong" />
      <circle cx={A.x} cy={A.y} r={8} className="cv-node" />
      <circle cx={B.x} cy={B.y} r={8} className="cv-node" />
      {/* Human approval gate — breathes as results arrive */}
      <motion.circle
        cx={H.x}
        cy={H.y}
        r={14}
        className="cv-ring"
        initial={false}
        animate={
          active
            ? { scale: [1, 1, 1.35, 1], opacity: [0.5, 0.5, 0, 0.5] }
            : { scale: 1, opacity: 0.5 }
        }
        transition={
          active
            ? loop(1.3, 0, { times: [0, 0.75, 0.95, 1] })
            : { duration: 0.3 }
        }
        style={{ transformOrigin: `${H.x}px ${H.y}px` }}
      />
      <circle cx={H.x} cy={H.y} r={10} className="cv-node-strong" />
      <path d={`M${H.x - 4} ${H.y} l3 3 5-6`} className="cv-check" />
      {packet(A, 0)}
      {packet(B, 1.3)}
    </>
  );
}

/** Automation: a unit of work travels the mapped process, lighting each step. */
function Flow({ active }: { active: boolean }) {
  const xs = [22, 86, 150, 214];
  const D = 3.2;
  return (
    <>
      <line
        x1={xs[0] + 22}
        y1={60}
        x2={xs[3] + 22}
        y2={60}
        className="cv-line"
      />
      {xs.map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y={44}
            width={44}
            height={32}
            rx={8}
            className="cv-node"
          />
          <motion.rect
            x={x}
            y={44}
            width={44}
            height={32}
            rx={8}
            className="cv-fill-accent"
            initial={false}
            animate={
              active
                ? { opacity: [0, 0, 1, 0.15, 0] }
                : { opacity: i === 3 ? 1 : 0 }
            }
            transition={
              active
                ? loop(D, 0, {
                    times: [
                      0,
                      0.12 + i * 0.22,
                      0.2 + i * 0.22,
                      0.4 + i * 0.22,
                      1,
                    ].map((t) => Math.min(t, 1)),
                  })
                : { duration: 0.3 }
            }
          />
          <rect
            x={x + 10}
            y={56}
            width={24}
            height={3}
            rx={1.5}
            className="cv-bar"
          />
          <rect
            x={x + 10}
            y={63}
            width={14}
            height={3}
            rx={1.5}
            className="cv-bar"
          />
        </g>
      ))}
      <motion.circle
        cy={60}
        r={5}
        className="cv-accent"
        initial={false}
        animate={
          active
            ? { cx: [xs[0] + 22, xs[3] + 22], opacity: [0, 1, 1, 0] }
            : { cx: xs[3] + 22, opacity: 0 }
        }
        transition={
          active
            ? {
                cx: loop(D, 0, { ease: 'linear' }),
                opacity: loop(D, 0, { times: [0, 0.06, 0.94, 1] }),
              }
            : { duration: 0.3 }
        }
      />
      <text x={22} y={100} className="cv-caption">
        mapped → automated
      </text>
    </>
  );
}

/** Software: requirements become code, line by line. */
function Code({ active }: { active: boolean }) {
  const lines = [
    { x: 26, w: 120 },
    { x: 40, w: 96 },
    { x: 40, w: 150 },
    { x: 54, w: 74 },
    { x: 26, w: 110 },
  ];
  const D = 4.4;
  return (
    <>
      <rect
        x={10}
        y={10}
        width={260}
        height={100}
        rx={10}
        className="cv-panel"
      />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={24 + i * 10} cy={22} r={2.5} className="cv-bar" />
      ))}
      {lines.map((l, i) => (
        <g key={i}>
          <text x={14} y={42 + i * 14} className="cv-gutter">
            {i + 1}
          </text>
          <motion.rect
            x={l.x}
            y={36 + i * 14}
            height={6}
            rx={3}
            className={i === 2 ? 'cv-fill-accent' : 'cv-bar-strong'}
            initial={false}
            animate={active ? { width: [0, 0, l.w, l.w, 0] } : { width: l.w }}
            transition={
              active
                ? loop(D, 0, {
                    ease: 'easeOut',
                    times: [0, i * 0.11, i * 0.11 + 0.12, 0.88, 1],
                  })
                : { duration: 0.3 }
            }
          />
        </g>
      ))}
      <motion.rect
        x={146}
        y={90}
        width={2}
        height={10}
        className="cv-accent"
        initial={false}
        animate={active ? { opacity: [1, 0, 1] } : { opacity: 0 }}
        transition={active ? loop(1, 0, { ease: 'linear' }) : { duration: 0.2 }}
      />
    </>
  );
}

/** Healthcare: a vital-sign trace draws across, again and again. */
function Pulse({ active }: { active: boolean }) {
  const d =
    'M8 66 H74 L84 66 L92 40 L104 96 L114 50 L122 66 H170 L180 66 L186 52 L194 84 L200 66 H272';
  return (
    <>
      {[30, 66, 102].map((y) => (
        <line key={y} x1={8} y1={y} x2={272} y2={y} className="cv-grid" />
      ))}
      <path d={d} className="cv-trace-ghost" />
      <motion.path
        d={d}
        className="cv-trace"
        initial={false}
        animate={
          active
            ? { pathLength: [0, 1, 1], opacity: [1, 1, 0] }
            : { pathLength: 1, opacity: 1 }
        }
        transition={
          active
            ? loop(2.4, 0, { ease: 'easeInOut', times: [0, 0.75, 1] })
            : { duration: 0.3 }
        }
      />
      <text x={8} y={20} className="cv-caption">
        signal → insight
      </text>
    </>
  );
}

/** Vision: a scan sweeps the frame and the detector locks onto each target. */
function Vision({ active }: { active: boolean }) {
  const targets = [
    { x: 40, y: 38, w: 50, h: 46 },
    { x: 118, y: 52, w: 44, h: 42 },
    { x: 190, y: 30, w: 52, h: 50 },
  ];
  const D = 4.2;
  const k = <T,>(f: (t: (typeof targets)[number]) => T) => [
    ...targets.map(f),
    f(targets[0]),
  ];
  return (
    <>
      <path
        d="M12 26V12h14M254 12h14v14M268 94v14h-14M26 108H12V94"
        className="cv-line-strong"
      />
      {targets.map((t, i) => (
        <ellipse
          key={i}
          cx={t.x + t.w / 2}
          cy={t.y + t.h / 2}
          rx={t.w / 2 - 8}
          ry={t.h / 2 - 8}
          className={i === 1 ? 'cv-node-strong' : 'cv-node'}
        />
      ))}
      <motion.rect
        x={12}
        width={256}
        height={2}
        className="cv-scan"
        initial={false}
        animate={active ? { y: [14, 104, 14] } : { y: 14, opacity: 0 }}
        transition={
          active ? loop(D / 1.5, 0, { ease: 'linear' }) : { duration: 0.3 }
        }
      />
      <motion.rect
        rx={4}
        className="cv-bbox"
        initial={false}
        animate={
          active
            ? {
                x: k((t) => t.x),
                y: k((t) => t.y),
                width: k((t) => t.w),
                height: k((t) => t.h),
              }
            : {
                x: targets[1].x,
                y: targets[1].y,
                width: targets[1].w,
                height: targets[1].h,
              }
        }
        transition={
          active ? loop(D, 0, { ease: [0.76, 0, 0.24, 1] }) : { duration: 0.3 }
        }
      />
    </>
  );
}

/** Products: interface modules rearrange into a new layout. */
function Grid({ active }: { active: boolean }) {
  const slots = [
    { x: 74, y: 14 },
    { x: 144, y: 14 },
    { x: 144, y: 64 },
    { x: 74, y: 64 },
  ];
  const D = 5.6;
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const seq = [0, 1, 2, 3, 4].map((k) => slots[(i + k) % 4]);
        return (
          <motion.rect
            key={i}
            width={62}
            height={42}
            rx={i === 0 ? 21 : 8}
            className={
              i === 0
                ? 'cv-fill-accent'
                : i === 2
                  ? 'cv-node-strong'
                  : 'cv-node'
            }
            initial={false}
            animate={
              active
                ? { x: seq.map((s) => s.x), y: seq.map((s) => s.y) }
                : { x: slots[i].x, y: slots[i].y }
            }
            transition={
              active
                ? loop(D, 0, {
                    ease: [0.76, 0, 0.24, 1],
                    times: [0, 0.25, 0.5, 0.75, 1],
                  })
                : { duration: 0.3 }
            }
          />
        );
      })}
    </>
  );
}

const scenes = {
  agents: Agents,
  flow: Flow,
  code: Code,
  pulse: Pulse,
  vision: Vision,
  grid: Grid,
};

export default function CapabilityVisual({ kind, active }: Props) {
  const Scene = scenes[kind];
  return (
    <svg className="cv" viewBox="0 0 280 120" aria-hidden="true">
      <Scene active={active} />
    </svg>
  );
}
