---
title: Heine–Cantor Theorem
short: A continuous function on a compact space is uniformly continuous.
unit: compactness
order: 5
status: draft

statement: >-
  If $f : M_1 \to M_2$ is [[continuous]] and $M_1$ is [[compact]], then [[conclusion]].
conclusion: $f$ is uniformly continuous

formal: |
  Let $(M_1, d_1)$ and $(M_2, d_2)$ be metric spaces with $M_1$ compact, and let
  $f : M_1 \to M_2$ be continuous. Then for every $\varepsilon > 0$ there is $\delta > 0$
  such that $d_1(x,y) < \delta$ implies $d_2(f(x), f(y)) < \varepsilon$, for all $x, y \in M_1$.
source: Lecture 13 · Thm 44.5

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $M_1$.
  - id: compact
    label: compact
    meaning: Every open cover of $M_1$ has a finite subcover.

proof:
  idea: |
    Continuity gives every point its own $\delta_x$, and there is no reason for the
    infimum of infinitely many of them to be positive. Compactness cuts the list down to
    finitely many, and a finite set of positive numbers has a positive minimum.
  steps:
    - text: |
        Let $\varepsilon > 0$. For each $x \in M_1$ continuity gives $\delta_x > 0$ with
        $d_2(f(x), f(y)) < \tfrac{\varepsilon}{2}$ whenever $d_1(x,y) < \delta_x$.
      uses: [continuous]
    - text: |
        The balls $B_{\delta_x/2}(x)$ form an open cover of $M_1$, since $x$ lies in its own ball.
    - text: |
        By compactness there are $x_1, \dots, x_n$ with
        $M_1 = B_{\delta_{x_1}/2}(x_1) \cup \cdots \cup B_{\delta_{x_n}/2}(x_n)$.
      uses: [compact]
    - text: |
        Set $\delta = \tfrac12\min\{\delta_{x_1}, \dots, \delta_{x_n}\} > 0$. This is where
        finiteness is essential: an infinite set of positive numbers can have infimum $0$.
      uses: [compact]
    - text: |
        Suppose $d_1(y,z) < \delta$. Then $y \in B_{\delta_{x_i}/2}(x_i)$ for some $i$, and
        $d_1(z, x_i) \le d_1(z,y) + d_1(y, x_i) < \delta + \tfrac{\delta_{x_i}}{2} \le \delta_{x_i}$.
      uses: [compact]
    - text: |
        So both $y$ and $z$ are within $\delta_{x_i}$ of $x_i$, giving
        $d_2(f(y), f(z)) \le d_2(f(y), f(x_i)) + d_2(f(x_i), f(z)) < \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{2} = \varepsilon$.
      uses: [continuous]
---

## Why it matters

Uniform continuity is what you need to control a function's behaviour by a single
$\delta$ — in later courses, to prove that continuous functions are Riemann integrable,
and to interchange limits with integrals. Heine–Cantor says compactness buys you that
upgrade for free.
