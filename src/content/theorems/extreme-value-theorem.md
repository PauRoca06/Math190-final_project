---
# ─────────────────────────────────────────────────────────────────────────────
# EXAMPLE THEOREM. This file is the reference for how a theorem page is written.
# The statement and proof below are placeholders written to show the format:
# replace them with your sourced versions and fill in `source`.
# See AUTHORING.md for every field.
# ─────────────────────────────────────────────────────────────────────────────
title: Extreme Value Theorem
short: A continuous function on a closed, bounded interval reaches a highest and a lowest value.
unit: continuity
order: 2
status: draft
buildsOn: [bolzano-weierstrass]

statement: >-
  If $f$ is [[continuous]] on a [[closed]] and [[bounded]] interval $I$,
  then [[conclusion]].
conclusion: $f$ attains a maximum and a minimum on $I$

formal: |
  Let $a \le b$ and let $f : [a,b] \to \mathbb{R}$ be continuous. Then there exist
  $c, d \in [a,b]$ such that $f(c) \le f(x) \le f(d)$ for every $x \in [a,b]$.
source: "TODO: cite (e.g. Johnsonbaugh & Pfaffenberger, Theorem __)"

hypotheses:
  - id: continuous
    label: continuous
    meaning: For every $x_n \to x$ in $I$, we have $f(x_n) \to f(x)$.
    counterexample:
      title: A jump at the last moment
      hint: Keep the domain $[0,1]$. Let $f$ climb towards a value but jump away right before reaching it.
      construction: |
        On $I = [0,1]$ let $f(x) = x$ for $x < 1$ and $f(1) = 0$.
        The interval is still closed and bounded; only continuity at $x = 1$ fails.
      fails: |
        $\sup f = 1$, but no point has $f(x) = 1$: the values creep up to $1$ and then
        the function jumps down. So **no maximum** exists.
      figure:
        scene:
          type: function
          view: { x: [-0.25, 1.35], y: [-0.45, 1.45] }
          pieces:
            - { f: "x", from: 0, to: 1, open: [false, true] }
          marks:
            - { kind: interval, from: 0, to: 1, label: "$I=[0,1]$" }
            - { kind: hline, y: 1, tone: fail, label: "$\\sup f = 1$, never reached" }
            - { kind: point, x: 1, y: 0, label: "$f(1)=0$" }
        caption: The graph gets arbitrarily close to height 1 but never touches it.

  - id: closed
    label: closed
    meaning: $I$ contains its endpoints, so limits of points in $I$ stay in $I$.
    counterexample:
      title: $f(x) = 1/x$ on $(0, 1]$
      hint: Remove one endpoint and put an asymptote there.
      construction: |
        $f(x) = 1/x$ is continuous on $I = (0,1]$, and $I$ is bounded.
        It is not closed: the sequence $1/n \in I$ converges to $0 \notin I$.
      fails: |
        $f$ is **unbounded** above: $f(1/n) = n$. So there is no maximum.
        (The minimum, $f(1) = 1$, does exist, but the theorem promised both.)
      figure:
        scene:
          type: function
          view: { x: [-0.2, 1.6], y: [-0.6, 7] }
          pieces:
            - { f: "1/x", from: 0, to: 1, open: [true, false], samples: 900 }
          marks:
            - { kind: interval, from: 0, to: 1, open: [true, false], label: "$I=(0,1]$" }
            - { kind: note, x: 0.17, y: 6.2, text: "$f(x)\\to\\infty$ as $x\\to 0^+$", tone: fail }
            - { kind: point, x: 1, label: "min $=1$", tone: ok }
        caption: The missing endpoint is exactly where the maximum would have to be.

  - id: bounded
    label: bounded
    meaning: $I$ fits inside some $[-R, R]$.
    counterexample:
      title: $f(x) = \dfrac{x}{1+x}$ on $[0, \infty)$
      hint: Use an unbounded interval, but try to keep $f$ itself bounded, so the failure is more subtle than "$f$ blows up".
      construction: |
        $I = [0, \infty)$ is closed (its complement $(-\infty, 0)$ is open) and $f$ is
        continuous on it. Only boundedness of $I$ fails.
      fails: |
        $f$ is bounded, with $\sup f = 1$, but $f(x) = 1 - \frac{1}{1+x} < 1$ for every $x$.
        **No maximum.** Escaping to infinity plays the role the missing endpoint played before.
      figure:
        scene:
          type: function
          view: { x: [-0.6, 12], y: [-0.25, 1.3] }
          pieces:
            - { f: "x/(1+x)", from: 0, to: 14 }
          marks:
            - { kind: interval, from: 0, to: 14, label: "$I=[0,\\infty)$" }
            - { kind: hline, y: 1, tone: fail, label: "$\\sup f = 1$, never reached" }
            - { kind: point, x: 0, label: "min $=0$", tone: ok }
        caption: The supremum is approached only "at infinity", which is not a point of $I$.

example:
  scene:
    type: function
    view: { x: [-2.6, 2.2], y: [-2.9, 2.9] }
    pieces:
      - { f: "x**3 - 3*x", from: -2, to: 1.5 }
    marks:
      - { kind: interval, from: -2, to: 1.5, label: "$I=[-2,\\,1.5]$" }
      - { kind: point, x: -1, tone: ok, label: "max" }
      - { kind: point, x: 1, tone: ok, label: "min" }
  caption: $f(x) = x^3 - 3x$ on $[-2, 1.5]$. Both extremes are attained.

proof:
  idea: |
    Pick points whose values creep up to the supremum. Bolzano–Weierstrass gives a
    convergent subsequence, closedness keeps its limit inside $I$, and continuity
    carries the values along to the limit. "Approximately the max" becomes "exactly the max".
  steps:
    - text: |
        **$f$ is bounded.** Suppose not. Then for each $n$ there is $x_n \in I$ with $|f(x_n)| > n$.
    - text: |
        $I$ is bounded, so $(x_n)$ is a bounded sequence. By Bolzano–Weierstrass it has a
        convergent subsequence $x_{n_k} \to c$.
      uses: [bounded]
    - text: |
        $I$ is closed, so the limit $c$ lies in $I$.
      uses: [closed]
    - text: |
        $f$ is continuous at $c$, so $f(x_{n_k}) \to f(c)$, a finite number. But
        $|f(x_{n_k})| > n_k \to \infty$, a contradiction. Hence $f$ is bounded.
      uses: [continuous]
    - text: |
        **The maximum is attained.** By completeness, $M = \sup_{x \in I} f(x)$ exists.
        For each $n$ choose $y_n \in I$ with $f(y_n) > M - \tfrac1n$.
    - text: |
        As in steps 2–3, a subsequence $y_{n_k}$ converges to some $d \in I$.
      uses: [bounded, closed]
    - text: |
        By continuity, $f(d) = \lim f(y_{n_k}) = M$. So $f$ attains its maximum at $d$.
        Applying this to $-f$ gives the minimum.
      uses: [continuous]
---

## Why it matters

The Extreme Value Theorem is what makes **Rolle's Theorem**, and so the **Mean Value Theorem**,
work: to find a point where $f'(c) = 0$, you first need a point where $f$ is largest.

In the language of metric spaces it is a special case of a much cleaner fact:
*the continuous image of a compact set is compact*, and a compact subset of $\mathbb{R}$
contains its supremum. "Closed and bounded" is exactly what compactness means in
$\mathbb{R}$ (Heine–Borel), and the two counterexamples for *closed* and *bounded* are
two different ways of failing to be compact.
