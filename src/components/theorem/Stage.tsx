/**
 * The picture plus the explanation next to it.
 *
 *   nothing dropped        → the "everything works" example and the hypothesis list
 *   dropped, not revealed  → predict first: think before you look
 *   dropped, revealed      → the counterexample and what fails
 *   dropped, not needed    → why the theorem survives anyway
 *
 * A theorem with no figures yet (statement and proof written, counterexamples
 * still to come) drops the figure column rather than showing an empty frame.
 */
import { useState, type CSSProperties } from 'react';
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
  const showCounterexample = Boolean(dropped && cx && revealed);
  const figure = showCounterexample && cx?.figure ? cx.figure : theorem.example;
  const predicting = Boolean(dropped && !dropped.stillHolds && !revealed);

  // Is there any figure anywhere on this page?
  const hasFigures = Boolean(theorem.example) || theorem.hypotheses.some((h) => h.counterexample?.figure);

  return (
    <div className="stage graph-paper" data-figureless={!hasFigures || undefined}>
      {hasFigures && (
        <div className="stage__figure" data-dimmed={predicting || undefined}>
          {figure ? (
            <FigureView figure={figure} animKey={showCounterexample ? `cx-${dropped!.id}` : 'example'} />
          ) : (
            <div className="figure figure--empty">No figure for this one yet</div>
          )}
        </div>
      )}

      <div className="stage__notes" aria-live="polite">
        {!dropped && <AllHold theorem={theorem} />}
        {dropped && dropped.stillHolds && <StillHolds hypothesis={dropped} />}
        {dropped && predicting && <Predict key={dropped.id} hypothesis={dropped} onReveal={onReveal} />}
        {dropped && revealed && cx && <Counterexample hypothesis={dropped} brokenSteps={brokenSteps} />}
        {dropped && revealed && !cx && !dropped.stillHolds && <NotWrittenYet hypothesis={dropped} />}
        {dropped && (
          <button type="button" className="btn btn--ghost" onClick={onRestore}>
            ↺ Put every hypothesis back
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
        So the theorem guarantees the conclusion. Now <strong>take one away</strong> in the statement above, and see
        whether the theorem survives without it.
      </p>
      <dl className="note__legend">
        {theorem.hypotheses.map((h, i) => (
          <div key={h.id} style={{ '--hc': `var(--h${(i % 6) + 1})` } as CSSProperties}>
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
  const cx = hypothesis.counterexample;
  return (
    <div className="note">
      <p className="note__kicker">Predict before you look</p>
      <p className="note__question">
        Without <Rich className="note__hyp" text={hypothesis.label} />, and with every other hypothesis still in
        place, can you build an example where the conclusion fails?
      </p>
      {hint && cx?.hint && (
        <p className="note__hint">
          <Rich text={cx.hint} />
        </p>
      )}
      <div className="note__actions">
        <button type="button" className="btn btn--primary" onClick={onReveal}>
          {cx ? 'Show the counterexample' : 'Show which steps break'}
        </button>
        {cx?.hint && !hint && (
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
      <p className="note__kicker note__kicker--fail pen">The theorem breaks</p>
      <h3 className="note__title">
        <Rich text={cx.title} />
      </h3>
      {cx.construction && <Rich block text={cx.construction} />}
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
      <p className="note__kicker note__kicker--ok">Still true</p>
      <Rich block text={hypothesis.stillHolds!} />
    </div>
  );
}

function NotWrittenYet({ hypothesis }: { hypothesis: Hypothesis }) {
  return (
    <div className="note note--todo">
      <p className="note__kicker">Not written up yet</p>
      <p>
        The worked counterexample for dropping <Rich className="note__hyp" text={hypothesis.label} /> hasn’t been
        written up yet, so the conclusion above stays marked “unknown”. The proof below does show the steps that
        relied on this hypothesis — they are the ones to attack.
      </p>
    </div>
  );
}
