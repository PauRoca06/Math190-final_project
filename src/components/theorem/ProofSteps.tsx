/**
 * The proof as numbered steps. Each step shows which hypotheses it uses;
 * hovering a hypothesis highlights its steps, dropping one marks them broken.
 */
import type { CSSProperties } from 'react';
import type { Theorem } from '../../content/schema';
import { hypothesisColor } from './model';
import { Rich } from './Rich';

interface Props {
  theorem: Theorem;
  dropped: string | null;
  hovered: string | null;
}

export function ProofSteps({ theorem, dropped, hovered }: Props) {
  const proof = theorem.proof;
  if (!proof || proof.steps.length === 0) {
    return (
      <section className="proof" aria-labelledby="proof-heading">
        <h2 id="proof-heading" className="section-title">
          Proof
        </h2>
        <p className="todo-box">
          <strong>Proof — to be written.</strong> Not yet transcribed for this page.
        </p>
      </section>
    );
  }
  const index = new Map(theorem.hypotheses.map((h, i) => [h.id, i]));
  const label = (id: string) => theorem.hypotheses[index.get(id)!].label;

  return (
    <section className="proof" aria-labelledby="proof-heading">
      <h2 id="proof-heading" className="section-title">
        Proof
      </h2>
      {proof.idea ? (
        <div className="proof__idea">
          <span className="proof__idea-label">Idea</span>
          <Rich block text={proof.idea} />
        </div>
      ) : (
        <p className="todo-box proof__idea-todo">
          <strong>Idea — to be written.</strong> A short paragraph saying what makes the proof work,
          before the steps below.
        </p>
      )}
      {proof.note && (
        <div className="proof__note">
          <span className="proof__note-label">Source of this proof</span>
          <Rich block text={proof.note} />
        </div>
      )}
      <ol className="proof__steps">
        {proof.steps.map((step, i) => {
          const broken = dropped !== null && step.uses.includes(dropped);
          const lit = hovered !== null && step.uses.includes(hovered);
          const last = i === proof.steps.length - 1;
          return (
            <li
              key={i}
              id={`step-${i + 1}`}
              className="proof__step"
              data-broken={broken || undefined}
              data-lit={lit || undefined}
              style={lit ? ({ '--hc': hypothesisColor(index.get(hovered!)!) } as CSSProperties) : undefined}
            >
              <span className="proof__num">{i + 1}.</span>
              <div className="proof__body">
                <Rich block text={step.text} />
                {last && (
                  <span className="proof__qed" aria-label="End of proof">
                    ∎
                  </span>
                )}
              </div>
              {(step.uses.length > 0 || broken) && (
                <aside className="proof__margin">
                  {broken && (
                    <p className="proof__broken pen">
                      fails without <Rich text={label(dropped!)} />
                    </p>
                  )}
                  {step.uses.length > 0 && (
                    <p className="proof__uses">
                      <span className="proof__uses-label">uses</span>{' '}
                      {step.uses.map((id, k) => (
                        <span key={id}>
                          {k > 0 && ', '}
                          <span
                            className="tag"
                            data-off={id === dropped || undefined}
                            style={{ '--hc': hypothesisColor(index.get(id)!) } as CSSProperties}
                          >
                            <Rich text={label(id)} />
                          </span>
                        </span>
                      ))}
                    </p>
                  )}
                </aside>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
