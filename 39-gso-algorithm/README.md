# Exercise: Glowworm Swarm Optimisation (GSO)

## Objective

Implement the **Glowworm Swarm Optimisation (GSO)** algorithm to identify multiple local maxima of a function:

$$
f:\mathbb{R}^d \rightarrow \mathbb{R}
$$

GSO is a population-based optimisation algorithm inspired by the behaviour of glowworms.

Each glowworm moves towards nearby individuals with higher **luciferin levels**, which represent the quality of their positions.

Unlike algorithms that seek a single optimum, GSO aims to discover **multiple local maxima simultaneously**.

---

## 1. Glowworm Representation

Each glowworm $i$ maintains three properties:

- **Position:** $\mathbf{x}_i \in \mathbb{R}^d$
- **Luciferin level:** $l_i$
- **Sensing radius:** $r_i$

Initially, create $N$ glowworms with:

- Random positions within the initialisation range.
- Initial luciferin level $l_i(0)=l_0$.
- Initial sensing radius $r_i(0)=r_0$.

---

## 2. Algorithm

At each generation $t$, perform the following five steps.

### Step 1 — Update Luciferin

For each glowworm, update its luciferin level:

$$
\boxed{
l_i(t+1)=(1-\rho)l_i(t)+\gamma f(\mathbf{x}_i(t))
}
$$

Where:

- $\rho$: Luciferin decay rate.
- $\gamma$: Luciferin enhancement coefficient.
- $f(\mathbf{x}_i(t))$: Objective function evaluated at the current position.

Luciferin depends on both its previous level and the current objective-function value.

### Step 2 — Identify Neighbours

Each glowworm identifies nearby individuals with higher updated luciferin levels:

$$
\boxed{
\mathcal{N}_i(t)=
\left\{
j\ne i:
\|\mathbf{x}_j(t)-\mathbf{x}_i(t)\|<r_i(t),
\quad
l_j(t+1)>l_i(t+1)
\right\}
}
$$

A glowworm $j$ is an eligible neighbour if:

1. It lies within the sensing radius of glowworm $i$.
2. Its luciferin level is higher than that of glowworm $i$.

Distances are Euclidean. A distinct glowworm at the same position can be an eligible neighbour and counts towards sensing-radius adaptation.

### Step 3 — Select a Neighbour

If $\mathcal{N}_i(t)\neq\varnothing$, select one neighbour $j$ randomly, using the probabilities:

$$
\boxed{
p_{ij}(t)=
\frac{l_j(t+1)-l_i(t+1)}
{\displaystyle\sum_{k\in\mathcal{N}_i(t)}
(l_k(t+1)-l_i(t+1))}
}
$$

Glowworms with higher luciferin levels have a greater probability of being selected.

### Step 4 — Update Position

If the selected neighbour $j$ is at a different position, move glowworm $i$ a fixed distance $s$ towards it:

$$
\boxed{
\mathbf{x}_i(t+1)=
\mathbf{x}_i(t)+
s\frac{\mathbf{x}_j(t)-\mathbf{x}_i(t)}
{\|\mathbf{x}_j(t)-\mathbf{x}_i(t)\|}
}
$$

Where $s$ is the movement step size.

Movement is not clipped or reflected at the initialisation range, so a glowworm can overshoot its neighbour or leave that range.

If no eligible neighbours exist, or the selected neighbour is at the same position, the glowworm remains stationary:

$$
\mathbf{x}_i(t+1)=\mathbf{x}_i(t)
$$

**Important:** All position updates must use positions from generation $t$.

### Step 5 — Adapt the Sensing Radius

Each glowworm adjusts its sensing radius according to the number of eligible neighbours:

$$
\boxed{
r_i(t+1)=
\min\left(
r_{\max},
\max\left(
0,\,
r_i(t)+\beta(n_t-|\mathcal{N}_i(t)|)
\right)
\right)
}
$$

Where:

- $r_{\max}$: Maximum sensing radius.
- $\beta$: Radius adaptation coefficient.
- $n_t$: Target number of neighbours.
- $|\mathcal{N}_i(t)|$: Actual number of eligible neighbours.

Thus:

- If a glowworm has fewer than $n_t$ neighbours, its sensing radius increases.
- If it has more than $n_t$ neighbours, its sensing radius decreases.
- The radius always remains between $0$ and $r_{\max}$.

---

## 3. Algorithm Flowchart

```mermaid
flowchart TD
    A([Start]) --> B["Initialise N glowworms"]
    B --> C["Update luciferin for all glowworms"]
    C --> D["Find neighbours with higher luciferin"]
    D --> E{"Eligible neighbours?"}

    E -->|Yes| F["Select neighbour probabilistically"]
    F --> G["Move towards selected neighbour"]

    E -->|No| H["Keep current position"]

    G --> I["Update sensing radius"]
    H --> I

    I --> J{"T generations completed?"}

    J -->|No| C
    J -->|Yes| K["Output final swarm"]

    K --> L([End])
```

---

## 4. Conceptual Diagrams

### 4.1. Neighbourhood Selection

A glowworm only considers neighbours that are:

1. Within its sensing radius.
2. Brighter (higher luciferin) than itself.

```text
                  Sensing radius
               . . . . . . . .
            .                     .
          .          B              .
         .           ●               .
        .                            .
       .                             .
       .        A                    .
       .        ● ---------> ● C     .
       .                             .
        .            ○ D            .
         .                         .
          .                       .
            .                   .
               . . . . . . . .

                          ● E


A: Current glowworm
B: Eligible neighbour (higher luciferin)
C: Eligible neighbour (higher luciferin)
D: Ineligible neighbour (lower luciferin)
E: Ineligible neighbour (outside sensing radius)

The arrow illustrates movement towards selected neighbour C.
```

### 4.2. Convergence Towards Multiple Maxima

Initially, glowworms are distributed randomly throughout the search space.

As optimisation progresses, they form groups around different local maxima.

```text
INITIAL POPULATION

       ●        ●      ●
   ●       ●
        ●        ●       ●
 ●          ●        ●
      ●         ●
   ●       ●          ●


AFTER OPTIMISATION

        ●●●
       ●●●●●
        ●●●


                         ●●●
                        ●●●●
                         ●●


             ●●●
            ●●●●
             ●●●

Each group represents glowworms
concentrated around a different
local maximum.
```

---

## 5. Reference Parameters

The reference implementation uses the following configuration:

| Parameter | Symbol | Value |
|---|---|---:|
| Population size | $N$ | 55 |
| Initial luciferin | $l_0$ | 5.0 |
| Initial sensing radius | $r_0$ | 3.0 |
| Luciferin decay | $\rho$ | 0.4 |
| Luciferin enhancement | $\gamma$ | 0.6 |
| Movement step size | $s$ | 0.03 |
| Radius adaptation | $\beta$ | 0.08 |
| Target neighbours | $n_t$ | 5 |
| Maximum sensing radius | $r_{\max}$ | 5.0 |
| Generations | $T$ | 150 |

For a two-dimensional problem, initialise positions within:

$$
x_i,y_i\in[-3,3]
$$

---

## 6. Termination

Repeat Steps 1–5 for $T$ generations.

The final population should form groups around different local maxima of the objective function.

The algorithm does not guarantee that every local maximum will be discovered.

---

## 7. Student Tasks

1. **Analysis:** Analyse the GSO algorithm and divide it in independent tasks that could be addressed by independent teams. How would you approach the implementation of the algorithm? Which interfaces would you design?

2. **Implementation:** Implement the GSO algorithm. Use the [GSO benchmark functions](docs/gso-benchmark-functions.md) to test your implementation and compare the resulting glowworm clusters with the functions' maxima. See [random numbers with Mersenne Twister](docs/mersenne-twister.md) for reproducible random generation.

3. **Optimisation:** Apply the algorithm to a two-dimensional objective function containing multiple local maxima.

4. **Visualisation:** Plot the glowworm positions at:
   - Initialisation.
   - Intermediate generations.
   - Final generation.

5. **Parameter analysis:** Investigate how the following parameters affect convergence:
   - Movement step size $s$.
   - Target number of neighbours $n_t$.

---

## Expected Outcome

The glowworms should form distinct groups around several local maxima rather than all converging towards a single solution.

The key mechanisms responsible for this behaviour are:

- Local neighbour selection.
- Probabilistic movement.
- Adaptive sensing radii.

**The objective is to discover multiple local optima simultaneously, not necessarily to concentrate the entire population at the global optimum.**
