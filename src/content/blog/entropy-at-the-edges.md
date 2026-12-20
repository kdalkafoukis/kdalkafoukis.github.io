---
title: "What if certainty is never really 0 or 1? A thought on entropy at the edges"
description: "What if certainty is physically unreachable? A toy entropy that blows up at the edges of the probability simplex instead of dropping to zero."
pubDate: "Apr 15 2026"
tags: ["entropy", "information-theory", "physics"]
---

*Originally published on [Medium](https://medium.com/@kdalkafoukis/what-if-certainty-is-never-really-0-or-1-a-thought-on-entropy-at-the-edges-d1ff8d6615be) on April 15, 2026.*

*Disclaimer up front: I'm not a researcher. I'm a software developer by trade, and a computer science + physics enthusiast on the side. This post is a bunch of thoughts I've been turning over. LLMs helped me write and organize it — the ideas are mine, the phrasing is partly theirs. Some of this might already exist under a name I don't know, or I might just be wrong.*

## Where this came from

I was working through the equations for Hamiltonian paths on a quantum computer. Thinking about the probabilities — you get some genuinely rare events in there — I was thinking about one question:

**What if certainty is never truly 0 or 1?**

Not just "in practice it's hard to reach" — but what if the boundary of the probability simplex is something physical reality is *forbidden* from touching? What if there's always some residual probability mass leaking around, no matter how confident you are?

That took me to Shannon entropy:

$$
H(p) = -\sum_i p_i \ln p_i
$$

And to the weird thing it does at the boundary. When a distribution becomes near-deterministic, the entropy goes to zero:

$$
H(p) \to 0
$$

The measure says "nothing is uncertain here," even though from an operational point of view, the rare complement — "anything except the dominant outcome" — is an extremely informative event. Shannon weights each surprisal by its own probability, so rare things get almost no vote.

That struck me as off. If p = 0 and p = 1 are unreachable in principle, then the entropy shouldn't *approach* a number there. It should *blow up*. Certainty itself should cost infinity.

## A toy proposal: let the entropy diverge at the boundary

Here is the binary case, just to have something concrete:

$$
H(p) = -p \ln p - (1-p) \ln(1-p)
$$

Now add a term that explodes as p → 0 or p → 1:

$$
\mathcal{H}^{\log}_\mu(p) = H(p) - \mu \sum_i \bigl[\ln p_i + \ln(1-p_i)\bigr]
$$

The extra piece is just the *unweighted* surprisal of occurrence plus the unweighted surprisal of non-occurrence, summed over outcomes. Shannon multiplies each surprisal by its probability; this doesn't. So rare events actually register.

If logarithmic isn't sharp enough, swap in polynomial blow-up:

$$
\mathcal{H}^{\mathrm{pol}}_{\alpha,\lambda}(p) = H(p) + \lambda \sum_i \!\left[\frac{1}{p_i^\alpha} + \frac{1}{(1-p_i)^\alpha}\right]
$$

And if you want to stack orders of divergence, with a positive-integer truncation K, you get two natural families.

A geometric one:

$$
\mathcal{H}^{\mathrm{geom}}_{\alpha,\lambda,K}(p) = H(p) + \lambda \sum_i \sum_{k=1}^{K} \left[\frac{1}{p_i^{k\alpha}} + \frac{1}{(1-p_i)^{k\alpha}}\right]
$$

And a harmonic one, gentler on the high orders:

$$
\mathcal{H}^{\mathrm{harm}}_{\alpha,\lambda,K}(p) = H(p) + \lambda \sum_i \sum_{k=1}^{K} \frac{1}{k}\left[\frac{1}{p_i^{k\alpha}} + \frac{1}{(1-p_i)^{k\alpha}}\right]
$$

In every case the first term is exactly the Shannon entropy; only the barrier changes.

Pick the flavor of divergence you believe in. The intuition is the same: certainty is a wall. The closer you get, the more it costs.

## Why this kind of makes sense to me

If you plot Shannon entropy against one of these rare-event versions on a binary distribution, Shannon is the familiar bump that smoothly drops to zero at both edges. The rare-event version looks similar in the middle but *bends upward* near the edges and runs off to infinity. The bulk still looks Shannon-ish, but the boundary becomes a barrier.

![Shannon vs. the boundary-divergent entropy on a binary distribution](/images/entropy_comparison.png)

That shape feels right to me for any system where reaching certainty is physically impossible. You recover Shannon exactly in the limit μ → 0 (or λ → 0), and at finite but small values the two agree in the bulk while the boundary becomes expensive. Rare events and near-certain events both contribute a lot, symmetrically.

There's also a fun operational reading. Under i.i.d. sampling, 1/pᵢ is the expected waiting time to first observe outcome i, and −ln pᵢ is the log of that expected waiting time. So the extra term is, roughly, a penalty proportional to *how long you'd have to wait* to see each outcome and each complement.

Rare outcomes take forever. The entropy tells you so.

## Open questions

Is this just a reparametrization of something already known, or is there a real connection to why physical systems don't sit on the boundary?

In quantum mechanics, the uncertainty principle forbids simultaneous certainty in conjugate variables. You cannot pin position and momentum both to a delta function. Something always leaks. Is that the same kind of "the boundary is unreachable" statement as the one that would motivate a divergent entropy?

I genuinely don't know. It could be:

- A real connection to uncertainty principles or to third-law-of-thermodynamics style "unreachable" boundaries.
- Just the old **log-barrier** from interior-point optimization wearing an entropy costume — the logarithmic form is literally the Frisch / Fiacco–McCormick barrier on the simplex.
- Better framed as a **cost function** or a **regularizer**, not an entropy. That might be the honest reading — I'm calling it an entropy because the shape looks like Shannon plus something, but maybe "entropy + barrier" is a more accurate name than "new entropy."
- Already published under Rényi, Tsallis, or something adjacent, and I just haven't found the right paper.

I don't have a strong claim here. I have a shape that I find suggestive, and a suspicion that *unreachability of certainty* is the right physical motivation to look for.

## Feedback welcome

If you spot a mistake, a cleaner framing, or a paper I should be reading, please let me know — corrections are genuinely welcome. I'd rather find out than keep guessing.

And if any of this sparks something and you want to talk it through, reach out for a chat. I'd love that.

Thanks for reading.
