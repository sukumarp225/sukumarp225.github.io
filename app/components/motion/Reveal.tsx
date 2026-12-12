'use client';

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import {
  clipUp,
  fade,
  item,
  rise,
  slideIn,
  track,
  staggerContainer,
  stagger,
  viewportOnce,
} from '../../lib/motion';

const variantMap = {
  rise,
  fade,
  slide: slideIn,
  track,
  clip: clipUp,
} satisfies Record<string, Variants>;

type Tag =
  | 'div'
  | 'p'
  | 'li'
  | 'ul'
  | 'ol'
  | 'figure'
  | 'figcaption'
  | 'span'
  | 'section'
  | 'article'
  | 'blockquote';

type RevealProps = {
  children: ReactNode;
  variant?: keyof typeof variantMap;
  delay?: number;
  as?: Tag;
  className?: string;
};

/** One viewport-triggered entrance. Pick the variant that fits the content's role. */
export function Reveal({
  children,
  variant = 'rise',
  delay = 0,
  as = 'div',
  className,
}: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      variants={variantMap[variant]}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </Comp>
  );
}

type GroupProps = {
  children: ReactNode;
  as?: Tag;
  className?: string;
  gap?: number;
  delay?: number;
  'aria-label'?: string;
};

/** Container that cascades its RevealItem children. */
export function RevealGroup({
  children,
  as = 'div',
  className,
  gap = stagger.base,
  delay = 0,
  ...rest
}: GroupProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      variants={staggerContainer(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  as = 'div',
  className,
}: {
  children: ReactNode;
  as?: Tag;
  className?: string;
}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp className={className} variants={item}>
      {children}
    </Comp>
  );
}
