---
title: Extreme Value Theorem
short: A continuous function on a closed bounded interval attains a maximum and a minimum.
unit: continuity
order: 3
status: draft
source: Lecture 8 · Thm 34.4

statement: >-
  Let $f : [a,b] \to \mathbb{R}$ be [[continuous]] on the [[closed]], [[bounded]]
  interval $[a,b]$. Then [[conclusion]].
conclusion: >-
  there exist $c, d \in [a,b]$ with $f(c) \le f(x) \le f(d)$ for every $x \in [a,b]$ —
  that is, $f$ attains a minimum at $c$ and a maximum at $d$

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point $c$ of $[a,b]$.
  - id: closed
    label: closed
    meaning: The interval $[a,b]$ contains both of its endpoints.
  - id: bounded
    label: bounded
    meaning: $a$ and $b$ are real numbers, so the interval has finite length.

proof:
  steps:
    - text: |
        By the Boundedness Theorem — a continuous function on a closed bounded interval is
        bounded (Thm 34.3) — the values of $f$ form a bounded set, so by the Completeness
        Axiom that set has a least upper bound. Call it $M$.
      uses: [continuous, closed, bounded]
    - text: |
        We must produce a point $d$ in $[a,b]$ where the value is exactly $M$. Suppose no such
        point exists, so that $f(x) < M$ for every $x$ in $[a,b]$.
    - text: |
        Then $M - f(x)$ is never zero, so $g(x) = \dfrac{1}{M - f(x)}$ is defined at every
        point of $[a,b]$. It is continuous there by Thm 33.2 — sums, products and quotients
        of continuous functions are continuous wherever the denominator is non-zero.
      uses: [continuous]
    - text: |
        Applying the Boundedness Theorem again, this time to $g$, gives a number $N$ with
        $g(x) < N$ for every $x$ in $[a,b]$.
      uses: [closed, bounded]
    - text: |
        Rearranging $\dfrac{1}{M - f(x)} < N$ gives $f(x) < M - \dfrac{1}{N}$ for every $x$. So
        $M - \tfrac1N$ is an upper bound for the values and it is smaller than $M$ — which
        contradicts $M$ being the *least* upper bound.
      uses: [continuous, closed, bounded]
    - text: |
        So some point $d$ does satisfy $f(d) = M$. Running the whole argument on $-f$ produces
        a point $c$ where $f$ attains its smallest value.
---
