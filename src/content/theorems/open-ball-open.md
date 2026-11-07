---
title: Open Balls are Open
short: Around every point of an open ball there is a smaller ball inside it.
unit: metric
order: 7
status: draft
source: Lecture 11 · Thm 39.4

statement: >-
  Let $x$ be a point of a metric space $M$ and let $\varepsilon > 0$. Then [[conclusion]].
conclusion: >-
  the ball $B_\varepsilon(x) = \{y \in M : d(x,y) < \varepsilon\}$ is an open set

hypotheses: []

proof:
  steps:
    - text: |
        Let $y \in B_\varepsilon(x)$. We need some ball around $y$ lying entirely inside
        $B_\varepsilon(x)$. Take $\delta = \varepsilon - d(x,y)$, which is positive because
        $d(x,y) < \varepsilon$.
    - text: |
        Let $z \in B_\delta(y)$. By the triangle inequality (M3),
        $d(z,x) \le d(z,y) + d(y,x) < \delta + d(x,y) = \varepsilon$, using also
        $d(y,x) = d(x,y)$ (M2). So $z \in B_\varepsilon(x)$.
    - text: |
        So $B_\delta(y) \subset B_\varepsilon(x)$. Every point of the ball has a ball around it
        inside the ball, which is the definition of an open set.
---
