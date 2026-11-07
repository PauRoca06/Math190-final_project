---
title: Limits Preserve Inequalities
short: If one sequence is never above another, neither is its limit.
unit: sequences
order: 7
status: draft
source: Lecture 2 · Thm 14.2

statement: >-
  Let $\lim a_n = L$ and $\lim b_n = M$, and suppose [[le]]. Then [[conclusion]].
conclusion: $L \le M$

hypotheses:
  - id: le
    label: $a_n \le b_n$ for every $n \in \mathbb{N}$
    meaning: The first sequence is never above the second.

proof:
  note: Thm 14.2 is stated in lecture without proof. The argument below is the standard one.
  steps:
    - text: |
        Suppose instead that $L > M$, and let $\varepsilon = \tfrac{L - M}{2} > 0$. The point
        $\tfrac{L + M}{2}$ lies exactly halfway between the two limits.
    - text: |
        From some index on, $a_n$ is within $\varepsilon$ of $L$, so $a_n > L - \varepsilon = \tfrac{L+M}{2}$;
        and from some index on, $b_n$ is within $\varepsilon$ of $M$, so $b_n < M + \varepsilon = \tfrac{L+M}{2}$.
    - text: |
        Beyond both indices, $b_n < \tfrac{L+M}{2} < a_n$ — contradicting $a_n \le b_n$. So
        $L \le M$.
      uses: [le]
---
