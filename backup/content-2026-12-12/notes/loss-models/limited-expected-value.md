---
title: "Limited expected value"
course: "loss-models"
topic: "Coverage modifications"
updated: 2026-12-12
summary: "The limited expected value E[X ^ d] and how it gives the mean payment under a deductible."
---

## Definition

The limited expected value $E[X \wedge d]$ is the expected loss after capping each loss at $d$, where $X \wedge d = \min(X, d)$.

## Key formula

$$
E[X \wedge d] = \int_{0}^{d} S(x)\,dx
$$

With an ordinary deductible $d$, the mean payment per loss is $E[X] - E[X \wedge d]$.

## Worked example

Let $X$ be exponential with mean $\theta = 1000$, so $S(x) = e^{-x/1000}$. Find $E[X \wedge 500]$.

$$
E[X \wedge 500] = \int_{0}^{500} e^{-x/1000}\,dx = 1000\left(1 - e^{-0.5}\right) = 393.47
$$

The mean payment per loss with a deductible of 500 is $1000 - 393.47 = 606.53$.

*Starter note. Krisna will expand it.*
