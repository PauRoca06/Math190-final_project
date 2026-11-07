---
title: A Norm Defines a Metric
short: Measuring the length of v − w gives a distance between v and w.
unit: metric
order: 1
status: draft
source: Lecture 8 · Lemma, Ch 69

statement: >-
  If $\|\cdot\|$ is a [[norm]] on a real vector space $V$, then [[conclusion]].
conclusion: $d(v,w) = \|v - w\|$ is a metric on $V$

hypotheses:
  - id: norm
    label: norm
    meaning: >-
      It satisfies (N1) $\|v\| \ge 0$ with equality only for $v = 0$, (N2)
      $\|\lambda v\| = |\lambda|\,\|v\|$, and (N3) $\|v + w\| \le \|v\| + \|w\|$.

proof:
  steps:
    - text: |
        **(M1)** By (N1), $d(v,w) = \|v - w\| \ge 0$, and $d(v,w) = 0$ forces $v - w = 0$, that is
        $v = w$. Conversely $d(v,v) = \|0\| = 0$, since by (N2) $\|0 \cdot v\| = 0 \cdot \|v\| = 0$.
      uses: [norm]
    - text: |
        **(M2)** By (N2) with $\lambda = -1$,
        $d(v,w) = \|v - w\| = \|(-1)(w - v)\| = |-1|\,\|w - v\| = d(w,v)$.
      uses: [norm]
    - text: |
        **(M3)** By (N3),
        $d(v,z) = \|(v - w) + (w - z)\| \le \|v - w\| + \|w - z\| = d(v,w) + d(w,z)$.
      uses: [norm]
---
