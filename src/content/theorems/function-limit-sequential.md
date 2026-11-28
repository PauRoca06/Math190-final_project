---
title: Sequential Criterion for Limits
short: A function has limit L at a exactly when it sends every sequence approaching a to one approaching L.
unit: continuity
order: 1
status: draft
source: Lecture 7 · Thm 31.2

statement: >-
  Let $f : X \to \mathbb{R}$ with $X \subset \mathbb{R}$, let $a$ be an accumulation point
  of $X$, and let $L \in \mathbb{R}$. Then $\lim_{x \to a} f(x) = L$ if and only if
  [[conclusion]] for every sequence $\{a_n\} \subset X$ with $a_n \to a$ and [[avoids-a]].
conclusion: $\lim_{n \to \infty} f(a_n) = L$

hypotheses:
  - id: avoids-a
    label: $a_n \ne a$ for every $n$
    meaning: >-
      The sequences being tested never land on the point $a$ itself — matching the
      $0 < |x - a|$ in the definition of a limit.
    counterexample:
      text: |
        Suppose that we allow $a_n = a$ for some $n$. Consider the function
        $f : \mathbb{R} \to \mathbb{R}$ defined by $f(x) = 0$ for $x \ne a$ and $f(a) = 1$. Then
        $\lim_{x \to a} f(x) = 0$, since $f(x) = 0$ whenever $0 < |x - a|$, so $L = 0$; but this
        limit does not coincide with the value $f(a) = 1$. Take the constant sequence $a_n = a$,
        which converges to $a$. Then $f(a_n) = 1$ for every $n$, so
        $\lim_{n \to \infty} f(a_n) = 1 \ne L$.

proof:
  steps:
    - text: |
        **Suppose $\lim_{x \to a} f(x) = L$.** Take a sequence $\{a_n\} \subset X$ with
        $a_n \to a$ and $a_n \ne a$, and let $\varepsilon > 0$. By the definition of the limit
        there is $\delta > 0$ with $|f(x) - L| < \varepsilon$ whenever $x \in X$ and
        $0 < |x - a| < \delta$.
    - text: |
        Since $a_n \to a$, there is $N$ with $|a_n - a| < \delta$ for $n > N$. Because no term
        equals $a$, in fact $0 < |a_n - a| < \delta$, so $|f(a_n) - L| < \varepsilon$. Hence
        $f(a_n) \to L$.
      uses: [avoids-a]
    - text: |
        **Suppose instead that $\lim_{x \to a} f(x) = L$ fails.** Then there is some
        $\varepsilon > 0$ for which no $\delta$ works: for every $\delta > 0$ some $x \in X$ has
        $0 < |x - a| < \delta$ but $|f(x) - L| \ge \varepsilon$.
    - text: |
        Apply this with $\delta = \tfrac1n$ for each $n$: it produces $a_n \in X$ with
        $0 < |a_n - a| < \tfrac1n$ and $|f(a_n) - L| \ge \varepsilon$.
    - text: |
        This sequence satisfies $a_n \to a$ — because $\tfrac1n \to 0$, which is the Archimedean
        Property: for every $\varepsilon > 0$ some $\tfrac1N$ is smaller — and $a_n \ne a$, yet
        $f(a_n)$ stays at least $\varepsilon$ away from $L$, so it does not tend to $L$. That
        contradicts the assumption that every such sequence works, so the limit is $L$.
---
