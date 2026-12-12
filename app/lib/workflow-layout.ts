// Three node layouts for the workflow visual — one per stage.
// Discover: scattered signals. Architect: an ordered grid. Build & Evolve: a closed loop.
// Nodes are ordered as a serpentine path so consecutive edges read as structure.

export const NODE_COUNT = 18;
export const VIEW = 400;

type Pt = { x: number; y: number };

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seeded(7);
const scatter: Pt[] = Array.from({ length: NODE_COUNT }, () => ({
  x: 46 + rand() * 308,
  y: 46 + rand() * 308,
}));

const grid: Pt[] = Array.from({ length: NODE_COUNT }, (_, i) => {
  const row = Math.floor(i / 6);
  const col = row % 2 === 0 ? i % 6 : 5 - (i % 6);
  return { x: 60 + col * 56, y: 130 + row * 70 };
});

const loop: Pt[] = Array.from({ length: NODE_COUNT }, (_, i) => {
  const a = (i / NODE_COUNT) * Math.PI * 2 - Math.PI / 2;
  return { x: 200 + Math.cos(a) * 138, y: 200 + Math.sin(a) * 138 };
});

export const layouts = [scatter, grid, loop];
export const edgeOpacity = [0, 0.32, 0.55];
export const round = (n: number) => Math.round(n * 100) / 100;
