---
title: Limits are Unique
short: A sequence cannot converge to two different numbers.
unit: sequences
order: 2
status: draft
source: Lecture 3 · Thm 10.3

statement: >-
  If a sequence $\{a_n\}$ has a limit, then [[conclusion]].
conclusion: that limit is unique

hypotheses: []

proof:
  steps:
    - text: |
        Suppose $\{a_n\}$ converges both to $L$ and to $L'$, with $L \ne L'$. Let
        $\varepsilon = \tfrac{|L - L'|}{2}$, which is positive.
    - text: |
        Because $a_n \to L$, there is $N$ with $|a_n - L| < \varepsilon$ for all $n > N$; because
        $a_n \to L'$, there is $N'$ with $|a_n - L'| < \varepsilon$ for all $n > N'$.
    - text: |
        Take any $n$ larger than both $N$ and $N'$. By the triangle inequality,
        $|L - L'| \le |L - a_n| + |a_n - L'| < 2\varepsilon = |L - L'|$.
    - text: |
        A number cannot be strictly smaller than itself, so the assumption $L \ne L'$ was
        impossible. Hence $L = L'$.
---
