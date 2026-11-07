---
title: Local Boundedness
short: Near a point of continuity, a function cannot blow up.
unit: continuity
order: 7
status: draft
source: Lecture 7 · Lemma 34.1

statement: >-
  If $f : X \to \mathbb{R}$ is [[continuous]] at $c \in X$, then [[conclusion]].
conclusion: >-
  there is $\delta > 0$ such that $f$ is bounded on $(c - \delta, c + \delta)$ — that is,
  on the points of $X$ in that interval

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at the single point $c$.

proof:
  steps:
    - text: |
        Apply continuity at $c$ with $\varepsilon = 1$, in the form of Thm 33.3 (nearby inputs
        give nearby outputs): there is $\delta > 0$ with $|f(x) - f(c)| < 1$ whenever $x \in X$
        and $|x - c| < \delta$.
      uses: [continuous]
    - text: |
        For such $x$ the triangle inequality gives
        $|f(x)| \le |f(x) - f(c)| + |f(c)| < 1 + |f(c)|$.
      uses: [continuous]
    - text: |
        So $1 + |f(c)|$ bounds $f$ on every point of $X$ in $(c - \delta, c + \delta)$.
---
