---
title: aⁿ → 0 for |a| < 1
short: Powers of a number smaller than 1 in size shrink to zero.
unit: sequences
order: 10
status: draft
source: Lecture 4 · Thm 16.3

statement: >-
  If [[small]], then [[conclusion]].
conclusion: $\lim_{n \to \infty} a^n = 0$

hypotheses:
  - id: small
    label: $|a| < 1$
    meaning: The number $a$ lies strictly between $-1$ and $1$.

proof:
  steps:
    - text: |
        If $a = 0$, every power is $0$ and there is nothing to prove.
    - text: |
        **If $0 < a < 1$.** Then $a^{n+1} = a \cdot a^n < a^n$, so the sequence $\{a^n\}$ is
        decreasing, and it stays in $[0,1]$. By the Monotone Convergence Theorem (Thm 16.2 —
        a monotone bounded sequence converges) it has a limit. Call it $L$.
      uses: [small]
    - text: |
        The sequence $\{a^{n+1}\}$ is the original one with its first term removed, so it has
        the same limit $L$ (Thm 11.2 — subsequences inherit the limit). But
        $a^{n+1} = a \cdot a^n$, and a constant multiple of a convergent sequence tends to that
        multiple of the limit (Thm 12.2–12.9 (ii)), so its limit is also $aL$. Hence $L = aL$.
    - text: |
        That says $L(1 - a) = 0$, and $a \ne 1$, so $L = 0$.
      uses: [small]
    - text: |
        **If $-1 < a < 0$.** Then $a^n = (-1)^n |a|^n$, so $-|a|^n \le a^n \le |a|^n$. Since
        $0 < |a| < 1$, the previous case gives $|a|^n \to 0$, and so $-|a|^n \to 0$ too, as a
        constant multiple. By the Squeeze Theorem (Thm 14.3 — a sequence trapped between two
        sequences with a common limit has that limit), $a^n \to 0$.
      uses: [small]
---
