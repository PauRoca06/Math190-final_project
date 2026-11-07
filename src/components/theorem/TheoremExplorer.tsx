/**
 * The interactive heart of a theorem page (a React island).
 *
 * Owns three pieces of state and passes them down:
 *   dropped  – the hypothesis currently switched off (one at a time)
 *   revealed – which counterexamples the student has chosen to see
 *   hovered  – the hypothesis under the pointer, to highlight proof steps
 */
import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import type { Theorem } from '../../content/schema';
import { conclusionState, hypothesisColor, stepsUsing } from './model';
import { ProofSteps } from './ProofSteps';
import { Rich } from './Rich';
import { Stage } from './Stage';
import { Statement } from './Statement';

export default function TheoremExplorer({ theorem }: { theorem: Theorem }) {
  const [dropped, setDropped] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [hovered, setHovered] = useState<string | null>(null);

  const toggle = useCallback((id: string) => setDropped((cur) => (cur === id ? null : id)), []);
  const restore = useCallback(() => setDropped(null), []);

  // Escape restores every hypothesis.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDropped(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const droppedIndex = theorem.hypotheses.findIndex((h) => h.id === dropped);
  const droppedHyp = droppedIndex >= 0 ? theorem.hypotheses[droppedIndex] : null;
  const isRevealed = dropped ? Boolean(revealed[dropped]) : false;

  // --accent is the dropped hypothesis's colour (neutral when none); figures and notes pick it up.
  const style = {
    '--accent': droppedHyp ? hypothesisColor(droppedIndex) : 'var(--ink-2)',
    '--curve': droppedHyp && isRevealed ? 'var(--accent)' : 'var(--ink)',
  } as CSSProperties;

  return (
    <div className="explorer" style={style}>
      {theorem.statement && theorem.conclusion && (
        <div className="explorer__statement card">
          <p className="eyebrow">What it says</p>
          <Statement
            statement={theorem.statement}
            conclusion={theorem.conclusion}
            hypotheses={theorem.hypotheses}
            dropped={dropped}
            conclusionState={conclusionState(droppedHyp, isRevealed)}
            onToggle={toggle}
            onHover={setHovered}
          />
          <p className="explorer__hint">
            {droppedHyp
              ? 'One hypothesis is off. Click it again (or press Esc) to restore it.'
              : 'Each coloured phrase is a hypothesis. Click one to drop it.'}
          </p>

          {theorem.formal && (
            <div className="explorer__formal">
              <p className="eyebrow">
                Precisely, as stated in lecture
                {theorem.source && <span className="explorer__source">{theorem.source}</span>}
              </p>
              <Rich block text={theorem.formal} />
            </div>
          )}
        </div>
      )}

      <Stage
        theorem={theorem}
        dropped={droppedHyp}
        revealed={isRevealed}
        brokenSteps={dropped ? stepsUsing(theorem, dropped) : []}
        onReveal={() => dropped && setRevealed((r) => ({ ...r, [dropped]: true }))}
        onRestore={restore}
      />

      <ProofSteps theorem={theorem} dropped={isRevealed ? dropped : null} hovered={hovered} />
    </div>
  );
}
