/*
 * "sukumar patra." — the brand wordmark, set from the shared lettering
 * (lib/lettering.ts) with slightly more open tracking for small sizes. The full
 * stop is a solid accent circle.
 */
import { glyphs } from './lettering';

const TRACK = 5.2; // space between glyph boxes
const WORD_GAP = 12;

export function buildWordmark(text = 'sukumar patra') {
  let x = 2;
  const out: { char: string; d: string; x: number }[] = [];
  for (const ch of text) {
    if (ch === ' ') {
      x += WORD_GAP;
      continue;
    }
    const g = glyphs[ch];
    out.push({ char: ch, d: g.d(x), x });
    x += g.w + TRACK;
  }
  const dot = { cx: x + 2.6, cy: 35.6, r: 3.6 };
  return { glyphs: out, dot, width: Math.ceil(dot.cx + dot.r + 3), height: 54 };
}
