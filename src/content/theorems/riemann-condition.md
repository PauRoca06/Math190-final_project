---
title: Riemann’s Condition for Integrability
short: A bounded function is integrable exactly when its upper and lower sums can be squeezed together.
unit: integration
order: 1
status: draft
source: Lecture 17 · Thm 51.8

statement: >-
  Let $f : [a,b] \to \mathbb{R}$ be bounded. Then $f$ is Riemann integrable on $[a,b]$ if
  and only if [[conclusion]].
conclusion: >-
  for every $\varepsilon > 0$ there is a partition $P$ of $[a,b]$ whose upper and lower sums
  satisfy $U(f,P) - L(f,P) < \varepsilon$
hypotheses: []

proof:
  note: >-
    The lecture's definition of the lower sum reads $L(f,P) = \sum \Delta x_i$; the $m_i$ is
    missing, and is restored here and on the map. Its definition of a partition ends with
    $x_n < b$, where $x_n = b$ is meant.
  steps:
    - text: |
        Two facts from the lecture are used. Lemma 51.5: adding points to a partition can
        only raise the lower sum and lower the upper sum. Cor 51.7: the lower integral is at
        most the upper integral.
    - text: |
        **If $f$ is integrable**, call its integral $I$. Let $\varepsilon > 0$. $I$ is the
        supremum of the lower sums, so $I - \tfrac\varepsilon2$ is not an upper bound for
        them: there is a partition $P_L$ with $L(f,P_L) > I - \tfrac\varepsilon2$.
        Likewise $I$ is the infimum of the upper sums, so there is $P_U$ with
        $U(f,P_U) < I + \tfrac\varepsilon2$.
    - text: |
        Let $P = P_L \cup P_U$, which adds points to each of them. By Lemma 51.5,
        $U(f,P) \le U(f,P_U)$ and $L(f,P) \ge L(f,P_L)$, so
        $U(f,P) - L(f,P) \le U(f,P_U) - L(f,P_L) < \varepsilon$.
    - text: |
        **Conversely**, suppose that for every $\varepsilon > 0$ there is such a partition
        $P$. The upper integral is the infimum of the upper sums, so it is at most
        $U(f,P)$; the lower integral is at least $L(f,P)$. With Cor 51.7,
        $$\begin{aligned} 0 &\le \overline{\int_a^b} f - \underline{\int_a^b} f \\ &\le U(f,P) - L(f,P) < \varepsilon. \end{aligned}$$
    - text: |
        A number in $[0, \varepsilon)$ for every $\varepsilon > 0$ is $0$. So the upper and
        lower integrals are equal, which is what it means for $f$ to be integrable.
---
