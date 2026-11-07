---
title: a^(1/n) → 1
short: Taking ever higher roots of a positive number drives it to 1.
unit: sequences
order: 11
status: draft
source: Lecture 4 · Ch 16

statement: >-
  If [[positive]], then [[conclusion]].
conclusion: $\lim_{n \to \infty} a^{1/n} = 1$

hypotheses:
  - id: positive
    label: $a > 0$
    meaning: The number $a$ is strictly positive, so every root $a^{1/n}$ exists (Thm 7.5) and is positive.

proof:
  steps:
    - text: |
        **Suppose first that $a \ge 1$.** Every root $a^{1/n}$ is at least $1$: a positive number
        $b < 1$ has $b^n < 1 \le a$, so it cannot be the $n$th root of $a$. The roots also
        decrease as $n$ grows. If instead $a^{1/n} < a^{1/(n+1)}$ for some $n$, raising both
        sides to the power $n(n+1)$ — which preserves strict order between positive numbers —
        would give $a^{n+1} < a^n$, impossible since $a \ge 1$.
      uses: [positive]
    - text: |
        So $\{a^{1/n}\}$ is decreasing and bounded below by $1$. By the Monotone Convergence
        Theorem (Thm 16.2 — a monotone bounded sequence converges) it has a limit $L$, and $L \ge 1$ because every term is at least $1$
        (Thm 14.2 — limits preserve inequalities).
    - text: |
        By the algebra of limits (Thm 12.6 — the limit of a product is the product of the
        limits), $a^{2/n} = a^{1/n} \cdot a^{1/n}$ tends to $L^2$.
    - text: |
        The terms of $\{a^{2/n}\}$ with even index are $a^{2/(2n)} = a^{1/n}$, so
        $\{a^{1/n}\}$ is a subsequence of $\{a^{2/n}\}$. By Thm 11.2 — every subsequence of a
        convergent sequence has the same limit — it also tends to $L^2$.
        A sequence has only one limit (Thm 10.3), so $L = L^2$.
    - text: |
        Since $L \ge 1$, in particular $L \ne 0$, and dividing $L^2 = L$ by $L$ gives $L = 1$.
      uses: [positive]
    - text: |
        **If $0 < a < 1$,** then $\tfrac1a > 1$, so $(1/a)^{1/n} \to 1$ by the case above. Then
        $a^{1/n} = \dfrac{1}{(1/a)^{1/n}} \to \dfrac11 = 1$ by the algebra of limits (the limit of
        a reciprocal is the reciprocal of a non-zero limit).
      uses: [positive]
---
