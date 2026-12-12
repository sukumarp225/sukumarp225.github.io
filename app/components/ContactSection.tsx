'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { contact, site } from '../content';
import { cascade, duration, ease, stagger, viewportOnce } from '../lib/motion';
import { GithubMark, LinkedinMark } from './motion/brand-icons';
import Magnetic from './motion/Magnetic';
import { Reveal } from './motion/Reveal';
import RevealText from './motion/RevealText';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(0);
  const enquiry = `mailto:${site.email}?subject=${encodeURIComponent(contact.enquirySubject)}&body=${encodeURIComponent(contact.enquiryBody)}`;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const links = [
    {
      label: 'LinkedIn',
      value: site.linkedinLabel,
      href: site.linkedin,
      Icon: LinkedinMark,
      external: true,
    },
    {
      label: 'GitHub',
      value: site.githubLabel,
      href: site.github,
      Icon: GithubMark,
      external: true,
    },
    { label: 'Phone', value: site.phone, href: site.phoneHref, Icon: Phone },
    {
      label: 'Resume',
      value: 'Download CV — PDF',
      href: site.resume,
      Icon: ArrowDown,
      download: true,
    },
  ];

  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <Reveal variant="track" as="p" className="eyebrow">
          <span className="eyebrow-index">06</span>
          <span className="eyebrow-rule" aria-hidden="true" />
          Contact
        </Reveal>

        <div className="contact-head">
          <RevealText
            as="h2"
            id="contact-title"
            className="contact-title"
            text={contact.headline}
          />

          {/* Signature magnetic CTA — the one strongly magnetic element on the page. */}
          <motion.div
            className="contact-orb-wrap"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{
              duration: duration.reveal,
              ease: ease.editorial,
              delay: 0.3,
            }}
          >
            <Magnetic strength={0.4}>
              <motion.a
                href={enquiry}
                className="contact-orb"
                initial="rest"
                whileHover="hover"
                whileTap={{ scale: 0.96 }}
                animate="rest"
              >
                <motion.span
                  className="contact-orb-fill"
                  aria-hidden="true"
                  variants={{ rest: { scale: 0 }, hover: { scale: 1 } }}
                  transition={{ duration: 0.5, ease: ease.editorial }}
                />
                <span className="contact-orb-label">
                  Start a
                  <br />
                  project
                </span>
                <motion.span
                  className="contact-orb-icon"
                  variants={{ rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 } }}
                  transition={{
                    duration: duration.standard,
                    ease: ease.editorial,
                  }}
                >
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </motion.span>
              </motion.a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="contact-grid">
          <Reveal className="contact-primary" delay={0.1}>
            <span className="label contact-label">
              <Mail size={16} strokeWidth={1.5} aria-hidden="true" /> Write to
              me
            </span>
            <div className="contact-email-row">
              <a
                className="link-underline contact-email"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
              <motion.button
                type="button"
                className={`contact-copy${copied ? ' is-copied' : ''}`}
                onClick={copy}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'done' : 'copy'}
                    className="contact-copy-inner"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: duration.fast, ease: ease.ui }}
                  >
                    {copied ? (
                      <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
                    )}
                    {copied ? 'Copied' : 'Copy'}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
            <p className="status status-quiet contact-status">
              <span className="status-dot" aria-hidden="true" />
              Based in {site.location} · open to conversations
            </p>
          </Reveal>

          <motion.ul
            className="contact-links"
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={{ show: { transition: cascade(stagger.base, 0.15) } }}
          >
            {links.map(({ label, value, href, Icon, external, download }) => (
              <motion.li
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 14 },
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
                <motion.a
                  href={href}
                  {...(external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  {...(download ? { download: '' } : {})}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                >
                  <span className="contact-link-icon-left" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <span className="label">{label}</span>
                  <motion.span
                    className="contact-link-value"
                    variants={{ rest: { x: 0 }, hover: { x: 6 } }}
                    transition={{
                      duration: duration.standard,
                      ease: ease.editorial,
                    }}
                  >
                    {value}
                  </motion.span>
                  <motion.span
                    className="contact-link-arrow"
                    aria-hidden="true"
                    variants={
                      download
                        ? { rest: { y: 0 }, hover: { y: 3 } }
                        : { rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 } }
                    }
                    transition={{
                      duration: duration.standard,
                      ease: ease.editorial,
                    }}
                  >
                    {download ? (
                      <ArrowDown size={18} strokeWidth={1.5} />
                    ) : (
                      <ArrowUpRight size={18} strokeWidth={1.5} />
                    )}
                  </motion.span>
                  <motion.span
                    className="contact-link-line"
                    aria-hidden="true"
                    variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                    transition={{ duration: 0.6, ease: ease.editorial }}
                  />
                  {external && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </motion.a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
