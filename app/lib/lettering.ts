/*
 * Custom monoline lettering — the Sukumar Patra type identity.
 *
 * One construction for every glyph: stroke centrelines on a 54-unit canvas,
 * baseline 38, x-height 18 (20 units tall), ascender/cap 4–6, descender 50–51.
 * Bowls are true circles (r 10) centred on y 28; arches are semicircles; joins
 * and caps are round. Dots (i, ., ,) are zero-length strokes, so they are
 * perfect circles at exactly the stroke weight.
 *
 * Used by the wordmark and the hero headline. Body copy never uses it.
 */

export type GlyphDef = { w: number; d: (x: number) => string };

const C = (x: number) => (n: number) => x + n; // shift helper

export const glyphs: Record<string, GlyphDef> = {
  a: {
    w: 24,
    d: (x) =>
      `M${x + 22} 28A10 10 0 1 1 ${x + 2} 28A10 10 0 1 1 ${x + 22} 28M${x + 22} 18V38`,
  },
  b: {
    w: 24,
    d: (x) =>
      `M${x + 2} 4V38M${x + 22} 28A10 10 0 1 1 ${x + 2} 28A10 10 0 1 1 ${x + 22} 28`,
  },
  c: { w: 21, d: (x) => `M${x + 19.07} 20.93A10 10 0 1 0 ${x + 19.07} 35.07` },
  d: {
    w: 24,
    d: (x) =>
      `M${x + 22} 4V38M${x + 22} 28A10 10 0 1 1 ${x + 2} 28A10 10 0 1 1 ${x + 22} 28`,
  },
  e: {
    w: 24,
    d: (x) => `M${x + 2} 28H${x + 22}A10 10 0 1 0 ${x + 19.07} 35.07`,
  },
  f: {
    w: 14,
    d: (x) => {
      const s = C(x);
      return `M${s(13)} 6.6C${s(11.6)} 5 ${s(10)} 4 ${s(8)} 4C${s(5.2)} 4 ${s(4)} 5.8 ${s(4)} 9V38M${s(0.5)} 18H${s(12)}`;
    },
  },
  g: {
    w: 24,
    d: (x) => {
      const s = C(x);
      return `M${s(22)} 28A10 10 0 1 1 ${s(2)} 28A10 10 0 1 1 ${s(22)} 28M${s(22)} 18V44C${s(22)} 48.6 ${s(18.4)} 51 ${s(12.4)} 51C${s(8.4)} 51 ${s(4.8)} 49.6 ${s(3)} 47.2`;
    },
  },
  h: {
    w: 24,
    d: (x) => `M${x + 2} 4V38M${x + 2} 28A10 10 0 0 1 ${x + 22} 28V38`,
  },
  i: { w: 6, d: (x) => `M${x + 3} 18V38M${x + 3} 9.4V9.41` },
  k: {
    w: 19,
    d: (x) =>
      `M${x + 2} 4V38M${x + 2} 31L${x + 16} 18M${x + 7.6} 26L${x + 17} 38`,
  },
  l: {
    w: 9,
    d: (x) => `M${x + 3} 4V32.6C${x + 3} 36.2 ${x + 4.6} 38 ${x + 7.6} 38`,
  },
  m: {
    w: 40,
    d: (x) =>
      `M${x + 2} 18V38M${x + 2} 28A9 9 0 0 1 ${x + 20} 28V38M${x + 20} 28A9 9 0 0 1 ${x + 38} 28V38`,
  },
  n: {
    w: 24,
    d: (x) => `M${x + 2} 18V38M${x + 2} 28A10 10 0 0 1 ${x + 22} 28V38`,
  },
  o: {
    w: 24,
    d: (x) => `M${x + 22} 28A10 10 0 1 1 ${x + 2} 28A10 10 0 1 1 ${x + 22} 28`,
  },
  p: {
    w: 24,
    d: (x) =>
      `M${x + 2} 18V50M${x + 22} 28A10 10 0 1 1 ${x + 2} 28A10 10 0 1 1 ${x + 22} 28`,
  },
  r: {
    w: 15,
    d: (x) =>
      `M${x + 2} 18V38M${x + 2} 30C${x + 2} 22.4 ${x + 6.4} 18 ${x + 12.6} 18`,
  },
  s: {
    w: 17,
    d: (x) => {
      const s = C(x);
      return `M${s(15)} 21.2C${s(13.6)} 19.1 ${s(11.2)} 18 ${s(8.4)} 18C${s(4.4)} 18 ${s(2)} 20.1 ${s(2)} 22.9C${s(2)} 26 ${s(4.8)} 27 ${s(8.4)} 27.9C${s(12.2)} 28.9 ${s(15.2)} 30 ${s(15.2)} 33.3C${s(15.2)} 36.3 ${s(12.4)} 38 ${s(8.6)} 38C${s(5.4)} 38 ${s(2.8)} 36.8 ${s(1.4)} 34.6`;
    },
  },
  t: {
    w: 15,
    d: (x) =>
      `M${x + 5} 8V31.5C${x + 5} 35.8 ${x + 7.2} 38 ${x + 11.4} 38H${x + 13}M${x + 1} 18H${x + 12.5}`,
  },
  u: {
    w: 24,
    d: (x) => `M${x + 2} 18V28A10 10 0 0 0 ${x + 22} 28M${x + 22} 18V38`,
  },
  v: { w: 20, d: (x) => `M${x + 2} 18L${x + 10} 38L${x + 18} 18` },
  w: {
    w: 31,
    d: (x) =>
      `M${x + 2} 18L${x + 9} 38L${x + 15.5} 22L${x + 22} 38L${x + 29} 18`,
  },
  x: { w: 20, d: (x) => `M${x + 2} 18L${x + 18} 38M${x + 18} 18L${x + 2} 38` },
  y: {
    w: 22,
    d: (x) => {
      const s = C(x);
      return `M${s(2)} 18V27A9 9 0 0 0 ${s(20)} 27M${s(20)} 18V43C${s(20)} 48.2 ${s(16.6)} 51 ${s(11.2)} 51C${s(7.2)} 51 ${s(4.2)} 49.6 ${s(2.4)} 47.2`;
    },
  },
  I: { w: 6, d: (x) => `M${x + 3} 6V38` },
  ',': {
    w: 7,
    d: (x) =>
      `M${x + 3.4} 38V38.01M${x + 3.4} 38C${x + 3.4} 40.4 ${x + 2.6} 42.4 ${x + 1.2} 44`,
  },
  '.': { w: 7, d: (x) => `M${x + 3.4} 38V38.01` },
};

export const CANVAS = { top: 2, height: 51 }; // trimmed vertical extent, units

export type SetWord = {
  paths: { d: string; accent?: boolean }[];
  width: number;
};

/** Sets one word (no spaces) left to right with uniform tracking. */
export function setWord(
  word: string,
  track = 4.6,
  accentFinalStop = false,
): SetWord {
  let x = 0;
  const paths: SetWord['paths'] = [];
  Array.from(word).forEach((ch, i, arr) => {
    const g = glyphs[ch] ?? glyphs[ch.toLowerCase()];
    if (!g) return;
    const isFinalStop = accentFinalStop && ch === '.' && i === arr.length - 1;
    paths.push({ d: g.d(x), accent: isFinalStop });
    x += g.w + (i < arr.length - 1 ? track : 0);
  });
  return { paths, width: x };
}
