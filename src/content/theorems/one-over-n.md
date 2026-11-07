---
title: 1/n → 0
short: The simplest limit worked out from the definition.
unit: sequences
order: 1
status: draft
source: Lecture 3 · Lemma, Ch 10

statement: >-
  [[conclusion]].
conclusion: $\lim_{n \to \infty} \tfrac1n = 0$

hypotheses: []

proof:
  steps:
    - text: |
        Let $\varepsilon > 0$. By the Archimedean Property — however small a positive number
        is, some $\tfrac1n$ is smaller — there is $N \in \mathbb{N}$ with $\tfrac1N < \varepsilon$.
    - text: |
        For every $n > N$ we then have $0 < \tfrac1n < \tfrac1N < \varepsilon$, so
        $\left|\tfrac1n - 0\right| < \varepsilon$. That is exactly the definition of
        $\tfrac1n \to 0$.
---
