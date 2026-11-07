---
title: Bolzano–Weierstrass Theorem
short: Every bounded sequence of real numbers has a convergent subsequence.
unit: sequences
order: 2
status: draft

statement: >-
  Every [[bounded]] sequence of [[real]] numbers has [[conclusion]].
conclusion: a convergent subsequence

formal: |
  Let $\{a_n\}_{n=1}^\infty$ be a bounded sequence in $\mathbb{R}$. Then there is a strictly
  increasing $f : \mathbb{N} \to \mathbb{N}$ such that $\{a_{f(k)}\}_{k=1}^\infty$ converges.
source: Lecture 4 · Thm 18.1

hypotheses:
  - id: bounded
    label: bounded
    meaning: There is $M$ with $|a_n| \le M$ for every $n$.
  - id: real
    label: real
    meaning: >-
      The terms lie in $\mathbb{R}$, so the Completeness Axiom is available.

proof:
  idea: |
    Trap the sequence in an interval and cut it in half over and over, each time keeping
    a half that still contains infinitely many terms. The intervals shrink to a point,
    and the terms picked along the way are squeezed onto it.
  steps:
    - text: |
        Choose a closed interval $[c,d]$ with $a_n \in [c,d]$ for all $n$.
      uses: [bounded]
    - text: |
        Bisect $[c,d]$ into $\left[c, \tfrac{c+d}{2}\right]$ and $\left[\tfrac{c+d}{2}, d\right]$.
        At least one half contains $a_n$ for infinitely many $n$; call it $[c_1, d_1]$.
    - text: |
        Repeating gives nested intervals $[c_1,d_1] \supseteq [c_2,d_2] \supseteq \cdots$, each
        containing $a_n$ for infinitely many $n$, with $d_k - c_k = \dfrac{d-c}{2^k}$.
    - text: |
        Choose $n_1$ with $a_{n_1} \in [c_1,d_1]$, then $n_2 > n_1$ with $a_{n_2} \in [c_2,d_2]$, and
        so on. This is possible precisely because each $[c_k,d_k]$ holds infinitely many terms.
    - text: |
        $\{c_k\}$ is increasing and bounded and $\{d_k\}$ is decreasing and bounded, so by the
        Monotone Convergence Theorem both converge, say to $L$ and $M$.
      uses: [bounded, real]
    - text: |
        $M - L = \lim_k (d_k - c_k) = \lim_k \dfrac{d-c}{2^k} = 0$, so $L = M$.
      uses: [real]
    - text: |
        Since $c_k \le a_{n_k} \le d_k$, the Squeeze Theorem gives
        $\lim_{k \to \infty} a_{n_k} = L$.
---

## Why it matters

Bolzano–Weierstrass is the sequential face of compactness. The Cauchy Criterion and the
Heine–Borel theorem in $\mathbb{R}^n$ are both proved by producing a convergent
subsequence from it, and the proof here — bisect, keep the fat half, repeat — is the
model for many later arguments.
