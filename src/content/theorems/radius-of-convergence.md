---
title: Radius of Convergence
short: A power series converges absolutely inside a symmetric interval and diverges outside it.
unit: series
order: 13
status: ready
source: Lecture 6 · Thm 27.2

statement: >-
  Let $t \in \mathbb{R}$, let $\sum_{n=1}^\infty a_n (x - t)^n$ be a power series about $t$,
  let $L = \limsup_{n \to \infty} |a_n|^{1/n}$, and set $R = 0$ if $L = \infty$, $R = 1/L$
  if $0 < L < \infty$, and $R = \infty$ if $L = 0$, and let $x \in \mathbb{R}$. If $|x - t|
  \le R$ [[inside]], then [[conclusion]]. If $|x - t| > R$, the series diverges at $x$.
conclusion: the series converges absolutely at $x$

hypotheses:
  - id: inside
    label: with $|x - t| \ne R$
    meaning: The point $x$ lies strictly within distance $R$ of the centre $t$.
    counterexample:
      text: |
        Suppose we allow $|x - t| = R$. Take the geometric series $\sum_{n=1}^\infty x^n$, a power
        series about $t = 0$ with $a_n = 1$ for every $n$, so that $L = \limsup_{n \to \infty}
        1^{1/n} = 1$ and $R = 1$.
      why: |
        We have that for $x = 1$, $|x - t| = 1 = R$, and every term is $x^n = 1^n = 1$. The terms do
        not tend to $0$, so by the Term Test the series diverges.

proof:
  note: >-
    The lecture writes $|x - t| < R$. That is written here as "$|x - t| \le R$ with $|x
    - t| \ne R$", so that dropping it leaves exactly the boundary, the one case the
    theorem does not decide.
  steps:
    - text: |
        **If $L = \infty$,** so that the roots $|a_n|^{1/n}$ are unbounded, and $x \ne t$: then
        $|a_n|^{1/n} > \tfrac{1}{|x - t|}$ for infinitely many $n$, which says
        $|a_n (x - t)^n| > 1$ for infinitely many $n$. The terms do not tend to $0$, so by the
        Term Test (Thm 22.3 — the terms of a convergent series tend to $0$) the series diverges. Here $R = 0$, so this is the divergence claim.
    - text: |
        **If $L$ is finite,** apply the Root Test (Thm 26.7 — a series converges absolutely when
        the lim sup of the $n$th roots of its sizes is below $1$, and diverges when it is above
        $1$) to the terms $a_n (x - t)^n$. Their
        $n$th roots are $|a_n (x - t)^n|^{1/n} = |a_n|^{1/n}\,|x - t|$, and multiplying by the
        fixed number $|x - t| \ge 0$ multiplies the lim sup by it too. So the relevant lim sup
        is $|x - t|\,L$.
    - text: |
        The Root Test gives absolute convergence when $|x - t|\,L < 1$ and divergence when
        $|x - t|\,L > 1$. If $0 < L < \infty$ these say $|x - t| < \tfrac1L = R$ and
        $|x - t| > R$ respectively.
      uses: [inside]
    - text: |
        If $L = 0$, then $|x - t|\,L = 0 < 1$ for every $x$, so the series converges absolutely
        everywhere — consistent with $R = \infty$.
---
