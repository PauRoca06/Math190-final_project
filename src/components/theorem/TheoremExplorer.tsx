/**
 * The interactive heart of a theorem page (a React island).
 *
 * Owns three pieces of state and passes them down:
 *   dropped  – the hypothesis currently switched off (one at a time)
 *   revealed – how far into each counterexample the student has read
 *              (0 nothing, 1 the object, 2 the whole argument)
 *   hovered  – the hypothesis under the pointer, to highlight proof steps
 */
import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import type { Theorem } from '../../content/schema';
import { colorOf, conclusionState, droppable, nextStage, stepsUsing, theoremHeading, type RevealStage } from './model';
import { ProofSteps } from './ProofSteps';
import { Stage } from './Stage';
import { Statement } from './Statement';

export default function TheoremExplorer({ theorem }: { theorem: Theorem }) {
  const [dropped, setDropped] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<Record<string, RevealStage>>({});
  const [hovered, setHovered] = useState<string | null>(null);

  const toggle = useCallback((id: string) => setDropped((cur) => (cur === id ? null : id)), []);
  const restore = useCallback(() => setDropped(null), []);

  // Escape restores every hypothesis.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDropped(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toDrop = droppable(theorem.hypotheses);
  const hasHypotheses = toDrop.length > 0;
  const droppedHyp = theorem.hypotheses.find((h) => h.id === dropped) ?? null;
  const stage: RevealStage = dropped ? (revealed[dropped] ?? 0) : 0;
  // The theorem is only marked broken once the argument has been shown, not just the object.
  const isRevealed = stage === 2;

  // --accent is the dropped hypothesis's colour (neutral when none); figures and notes pick it up.
  const style = {
    '--accent': droppedHyp ? colorOf(theorem.hypotheses, droppedHyp.id) : 'var(--ink-2)',
    '--curve': droppedHyp && isRevealed ? 'var(--accent)' : 'var(--ink)',
  } as CSSProperties;

  return (
    <div className="explorer" style={style}>
      {theorem.statement && theorem.conclusion && (
        <div className="explorer__statement">
          <Statement
            heading={theoremHeading(theorem.source)}
            statement={theorem.statement}
            conclusion={theorem.conclusion}
            hypotheses={theorem.hypotheses}
            dropped={dropped}
            conclusionState={conclusionState(droppedHyp, isRevealed)}
            onToggle={toggle}
            onHover={setHovered}
          />
          <p className="explorer__hint">
            {!hasHypotheses
              ? theorem.hypotheses.length === 0
                ? 'This result has no hypotheses to drop: it holds with no conditions attached.'
                : 'Nothing to drop here: each of these conditions is explored on a theorem of its own.'
              : droppedHyp
                ? 'One hypothesis is off. Click it again, or press Esc, to put it back.'
                : toDrop.length === 1
                  ? 'The coloured phrase is a hypothesis. Click it to take it away.'
                  : 'Each coloured phrase is a hypothesis. Click one to take it away.'}
          </p>
        </div>
      )}

      {hasHypotheses && (
        <Stage
          theorem={theorem}
          dropped={droppedHyp}
          stage={stage}
          brokenSteps={dropped ? stepsUsing(theorem, dropped) : []}
          onReveal={() => dropped && setRevealed((r) => ({ ...r, [dropped]: nextStage(droppedHyp, r[dropped] ?? 0) }))}
          onRestore={restore}
        />
      )}

      <ProofSteps theorem={theorem} dropped={isRevealed ? dropped : null} hovered={hovered} />
    </div>
  );
}
