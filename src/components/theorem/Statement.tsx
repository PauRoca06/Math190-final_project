/**
 * The theorem as a sentence in which every hypothesis is a toggle.
 */
import type { CSSProperties } from 'react';
import type { Hypothesis } from '../../content/schema';
import { colorOf, parseStatement, type ConclusionState } from './model';
import { Rich } from './Rich';

interface Props {
  /** "Theorem 34.4", set in bold at the start like a textbook. */
  heading: string;
  statement: string;
  conclusion: string;
  hypotheses: Hypothesis[];
  dropped: string | null;
  conclusionState: ConclusionState;
  onToggle: (id: string) => void;
  onHover: (id: string | null) => void;
}

/** Read out to screen readers; on screen the underline, colour and strike-through say it. */
const CONCLUSION_STATE: Record<ConclusionState, string> = {
  holds: '(the conclusion holds)',
  unknown: '(does the conclusion still hold?)',
  fails: '(the conclusion fails)',
};

export function Statement({ heading, statement, conclusion, hypotheses, dropped, conclusionState, onToggle, onHover }: Props) {
  const index = new Map(hypotheses.map((h, i) => [h.id, i]));

  return (
    <p className="statement">
      <strong className="statement__head">{heading}.</strong>{' '}
      {parseStatement(statement).map((part, i) => {
        if (part.kind === 'text') return <Rich key={i} text={part.text} />;

        if (part.kind === 'conclusion') {
          return (
            <span key={i} className="statement__conclusion" data-state={conclusionState}>
              <Rich text={conclusion} />
              <span className="visually-hidden"> {CONCLUSION_STATE[conclusionState]}</span>
            </span>
          );
        }

        const h = hypotheses[index.get(part.id)!];
        // A fixed hypothesis is part of the sentence, not a switch.
        if (h.fixed) return <Rich key={i} text={h.label} />;
        const off = dropped === h.id;
        return (
          <button
            key={i}
            type="button"
            className="chip"
            data-off={off || undefined}
            style={{ '--hc': colorOf(hypotheses, h.id) } as CSSProperties}
            aria-pressed={!off}
            title={off ? `Restore “${h.label}”` : `Remove “${h.label}”`}
            onClick={() => onToggle(h.id)}
            onMouseEnter={() => onHover(h.id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(h.id)}
            onBlur={() => onHover(null)}
          >
            <Rich text={h.label} />
          </button>
        );
      })}
    </p>
  );
}
