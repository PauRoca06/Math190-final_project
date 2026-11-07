---
title: Relatively Open and Closed Sets
short: The open and closed sets of a subspace are the traces of open and closed sets of the whole space.
unit: metric
order: 15
status: draft
source: Lecture 12 · Thm 41.2

statement: >-
  Let $(M,d)$ be a metric space and $X \subset M$, with the relative metric. Then
  [[conclusion]].
conclusion: >-
  (i) $C \subset X$ is relatively closed if and only if $C = X \cap C_1$ for some closed
  $C_1 \subset M$; and (ii) $U \subset X$ is relatively open if and only if $U = X \cap U_1$
  for some open $U_1 \subset M$

hypotheses: []

proof:
  note: >-
    The lecture proves only one direction of (i) — the first step below. The rest is
    supplied here, proving (ii) directly and deducing the other direction of (i) from it by
    taking complements.
  steps:
    - text: |
        **(i), if $C = X \cap C_1$ with $C_1$ closed in $M$.** Let $x \in X$ be a limit point of $C$:
        there is a sequence $\{x_n\}$ in $C$ with $x_n \to x$. The sequence lies in $C_1$, which is
        closed, so $x \in C_1$, and therefore $x \in X \cap C_1 = C$. So $C$ is relatively closed.
    - text: |
        **(ii), if $U = X \cap U_1$ with $U_1$ open in $M$.** For $x \in U$ some ball $B_\varepsilon(x)$
        lies in $U_1$. The relative ball is $B_\varepsilon(x) \cap X$, which lies in $U_1 \cap X = U$.
        So $U$ is relatively open.
    - text: |
        **(ii), if $U$ is relatively open.** Each $x \in U$ has a radius $\varepsilon_x$ with
        $B_{\varepsilon_x}(x) \cap X \subset U$. Let $U_1 = \bigcup_{x \in U} B_{\varepsilon_x}(x)$. It is
        open in $M$, because open balls are open (Thm 39.4) and any union of open sets is open
        (Thm 39.6).
    - text: |
        Then $X \cap U_1$ is the union of the sets $B_{\varepsilon_x}(x) \cap X$, each inside $U$, so
        $X \cap U_1 \subset U$; and every $x \in U$ lies in its own ball, so $U \subset X \cap U_1$.
        Hence $U = X \cap U_1$.
    - text: |
        **(i), if $C$ is relatively closed.** By Thm 39.5 — a set is open exactly when its
        complement is closed — applied in the metric space $X$, the complement $X \setminus C$ is
        relatively open. By (ii) it equals $X \cap U_1$ for some open $U_1 \subset M$. Then
        $C = X \cap (M \setminus U_1)$, and $M \setminus U_1$ is closed in $M$, again by Thm 39.5.
---
