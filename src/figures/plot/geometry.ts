/**
 * Coordinate math shared by every 2D figure: world (math) coordinates →
 * SVG pixel coordinates, and "nice" tick positions for the axes.
 */
export const WIDTH = 640;
export const HEIGHT = 400;
export const PAD = 28;

export interface View {
  x: readonly [number, number];
  y: readonly [number, number];
}

export interface Scales {
  view: View;
  /** world x → svg x */
  sx: (x: number) => number;
  /** world y → svg y */
  sy: (y: number) => number;
  /** svg coordinates → percentages of the frame, for HTML label overlays */
  pct: (px: number, py: number) => { left: string; top: string };
}

export function makeScales(view: View): Scales {
  const [x0, x1] = view.x;
  const [y0, y1] = view.y;
  const sx = (x: number) => PAD + ((x - x0) / (x1 - x0)) * (WIDTH - 2 * PAD);
  const sy = (y: number) => HEIGHT - PAD - ((y - y0) / (y1 - y0)) * (HEIGHT - 2 * PAD);
  const pct = (px: number, py: number) => ({
    left: `${(px / WIDTH) * 100}%`,
    top: `${(py / HEIGHT) * 100}%`,
  });
  return { view, sx, sy, pct };
}

/** Tick values for the range [lo, hi], aiming for about `target` ticks. */
export function niceTicks(lo: number, hi: number, target = 6): number[] {
  const span = hi - lo;
  const raw = span / target;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag;
  const ticks: number[] = [];
  for (let t = Math.ceil(lo / step) * step; t <= hi + 1e-9; t += step) {
    ticks.push(Math.round(t / step) * step);
  }
  return ticks;
}

export function formatTick(t: number): string {
  if (Math.abs(t) < 1e-9) return '0';
  return Number(t.toFixed(3)).toString();
}
