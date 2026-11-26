/**
 * THE SELECTION: the theorems the site is built around.
 *
 * Only these get a theorem page, a line in the contents and a card on the map.
 * Every axiom and definition stays on the map regardless, since they need no
 * counterexamples, and they are the skeleton the selected results hang on.
 *
 * The other theorem files in src/content/theorems/ are kept, untouched: add an
 * id here and that theorem comes back everywhere, with its arrows.
 *
 * How the list was chosen, lecture by lecture:
 *   1. A result is in if later lectures lean on it, or if it is a named
 *      theorem a student must be able to state and use.
 *   2. Prefer results whose hypotheses fail in instructive ways: dropping one
 *      should teach something (that is what the site is for).
 *   3. Every lecture keeps at least one result, so the site is a complete review.
 *   4. When a result is only a step towards another (Boundedness Theorem for
 *      the EVT, Local Boundedness for the Boundedness Theorem), the bigger
 *      result is chosen, and the step appears inside its proof.
 *
 * `why` is one line saying why each one made the cut.
 */
export const CORE: { id: string; why: string }[] = [
  // Lectures 1–2 · Sets and the real numbers
  { id: 'triangle-inequality', why: 'The tool in every ε-argument of the course.' },
  { id: 'archimedean', why: 'Why 1/n → 0; the first consequence of completeness.' },
  { id: 'q-not-complete', why: 'Why the Completeness Axiom is the sine qua non of analysis.' },

  // Lectures 2–5 · Sequences
  { id: 'algebra-of-limits', why: 'Limits of sums, products and quotients: every limit computation uses it.' },
  { id: 'squeeze', why: 'The standard way to compute a limit you cannot compute directly.' },
  { id: 'monotone-convergence', why: 'Completeness turned into a convergence test; behind e, aⁿ → 0 and series.' },
  { id: 'bolzano-weierstrass', why: 'Bounded sequences have convergent subsequences; the seed of compactness.' },
  { id: 'cauchy-criterion', why: 'Convergence without knowing the limit: what completeness means for sequences.' },

  // Lectures 5–6 · Infinite series
  { id: 'term-test', why: 'The first check on any series, and the most misused one.' },
  { id: 'nonneg-bounded', why: 'Why non-negative series are the easy case: convergence is just boundedness.' },
  { id: 'comparison-test', why: 'The test the others are built on.' },
  { id: 'ratio-test', why: 'The test used most in practice.' },
  { id: 'alternating-series-test', why: 'Convergence that is not absolute.' },
  { id: 'radius-of-convergence', why: 'Where a power series converges, and what the boundary decides for itself.' },

  // Lectures 7–8 · Limits and continuity on ℝ
  { id: 'function-limit-sequential', why: 'The bridge from sequences to functions.' },
  { id: 'heine-borel-interval', why: 'Compactness of [a, b], before compactness has a name.' },
  { id: 'extreme-value-theorem', why: 'The payoff of the unit: a maximum must exist.' },

  // Lectures 8–12 · Metric spaces
  { id: 'cauchy-schwarz', why: 'Makes ℝⁿ a metric space; the key inequality of Lecture 9.' },
  { id: 'closed-operations', why: 'Infinite unions of closed sets need not be closed.' },
  { id: 'topological-continuity', why: 'Continuity in terms of open sets alone.' },

  // Lectures 12–14 · Compactness, connectedness and completeness
  { id: 'compact-iff-seq-compact', why: 'The two definitions of compactness agree in metric spaces.' },
  { id: 'heine-borel-rn', why: 'In ℝⁿ, compact means closed and bounded; the classic case.' },
  { id: 'continuous-image-compact', why: 'Continuity preserves compactness.' },
  { id: 'continuous-inverse-compact', why: 'A continuous bijection off a compact space has a continuous inverse — and off a non-compact one, need not.' },
  { id: 'heine-cantor', why: 'Continuous on a compact set means uniformly continuous.' },
  { id: 'connected-subsets-r', why: 'The connected subsets of ℝ are the intervals; the root of the IVT.' },
  { id: 'intermediate-value-theorem', why: 'Continuous functions on intervals skip no values; the payoff of connectedness.' },
  { id: 'completion', why: 'Any metric space can be completed, as ℚ is completed to ℝ (starred in lecture).' },

  // Lectures 15–17 · Differential calculus on ℝ
  { id: 'chain-rule', why: 'The rule every derivative computation uses, with a subtle second case.' },
  { id: 'interior-extremum', why: 'Why we set f′ = 0 to find a maximum, and why endpoints are exceptions.' },
  { id: 'rolle', why: 'The EVT and the interior extremum theorem combined; the step to the Mean Value Theorem.' },
  { id: 'mean-value-theorem', why: 'How a derivative controls a function: behind monotonicity, L’Hôpital and Taylor (starred in lecture).' },
  { id: 'taylor', why: 'Polynomial approximation with an explicit error term; the MVT is the case k = 0 (starred in lecture).' },

  // Lecture 17 · The Riemann integral
  { id: 'riemann-condition', why: 'The working test for integrability: squeeze the upper and lower sums together.' },
];

const CORE_IDS = new Set(CORE.map((c) => c.id));

/** Is this theorem part of the selection? */
export const isCore = (id: string) => CORE_IDS.has(id);
