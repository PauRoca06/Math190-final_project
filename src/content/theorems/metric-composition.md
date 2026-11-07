---
title: Composition of Continuous Maps
short: Following one continuous map by another gives a continuous map.
unit: metric
order: 14
status: draft
source: Lecture 11 · Cor 40.6

statement: >-
  Let $g : M_1 \to M_2$ and $f : M_2 \to M_3$ be maps between metric spaces. If [[g-cont]]
  and [[f-cont]], then [[conclusion]].
conclusion: >-
  $f \circ g : M_1 \to M_3$ is continuous

hypotheses:
  - id: g-cont
    label: $g$ is continuous
    meaning: The first map is continuous at every point of $M_1$.
  - id: f-cont
    label: $f$ is continuous
    meaning: The second map is continuous at every point of $M_2$.

proof:
  steps:
    - text: |
        By Thm 40.5 — a map is continuous exactly when the preimage of every open set is open —
        it is enough to show that $(f \circ g)^{-1}(U)$ is open for each open $U \subset M_3$.
    - text: |
        Since $f$ is continuous, $f^{-1}(U)$ is open in $M_2$.
      uses: [f-cont]
    - text: |
        Since $g$ is continuous, $g^{-1}\big(f^{-1}(U)\big)$ is open in $M_1$.
      uses: [g-cont]
    - text: |
        And $g^{-1}\big(f^{-1}(U)\big) = (f \circ g)^{-1}(U)$: a point is sent into $U$ by
        $f \circ g$ exactly when $g$ sends it into $f^{-1}(U)$. So $(f \circ g)^{-1}(U)$ is open.
---
