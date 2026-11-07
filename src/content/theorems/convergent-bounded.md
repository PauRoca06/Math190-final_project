---
title: Convergent Sequences are Bounded
short: Every convergent sequence stays inside some fixed range.
unit: sequences
order: 5
status: draft
source: Lecture 3 · Thm 13.2

statement: >-
  If a sequence $\{a_n\}$ [[converges]], then [[conclusion]].
conclusion: $\{a_n\}$ is bounded

hypotheses:
  - id: converges
    label: converges
    meaning: There is a real number $L$ with $\lim_{n \to \infty} a_n = L$.

proof:
  steps:
    - text: |
        Let $L$ be the limit and apply the definition with $\varepsilon = 1$: there is
        $N \in \mathbb{N}$ with $|a_n - L| < 1$ for every $n > N$.
      uses: [converges]
    - text: |
        For those $n$, the triangle inequality gives
        $|a_n| \le |a_n - L| + |L| < 1 + |L|$.
      uses: [converges]
    - text: |
        Only the finitely many terms $a_1, \dots, a_N$ are left, and a finite list of numbers
        has a largest size. So every term satisfies
        $|a_n| \le M = \max\{1 + |L|, |a_1|, \dots, |a_N|\}$.
---
