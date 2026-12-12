import RevealText from './motion/RevealText';
import { Reveal } from './motion/Reveal';

type Props = {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
  tone?: 'light' | 'dark';
  className?: string;
  children?: React.ReactNode;
};

/** Eyebrow slides in, the title lifts line by line, the intro settles last. */
export default function SectionHeading({
  id,
  index,
  label,
  title,
  intro,
  tone = 'light',
  className = '',
  children,
}: Props) {
  return (
    <div className={`section-heading section-heading-${tone} ${className}`}>
      <Reveal
        variant="track"
        as="p"
        className={`eyebrow${tone === 'dark' ? ' eyebrow-dark' : ''}`}
      >
        <span className="eyebrow-index">{index}</span>
        <span className="eyebrow-rule" aria-hidden="true" />
        {label}
      </Reveal>
      <RevealText as="h2" id={id} className="h2" text={title} />
      {intro && (
        <Reveal variant="fade" as="p" className="section-intro" delay={0.25}>
          {intro}
        </Reveal>
      )}
      {children}
    </div>
  );
}
