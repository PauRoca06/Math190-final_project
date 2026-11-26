/**
 * Loads the Map of Analysis for pages (server side only): validates the graph,
 * lays it out, renders the math to HTML, and links nodes to theorem pages.
 * The React map island receives the result as plain serialisable data.
 */
import { getCollection } from 'astro:content';
import type { Concept } from '../content/schema';
import { CORE, MAP_ONLY, isOnMap } from '../data/core';
import { buildGraph, layoutGraph, selectConcepts, type Band, type Graph } from './graph';
import { renderRich } from './rich';
import { hasPage } from './theorems';
import { href } from './url';

export interface MapNode {
  id: string;
  title: string;
  kind: Concept['kind'];
  unit: string;
  statementHtml: string;
  whyHtml: string | null;
  source: string | null;
  requires: string[];
  leadsTo: string[];
  alsoFrom: string[];
  /** link to the interactive theorem page, when there is one */
  page: string | null;
  /** how many hypotheses that page lets you drop (0 for an unconditional result) */
  hypothesisCount: number;
  x: number;
  y: number;
}

export interface MapData {
  width: number;
  height: number;
  bands: Band[];
  nodes: MapNode[];
}

let cache: Promise<{ graph: Graph; data: MapData }> | null = null;

export function loadMap() {
  cache ??= build();
  return cache;
}

async function build() {
  const [concepts, theorems] = await Promise.all([getCollection('concepts'), getCollection('theorems')]);
  // The whole map is validated, then narrowed (src/data/core.ts): the axioms,
  // the theorems of CORE and MAP_ONLY, and every definition they are built on.
  const full = buildGraph(concepts.map((c) => c.data));
  const nodes = pruneUnusedDefinitions(selectConcepts(full, (c) => c.kind !== 'theorem' || isOnMap(c.id)));
  const graph = buildGraph(nodes);

  const missing = theorems.filter((t) => !full.byId.has(t.id)).map((t) => t.id);
  if (missing.length) {
    throw new Error(
      `These theorem files have no node in src/content/map/concepts.yaml: ${missing.join(', ')}. ` +
        'Add a concept with the same id so the page appears on the map.',
    );
  }

  const unknown = [...CORE, ...MAP_ONLY].map((c) => c.id).filter((id) => !theorems.some((t) => t.id === id));
  if (unknown.length) {
    throw new Error(
      `src/data/core.ts lists ${unknown.join(', ')}, but there is no theorem file with that id ` +
        'in src/content/theorems/.',
    );
  }

  const withPages = theorems.filter(hasPage);
  const pages = new Map(withPages.map((t) => [t.id, href(`theorems/${t.id}`)]));
  const hypothesisCounts = new Map(withPages.map((t) => [t.id, t.data.hypotheses.length]));
  const pageSources = new Map(withPages.filter((t) => t.data.source).map((t) => [t.id, t.data.source!]));
  const layout = layoutGraph(graph);

  const data: MapData = {
    width: layout.width,
    height: layout.height,
    bands: layout.bands,
    nodes: nodes.map((n) => ({
      id: n.id,
      title: n.title,
      kind: n.kind,
      unit: n.unit,
      statementHtml: renderRich(n.statement),
      whyHtml: n.why ? renderRich(n.why) : null,
      // A theorem page's citation is the authoritative one; the map shows the same text.
      source: pageSources.get(n.id) ?? n.source ?? null,
      requires: graph.preds.get(n.id)!,
      leadsTo: graph.succs.get(n.id)!,
      alsoFrom: n.alsoFrom,
      page: pages.get(n.id) ?? null,
      hypothesisCount: hypothesisCounts.get(n.id) ?? 0,
      x: layout.positions[n.id].x,
      y: layout.positions[n.id].y,
    })),
  };
  return { graph, data };
}

/**
 * Hide a definition that nothing on the map builds on any more (e.g. power
 * series, once no selected theorem is about them): on a review map, a
 * definition that leads nowhere is noise. Axioms always stay.
 */
function pruneUnusedDefinitions(nodes: Concept[]): Concept[] {
  let current = nodes;
  for (;;) {
    const used = new Set(current.flatMap((n) => n.requires));
    const next = current.filter((n) => n.kind !== 'definition' || used.has(n.id));
    if (next.length === current.length) return current;
    current = next;
  }
}

/** Link to a concept on the map page. */
export const mapHref = (id: string) => href(`map#${id}`);
