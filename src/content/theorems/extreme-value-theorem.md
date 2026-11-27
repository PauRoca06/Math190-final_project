---
title: Extreme Value Theorem
short: A continuous function on a closed bounded interval attains a maximum and a minimum.
unit: continuity
order: 10
status: draft
source: Lecture 8 · Thm 34.4

statement: >-
  Let $I$ be a [[closed]], [[bounded]] interval, and let $f : I \to \mathbb{R}$ be
  [[continuous]] on $I$. Then [[conclusion]].
conclusion: >-
  there exist $c, d \in I$ with $f(c) \le f(x) \le f(d)$ for every $x \in I$ — that is,
  $f$ attains a minimum at $c$ and a maximum at $d$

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
  note: >-
    Two additions to the lecture's proof. It cites Thm 33.2 for the continuity of
    $1/(M - f)$, but Thm 33.2 as stated in lecture does not cover quotients; the version on
    this site does, with the extension explained there. And the lecture proves only that the
    maximum is attained; the minimum (step 6) is supplied.

    The statement calls the interval $I$ rather than $[a,b]$, so that taking away
    "closed" or "bounded" does not leave the brackets asserting it anyway. In the proof
    $I = [a,b]$.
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
        point of $[a,b]$. Constant functions are continuous straight from the definition, so
        $M - f$ is continuous, and then $g$ is continuous by Thm 33.2 — combinations of
        continuous functions are continuous, including a quotient whose denominator is never
        zero.
      uses: [continuous]
    - text: |
        Applying the Boundedness Theorem again, this time to the continuous function $g$, gives
        a number $N$ with $g(x) < N$ for every $x$ in $[a,b]$.
      uses: [continuous, closed, bounded]
    - text: |
        Both $M - f(x)$ and $N$ are positive ($N > g(x) > 0$), so $\dfrac{1}{M - f(x)} < N$
        rearranges to $f(x) < M - \dfrac{1}{N}$ for every $x$. So
        $M - \tfrac1N$ is an upper bound for the values and it is smaller than $M$ — which
        contradicts $M$ being the *least* upper bound.
      uses: [continuous, closed, bounded]
    - text: |
        So some point $d$ does satisfy $f(d) = M$. The function $-f = (-1) \cdot f$ is continuous
        too, as a product with a constant (Thm 33.2), so running the whole argument on $-f$
        produces a point $c$ where $-f$ is largest — that is, where $f$ attains its smallest
        value.
      uses: [continuous, closed, bounded]
---
