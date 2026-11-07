---
title: Cauchy Criterion
short: In ℝ, a sequence converges exactly when its terms bunch together.
unit: sequences
order: 3
status: draft

statement: >-
  A [[cauchy]] sequence of [[real]] numbers [[conclusion]].
conclusion: converges

formal: |
  A sequence $\{a_n\}$ in $\mathbb{R}$ is convergent if and only if it is Cauchy: for every
  $\varepsilon > 0$ there is $N \in \mathbb{N}$ such that $|a_n - a_m| < \varepsilon$ for all
  $n, m \ge N$.
source: Lecture 4 · Thm 19.1 and Thm 19.3

hypotheses:
  - id: cauchy
    label: Cauchy
    meaning: >-
      For every $\varepsilon > 0$ there is $N$ with $|a_n - a_m| < \varepsilon$ whenever $n, m \ge N$.
  - id: real
    label: real
    meaning: >-
      The terms lie in $\mathbb{R}$, where Bolzano–Weierstrass is available.

proof:
  idea: |
    A Cauchy sequence is bounded, so it has a convergent subsequence. Once one
    subsequence lands near a point, the Cauchy condition forces the entire tail to
    follow it there.
  steps:
    - text: |
        **($\Rightarrow$)** If $a_n \to L$, pick $N$ with $|a_n - L| < \varepsilon/2$ for $n > N$.
        Then $|a_n - a_m| \le |a_n - L| + |L - a_m| < \varepsilon$ for $n, m \ge N$ (Thm 19.1).
    - text: |
        **($\Leftarrow$)** First, $\{a_n\}$ is bounded: taking $\varepsilon = 1$ gives $N$ with
        $|a_n - a_N| < 1$ for $n \ge N$, so $|a_n| \le \max\{1 + |a_N|, |a_1|, \dots, |a_{N-1}|\}$.
      uses: [cauchy]
    - text: |
        By Bolzano–Weierstrass there is a subsequence $\{a_{n_k}\}$ with $\lim_{k \to \infty} a_{n_k} = L$.
      uses: [real]
    - text: |
        Let $\varepsilon > 0$. Choose $N$ with $|a_n - a_m| < \varepsilon/2$ for $n, m \ge N$, and
        choose $k$ with $n_k \ge N$ and $|a_{n_k} - L| < \varepsilon/2$.
      uses: [cauchy]
    - text: |
        For $n > N$, $|a_n - L| \le |a_n - a_{n_k}| + |a_{n_k} - L| < \tfrac{\varepsilon}{2} + \tfrac{\varepsilon}{2} = \varepsilon$.
        So $a_n \to L$.
      uses: [cauchy]
---

## Why it matters

The Cauchy Criterion is the only convergence test that never mentions the limit. That
makes it the right tool when the limit has no name — and it is the property that is
taken as the *definition* of completeness in a general metric space, where no order and
no supremum are available.
