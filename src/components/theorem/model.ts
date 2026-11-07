/**
 * Pure helpers for the theorem explorer: no React, no DOM.
 * Keeping this logic here makes the components short and easy to read.
 */
import type { Hypothesis, Theorem } from '../../content/schema';

/** CSS colour for the i-th hypothesis (palette defined in styles/tokens.css). */
export function hypothesisColor(index: number): string {
  return `var(--h${(index % 6) + 1})`;
}

export type StatementPart =
  | { kind: 'text'; text: string }
  | { kind: 'hypothesis'; id: string }
  | { kind: 'conclusion' };

/** Split "If f is [[continuous]] … then [[conclusion]]." into parts. */
export function parseStatement(statement: string): StatementPart[] {
  return statement.split(/\[\[([a-z0-9-]+)\]\]/g).map((chunk, i): StatementPart => {
    if (i % 2 === 0) return { kind: 'text', text: chunk };
    return chunk === 'conclusion' ? { kind: 'conclusion' } : { kind: 'hypothesis', id: chunk };
  });
}

/**
 * What we currently know about the conclusion:
 *  holds    – every hypothesis is on, or the dropped one is not needed
 *  unknown  – a hypothesis is off and we have not seen a counterexample
 *  fails    – a counterexample has been revealed
 *
 * With no counterexample written yet the state stays `unknown`: the site should
 * never assert that the theorem breaks before it can show why.
 */
export type ConclusionState = 'holds' | 'unknown' | 'fails';

export function conclusionState(dropped: Hypothesis | null, revealed: boolean): ConclusionState {
  if (!dropped || dropped.stillHolds) return 'holds';
  return revealed && dropped.counterexample ? 'fails' : 'unknown';
}

/** 1-based numbers of the proof steps that use a hypothesis. */
export function stepsUsing(theorem: Theorem, id: string): number[] {
  return (theorem.proof?.steps ?? []).flatMap((s, i) => (s.uses.includes(id) ? [i + 1] : []));
}
