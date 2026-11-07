---
title: Sequential Continuity
short: A map is continuous at a point exactly when it sends sequences converging there to sequences converging to its value.
unit: metric
order: 10
status: draft
source: Lecture 11 · Thm 40.2

statement: >-
  Let $f : M_1 \to M_2$ be a map between metric spaces and let $x \in M_1$. Then $f$ is
  continuous at $x$ if and only if [[conclusion]].
conclusion: $f(x_n) \to f(x)$ for every sequence $\{x_n\} \subset M_1$ with $x_n \to x$

hypotheses: []

proof:
  steps:
    - text: |
        **If $f$ is continuous at $x$.** Take $x_n \to x$ and let $\varepsilon > 0$. Continuity
        gives $\delta > 0$ with $d_2(f(x), f(y)) < \varepsilon$ whenever $d_1(x, y) < \delta$.
    - text: |
        Since $x_n \to x$, there is $N$ with $d_1(x, x_n) < \delta$ for $n > N$, and then
        $d_2(f(x), f(x_n)) < \varepsilon$. So $f(x_n) \to f(x)$.
    - text: |
        **If every such sequence works.** Suppose $f$ were not continuous at $x$. Then for some
        $\varepsilon > 0$ no $\delta$ works: for each $n$ there is $x_n$ with
        $d_1(x, x_n) < \tfrac1n$ but $d_2(f(x), f(x_n)) \ge \varepsilon$.
    - text: |
        This sequence converges to $x$, so by assumption $f(x_n) \to f(x)$, and from some index
        on $d_2(f(x_n), f(x)) < \varepsilon$. That contradicts the choice of the $x_n$, so $f$ is
        continuous at $x$.
---
