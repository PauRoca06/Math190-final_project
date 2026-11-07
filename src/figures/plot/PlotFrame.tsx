/**
 * The frame every 2D figure is drawn in: responsive SVG, light grid, axes,
 * and an HTML overlay for labels (so labels can contain KaTeX math).
 *
 * Children are SVG elements drawn in pixel coordinates via `scales`.
 */
import type { ReactNode } from 'react';
import { renderRich } from '../../lib/rich';
import { HEIGHT, PAD, WIDTH, formatTick, niceTicks, type Scales } from './geometry';

export interface PlotLabel {
  /** svg pixel coordinates of the anchor */
  px: number;
  py: number;
  text: string;
  tone?: string;
  /** where the label sits relative to its anchor */
  place?: 'above' | 'below' | 'right' | 'left' | 'above-right' | 'above-left';
}

interface Props {
  scales: Scales;
  labels?: PlotLabel[];
  children: ReactNode;
  ariaLabel?: string;
}

export function PlotFrame({ scales, labels = [], children, ariaLabel }: Props) {
  const { view, sx, sy } = scales;
  const xTicks = niceTicks(view.x[0], view.x[1]);
  const yTicks = niceTicks(view.y[0], view.y[1], 5);

  // Axes sit at 0 when 0 is visible, otherwise at the edge of the frame.
  const axisY = sy(Math.min(Math.max(0, view.y[0]), view.y[1]));
  const axisX = sx(Math.min(Math.max(0, view.x[0]), view.x[1]));

  return (
    <div className="plot">
      <svg
        className="plot__svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={ariaLabel}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <clipPath id="plot-clip">
            <rect x={PAD} y={PAD - 8} width={WIDTH - 2 * PAD} height={HEIGHT - 2 * PAD + 16} />
          </clipPath>
        </defs>

        <g className="plot__grid">
          {xTicks.map((t) => (
            <line key={`gx${t}`} x1={sx(t)} x2={sx(t)} y1={PAD} y2={HEIGHT - PAD} />
          ))}
          {yTicks.map((t) => (
            <line key={`gy${t}`} y1={sy(t)} y2={sy(t)} x1={PAD} x2={WIDTH - PAD} />
          ))}
        </g>

        <g className="plot__axes">
          <line x1={PAD} x2={WIDTH - PAD} y1={axisY} y2={axisY} />
          <line y1={PAD} y2={HEIGHT - PAD} x1={axisX} x2={axisX} />
          {xTicks.map((t) =>
            Math.abs(t) < 1e-9 ? null : (
              <text key={`tx${t}`} x={sx(t)} y={axisY + 16} textAnchor="middle">
                {formatTick(t)}
              </text>
            ),
          )}
          {yTicks.map((t) =>
            Math.abs(t) < 1e-9 ? null : (
              <text key={`ty${t}`} x={axisX - 7} y={sy(t) + 4} textAnchor="end">
                {formatTick(t)}
              </text>
            ),
          )}
        </g>

        <g clipPath="url(#plot-clip)">{children}</g>
      </svg>

      {labels.map((l, i) => (
        <div
          key={i}
          className={`plot__label plot__label--${l.place ?? 'above-right'}`}
          style={{ ...scales.pct(l.px, l.py), color: l.tone }}
          dangerouslySetInnerHTML={{ __html: renderRich(l.text) }}
        />
      ))}
    </div>
  );
}

/** CSS colour for a mark tone. `accent` follows the active hypothesis colour. */
export function toneColor(tone: 'ok' | 'fail' | 'muted' | 'accent' = 'accent'): string {
  return {
    ok: 'var(--ok)',
    fail: 'var(--fail)',
    muted: 'var(--ink-3)',
    accent: 'var(--accent)',
  }[tone];
}
