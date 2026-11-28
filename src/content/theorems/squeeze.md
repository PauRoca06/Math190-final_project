---
title: Squeeze Theorem
short: A sequence trapped between two sequences with the same limit shares that limit.
unit: sequences
order: 8
status: ready
source: Lecture 2 · Thm 14.3

statement: >-
  Let $\{a_n\}$, $\{b_n\}$, $\{c_n\}$ be sequences of real numbers with [[between]], and
  suppose $\lim_{n \to \infty} a_n = L$ and $\lim_{n \to \infty} c_n = M$, [[same-limit]].
  Then [[conclusion]].
conclusion: $\lim_{n \to \infty} b_n = L$

hypotheses:
  - id: between
    fixed: true
    label: $a_n \le b_n \le c_n$ for every $n$
    meaning: The middle sequence is trapped between the outer two.
  - id: same-limit
    label: with $L = M$
    meaning: The two outer sequences converge to the same number.
    counterexample:
      text: |
        Suppose that $L \ne M$. Since $a_n \le c_n$ for every $n$ and limits preserve inequalities,
        $L < M$. Take the constant sequences $a_n = L$, $b_n = \frac{L+M}{2}$ and $c_n = M$, so that
        $a_n \le b_n \le c_n$ for every $n$.
      why: |
        Then $\{b_n\}$ converges to $\frac{L+M}{2}$, but since $L < M$ we have $\frac{L+M}{2} \in
        (L, M)$, so the limit is not equal to $L$.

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
