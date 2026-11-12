/**
 * The Map of Analysis as a graph: validation, traversal and layout.
 *
 * Pure functions on plain data (no Astro, no React), so the same code runs at
 * build time for the map page and for the "Where this fits" box on theorem pages.
 *
 * Layout idea: one horizontal band per course unit, in syllabus order, from the
 * axioms at the top to integration at the bottom. Inside a band, a concept sits
 * one row below the deepest requirement from the same band, so every arrow
 * points downward. The order within a row is chosen to keep connected nodes
 * near each other (the barycenter heuristic).
 */
import type { Concept } from '../content/schema';
import { UNITS } from '../data/units';

/* ───────────────────────── Graph ───────────────────────── */

export interface Graph {
  nodes: Concept[];
  byId: Map<string, Concept>;
  /** id → ids it requires (incoming arrows) */
  preds: Map<string, string[]>;
  /** id → ids that require it (outgoing arrows) */
  succs: Map<string, string[]>;
}

const unitIndex = (unit: string) => UNITS.findIndex((u) => u.id === unit);

/** Build the graph and fail loudly, with a readable message, on any mistake. */
export function buildGraph(nodes: Concept[]): Graph {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const errors: string[] = [];

  for (const n of nodes) {
    for (const r of [...n.requires, ...n.alsoFrom]) {
      const req = byId.get(r);
      if (!req) {
        errors.push(`"${n.id}" refers to "${r}", which is not in the map.`);
      } else if (n.requires.includes(r) && unitIndex(req.unit) > unitIndex(n.unit)) {
        errors.push(`"${n.id}" (${n.unit}) requires "${r}" from a later unit (${req.unit}).`);
      }
    }
  }

  const preds = new Map(nodes.map((n) => [n.id, n.requires.filter((r) => byId.has(r))]));
  const succs = new Map<string, string[]>(nodes.map((n) => [n.id, []]));
  for (const n of nodes) for (const r of preds.get(n.id)!) succs.get(r)!.push(n.id);

  const cycle = findCycle(nodes, preds);
  if (cycle) errors.push(`Circular dependency: ${cycle.join(' → ')}.`);

  if (errors.length) {
    throw new Error(`Map of Analysis (src/content/map/concepts.yaml):\n  • ${errors.join('\n  • ')}`);
  }
  return { nodes, byId, preds, succs };
}

/**
 * Keep only some concepts, without breaking the chains between them.
 *
 * When a concept is left out, whatever required it now requires what *it*
 * required, so "EVT → Boundedness Theorem → Completeness" becomes
 * "EVT → Completeness" if the Boundedness Theorem is not shown. Arrows that
 * appear this way are dropped again when they are already implied by another
 * path through kept concepts, so the map does not fill up with shortcuts.
 * Arrows written in concepts.yaml between two kept concepts are always kept.
 */
export function selectConcepts(g: Graph, keep: (c: Concept) => boolean): Concept[] {
  const kept = g.nodes.filter(keep);
  const keptIds = new Set(kept.map((n) => n.id));

  // The nearest kept ancestors of a concept, looking through removed ones.
  const memo = new Map<string, Set<string>>();
  const nearestKept = (id: string): Set<string> => {
    if (memo.has(id)) return memo.get(id)!;
    const out = new Set<string>();
    for (const p of g.preds.get(id)!) {
      if (keptIds.has(p)) out.add(p);
      else for (const q of nearestKept(p)) out.add(q);
    }
    memo.set(id, out);
    return out;
  };

  // Everything a kept concept rests on, through kept concepts only (for pruning shortcuts).
  const direct = new Map(kept.map((n) => [n.id, nearestKept(n.id)]));
  const edges = new Map([...direct].map(([k, v]) => [k, [...v]]));
  const ancestors = (id: string) => reachable(id, edges);

  return kept.map((n) => {
    const authored = new Set(n.requires.filter((r) => keptIds.has(r)));
    const requires = [...direct.get(n.id)!].filter(
      (r) => authored.has(r) || ![...direct.get(n.id)!].some((o) => o !== r && ancestors(o).has(r)),
    );
    return { ...n, requires, alsoFrom: n.alsoFrom.filter((a) => keptIds.has(a)) };
  });
}

function findCycle(nodes: Concept[], preds: Map<string, string[]>): string[] | null {
  const state = new Map<string, 'visiting' | 'done'>();
  const stack: string[] = [];
  const visit = (id: string): string[] | null => {
    if (state.get(id) === 'done') return null;
    if (state.get(id) === 'visiting') return [...stack.slice(stack.indexOf(id)), id];
    state.set(id, 'visiting');
    stack.push(id);
    for (const p of preds.get(id)!) {
      const c = visit(p);
      if (c) return c;
    }
    stack.pop();
    state.set(id, 'done');
    return null;
  };
  for (const n of nodes) {
    const c = visit(n.id);
    if (c) return c.reverse();
  }
  return null;
}

/** Every concept reachable by following `edges` from `id` (not including `id`). */
export function reachable(id: string, edges: Map<string, string[]>): Set<string> {
  const seen = new Set<string>();
  const todo = [...(edges.get(id) ?? [])];
  while (todo.length) {
    const x = todo.pop()!;
    if (seen.has(x)) continue;
    seen.add(x);
    todo.push(...(edges.get(x) ?? []));
  }
  return seen;
}

/* ───────────────────────── Layout ───────────────────────── */

export const LAYOUT = {
  nodeW: 184,
  nodeH: 72,
  colGap: 24,
  rowH: 104,
  bandHead: 50,
  bandPad: 26,
  sidePad: 40,
  /** Longest row before a depth wraps onto a second line. */
  maxPerRow: 5,
} as const;

export interface PlacedNode {
  id: string;
  x: number; // centre
  y: number; // centre
}

export interface Band {
  unit: string;
  title: string;
  lectures: string;
  index: number;
  top: number;
  height: number;
}

export interface MapLayout {
  width: number;
  height: number;
  bands: Band[];
  positions: Record<string, PlacedNode>;
}

export function layoutGraph(g: Graph): MapLayout {
  const L = LAYOUT;

  // 1. Local depth inside each unit → which row of its band a node sits in.
  const depth = new Map<string, number>();
  const depthOf = (id: string): number => {
    if (depth.has(id)) return depth.get(id)!;
    const n = g.byId.get(id)!;
    const sameUnit = g.preds.get(id)!.filter((p) => g.byId.get(p)!.unit === n.unit);
    const d = sameUnit.length ? 1 + Math.max(...sameUnit.map(depthOf)) : 0;
    depth.set(id, d);
    return d;
  };
  g.nodes.forEach((n) => depthOf(n.id));

  // 2. Rows, top to bottom: (unit, depth). Units without concepts are skipped.
  //    A depth with more than `maxPerRow` concepts wraps onto extra rows. That is
  //    safe because concepts at the same depth never depend on one another, so
  //    every arrow still points downward — and it keeps the map readable at
  //    ordinary screen widths however large a unit grows.
  const units = UNITS.filter((u) => g.nodes.some((n) => n.unit === u.id));
  const rows: string[][] = [];
  const rowOfUnit: { unit: (typeof units)[number]; first: number; count: number }[] = [];
  for (const unit of units) {
    const inUnit = g.nodes.filter((n) => n.unit === unit.id);
    const maxDepth = Math.max(...inUnit.map((n) => depth.get(n.id)!));
    const first = rows.length;
    for (let d = 0; d <= maxDepth; d++) {
      const atDepth = inUnit.filter((n) => depth.get(n.id) === d).map((n) => n.id);
      const lines = Math.ceil(atDepth.length / L.maxPerRow);
      const per = Math.ceil(atDepth.length / lines); // spread evenly: 7 → 4 + 3, not 5 + 2
      for (let k = 0; k < atDepth.length; k += per) rows.push(atDepth.slice(k, k + per));
    }
    rowOfUnit.push({ unit, first, count: rows.length - first });
  }

  // 3. Order within rows: a few up/down sweeps of the barycenter heuristic.
  const widest = Math.max(...rows.map((r) => r.length));
  const width = 2 * L.sidePad + widest * L.nodeW + (widest - 1) * L.colGap;
  const xOf = new Map<string, number>();
  const placeRow = (row: string[]) => {
    const span = row.length * L.nodeW + (row.length - 1) * L.colGap;
    const left = (width - span) / 2 + L.nodeW / 2;
    row.forEach((id, i) => xOf.set(id, left + i * (L.nodeW + L.colGap)));
  };
  rows.forEach(placeRow);

  const sortByNeighbours = (row: string[], neighbours: Map<string, string[]>) => {
    const key = (id: string) => {
      const ns = neighbours.get(id)!;
      return ns.length ? ns.reduce((s, n) => s + xOf.get(n)!, 0) / ns.length : xOf.get(id)!;
    };
    const keys = new Map(row.map((id) => [id, key(id)]));
    row.sort((a, b) => keys.get(a)! - keys.get(b)!);
    placeRow(row);
  };
  for (let sweep = 0; sweep < 6; sweep++) {
    if (sweep % 2 === 0) rows.forEach((r) => sortByNeighbours(r, g.preds));
    else [...rows].reverse().forEach((r) => sortByNeighbours(r, g.succs));
  }

  // 4. Vertical positions: bands stacked, rows evenly spaced inside a band.
  const bands: Band[] = [];
  const positions: Record<string, PlacedNode> = {};
  let top = 0;
  rowOfUnit.forEach(({ unit, first, count }, index) => {
    const height = L.bandHead + count * L.rowH + L.bandPad - (L.rowH - L.nodeH);
    bands.push({ unit: unit.id, title: unit.title, lectures: unit.lectures, index, top, height });
    for (let r = 0; r < count; r++) {
      const y = top + L.bandHead + r * L.rowH + L.nodeH / 2;
      for (const id of rows[first + r]) positions[id] = { id, x: xOf.get(id)!, y };
    }
    top += height;
  });

  return { width, height: top, bands, positions };
}
