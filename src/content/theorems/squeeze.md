---
title: Squeeze Theorem
short: A sequence trapped between two sequences with the same limit shares that limit.
unit: sequences
order: 8
status: draft
source: Lecture 2 · Thm 14.3

statement: >-
  Let $\{a_n\}$, $\{b_n\}$, $\{c_n\}$ be sequences with [[between]], and suppose
  $\lim a_n = L$ and $\lim c_n = M$, [[same-limit]]. Then [[conclusion]].
conclusion: $\lim_{n \to \infty} b_n = L$

hypotheses:
  - id: between
    fixed: true
    label: $a_n \le b_n \le c_n$ for every $n$
    meaning: The middle sequence is trapped between the outer two.
  - id: same-limit
    label: with $L = M$
    meaning: The two outer sequences converge to the same number.

proof:
  note: Thm 14.3 is stated in lecture without proof. The argument below is the standard one.
  steps:
    - text: |
        Let $\varepsilon > 0$. Since $a_n \to L$, from some index on $a_n > L - \varepsilon$; since
        $c_n \to M = L$, from some index on $c_n < L + \varepsilon$.
      uses: [same-limit]
    - text: |
        Beyond both indices,
        $L - \varepsilon < a_n \le b_n \le c_n < L + \varepsilon$, so $|b_n - L| < \varepsilon$.
        Hence $b_n \to L$.
      uses: [between, same-limit]
---
