---
title: "Term insurance"
course: "life-insurance-1"
topic: "Term insurance"
updated: 2026-12-12
summary: "The actuarial present value of an n-year term insurance, with a two-year worked example."
---

## Definition

An $n$-year term insurance pays a benefit of 1 at the end of the year of death if the insured dies within $n$ years, and nothing otherwise.

## Key formula

$$
A^{1}_{x:\overline{n}|} = \sum_{k=0}^{n-1} v^{k+1}\, {}_k p_x\, q_{x+k}
$$

where $v = 1/(1+i)$, $\,{}_k p_x$ is the probability of surviving $k$ years from age $x$, and $q_{x+k}$ is the probability of dying in the next year.

## Worked example

Let $i = 0.05$, $q_x = 0.1$ and $q_{x+1} = 0.2$. Find the APV of a 2-year term insurance of 1 on $(x)$.

$$
A^{1}_{x:\overline{2}|} = \frac{0.1}{1.05} + \frac{0.9 \times 0.2}{1.05^{2}} = 0.09524 + 0.16327 = 0.25850
$$

*Starter note. Krisna will expand it.*
