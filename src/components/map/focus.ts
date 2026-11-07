/**
 * What lights up when a concept is in focus: everything it rests on
 * (prerequisites, transitively) and everything it leads to (consequences).
 * Pure functions, no React.
 */
import type { MapNode } from '../../lib/map';

export type NodeState = 'idle' | 'active' | 'prereq' | 'consequence' | 'dim';
export type EdgeState = 'idle' | 'prereq' | 'consequence' | 'dim';

export interface Focus {
  active: string | null;
  prereqs: Set<string>;
  consequences: Set<string>;
}

function closure(start: string, next: (id: string) => string[]): Set<string> {
  const seen = new Set<string>();
  const todo = [...next(start)];
  while (todo.length) {
    const id = todo.pop()!;
    if (!seen.has(id)) {
      seen.add(id);
      todo.push(...next(id));
    }
  }
  return seen;
}

export function computeFocus(active: string | null, byId: Map<string, MapNode>): Focus {
  if (!active || !byId.has(active)) return { active: null, prereqs: new Set(), consequences: new Set() };
  return {
    active,
    prereqs: closure(active, (id) => byId.get(id)!.requires),
    consequences: closure(active, (id) => byId.get(id)!.leadsTo),
  };
}

export function nodeState(id: string, f: Focus): NodeState {
  if (!f.active) return 'idle';
  if (id === f.active) return 'active';
  if (f.prereqs.has(id)) return 'prereq';
  if (f.consequences.has(id)) return 'consequence';
  return 'dim';
}

/** An arrow from → to is lit if it lies on a chain through the active concept. */
export function edgeState(from: string, to: string, f: Focus): EdgeState {
  if (!f.active) return 'idle';
  const upstream = (id: string) => id === f.active || f.prereqs.has(id);
  const downstream = (id: string) => id === f.active || f.consequences.has(id);
  if (f.prereqs.has(from) && upstream(to)) return 'prereq';
  if (downstream(from) && f.consequences.has(to)) return 'consequence';
  return 'dim';
}

/** Case- and accent-insensitive title search. */
export function matches(node: MapNode, query: string): boolean {
  const norm = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase();
  return norm(node.title).includes(norm(query.trim()));
}

export const KIND_LABEL: Record<MapNode['kind'], string> = {
  axiom: 'Axiom',
  definition: 'Definition',
  theorem: 'Theorem',
};
