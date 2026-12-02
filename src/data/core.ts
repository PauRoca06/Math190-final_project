/**
 * THE SELECTION: the theorems the site is built around.
 *
 * Two lists, because a theorem can earn a place on the map without earning a
 * page:
 *
 *   CORE      a theorem page, a line in the contents, and a card on the map.
 *             Every one of these has at least one hypothesis worth dropping —
 *             that is the promise the contents makes, and it must hold for
 *             every line in it.
 *   MAP_ONLY  a card on the map and nothing else. These are results the course
 *             needs — later proofs cite them, and without them the map has
 *             holes — but whose hypotheses are not among the ones being
 *             written up, so a page would promise an exercise it cannot give.
 *
 * Every axiom and definition stays on the map regardless, since they need no
 * counterexamples, and they are the skeleton the results hang on. The other
 * theorem files in src/content/theorems/ are kept, untouched: add an id to
 * either list and that theorem comes back, with its arrows.
 *
 * How CORE was chosen, lecture by lecture:
 *   1. A result is in if later lectures lean on it, or if it is a named
 *      theorem a student must be able to state and use.
 *   2. It must have a hypothesis whose drop teaches something. A drop that
 *      merely removes the theorem ("don't divide by zero") is not worth a
 *      reader's time, and a result with only those belongs in MAP_ONLY.
 *   3. When a result is only a step towards another (Boundedness Theorem for
 *      the EVT, Local Boundedness for the Boundedness Theorem), the bigger
 *      result is chosen, and the step appears inside its proof.
 *
 * `why` is one line saying why each one made the cut.
 *
 * "Starred in the Lecture N notes" means the handwritten notes mark that
 * theorem number with a *. Nine results carry one, found by searching the
 * text layer of LEC1-LEC17.pdf for a star next to a theorem number:
 *   16.6 and 18.1 (L4), 34.2 (L8), 71.4 (L9), 43.5 and 43.7 (L12),
 *   46.7 (L14), 49.6 (L16), 50.3 (L17).
 */
export const CORE: { id: string; why: string }[] = [
  // Lectures 1–2 · Sets and the real numbers
  { id: 'archimedean', why: 'Why 1/n → 0; the first consequence of completeness.' },
  { id: 'q-not-complete', why: 'Why the Completeness Axiom is the sine qua non of analysis.' },

  // Lectures 2–5 · Sequences
  { id: 'monotone-convergence', why: 'Completeness turned into a convergence test; behind e, aⁿ → 0 and series.' },
  { id: 'squeeze', why: 'The standard way to compute a limit you cannot compute directly, and why both bounds must meet.' },
  { id: 'bolzano-weierstrass', why: 'Bounded sequences have convergent subsequences; the seed of compactness. Starred in the Lecture 4 notes.' },

  // Lectures 5–6 · Infinite series
  { id: 'nonneg-bounded', why: 'Why non-negative series are the easy case: convergence is just boundedness.' },
  { id: 'comparison-test', why: 'The test the others are built on.' },
  { id: 'ratio-test', why: 'The test used most in practice.' },
  { id: 'alternating-series-test', why: 'Convergence that is not absolute.' },
  { id: 'radius-of-convergence', why: 'Where a power series converges, and what the boundary decides for itself.' },

  // Lectures 7–8 · Limits and continuity on ℝ
  { id: 'function-limit-sequential', why: 'The bridge from sequences to functions.' },
  { id: 'heine-borel-interval', why: 'Compactness of [a, b], before compactness has a name. Starred in the Lecture 8 notes.' },
  { id: 'extreme-value-theorem', why: 'The payoff of the unit: a maximum must exist.' },

  // Lectures 8–12 · Metric spaces
  { id: 'cauchy-schwarz', why: 'Makes ℝⁿ a metric space. Starred in the Lecture 9 notes.' },
  { id: 'closed-operations', why: 'Infinite unions of closed sets need not be closed.' },

  // Lectures 12–14 · Compactness, connectedness and completeness
  { id: 'compact-closed-bounded', why: 'The easy half of Heine–Borel, and the half that holds in any metric space. Starred in the Lecture 12 notes.' },
  { id: 'heine-borel-rn', why: 'In ℝⁿ, compact means closed and bounded; the classic case.' },
  { id: 'continuous-inverse-compact', why: 'A continuous bijection off a compact space has a continuous inverse — and off a non-compact one, need not.' },
  { id: 'heine-cantor', why: 'Continuous on a compact set means uniformly continuous.' },
  { id: 'intermediate-value-theorem', why: 'Continuous functions on intervals skip no values; the payoff of connectedness.' },

  // Lectures 15–17 · Differential calculus on ℝ
  { id: 'interior-extremum', why: 'Why we set f′ = 0 to find a maximum, and why endpoints are exceptions.' },
  { id: 'rolle', why: 'The EVT and the interior extremum theorem combined; the step to the Mean Value Theorem.' },
  { id: 'mean-value-theorem', why: 'How a derivative controls a function: behind monotonicity, L’Hôpital and Taylor. Starred in the Lecture 16 notes.' },
  { id: 'taylor', why: 'Polynomial approximation with an explicit error term; the MVT is the case k = 0. Starred in the Lecture 17 notes.' },

  // Lectures 17–18 · The Riemann integral
  { id: 'ftc-2', why: 'The last result of the course: integration and differentiation undo each other, but only where the integrand is continuous.' },
];

/**
 * On the map, but with no page: the course needs them, their hypotheses do not
 * repay dropping. Listed in course order, with the reason each is on the map.
 */
export const MAP_ONLY: { id: string; why: string }[] = [
  { id: 'triangle-inequality', why: 'The tool in every ε-argument of the course.' },
  { id: 'algebra-of-limits', why: 'Limits of sums, products and quotients: every limit computation uses it.' },
  { id: 'cauchy-criterion', why: 'Convergence without knowing the limit: what completeness means for sequences.' },
  { id: 'term-test', why: 'The first check on any series, and the most misused one.' },
  { id: 'topological-continuity', why: 'Continuity in terms of open sets alone.' },
  { id: 'compact-iff-seq-compact', why: 'The two definitions of compactness agree in metric spaces. Starred in the Lecture 12 notes.' },
  { id: 'continuous-image-compact', why: 'Continuity preserves compactness.' },
  { id: 'completion', why: 'Any metric space can be completed, as ℚ is completed to ℝ. Starred in the Lecture 14 notes.' },
  { id: 'riemann-condition', why: 'The working test for integrability: squeeze the upper and lower sums together.' },
  { id: 'ftc-1', why: 'Integrating a derivative gives back the function; its only hypothesis to drop just makes the integral undefined.' },
  { id: 'subsequence-limit', why: 'Required by five other proofs — the most-used result not yet on the map.' },
  { id: 'geometric-series', why: 'The one series in the course with a sum you can write down; every comparison ends here.' },
  { id: 'eulers-number', why: 'The standard use of monotone convergence. Starred in the Lecture 4 notes.' },
  { id: 'continuity-epsilon-delta', why: 'The definition of continuity a student must be able to write down.' },
  { id: 'root-test', why: 'Stronger than the ratio test, since the limsup always exists; the radius of convergence rests on it.' },
  { id: 'open-closed-duality', why: 'The open-to-closed dictionary the whole metric-space unit runs on.' },
  { id: 'open-operations', why: 'The partner of the closed-set operations: arbitrary unions, finite intersections.' },
  { id: 'metric-sequential-continuity', why: 'The sequential criterion for continuity, now in a metric space.' },
  { id: 'relative-open-closed', why: 'Open and closed inside a subspace, which is what connectedness is stated with.' },
  { id: 'connected-subsets-r', why: 'The connected subsets of ℝ are the intervals; the root of the IVT.' },
  { id: 'chain-rule', why: 'The rule every derivative computation uses.' },
  { id: 'differentiable-continuous', why: 'Differentiable implies continuous; Taylor and the Mean Value Theorem both lean on it.' },
];

const CORE_IDS = new Set(CORE.map((c) => c.id));
const MAP_IDS = new Set([...CORE, ...MAP_ONLY].map((c) => c.id));

/** Does this theorem get a page and a line in the contents? */
export const isCore = (id: string) => CORE_IDS.has(id);

/** Does this theorem get a card on the Map of Analysis? */
export const isOnMap = (id: string) => MAP_IDS.has(id);
