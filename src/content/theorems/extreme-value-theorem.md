---
title: Extreme Value Theorem
short: A continuous function on a closed bounded interval really attains a highest and a lowest value.
unit: continuity
order: 3
status: draft

statement: >-
  A function with [[continuous]] on an interval that [[closed]] and [[bounded]]
  [[conclusion]].
conclusion: actually reaches a highest and a lowest value somewhere on that interval

formal: |
  Let $f : [a,b] \to \mathbb{R}$ be continuous. Then there exist $c, d \in [a,b]$ such that
  $f(c) \le f(x) \le f(d)$ for every $x \in [a,b]$. That is, $f$ attains a minimum at $c$
  and a maximum at $d$.
source: Lecture 8 · Thm 34.4

hypotheses:
  - id: continuous
    label: no jumps or breaks
    meaning: >-
      **Continuous.** $f$ is continuous at every point of $[a,b]$.
  - id: closed
    label: includes its endpoints
    meaning: >-
      **Closed.** The interval $[a,b]$ contains both of its endpoints.
  - id: bounded
    label: has finite length
    meaning: >-
      **Bounded.** $a$ and $b$ are real numbers.

proof:
  idea: |
    The least upper bound $M$ of the values exists. If the function never actually
    reached $M$, then $1/(M - f)$ would be a perfectly ordinary continuous function — and
    therefore bounded, which would push every value of $f$ strictly below $M$ and
    contradict $M$ being the *least* upper bound.
  steps:
    - text: |
        By the Boundedness Theorem the function is bounded on $[a,b]$, so the set of its
        values has a least upper bound. Call it $M$.
      uses: [continuous, closed, bounded]
    - text: |
        We must produce a point $d$ in $[a,b]$ where the value is exactly $M$. Suppose no such
        point exists, so that $f(x) < M$ for every $x$ in $[a,b]$.
    - text: |
        Then the quantity $M - f(x)$ is never zero, so $g(x) = \dfrac{1}{M - f(x)}$ is defined
        at every point of $[a,b]$, and it is continuous there by the algebra of continuous
        functions (Thm 33.2).
      uses: [continuous]
    - text: |
        Applying the Boundedness Theorem to $g$ gives a number $N$ with $g(x) < N$ for every
        $x$ in $[a,b]$.
      uses: [closed, bounded]
    - text: |
        Rearranging $\dfrac{1}{M - f(x)} < N$ gives $f(x) < M - \dfrac{1}{N}$ for every $x$. So
        $M - \tfrac1N$ is an upper bound for the values, and it is smaller than $M$ — which
        contradicts $M$ being the least upper bound.
      uses: [continuous, closed, bounded]
    - text: |
        So some point $d$ does satisfy $f(d) = M$. Running the whole argument on $-f$ produces
        a point $c$ where the function attains its smallest value.
---

## Why it matters

Lecture 12 proves the Extreme Value Theorem a second time (Thm 42.6), now for any
continuous real-valued function on a **compact** metric space. Comparing the two
statements shows what "closed and bounded interval" was ever being used for: it was
standing in for compactness, and for nothing else.
