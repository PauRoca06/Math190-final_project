/**
 * Draws a `type: function` scene: one or more function pieces plus marks
 * (points, reference lines, highlighted intervals on the x-axis).
 */
import { compile } from '../../lib/expr';
import type { FunctionScene as Scene, Mark } from '../../content/schema';
import { makeScales, PAD, WIDTH, type Scales } from '../plot/geometry';
import { PlotFrame, toneColor, type PlotLabel } from '../plot/PlotFrame';
import { samplePiece } from './sample';

export function FunctionScene({ scene }: { scene: Scene }) {
  const scales = makeScales(scene.view);
  const sampled = scene.pieces.map((p) => samplePiece(p, scales));
  const labels: PlotLabel[] = [];
  // Called as plain functions (not components) so labels are collected before PlotFrame renders.
  const marks = scene.marks.map((m, i) => <g key={i}>{renderMark({ mark: m, scene, scales, labels })}</g>);

  return (
    <PlotFrame scales={scales} labels={labels}>
      {/* reference lines and intervals go under the curve */}
      <g>{marks.filter((_, i) => scene.marks[i].kind !== 'point')}</g>

      {sampled.map((s, i) => (
        <path key={`c${i}`} className="plot__curve" d={s.d} pathLength={1} />
      ))}
      {sampled.flatMap((s, i) =>
        s.ends.map((e, j) => (
          <circle
            key={`e${i}-${j}`}
            className={`plot__dot ${e.open ? 'plot__dot--open' : ''}`}
            cx={e.px}
            cy={e.py}
            r={4.5}
            style={{ stroke: 'var(--curve)', fill: e.open ? 'var(--paper)' : 'var(--curve)' }}
          />
        )),
      )}

      <g>{marks.filter((_, i) => scene.marks[i].kind === 'point')}</g>
    </PlotFrame>
  );
}

interface MarkProps {
  mark: Mark;
  scene: Scene;
  scales: Scales;
  /** Marks push their labels here; PlotFrame renders them as HTML. */
  labels: PlotLabel[];
}

function renderMark({ mark, scene, scales, labels }: MarkProps) {
  const { sx, sy, view } = scales;
  const color = toneColor(mark.tone);
  const axisY = sy(Math.min(Math.max(0, view.y[0]), view.y[1]));

  switch (mark.kind) {
    case 'point': {
      const y = mark.y ?? evaluateAt(scene, mark.x);
      if (!Number.isFinite(y)) return null;
      const px = sx(mark.x);
      const py = sy(y);
      if (mark.label) labels.push({ px, py, text: mark.label, tone: color, place: 'above-right' });
      return (
        <circle
          className="plot__mark-point"
          cx={px}
          cy={py}
          r={6}
          style={{ stroke: color, fill: mark.open ? 'var(--paper)' : color }}
        />
      );
    }
    case 'hline': {
      const py = sy(mark.y);
      if (mark.label) labels.push({ px: WIDTH - PAD, py, text: mark.label, tone: color, place: 'above-left' });
      return <line className="plot__ref" x1={PAD} x2={WIDTH - PAD} y1={py} y2={py} style={{ stroke: color }} />;
    }
    case 'vline': {
      const px = sx(mark.x);
      if (mark.label) labels.push({ px, py: PAD, text: mark.label, tone: color, place: 'right' });
      return <line className="plot__ref" x1={px} x2={px} y1={PAD} y2={scales.sy(view.y[0])} style={{ stroke: color }} />;
    }
    case 'segment': {
      const [x1, y1] = [sx(mark.from[0]), sy(mark.from[1])];
      const [x2, y2] = [sx(mark.to[0]), sy(mark.to[1])];
      if (mark.label) labels.push({ px: (x1 + x2) / 2, py: (y1 + y2) / 2, text: mark.label, tone: color, place: mark.place });
      return (
        <line
          className={mark.dashed ? 'plot__ref' : 'plot__segment'}
          x1={x1}
          x2={x2}
          y1={y1}
          y2={y2}
          style={{ stroke: color }}
        />
      );
    }
    case 'note': {
      labels.push({ px: sx(mark.x), py: sy(mark.y), text: mark.text, tone: color, place: mark.place });
      return null;
    }
    case 'interval': {
      const a = sx(mark.from);
      const b = sx(mark.to);
      if (mark.label) labels.push({ px: (a + b) / 2, py: axisY, text: mark.label, tone: color, place: 'below' });
      return (
        <g className="plot__interval" style={{ color }}>
          <line x1={a} x2={b} y1={axisY} y2={axisY} />
          <circle cx={a} cy={axisY} r={5} className={mark.open[0] ? 'is-open' : ''} />
          <circle cx={b} cy={axisY} r={5} className={mark.open[1] ? 'is-open' : ''} />
        </g>
      );
    }
  }
}

/** f(x) using whichever piece contains x. */
function evaluateAt(scene: Scene, x: number): number {
  const piece = scene.pieces.find((p) => x >= p.from && x <= p.to);
  return piece ? compile(piece.f)(x) : NaN;
}
