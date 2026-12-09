# Visualising GSO with Plotly.js

[Plotly.js](https://plotly.com/javascript/) is a JavaScript library for interactive charts. It is an optional tool for the visualisation task; it is not required to implement GSO.

For a two-dimensional benchmark, draw a contour plot of the objective function and overlay the glowworms as a scatter plot. You can show the initial, intermediate and final generations, then add a slider or animation to explore how the swarm evolves. Hover labels could include each glowworm's luciferin level and sensing radius.

Keep the algorithm separate from the visualisation: record snapshots of the swarm at each generation and let the chart consume those snapshots. Glowworms can leave the initialisation range, so adjust the plot ranges or allow zooming out rather than silently hiding them. A plot illustrates a run but does not by itself prove the implementation is correct.

## Documentation

- [Getting started](https://plotly.com/javascript/getting-started/) — set up Plotly.js in a browser.
- [Contour plots](https://plotly.com/javascript/contour-plots/) — display an objective function on a two-dimensional grid.
- [Scatter plots](https://plotly.com/javascript/line-and-scatter/) — overlay glowworm positions.
- [Animations](https://plotly.com/javascript/animations/) — explore changes across generations.