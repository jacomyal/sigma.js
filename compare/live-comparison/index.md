# Live comparison with cosmos.gl

> Run sigma.js and cosmos.gl side by side in your browser, on the same real-world graphs (up to 2M edges), with their GPU force layouts.

See how large graphs run on your own machine, with two open source libraries made for them: [sigma.js](https://www.sigmajs.org/compare/feature-comparison/#sigma) and [cosmos.gl](https://www.sigmajs.org/compare/feature-comparison/#cosmos). Pick a real-world graph and a mode, then **Apply**. The URL keeps your choice.

Both draw graphs and run force layouts on the GPU, but they have different strengths. Sigma.js focuses on labels, styles and interactions. cosmos.gl focuses on its force simulation.

***



sigma.js: WebGL, labels included. sigma.js picks the labels to show: a few per screen area, largest nodes first. Hovering fades the rest of the graph with a translucent WebGL layer, drawn under the hovered neighborhood, as in the sigma.js homepage demo, instead of restyling every node and edge. Layout: GPU ForceAtlas 2, one iteration per frame.

cosmos.gl: WebGL, with the settings of the Cosmograph app, except that the layout keeps running while zooming, and that the deprecated spaceSize is left at its default. Layout: cosmos.gl's GPU force simulation, one step per frame. Missing in the Interactions and Styles modes: labels (Cosmograph adds them).

## How it works

The [overview](https://www.sigmajs.org/compare/) explains how libraries are picked and compared. Here are the details.

- Both libraries render the same graph, with the same positions and colors, computed beforehand with [graphology](https://graphology.github.io/) (sigma’s sibling project): Louvain communities, and a circle packing of these communities.

- In both, node sizes follow PageRank. But each library scales them its own way, so they differ on screen.

- Three modes, each one adding to the previous one:

  - **Performance**: no hover highlight, no node dragging, no labels.
  - **Interactions**: hovering a node highlights its neighbors, nodes can be dragged, and the hovered node and its neighbors show their labels. Sigma.js picks the other labels to show, a few per screen area. cosmos.gl has no labels.
  - **Styles**: node borders, curved edges and arrows. Libraries draw them their own way, so scenes differ a bit.

- Only the performance mode draws the same things in both libraries, as cosmos.gl has no labels. The other modes are there to explore, not to compare speeds.

- Each view shows the time to its first drawn frame. Views load one after the other, so that these times stay separate.

- The frame rate is the page’s, shared by both views. To compare layouts, play them one at a time. It is capped by the display (usually 60 or 120 Hz).

- The force layouts differ, so they give different results.

- The notes under each view sum up the library’s settings, and what it lacks.

## Datasets

Graphs come from the [Stanford SNAP collection](https://snap.stanford.edu/data/). Each page describes the dataset and the papers to cite. There are no trees, as force layouts are not the right tool for them.

- [European research institution emails (986 nodes, 16.1k edges)](https://snap.stanford.edu/data/email-Eu-core.html)
- [Arxiv GR-QC co-authorships (5.2k nodes, 14.5k edges)](https://snap.stanford.edu/data/ca-GrQc.html)
- [Wikipedia adminship votes (7.1k nodes, 101k edges)](https://snap.stanford.edu/data/wiki-Vote.html)
- [Arxiv Astro Physics co-authorships (18.8k nodes, 198k edges)](https://snap.stanford.edu/data/ca-AstroPh.html)
- [Enron emails (36.7k nodes, 184k edges)](https://snap.stanford.edu/data/email-Enron.html)
- [Epinions social network (75.9k nodes, 406k edges)](https://snap.stanford.edu/data/soc-Epinions1.html)
- [Amazon co-purchases (262k nodes, 900k edges)](https://snap.stanford.edu/data/amazon0302.html)
- [Notre Dame web pages (326k nodes, 1.1M edges)](https://snap.stanford.edu/data/web-NotreDame.html)
- [Stanford web pages (282k nodes, 2M edges)](https://snap.stanford.edu/data/web-Stanford.html)

## Source code

- Adapters: [sigma.js](https://github.com/jacomyal/sigma.js/blob/main/packages/website/src/comparison/adapters/sigma.ts) and [cosmos.gl](https://github.com/jacomyal/sigma.js/blob/main/packages/website/src/comparison/adapters/cosmos.ts)
- [Graph preparation](https://github.com/jacomyal/sigma.js/blob/main/packages/website/scripts/prepare-comparison-data.mjs)

If an adapter does not use a library well, please [open an issue](https://github.com/jacomyal/sigma.js/issues).
