'use client';

import { useEffect } from 'react';

export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    const animations = new Set<number>();
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      reveal.unobserve(entry.target);
      entry.target.querySelectorAll<HTMLElement>('[data-count]').forEach(el => {
        const end = Number(el.dataset.count);
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / 1300, 1);
          const value = end * (1 - (1 - progress) ** 3);
          el.textContent = Number.isInteger(end) ? Math.round(value).toString() : value.toFixed(1);
          if (progress < 1) { const id = requestAnimationFrame(time => { animations.delete(id); tick(time); }); animations.add(id); }
        };
        tick(start);
      });
    }), { threshold: 0.12 });
    document.querySelectorAll<HTMLElement>('.reveal').forEach(el => {
      el.classList.add('will-reveal');
      reveal.observe(el);
    });
    let frame = 0;
    const progressBar = document.querySelector<HTMLElement>('.scroll-progress');
    const star = document.querySelector<HTMLElement>('.hero-star');
    const updateScroll = () => {
      frame = 0;
      const total = document.documentElement.scrollHeight - innerHeight;
      if (progressBar) progressBar.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
      if (star) star.style.transform = `rotate(${scrollY * .055}deg)`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateScroll); };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();
    const portrait = document.querySelector<HTMLElement>('.portrait-panel');
    const coordinates = document.querySelector<HTMLElement>('.scan-coordinates');
    const move = (event: PointerEvent) => {
      if (!portrait || event.pointerType === 'touch') return;
      const rect = portrait.getBoundingClientRect();
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      portrait.style.setProperty('--scan-y', `${y}px`);
      portrait.style.setProperty('--scan-x', `${x}px`);
      portrait.classList.add('is-scanning');
      if (coordinates) coordinates.textContent = `X: ${Math.round(x).toString().padStart(3, '0')} / Y: ${Math.round(y).toString().padStart(3, '0')}`;
    };
    const leave = () => portrait?.classList.remove('is-scanning');
    portrait?.addEventListener('pointermove', move);
    portrait?.addEventListener('pointerleave', leave);
    return () => {
      reveal.disconnect();
      animations.forEach(cancelAnimationFrame);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      portrait?.removeEventListener('pointermove', move);
      portrait?.removeEventListener('pointerleave', leave);
      document.querySelectorAll('.will-reveal').forEach(el => el.classList.remove('will-reveal'));
    };
  }, []);
  return null;
}
