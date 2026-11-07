---
title: Bolzano–Weierstrass Theorem
short: However a bounded sequence jumps about, some infinite part of it closes in on a point.
unit: sequences
order: 2
status: draft

statement: >-
  However wildly a sequence of [[real]] numbers jumps about, so long as it [[bounded]],
  you can always pick out infinitely many of its terms, in order, that [[conclusion]].
conclusion: close in on a single value

formal: |
  Let $\{a_n\}_{n=1}^\infty$ be a bounded sequence of real numbers. Then it has a convergent
  subsequence: there is a strictly increasing $f : \mathbb{N} \to \mathbb{N}$ such that
  $\{a_{f(k)}\}_{k=1}^\infty$ converges.
source: Lecture 4 · Thm 18.1

hypotheses:
  - id: real
    label: real
    meaning: >-
      **Real.** The terms lie in $\mathbb{R}$, so the Completeness Axiom — and with it the Monotone Convergence Theorem — is available.
  - id: bounded
    label: never leaves a fixed range
    meaning: >-
      **Bounded.** There is a number $M$ with $|a_n| \le M$ for every $n$.

proof:
  idea: |
    Trap the sequence inside an interval, then cut the interval in half again and again,
    each time keeping a half that still contains infinitely many terms. The halves shrink
    to a single point, and the terms picked along the way are squeezed onto it.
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
        decrease and never fall below $c$. By the Monotone Convergence Theorem both
        sequences converge. Call their limits $L$ and $M$.
      uses: [bounded, real]
    - text: |
        Their difference is $M - L = \lim_k (d_k - c_k) = \lim_k \dfrac{d-c}{2^k} = 0$, so the
        two limits are in fact the same number.
      uses: [real]
    - text: |
        Each chosen term is trapped between the endpoints, $c_k \le a_{n_k} \le d_k$, and both
        outer sequences tend to $L$. By the Squeeze Theorem the chosen terms tend to $L$ as well.
---

## Why it matters

Bolzano–Weierstrass is the sequential face of compactness. The Cauchy Criterion and
Heine–Borel in $\mathbb{R}^n$ are both proved by extracting a convergent subsequence from
it, and the method of proof — cut in half, keep the crowded half, repeat — is the model
for many later arguments in the course.
