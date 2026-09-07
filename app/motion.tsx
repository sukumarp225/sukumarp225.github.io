'use client';

import { useEffect } from 'react';

export default function Motion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const start = () => {
      if (preference.matches) return () => {};
      const animations = new Set<number>();
      const frame = (callback: FrameRequestCallback) => {
        const id = requestAnimationFrame(time => { animations.delete(id); callback(time); });
        animations.add(id);
        return id;
      };
      const glyphs = '▚▞#%01234567/[]+·';
      const originalText = new Map<HTMLElement, string>();
      const decode = (el: HTMLElement) => {
        const text = el.textContent ?? '';
        if (!text) return;
        originalText.set(el, text);
        el.classList.add('is-decoding');
        const startTime = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / 620, 1);
          const settled = Math.round(text.length * progress);
          let out = text.slice(0, settled);
          for (let i = settled; i < text.length; i++) out += text[i] === ' ' ? ' ' : glyphs[Math.random() * glyphs.length | 0];
          el.textContent = out;
          if (progress < 1) frame(tick);
          else { el.textContent = text; el.classList.remove('is-decoding'); originalText.delete(el); }
        };
        tick(startTime);
      };
      const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
        if (entry.target.matches('.section-heading, .contact-top')) entry.target.querySelectorAll<HTMLElement>(':scope > .mono').forEach(decode);
        entry.target.querySelectorAll<HTMLElement>('[data-count]').forEach(el => {
          const end = Number(el.dataset.count);
          const startTime = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / 1500, 1);
            const value = end * (1 - (1 - progress) ** 3);
            el.textContent = Number.isInteger(end) ? Math.round(value).toString() : value.toFixed(1);
            if (progress < 1) frame(tick);
          };
          tick(startTime);
        });
      }), { threshold: 0.1 });
      const revealElements = document.querySelectorAll<HTMLElement>('.reveal');
      revealElements.forEach(el => { el.classList.add('will-reveal'); reveal.observe(el); });

      const progressBar = document.querySelector<HTMLElement>('.scroll-progress');
      const star = document.querySelector<HTMLElement>('.hero-star');
      const portrait = document.querySelector<HTMLElement>('.portrait-panel');
      const coordinates = document.querySelector<HTMLElement>('.scan-coordinates');
      const statement = document.querySelector<HTMLElement>('.statement');
      const nav = document.querySelector<HTMLElement>('.navigation');
      const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.navigation nav a'));
      const spySections = navLinks.map(link => document.querySelector<HTMLElement>(link.getAttribute('href') || 'x'));
      let scrollFrame = 0;
      const updateScroll = () => {
        scrollFrame = 0;
        const total = document.documentElement.scrollHeight - innerHeight;
        if (progressBar) progressBar.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
        if (star) star.style.transform = `rotate(${scrollY * .09}deg)`;
        nav?.classList.toggle('is-scrolled', scrollY > 40);
        let active = -1;
        spySections.forEach((section, i) => { if (section && section.getBoundingClientRect().top <= 140) active = i; });
        navLinks.forEach((link, i) => link.classList.toggle('is-active', i === active));
        if (portrait) {
          const rect = portrait.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < innerHeight) {
            portrait.style.setProperty('--portrait-drift', `${Math.max(-14, Math.min(14, (innerHeight * .5 - rect.top) * .035))}px`);
          }
        }
        if (statement) {
          const rect = statement.getBoundingClientRect();
          const amount = Math.max(0, Math.min(1, (innerHeight * .85 - rect.top) / (innerHeight * .45 + rect.height * .4)));
          statement.style.setProperty('--read-progress', `${amount * 100}%`);
        }
      };
      const onScroll = () => { if (!scrollFrame) scrollFrame = frame(updateScroll); };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      document.documentElement.classList.add('motion-enabled');
      updateScroll();

      const pointerCleanups: (() => void)[] = [];
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
      document.querySelectorAll<HTMLElement>('.portrait-panel, .venture-visual, .button, .contact-arrow').forEach(el => {
        let pending = 0;
        let clientX = 0, clientY = 0;
        const isPortrait = el.classList.contains('portrait-panel');
        const isCard = el.classList.contains('venture-visual');
        const update = () => {
          pending = 0;
          const rect = el.getBoundingClientRect();
          const x = clientX - rect.left, y = clientY - rect.top;
          const nx = x / rect.width - .5, ny = y / rect.height - .5;
          if (isPortrait) {
            el.style.setProperty('--scan-y', `${y}px`);
            el.style.setProperty('--scan-x', `${x}px`);
            el.classList.add('is-scanning');
            if (coordinates) coordinates.textContent = `X: ${Math.round(x).toString().padStart(3, '0')} / Y: ${Math.round(y).toString().padStart(3, '0')}`;
          } else if (isCard) {
            el.style.setProperty('--tilt-x', `${-ny * 7}deg`);
            el.style.setProperty('--tilt-y', `${nx * 7}deg`);
            el.style.setProperty('--light-x', `${x}px`);
            el.style.setProperty('--light-y', `${y}px`);
          } else {
            el.style.setProperty('--magnet-x', `${nx * 10}px`);
            el.style.setProperty('--magnet-y', `${ny * 10}px`);
          }
        };
        const move = (event: PointerEvent) => {
          if (!finePointer.matches || event.pointerType === 'touch') return;
          clientX = event.clientX; clientY = event.clientY;
          if (!pending) pending = frame(update);
        };
        const leave = () => {
          if (pending) { cancelAnimationFrame(pending); animations.delete(pending); pending = 0; }
          el.classList.remove('is-scanning');
          ['--tilt-x','--tilt-y','--magnet-x','--magnet-y','--light-x','--light-y'].forEach(key => el.style.removeProperty(key));
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        pointerCleanups.push(() => { leave(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
      });
      return () => {
        reveal.disconnect();
        animations.forEach(cancelAnimationFrame);
        pointerCleanups.forEach(cleanup => cleanup());
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        revealElements.forEach(el => el.classList.remove('will-reveal', 'is-visible'));
        document.querySelectorAll<HTMLElement>('[data-count]').forEach(el => { el.textContent = el.dataset.count ?? ''; });
        originalText.forEach((text, el) => { el.textContent = text; el.classList.remove('is-decoding'); });
        originalText.clear();
        navLinks.forEach(link => link.classList.remove('is-active'));
        document.documentElement.classList.remove('motion-enabled');
        star?.style.removeProperty('transform');
        portrait?.style.removeProperty('--portrait-drift');
        nav?.classList.remove('is-scrolled');
      };
    };
    let stop = start();
    const change = () => { stop(); stop = start(); };
    preference.addEventListener('change', change);
    return () => { stop(); preference.removeEventListener('change', change); };
  }, []);
  return null;
}
