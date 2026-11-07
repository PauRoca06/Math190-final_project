---
title: Bounded × Null is Null
short: A bounded sequence times a sequence tending to zero tends to zero.
unit: sequences
order: 6
status: draft
source: Lecture 2 · Thm 13.3

statement: >-
  Let $\{a_n\}$ be [[bounded]] and let [[to-zero]]. Then [[conclusion]].
conclusion: $\lim_{n \to \infty} a_n b_n = 0$

hypotheses:
  - id: bounded
    label: bounded
    meaning: There is $M > 0$ with $|a_n| \le M$ for every $n$.
  - id: to-zero
    label: $\lim_{n \to \infty} b_n = 0$
    meaning: The second sequence tends to zero.

proof:
  steps:
    - text: |
        Since $\{a_n\}$ is bounded, there is a number $M > 0$ with $|a_n| \le M$ for every $n$.
      uses: [bounded]
    - text: |
        Let $\varepsilon > 0$. Since $b_n \to 0$, there is $N \in \mathbb{N}$ with
        $|b_n| < \tfrac{\varepsilon}{M}$ for every $n > N$.
      uses: [to-zero]
    - text: |
        For $n > N$, $|a_n b_n| = |a_n|\,|b_n| < M \cdot \tfrac{\varepsilon}{M} = \varepsilon$.
        So $a_n b_n \to 0$.
      uses: [bounded, to-zero]
---
