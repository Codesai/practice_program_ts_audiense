# Random Numbers with Mersenne Twister

GSO uses random numbers to initialise glowworm positions and select neighbours. MT19937 is a pseudorandom number generator: it produces a deterministic sequence from an initial seed.

Its period is $2^{19937}-1$, so even a long simulation can draw many values without cycling through the full sequence. It also has useful statistical distribution properties. A long period alone does not guarantee independent samples or correct simulation results, however. MT19937 is not suitable for cryptographic use.

## Using random-js

The project includes [random-js](https://github.com/ckknight/random-js), which provides a seedable MT19937 engine and distributions for generating values in useful ranges:

```typescript
import { MersenneTwister19937, Random } from "random-js";

const random = new Random(MersenneTwister19937.seed(324324));
const coordinate = random.real(-3, 3, false); // [-3, 3)
```

The lower bound is included and the upper bound is excluded. Reuse the generator for subsequent draws and pass it into the algorithm so tests can control the seed. The same seed and sequence of random calls reproduce a run; changing the call order or simulation inputs can change the results. Matching the Clojure implementation's output is not guaranteed, even with the same seed.

## References

- [random-js documentation and API](https://github.com/ckknight/random-js#readme)
- Matsumoto, M., & Nishimura, T. (1998). [Mersenne Twister: A 623-dimensionally equidistributed uniform pseudo-random number generator](https://doi.org/10.1145/272991.272995). *ACM Transactions on Modeling and Computer Simulation*, 8(1), 3–30.