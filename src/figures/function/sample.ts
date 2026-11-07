/**
 * Sample a function piece into SVG path data, breaking the path wherever the
 * function is undefined or jumps, and clamping values far outside the view
 * so that curves like 1/x simply run off the top of the frame.
 */
import { compile } from '../../lib/expr';
import type { Piece } from '../../content/schema';
import { HEIGHT, type Scales } from '../plot/geometry';

export interface SampledPiece {
  d: string;
  /** Endpoint dots in svg coordinates (only those that land inside the view). */
  ends: { px: number; py: number; open: boolean }[];
}

/** Value at (or, if undefined there, just inside) an endpoint. */
function valueNear(f: (x: number) => number, x: number, inward: number): number {
  const y = f(x);
  return Number.isFinite(y) ? y : f(x + inward * 1e-9);
}

export function samplePiece(piece: Piece, scales: Scales): SampledPiece {
  const f = compile(piece.f);
  const { sx, sy, view } = scales;
  const h = view.y[1] - view.y[0];
  const lo = view.y[0] - 2 * h;
  const hi = view.y[1] + 2 * h;
  const n = piece.samples;

  let d = '';
  let penDown = false;
  let prevPy = 0;
  for (let i = 0; i <= n; i++) {
    const x = piece.from + ((piece.to - piece.from) * i) / n;
    const y = f(x);
    if (!Number.isFinite(y)) {
      penDown = false;
      continue;
    }
    const px = sx(x);
    const py = sy(Math.min(hi, Math.max(lo, y)));
    // A jump of more than 40% of the frame between neighbours is a discontinuity.
    const jump = penDown && Math.abs(py - prevPy) > HEIGHT * 0.4;
    d += `${penDown && !jump ? 'L' : 'M'}${px.toFixed(2)},${py.toFixed(2)}`;
    penDown = true;
    prevPy = py;
  }

  const ends: SampledPiece['ends'] = [];
  if (piece.endpoints) {
    const candidates = [
      { x: piece.from, open: piece.open[0], inward: 1 },
      { x: piece.to, open: piece.open[1], inward: -1 },
    ];
    for (const c of candidates) {
      const y = valueNear(f, c.x, c.inward);
      if (Number.isFinite(y) && y >= view.y[0] && y <= view.y[1]) {
        ends.push({ px: sx(c.x), py: sy(y), open: c.open });
      }
    }
  }

  return { d, ends };
}
