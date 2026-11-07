---
title: Distance is Continuous
short: The distance from a fixed point changes by no more than the point moves.
unit: metric
order: 11
status: draft
source: Lecture 11 · Ch 40

statement: >-
  Let $a$ be a point of a metric space $(M,d)$. Then [[conclusion]].
conclusion: >-
  the function $f : M \to \mathbb{R}$, $f(x) = d(a,x)$, is continuous

hypotheses: []

proof:
  note: >-
    The triangle inequality in the first line of the lecture's proof is mis-copied; the
    intended one, $d(a,x) \le d(a,y) + d(y,x)$, is used here.
  steps:
    - text: |
        Let $x, y \in M$. By the triangle inequality, $d(a,x) \le d(a,y) + d(y,x)$, which says
        $f(x) - f(y) \le d(x,y)$.
    - text: |
        Exchanging the roles of $x$ and $y$ gives $f(y) - f(x) \le d(x,y)$. Together,
        $|f(x) - f(y)| \le d(x,y)$.
    - text: |
        So given $\varepsilon > 0$, the choice $\delta = \varepsilon$ works at every point:
        $d(x,y) < \varepsilon$ gives $|f(x) - f(y)| < \varepsilon$. In fact $f$ is uniformly
        continuous.
---
