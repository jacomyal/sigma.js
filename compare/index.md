# Comparison with other JavaScript graph libraries

> How sigma.js compares with cosmos.gl, Cytoscape.js, G6, force-graph and vis-network: what it does best, its limits, and when another library fits better.

These pages compare sigma.js with other open source JavaScript graph libraries. They are written by sigma’s maintainers: they are **opinionated, but documented**. Claims link to an official source when we found one. We checked the others by hand. The code of the live comparison is open. If something is wrong, please [open an issue](https://github.com/jacomyal/sigma.js/issues), or send a pull request following the [contributing guide](https://github.com/jacomyal/sigma.js/blob/main/CONTRIBUTING.md).

## Our take

Sigma.js is built to **explore large, styled networks, with labels and interactions**. We think it is *the best open source choice* for that. Its data lives apart, in a [graphology](https://graphology.github.io/) graph, with a [library](https://graphology.github.io/standard-library/) of compatible tools: file formats, metrics, community detection, layouts… So **the same graph feeds your analysis, your layouts and the rendering**.

Sigma.js comes from the [Gephi](https://gephi.org/) world. It is a rendering engine for 2D node-link diagrams, built for performance. It is not a UI framework, nor a charting toolkit.

A graph without edges is a scatter plot, so sigma.js also draws **large 2D point clouds, with labels and interactions**, like [maps of text embeddings](https://www.sigmajs.org/examples/cookbook/embeddings-map/).

### When another library fits better

- **Small graphs, simple needs**: a smaller library with a simpler API, like [force-graph](https://www.sigmajs.org/compare/feature-comparison/#force-graph), can be enough.
- **Point clouds without labels or interactions**: a charting library is enough to draw a static scatter plot.
- **Graphs among many other charts**: a generic toolkit keeps the whole app consistent, like [D3.js](https://d3js.org/) or [AntV](https://antv.antgroup.com/)’s suite, which includes [G6](https://www.sigmajs.org/compare/feature-comparison/#g6).
- **3D**: sigma.js will never draw in 3D. [3d-force-graph](https://github.com/vasturiano/3d-force-graph) does.
- **Grouping and ungrouping nodes**: this is hard to build with sigma.js today. [Cytoscape.js](https://www.sigmajs.org/compare/feature-comparison/#cytoscape) (compound nodes), G6 (combos) and [vis-network](https://www.sigmajs.org/compare/feature-comparison/#vis-network) (clustering) do it out of the box.

## What we compare

We compare sigma.js with JavaScript libraries that draw node-link graphs in the browser. They are open source, still maintained (all released a version in the year before our last check), and are the ones people compare sigma.js with:

- [cosmos.gl](https://www.sigmajs.org/compare/feature-comparison/#cosmos): GPU force layout and rendering. It is the open source engine behind [Cosmograph](https://cosmograph.app/), a *closed source* graph library and app, which now ships its own variant of it, with labels, 3D, data tools and UI components.
- [Cytoscape.js](https://www.sigmajs.org/compare/feature-comparison/#cytoscape): a graph theory library with a renderer.
- [G6](https://www.sigmajs.org/compare/feature-comparison/#g6): AntV’s graph visualization framework, with UI plugins.
- [force-graph](https://www.sigmajs.org/compare/feature-comparison/#force-graph): a small Canvas graph component, laid out by d3-force.
- [vis-network](https://www.sigmajs.org/compare/feature-comparison/#vis-network): Canvas networks with a physics simulation.

The [feature comparison](https://www.sigmajs.org/compare/feature-comparison/) covers all of them. The [live comparison](https://www.sigmajs.org/compare/live-comparison/) only runs sigma.js and cosmos.gl, the two made for hundreds of thousands of nodes and edges, with force layouts on the GPU. The others target smaller graphs.

We left out general toolkits like [D3.js](https://d3js.org/), which are not graph libraries, and libraries that are not open source. Cosmograph is only mentioned where it adds features to cosmos.gl.

If we missed an open source library, please [open an issue](https://github.com/jacomyal/sigma.js/issues). We are not affiliated with the other libraries.

## How we compare

- **Feature comparison**: [features](https://www.sigmajs.org/compare/feature-comparison/) link to the official docs, examples or code that show them. When we found no such source, we checked by hand, in the code or by running the library.
- **Live comparison**: [both libraries](https://www.sigmajs.org/compare/live-comparison/) draw the same real-world graphs, from the same positions and with the same colors, and the settings their own docs or apps use for large graphs. Notes under each view say what the library lacks. The code is [on GitHub](https://github.com/jacomyal/sigma.js/tree/main/packages/website/src/comparison).

## History

Sigma.js was first developed in 2012, to publish graphs from [Gephi](https://gephi.org/) as interactive web pages. It shares maintainers with [Gephi Lite](https://gephi.org/gephi-lite), a web version of Gephi built on sigma.js.
