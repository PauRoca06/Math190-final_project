/**
 * The picture plus the explanation next to it. Four situations:
 *
 *   1. nothing dropped        → the "everything works" example
 *   2. dropped, not revealed  → predict first: think before you look
 *   3. dropped, revealed      → the counterexample and what fails
 *   4. dropped, not needed    → why the theorem survives anyway
 */
import { useState } from 'react';
import type { Hypothesis, Theorem } from '../../content/schema';
import { FigureView } from '../../figures/FigureView';
import { Rich } from './Rich';

interface Props {
  theorem: Theorem;
  dropped: Hypothesis | null;
  revealed: boolean;
  brokenSteps: number[];
  onReveal: () => void;
  onRestore: () => void;
}

export function Stage({ theorem, dropped, revealed, brokenSteps, onReveal, onRestore }: Props) {
  const cx = dropped?.counterexample;
  const showCounterexample = dropped && cx && revealed;
  const figure = showCounterexample && cx.figure ? cx.figure : theorem.example;
  const predicting = Boolean(dropped && cx && !revealed);

  return (
    <div className="stage">
      <div className="stage__figure" data-dimmed={predicting || undefined}>
        {figure ? (
          <FigureView figure={figure} animKey={showCounterexample ? `cx-${dropped.id}` : 'example'} />
        ) : (
          <EmptyFigure />
        )}
      </div>

      <div className="stage__notes" aria-live="polite">
        {!dropped && <AllHold theorem={theorem} />}
        {dropped && predicting && <Predict key={dropped.id} hypothesis={dropped} onReveal={onReveal} />}
        {dropped && showCounterexample && <Counterexample hypothesis={dropped} brokenSteps={brokenSteps} />}
        {dropped && dropped.stillHolds && <StillHolds hypothesis={dropped} />}
        {dropped && !cx && !dropped.stillHolds && <NotWrittenYet hypothesis={dropped} />}
        {dropped && (
          <button type="button" className="btn btn--ghost" onClick={onRestore}>
            ↺ Restore every hypothesis
          </button>
        )}
      </div>
    </div>
  );
}

function AllHold({ theorem }: { theorem: Theorem }) {
  return (
    <div className="note">
      <p className="note__kicker note__kicker--ok">Every hypothesis holds</p>
      <p>
        So the theorem guarantees the conclusion. Now click a coloured hypothesis in the statement to <strong>drop it</strong>{' '}
        and see whether the theorem survives.
      </p>
      <dl className="note__legend">
        {theorem.hypotheses.map((h) => (
          <div key={h.id}>
            <dt>
              <Rich text={h.label} />
            </dt>
            {h.meaning && (
              <dd>
                <Rich text={h.meaning} />
              </dd>
            )}
          </div>
        ))}
      </dl>
    </div>
  );
}

function Predict({ hypothesis, onReveal }: { hypothesis: Hypothesis; onReveal: () => void }) {
  const [hint, setHint] = useState(false);
  const cx = hypothesis.counterexample!;
  return (
    <div className="note">
      <p className="note__kicker">Predict before you look</p>
      <p>
        You dropped <Rich className="note__hyp" text={hypothesis.label} />. Every other hypothesis still holds. Can you build
        an example where the conclusion fails?
      </p>
      {hint && cx.hint && (
        <p className="note__hint">
          <Rich text={cx.hint} />
        </p>
      )}
      <div className="note__actions">
        <button type="button" className="btn btn--primary" onClick={onReveal}>
          Show the counterexample
        </button>
        {cx.hint && !hint && (
          <button type="button" className="btn btn--ghost" onClick={() => setHint(true)}>
            I need a hint
          </button>
        )}
      </div>
    </div>
  );
}

function Counterexample({ hypothesis, brokenSteps }: { hypothesis: Hypothesis; brokenSteps: number[] }) {
  const cx = hypothesis.counterexample!;
  return (
    <div className="note note--reveal">
      <p className="note__kicker note__kicker--fail">The theorem breaks</p>
      <h3 className="note__title">
        <Rich text={cx.title} />
      </h3>
      <Rich block text={cx.construction} />
      <p className="note__label">What fails</p>
      <Rich block text={cx.fails} />
      {brokenSteps.length > 0 && (
        <p className="note__steps">
          In the proof below, {brokenSteps.length === 1 ? 'step' : 'steps'}{' '}
          {brokenSteps.map((n, i) => (
            <span key={n}>
              {i > 0 && ', '}
              <a href={`#step-${n}`}>{n}</a>
            </span>
          ))}{' '}
          {brokenSteps.length === 1 ? 'is' : 'are'} where this hypothesis was needed.
        </p>
      )}
    </div>
  );
}

function StillHolds({ hypothesis }: { hypothesis: Hypothesis }) {
  return (
    <div className="note">
      <p className="note__kicker note__kicker--ok">Still true!</p>
      <Rich block text={hypothesis.stillHolds!} />
    </div>
  );
}

function NotWrittenYet({ hypothesis }: { hypothesis: Hypothesis }) {
  return (
    <div className="note note--todo">
      <p className="note__kicker">Counterexample coming soon</p>
      <p>
        The counterexample for dropping <Rich text={hypothesis.label} /> hasn’t been written yet.
      </p>
    </div>
  );
}

function EmptyFigure() {
  return <div className="figure figure--empty">Figure coming soon</div>;
}
