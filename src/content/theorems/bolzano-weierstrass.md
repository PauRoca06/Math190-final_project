---
title: Bolzano–Weierstrass Theorem
short: Every bounded sequence of real numbers has a convergent subsequence.
unit: sequences
order: 13
status: draft
source: Lecture 4 · Thm 18.1

statement: >-
  Let $\{a_n\}_{n=1}^\infty$ be a [[bounded]] sequence of [[real]] numbers. Then
  [[conclusion]].
conclusion: >-
  $\{a_n\}$ has a convergent subsequence — there is a strictly increasing
  $f : \mathbb{N} \to \mathbb{N}$ such that $\{a_{f(k)}\}_{k=1}^\infty$ converges

hypotheses:
  - id: bounded
    label: bounded
    meaning: There is a number $M$ with $|a_n| \le M$ for every $n$.
    counterexample:
      text: |
        Suppose $\{a_n\}$ is not bounded. Take $a_n = n$, which is not bounded. As
        $n \to \infty$ the sequence diverges to infinity, so every subsequence of $\{a_n\}$
        diverges to infinity as well: since $f$ is strictly increasing, $f(k) \ge k$, so
        $a_{f(k)} = f(k) \ge k$. Thus $\{a_n\}$ has no convergent subsequence.
  - id: real
    fixed: true
    label: real
    meaning: >-
      The terms lie in $\mathbb{R}$, so the Completeness Axiom — and with it the Monotone
      Convergence Theorem — is available.

proof:
  steps:
    - text: |
        Because the sequence is bounded, we can choose a closed interval $[c,d]$ that
        contains every term.
      uses: [bounded]
    - text: |
        Cut $[c,d]$ into two halves. At least one half must contain $a_n$ for infinitely many
        indices $n$ — if each half held only finitely many, there would be only finitely
        many terms altogether. Keep such a half and call it $[c_1, d_1]$.
    - text: |
        Cut that half in two and keep going. This builds a nested chain
        $[c_1,d_1] \supseteq [c_2,d_2] \supseteq \cdots$, every one of them still containing
        infinitely many terms, with the $k$th having length $\dfrac{d-c}{2^k}$.
    - text: |
        Now choose terms one at a time. Take any $n_1$ with $a_{n_1}$ in $[c_1,d_1]$. Since
        $[c_2,d_2]$ still holds infinitely many terms, we can find $n_2$ **larger than** $n_1$
        with $a_{n_2}$ in $[c_2,d_2]$, and so on. The indices keep increasing, so what we have
        built really is a subsequence.
    - text: |
        The left endpoints $c_k$ increase and never pass $d$; the right endpoints $d_k$
        decrease and never fall below $c$. So both are monotone and bounded, and the Monotone
        Convergence Theorem — a monotone bounded sequence converges — gives each of them a
        limit. Call the limits $L$ and $L'$.
      uses: [bounded, real]
    - text: |
        By the algebra of limits (the limit of a difference is the difference of the limits),
        $L' - L = \lim_k (d_k - c_k) = \lim_k (d - c)\left(\tfrac12\right)^k$, and this is $0$ by
        Thm 16.3 ($a^n \to 0$ when $|a| < 1$). So the two limits are the same number.
      uses: [real]
    - text: |
        Each chosen term is trapped between the endpoints, $c_k \le a_{n_k} \le d_k$, and both
        outer sequences tend to $L$. By the Squeeze Theorem — a sequence caught between two
        sequences with a common limit shares that limit — the chosen terms tend to $L$ too.
---
