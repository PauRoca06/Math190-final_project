---
title: Convergence in ℝⁿ is Coordinatewise
short: A sequence of points in ℝⁿ converges exactly when each coordinate does.
unit: metric
order: 5
status: draft
source: Lecture 10 · Thm 37.2

statement: >-
  Let $\{a^{(k)}\}$ be a sequence in [[euclidean]] and let $a = (a_1, \dots, a_n)$. Then
  $a^{(k)} \to a$ if and only if [[conclusion]].
conclusion: $\lim_{k \to \infty} a^{(k)}_j = a_j$ for each coordinate $j = 1, \dots, n$

hypotheses:
  - id: euclidean
    label: $\mathbb{R}^n$
    meaning: >-
      Finitely many coordinates, with the Euclidean distance
      $d(x,y) = \big(\sum_i (x_i - y_i)^2\big)^{1/2}$.

proof:
  steps:
    - text: |
        **If $a^{(k)} \to a$.** Fix a coordinate $j$. One coordinate's difference is at most the
        whole distance: $|a^{(k)}_j - a_j| \le \big(\sum_{i=1}^n (a^{(k)}_i - a_i)^2\big)^{1/2} = d(a^{(k)}, a)$.
    - text: |
        So once $d(a^{(k)}, a) < \varepsilon$, the $j$th coordinate is within $\varepsilon$ of $a_j$
        too. Hence each coordinate converges.
    - text: |
        **If every coordinate converges.** Let $\varepsilon > 0$. For each $j$ choose $N_j$ with
        $|a^{(k)}_j - a_j| < \tfrac{\varepsilon}{\sqrt n}$ for all $k > N_j$.
      uses: [euclidean]
    - text: |
        There are only $n$ coordinates, so $N = \max\{N_1, \dots, N_n\}$ exists. For $k > N$,
        $d(a^{(k)}, a) = \big(\sum_{i=1}^n (a^{(k)}_i - a_i)^2\big)^{1/2} < \big(n \cdot \tfrac{\varepsilon^2}{n}\big)^{1/2} = \varepsilon$.
        So $a^{(k)} \to a$.
      uses: [euclidean]
---
