---
title: Convergence via lim sup and lim inf
short: A sequence converges exactly when its lim sup and lim inf agree and are finite.
unit: sequences
order: 15
status: draft
source: Lecture 5 · Ch 20–21

statement: >-
  (i) If $\lim a_n = L$, then $\liminf a_n = \limsup a_n = L$. (ii) If
  $\limsup a_n = \liminf a_n = L$ with $L$ [[finite]], then [[conclusion]].
conclusion: $\lim_{n \to \infty} a_n = L$

hypotheses:
  - id: finite
    label: finite
    meaning: $L$ is a real number, not $\infty$ or $-\infty$.

proof:
  note: >-
    This theorem is stated in lecture without proof (it appears there as "Thm 24"). The
    argument below is the standard one. The hypothesis that $L$ is finite is added to part
    (ii): the lecture's version allows $\limsup a_n = \liminf a_n = \infty$, which happens
    for a sequence such as $a_n = n$ that has no limit.
  steps:
    - text: |
        Write $A_n = \sup\{a_k : k \ge n\}$ and $B_n = \inf\{a_k : k \ge n\}$, so that
        $\limsup a_n = \lim A_n$ and $\liminf a_n = \lim B_n$. Always $B_n \le a_n \le A_n$.
    - text: |
        **(i)** Suppose $a_n \to L$. A convergent sequence is bounded (Thm 13.2), so $A_n$ and
        $B_n$ are real numbers. Let $\varepsilon > 0$. There is $N$ with
        $L - \tfrac\varepsilon2 < a_k < L + \tfrac\varepsilon2$ for every $k > N$. So for $n > N$,
        every term $a_k$ with $k \ge n$ lies in that range, which gives
        $L - \tfrac\varepsilon2 \le B_n \le A_n \le L + \tfrac\varepsilon2$.
    - text: |
        Hence both $A_n$ and $B_n$ are within $\varepsilon$ of $L$ for $n > N$, so both tend to
        $L$: $\limsup a_n = \liminf a_n = L$.
    - text: |
        **(ii)** Suppose $\limsup a_n = \liminf a_n = L$ with $L$ finite. A finite $\limsup$
        means the sequence is bounded above, and a finite $\liminf$ that it is bounded below
        — otherwise these would be $\infty$ and $-\infty$ by definition. So $A_n$ and $B_n$
        are real numbers, and $A_n \to L$, $B_n \to L$.
      uses: [finite]
    - text: |
        Since $B_n \le a_n \le A_n$ and both outer sequences tend to $L$, the Squeeze Theorem
        (Thm 14.3 — a sequence trapped between two with a common limit has that limit) gives
        $a_n \to L$.
      uses: [finite]
---
