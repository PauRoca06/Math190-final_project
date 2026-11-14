---
title: Every Metric Space has a Completion
short: Any metric space can be enlarged, without changing distances, to one where every Cauchy sequence converges.
unit: compactness
order: 14
status: draft
source: Lecture 14 · Thm 46.7

statement: >-
  Every metric space $(M_1, d_1)$ has a completion: [[conclusion]].
conclusion: >-
  a complete metric space $(M_2, d_2)$ and an isometric embedding $f : M_1 \to M_2$, that is
  $d_2(f(x), f(y)) = d_1(x, y)$ for all $x, y$, which can be chosen so that the closure of
  $f(M_1)$ is all of $M_2$

hypotheses: []

proof:
  note: >-
    The lecture splits the proof into claims C1–C7; the steps below follow them in order.
    Step 1 adds the remark that equivalent sequences give equivalent distances, which C3
    uses.
  steps:
    - text: |
        **The points of $M_2$.** Let $\mathcal{L}$ be the set of all Cauchy sequences in
        $M_1$. Call two of them $\{x_n\}$ and $\{y_n\}$ *equivalent* when
        $d_1(x_n, y_n) \to 0$. This is an equivalence relation (C1): every sequence is
        equivalent to itself since $d_1(x_n, x_n) = 0$; the relation is symmetric because
        $d_1$ is; and if $d_1(x_n, y_n) \to 0$ and $d_1(y_n, z_n) \to 0$, the triangle
        inequality gives $d_1(x_n, z_n) \le d_1(x_n, y_n) + d_1(y_n, z_n) \to 0$. Let $M_2$ be
        the set of equivalence classes, and write $[\{x_n\}]$ for the class of $\{x_n\}$.
    - text: |
        **The distance on $M_2$** (C2). For two Cauchy sequences $\{x_n\}$, $\{y_n\}$, the
        real numbers $d_1(x_n, y_n)$ form a Cauchy sequence. Given $\varepsilon > 0$, choose
        $N$ with $d_1(x_n, x_m) < \varepsilon/2$ and $d_1(y_n, y_m) < \varepsilon/2$ for
        $n, m > N$. The triangle inequality, used twice, gives
        $d_1(x_n, y_n) \le d_1(x_n, x_m) + d_1(x_m, y_m) + d_1(y_m, y_n)$, so
        $d_1(x_n, y_n) - d_1(x_m, y_m) < \varepsilon$, and swapping $n$ and $m$ gives the same
        bound on the absolute value.
    - text: |
        By the Cauchy Criterion (Thm 19.3: a Cauchy sequence of real numbers converges), this
        sequence has a limit, and we define
        $d_2([\{x_n\}], [\{y_n\}]) = \lim_{n \to \infty} d_1(x_n, y_n)$.
    - text: |
        This does not depend on which sequences represent the two classes (C3). If $\{x_n'\}$
        is equivalent to $\{x_n\}$ and $\{y_n'\}$ to $\{y_n\}$, the same use of the triangle
        inequality gives
        $|d_1(x_n', y_n') - d_1(x_n, y_n)| \le d_1(x_n', x_n) + d_1(y_n, y_n')$, and the right
        side tends to $0 + 0$. So the two limits agree, and $d_2$ is well defined.
    - text: |
        **$d_2$ is a metric, and $M_1$ sits inside $M_2$** (C4). $d_2$ is non-negative, as a
        limit of non-negative numbers. Symmetry and the triangle inequality pass to the limit
        from those of $d_1$. If $d_2([\{x_n\}], [\{y_n\}]) = 0$ then $d_1(x_n, y_n) \to 0$,
        which says the two classes are the same. Now send each point $x$ of $M_1$ to the class
        $f(x)$ of the constant sequence $x, x, x, \dots$. Then
        $d_2(f(x), f(y)) = \lim d_1(x, y) = d_1(x, y)$, so $f$ is an isometric embedding.
    - text: |
        **Every point of $M_2$ is a limit of points of $f(M_1)$** (C5). Let
        $X = [\{x_n\}]$. Given $\varepsilon > 0$, choose $N$ with $d_1(x_n, x_m) < \varepsilon$
        for $n, m > N$. Then for each $n > N$,
        $d_2(f(x_n), X) = \lim_{m \to \infty} d_1(x_n, x_m) \le \varepsilon$. So
        $f(x_n) \to X$.
    - text: |
        It follows (C6) that the closure of $f(M_1)$ is all of $M_2$: every $X$ in $M_2$ is the
        limit of the sequence $f(x_n)$ of points of $f(M_1)$, so it is a limit point of
        $f(M_1)$ or a point of it.
    - text: |
        **$M_2$ is complete** (C7). Let $\{X_n\}$ be a Cauchy sequence in $M_2$. By step 7,
        for each $n$ there is a point $y_n$ of $M_1$ with $d_2(f(y_n), X_n) < 1/n$.
    - text: |
        The sequence $\{y_n\}$ is Cauchy in $M_1$. Given $\varepsilon > 0$, choose $N$ with
        $N > 3/\varepsilon$ and $d_2(X_n, X_m) < \varepsilon/3$ for $n, m > N$. Since $f$
        preserves distances,
        $d_1(y_n, y_m) = d_2(f(y_n), f(y_m)) \le d_2(f(y_n), X_n) + d_2(X_n, X_m) + d_2(X_m, f(y_m))$,
        and each of the three terms is less than $\varepsilon/3$.
    - text: |
        So $Y = [\{y_n\}]$ is a point of $M_2$, and by step 6, $f(y_n) \to Y$. Then
        $d_2(X_n, Y) \le d_2(X_n, f(y_n)) + d_2(f(y_n), Y) < 1/n + d_2(f(y_n), Y) \to 0$. So
        $X_n \to Y$: every Cauchy sequence in $M_2$ converges.
---
