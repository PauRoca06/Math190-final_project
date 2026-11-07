/**
 * Loading and organising theorems for pages (server side only).
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { UNITS } from '../data/units';

export type TheoremEntry = CollectionEntry<'theorems'>;

/** A theorem gets its own page once it is a draft or ready. */
export const hasPage = (t: TheoremEntry) => t.data.status !== 'planned';

const unitIndex = (id: string) => UNITS.findIndex((u) => u.id === id);

/** All theorems in course order (unit, then `order`). */
export async function allTheorems(): Promise<TheoremEntry[]> {
  const entries = await getCollection('theorems');
  return entries.sort(
    (a, b) => unitIndex(a.data.unit) - unitIndex(b.data.unit) || a.data.order - b.data.order,
  );
}

/**
 * Theorems grouped by course unit, in lecture order. `index` is the unit's
 * position in the whole course, so the numbering matches the Map of Analysis
 * even when a unit has no theorem pages yet.
 */
export async function theoremsByUnit() {
  const all = await allTheorems();
  return UNITS.map((unit, index) => ({
    unit,
    index,
    theorems: all.filter((t) => t.data.unit === unit.id),
  })).filter((g) => g.theorems.length > 0);
}
