# Benchmark Functions for Glowworm Swarm Optimisation (GSO)

The reference implementation of Glowworm Swarm Optimisation (GSO) includes three two-dimensional objective functions, denoted by $J_1$, $J_2$, and $J_3$.

These functions can be used to evaluate the ability of GSO to identify multiple local maxima.

For comparison, consider the bounded benchmark objective:

$$
\max_{(x,y)\in D} J(x,y)
$$

where $D\subseteq\mathbb{R}^2$ is the benchmark region used to compare results. The reference implementation uses its configured range only to initialise positions; it does not clip or reflect movement at the boundary, so glowworms can leave that range. The bounded objectives below therefore describe comparison regions, not constraints enforced by the implementation.

The contour plots can be regenerated with `python3 docs/generate-benchmark-plots.py` using NumPy and Matplotlib.

---

## 1. Function J1 — Peaks Function

The first benchmark is the **Peaks function**, a nonlinear function with multiple local maxima and minima.

It is defined as:

$$
\boxed{
\begin{aligned}
J_1(x,y)={}&3(1-x)^2e^{-x^2-(y+1)^2}\\
&-10\left(\frac{x}{5}-x^3-y^5\right)e^{-x^2-y^2}\\
&-\frac{1}{3}e^{-(x+1)^2-y^2}
\end{aligned}
}
$$

### Characteristics

- Two-dimensional, continuous, nonlinear function.
- Contains multiple local maxima and minima.
- Different peaks have different heights.
- Suitable for testing whether GSO can discover several distinct optima.

### Search Domain

The example configuration uses:

$$
\boxed{
(x,y)\in[-3,3]^2
}
$$

![Contour plot of J1 over the benchmark region, showing asymmetric peaks and valleys.](benchmark-j1-peaks.svg)

### Optimisation Objective

$$
\boxed{
\max_{(x,y)\in[-3,3]^2}J_1(x,y)
}
$$

This is the function selected in the repository's example simulation.

---

## 2. Function J2 — Rastrigin Function

The second benchmark is the two-dimensional **Rastrigin function**, a widely used multimodal optimisation benchmark.

It is defined as:

$$
\boxed{
J_2(x,y)=
20+x^2+y^2
-10\cos(2\pi x)
-10\cos(2\pi y)
}
$$

### Characteristics

- Two-dimensional, continuous, nonlinear function.
- Contains many regularly distributed local extrema.
- Exhibits a periodic structure due to the cosine terms.
- Useful for evaluating the ability of GSO to maintain multiple groups around different optima.

### Search Domain

A commonly used domain for the Rastrigin function is:

$$
\boxed{
(x,y)\in[-5.12,5.12]^2
}
$$

This is a suggested benchmark domain, not a domain fixed by the Clojure implementation.

![Contour plot of J2 over the benchmark region, showing a regular pattern of extrema.](benchmark-j2-rastrigin.svg)

### Optimisation Objective

Since GSO maximises its objective function, the corresponding task is:

$$
\boxed{
\max_{(x,y)\in D}J_2(x,y)
}
$$

**Note:** The Rastrigin function is conventionally used as a minimisation benchmark, with its global minimum at $(0,0)$.

When used directly with this GSO implementation, the algorithm instead searches for maxima.

---

## 3. Function J3 — Oscillatory Radial Function

The third benchmark is a radially symmetric function with an oscillatory component.

It is defined as:

$$
\boxed{
J_3(x,y)=
(x^2+y^2)^{1/4}
\left[
1+\sin^2\left(
50(x^2+y^2)^{1/10}
\right)
\right]
}
$$

### Characteristics

- Two-dimensional, continuous function.
- Radially symmetric around the origin.
- Contains oscillations that generate multiple concentric regions of local maxima.
- Useful for testing how GSO distributes glowworms across different promising regions.

The function depends only on the distance from the origin:

$$
r=\sqrt{x^2+y^2}
$$

It can therefore be written as:

$$
\boxed{
J_3(r)=
r^{1/2}
\left[
1+\sin^2(50r^{1/5})
\right]
}
$$

### Search Domain

A possible domain for experimentation is:

$$
\boxed{
(x,y)\in[-10,10]^2
}
$$

This is a suggested domain, not a domain fixed by the implementation.

![Contour plot of J3 over the benchmark region, showing concentric oscillations.](benchmark-j3-radial.svg)

The plot samples a finite grid, so the very closely spaced oscillations near the origin are not fully resolved.

### Optimisation Objective

$$
\boxed{
\max_{(x,y)\in[-10,10]^2}J_3(x,y)
}
$$

Unlike J1, whose peaks occur at isolated locations, J3 contains concentric rings of local maxima.

---

## 4. Comparison of Benchmark Functions

| Property | J1 — Peaks | J2 — Rastrigin | J3 — Radial |
|---|---|---|---|
| Dimensions | 2 | 2 | 2 |
| Multimodal | Yes | Yes | Yes |
| Symmetry | Asymmetric | Symmetric | Radial |
| Local optima | Isolated peaks | Regularly distributed | Concentric rings |
| Main difficulty | Discovering peaks of different heights | Maintaining multiple groups | Exploring radial oscillations |
| Suggested domain | $[-3,3]^2$ | $[-5.12,5.12]^2$ | $[-10,10]^2$ |

---

## 5. Reference Simulation Configuration

The Clojure repository includes an example configuration using the J1 function.

| Parameter | Value |
|---|---:|
| Objective function | J1 |
| Dimensions | 2 |
| Initialisation range | $[-3,3]^2$ |
| Population size | 55 |
| Initial luciferin | 5.0 |
| Initial sensing radius | 3.0 |
| Luciferin decay | 0.4 |
| Luciferin enhancement | 0.6 |
| Movement step size | 0.03 |
| Radius adaptation coefficient | 0.08 |
| Target number of neighbours | 5 |
| Maximum sensing radius | 5.0 |
| Recorded generations | 150 |
| Random seed | 324324 |

---

## 6. Tasks

For each benchmark function:

1. **Visualise the objective function** using a three-dimensional surface plot or a two-dimensional contour plot.

2. **Run the GSO algorithm** using the reference parameters.

3. **Visualise the swarm evolution**, showing glowworm positions at:
   - Initialisation.
   - Intermediate generations.
   - Final generation.

4. **Identify the local maxima** discovered by the algorithm.

5. **Compare the results** obtained for the three functions.

6. **Discuss the following questions:**
   - Does GSO discover multiple local maxima?
   - How does the distribution of local maxima affect convergence?
   - Which benchmark function is more difficult for GSO?
   - How does the sensing radius influence the formation of distinct groups?

---

## 7. Expected Results

The algorithm aims to form groups around different local maxima, but a particular run may not achieve this outcome. Results depend on the seed, parameters, objective function and number of generations; fixed-length steps can also overshoot or oscillate.

Possible spatial distributions depend on the objective function:

- **J1:** Groups around isolated peaks of different heights.
- **J2:** Groups around multiple local maxima distributed across the search domain.
- **J3:** Groups distributed around concentric regions of high objective-function values.

The objective is to evaluate the ability of GSO to discover **multiple local optima simultaneously**, rather than forcing the entire population to converge towards a single solution.

---

## References

**Original algorithm:**

Krishnanand, K. N., & Ghose, D. (2009).

*Glowworm swarm optimization for simultaneous capture of multiple local optima of multimodal functions.*

Swarm Intelligence, 3, 87–124.

DOI: 10.1007/s11721-008-0021-5
