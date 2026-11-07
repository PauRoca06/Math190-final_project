---
title: Extreme Value Theorem
short: A continuous function on a closed bounded interval attains a maximum and a minimum.
unit: continuity
order: 3
status: draft

statement: >-
  If $f$ is [[continuous]] on the [[closed]] and [[bounded]] interval $[a,b]$, then
  [[conclusion]].
conclusion: $f$ attains a maximum and a minimum on $[a,b]$

formal: |
  Let $f : [a,b] \to \mathbb{R}$ be continuous. Then there exist $c, d \in [a,b]$ such that
  $f(c) \le f(x) \le f(d)$ for every $x \in [a,b]$.
source: Lecture 8 · Thm 34.4

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point $c \in [a,b]$.
  - id: closed
    label: closed
    meaning: $[a,b]$ contains its endpoints.
  - id: bounded
    label: bounded
    meaning: $a$ and $b$ are real numbers.

proof:
  idea: |
    The supremum $M$ of the values exists. If $f$ never reached $M$, then $1/(M-f)$ would
    be a perfectly good continuous function — and therefore bounded, which would push
    every value of $f$ strictly below $M$ and contradict $M$ being the *least* upper bound.
  steps:
    - text: |
        By the Boundedness Theorem $f$ is bounded on $[a,b]$, so
        $M = \sup\{f(x) : x \in [a,b]\}$ exists by the Completeness Axiom.
      uses: [continuous, closed, bounded]
    - text: |
        We must find $d \in [a,b]$ with $f(d) = M$. Suppose no such $d$ exists, so
        $f(x) < M$ for every $x \in [a,b]$.
    - text: |
        Then $g(x) = \dfrac{1}{M - f(x)}$ is defined on all of $[a,b]$, and it is continuous
        there by the algebra of continuous functions (Thm 33.2), the denominator never being $0$.
      uses: [continuous]
    - text: |
        By the Boundedness Theorem applied to $g$, there is $N$ with $g(x) < N$ for all
        $x \in [a,b]$.
      uses: [closed, bounded]
    - text: |
        But $\dfrac{1}{M - f(x)} < N$ rearranges to $f(x) < M - \dfrac{1}{N}$ for every $x$, so
        $M - \tfrac1N$ is an upper bound smaller than $M$ — contradicting $M = \sup f$.
      uses: [continuous, closed, bounded]
    - text: |
        Hence some $d \in [a,b]$ has $f(d) = M$. Applying the same argument to $-f$ produces
        $c \in [a,b]$ with $f(c) = \inf f$.
---

## Why it matters

Lecture 12 proves the Extreme Value Theorem again (Thm 42.6), this time for any
continuous real-valued function on a **compact** metric space. Comparing the two
statements shows what "closed and bounded interval" was ever being used for: it was a
stand-in for compactness, and nothing else.
