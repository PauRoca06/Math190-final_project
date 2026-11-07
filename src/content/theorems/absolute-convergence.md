---
title: Absolute Convergence
short: If a series converges with its signs removed, it converges with them.
unit: series
order: 8
status: draft
source: Lecture 5 · Ch 26

statement: >-
  If [[absolute]], then [[conclusion]].
conclusion: >-
  $\sum a_n$ converges, and $\left|\sum_{n=1}^\infty a_n\right| \le \sum_{n=1}^\infty |a_n|$

hypotheses:
  - id: absolute
    label: $\sum |a_n|$ converges
    meaning: The series converges absolutely.

proof:
  steps:
    - text: |
        Split each term into its positive and negative parts: let $p_n = a_n$ and $q_n = 0$ when
        $a_n \ge 0$, and $p_n = 0$ and $q_n = -a_n$ when $a_n < 0$. Both are non-negative, and
        $a_n = p_n - q_n$ while $|a_n| = p_n + q_n$.
    - text: |
        The partial sums of $\sum p_n$ are bounded:
        $p_1 + \cdots + p_n \le |a_1| + \cdots + |a_n| \le \sum_{k=1}^\infty |a_k|$. By Thm 24.1 — a
        series of non-negative terms converges exactly when its partial sums are bounded —
        $\sum p_n$ converges. The same argument shows $\sum q_n$ converges.
      uses: [absolute]
    - text: |
        By Thm 23.1 — convergent series can be subtracted term by term — the series
        $\sum a_n = \sum p_n - \sum q_n$ converges.
      uses: [absolute]
    - text: |
        For the inequality: by the triangle inequality each partial sum satisfies
        $\left|\sum_{k=1}^n a_k\right| \le \sum_{k=1}^n |a_k| \le \sum_{k=1}^\infty |a_k|$, the last
        sum being a finite number.
      uses: [absolute]
    - text: |
        As $n \to \infty$ the left side tends to $\left|\sum_{k=1}^\infty a_k\right|$, because
        $\big||x| - |y|\big| \le |x - y|$. Limits preserve inequalities (Thm 14.2), so
        $\left|\sum_{n=1}^\infty a_n\right| \le \sum_{n=1}^\infty |a_n|$.
      uses: [absolute]
---
