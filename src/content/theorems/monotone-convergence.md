---
title: Monotone Convergence Theorem
short: A sequence that only moves one way and cannot escape a fixed range must settle down.
unit: sequences
order: 1
status: draft

statement: >-
  If a sequence [[monotone]] and [[bounded]], then [[conclusion]].
conclusion: it has to settle on a single limit

formal: |
  A monotone sequence $\{a_n\}$ of real numbers is convergent if and only if it is bounded.
  If $\{a_n\}$ is increasing and bounded, its limit is $\sup\{a_n : n \in \mathbb{N}\}$.
source: Lecture 4 · Thm 16.2

hypotheses:
  - id: monotone
    label: always moves in the same direction
    meaning: >-
      **Monotone.** Either $a_n \le a_{n+1}$ for every $n$ (increasing), or $a_n \ge a_{n+1}$ for every $n$ (decreasing).
  - id: bounded
    label: never leaves a fixed range
    meaning: >-
      **Bounded.** There is a single number $M$ with $-|M| \le a_n \le |M|$ for every $n$.

proof:
  idea: |
    For an increasing sequence there is only one candidate for the limit: the smallest
    number the sequence never passes. Completeness guarantees that number exists, and
    monotonicity is what stops the sequence from ever falling back away from it.
  steps:
    - text: |
        **If the sequence converges, it is bounded.** This is Thm 13.2, and it uses nothing
        about direction: every convergent sequence is bounded.
    - text: |
        **If the sequence is bounded, it converges.** Take the increasing case. The set of
        values $X = \{a_n : n \in \mathbb{N}\}$ is not empty and has an upper bound, so the
        Completeness Axiom gives it a least upper bound. Call it $L$.
      uses: [bounded]
    - text: |
        Now take any $\varepsilon > 0$. Because $L$ is the *least* upper bound, the smaller
        number $L - \varepsilon$ fails to be an upper bound, so some term of the sequence
        overshoots it: there is an index $N$ with $L - \varepsilon < a_N$.
      uses: [bounded]
    - text: |
        Because the sequence is increasing, no later term ever drops back below $a_N$. That
        is, $a_N \le a_n$ for every $n > N$.
      uses: [monotone]
    - text: |
        Putting the two facts together, every term past $N$ satisfies
        $L - \varepsilon < a_N \le a_n \le L$. So each such term is within $\varepsilon$ of
        $L$, which is exactly what it means to say the sequence converges to $L$.
      uses: [monotone, bounded]
    - text: |
        A decreasing sequence is handled by applying the same argument to $\{-a_n\}$, which
        is increasing.
---

## Why it matters

This is the first theorem in the course that produces a limit out of nothing: it asserts
that a limit exists without ever naming it in advance. Every later existence result —
Bolzano–Weierstrass, the Cauchy Criterion, the number $e$, the convergence of a
non-negative series — is built on it, and so on the Completeness Axiom.
