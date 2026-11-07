/**
 * Custom figure: the terms of a sequence a_n plotted as dots (n, a_n).
 *
 * Usage in a theorem file:
 *   scene:
 *     type: custom
 *     component: SequenceDots
 *     props: { term: "(-1)**n", count: 30, view: { x: [0, 31], y: [-1.5, 1.5] } }
 *
 * Also an example of how to write your own custom figure: take props,
 * draw inside <PlotFrame>, and register the component in ../registry.ts.
 */
import { compile } from '../../lib/expr';
import { makeScales, type View } from '../plot/geometry';
import { PlotFrame } from '../plot/PlotFrame';

interface Props {
  /** Expression in n (written as x internally), e.g. "1/n" or "(-1)**n". */
  term: string;
  count?: number;
  view: View;
}

export function SequenceDots({ term, count = 25, view }: Props) {
  const scales = makeScales(view);
  const a = compile(term.replace(/\bn\b/g, 'x'));
  const terms = Array.from({ length: count }, (_, i) => ({ n: i + 1, y: a(i + 1) }));

  return (
    <PlotFrame scales={scales} ariaLabel={`Terms of the sequence ${term}`}>
      {terms.map(({ n, y }) =>
        Number.isFinite(y) ? (
          <circle
            key={n}
            className="plot__seq-dot"
            cx={scales.sx(n)}
            cy={scales.sy(y)}
            r={4}
            style={{ animationDelay: `${n * 18}ms` }}
          />
        ) : null,
      )}
    </PlotFrame>
  );
}
