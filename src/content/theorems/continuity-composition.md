---
title: Composition of Continuous Functions
short: A continuous function of a continuous function is continuous.
unit: continuity
order: 6
status: draft
source: Lecture 7 · Thm 33.4

statement: >-
  If [[g-cont]] and [[f-cont]], then [[conclusion]].
conclusion: $f \circ g$ is continuous at $a$

hypotheses:
  - id: g-cont
    label: $g$ is continuous at $a$
    meaning: The inner function is continuous at the point $a$.
  - id: f-cont
    label: $f$ is continuous at $g(a)$
    meaning: The outer function is continuous at the point where the inner one lands.

proof:
  steps:
    - text: |
        Let $\varepsilon > 0$. Because $f$ is continuous at $g(a)$, Thm 33.3 — continuity means
        nearby inputs give nearby outputs — gives $\delta_1 > 0$ with
        $|f(y) - f(g(a))| < \varepsilon$ whenever $y$ is in the domain of $f$ and
        $|y - g(a)| < \delta_1$.
      uses: [f-cont]
    - text: |
        Now use $\delta_1$ as the target for $g$. Because $g$ is continuous at $a$, there is
        $\delta > 0$ with $|g(x) - g(a)| < \delta_1$ whenever $x$ is in the domain of $g$ and
        $|x - a| < \delta$.
      uses: [g-cont]
    - text: |
        Now take $x$ in the domain of $f \circ g$ — so $g(x)$ is in the domain of $f$ — with
        $|x - a| < \delta$. Then $|g(x) - g(a)| < \delta_1$, which in turn gives
        $|f(g(x)) - f(g(a))| < \varepsilon$. That is continuity of $f \circ g$ at $a$.
      uses: [g-cont, f-cont]
---
