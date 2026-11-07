---
title: Monotone Convergence Theorem
short: A monotone sequence converges exactly when it is bounded.
unit: sequences
order: 1
status: draft

statement: >-
  If a sequence $\{a_n\}$ is [[monotone]] and [[bounded]], then [[conclusion]].
conclusion: $\{a_n\}$ converges

formal: |
  A monotone sequence $\{a_n\}$ of real numbers is convergent if and only if it is
  bounded. If $\{a_n\}$ is increasing and bounded, then $\lim_{n \to \infty} a_n = \sup\{a_n : n \in \mathbb{N}\}$.
source: Lecture 4 · Thm 16.2

hypotheses:
  - id: monotone
    label: monotone
    meaning: >-
      $a_n \le a_{n+1}$ for every $n$ (increasing), or $a_n \ge a_{n+1}$ for every $n$ (decreasing).
  - id: bounded
    label: bounded
    meaning: >-
      There is $M \in \mathbb{R}$ with $-|M| \le a_n \le |M|$ for every $n$.

proof:
  idea: |
    For an increasing sequence the supremum of its terms is the only candidate for the
    limit. Completeness provides that supremum, and monotonicity is what stops the
    sequence from ever coming back down below it.
  steps:
    - text: |
        **($\Rightarrow$)** If $\{a_n\}$ converges then it is bounded, by Thm 13.2. This direction
        needs no monotonicity.
    - text: |
        **($\Leftarrow$)** Assume $\{a_n\}$ is increasing. The set $X = \{a_n : n \in \mathbb{N}\}$ is
        non-empty and bounded above, so by the Completeness Axiom $L = \sup X$ exists.
      uses: [bounded]
    - text: |
        Let $\varepsilon > 0$. Since $L - \varepsilon$ is not an upper bound for $X$, there is
        $N \in \mathbb{N}$ with $L - \varepsilon < a_N$.
      uses: [bounded]
    - text: |
        Because $\{a_n\}$ is increasing, $a_N \le a_n$ for all $n > N$.
      uses: [monotone]
    - text: |
        Hence $L - \varepsilon < a_N \le a_n \le L < L + \varepsilon$ for all $n > N$, that is
        $|a_n - L| < \varepsilon$. So $\lim_{n \to \infty} a_n = L$. The decreasing case follows by
        applying this to $\{-a_n\}$.
      uses: [monotone, bounded]
---

## Why it matters

This is the first theorem in the course that produces a limit out of nothing: it asserts
convergence without ever naming the limit in advance. Every later existence result —
Bolzano–Weierstrass, the Cauchy Criterion, the number $e$, the convergence of a
non-negative series — is built on it, and through it on the Completeness Axiom.
