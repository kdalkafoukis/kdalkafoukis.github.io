---
title: "Beating the fastest known algorithms for Hamiltonian cycles"
description: "Researching together with Claude, we found a quantum algorithm for Hamiltonian cycles and paths in O*(1.633ⁿ), faster than the best known classical and quantum algorithms."
pubDate: "Dec 20 2026"
tags: ["quantum-computing", "algorithms", "ai"]
---

I researched together with Claude (Opus 5.5), and we found a quantum algorithm that decides whether a graph has a Hamiltonian cycle (a route that visits every vertex exactly once) faster than the best known algorithms, classical or quantum. The same holds for Hamiltonian paths.

| Algorithm | Type | Time |
|---|---|---|
| Bellman; Held–Karp (1962) | classical | $O^*(2^n)$ |
| Björklund (2010) | classical | $O^*(1.657^n)$ |
| Ambainis et al. (2019) | quantum | $O^*(1.728^n)$ |
| **Ours** | **quantum** | $\boldsymbol{O^*(1.633^n)}$ |

$n$ is the number of vertices and $O^*$ hides polynomial factors. The result is for undirected graphs.

The same idea also improves two related problems:

| Problem | Best known before | Ours |
|---|---|---|
| $k$-path | $O^*(1.657^k)$ | $O^*(1.633^k)$ |
| 3-set packing | $O^*(3.343^p)$ | $O^*(2.804^p)$ |

The papers are drafts and haven't been peer reviewed yet.

**[Read the full details on GitHub](https://github.com/kdalkafoukis/vibe-researching-with-ai/tree/main/papers/quantum-hamiltonicity)**
