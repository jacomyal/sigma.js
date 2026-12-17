# Node colors and sizes from data

> Map a category to a color and a number to a size, with sigma.js styles.

Each node has a `cluster` and a `score`. The color style looks the cluster up in a dictionary, with a default color for unknown values. The size style scales the score to a size between 10 and 30.

The graph keeps its raw values, and all the visual choices are in one place.

## Related guides

- [Node colors and sizes](https://www.sigmajs.org/how-to/nodes/colors-sizes/)

## Source code

```astro
<div id="sigma-container"></div>

<style>
  #sigma-container {
    width: 100%;
    height: 100%;
  }
</style>

<script>
  import Sigma, { DEFAULT_STYLES } from "sigma";

  import { getSmallGraph } from "../_data/small-graph";

  const container = document.getElementById("sigma-container") as HTMLElement;

  const graph = getSmallGraph();

  const DATA: Record<string, { cluster: string; score: number }> = {
    a: { cluster: "1", score: 0.0003 },
    b: { cluster: "1", score: 0.0008 },
    c: { cluster: "2", score: 0.0005 },
    d: { cluster: "2", score: 0.0002 },
    e: { cluster: "3", score: 0.001 },
    f: { cluster: "3", score: 0.0004 },
  };
  graph.forEachNode((node) => {
    graph.mergeNodeAttributes(node, DATA[node]);
  });

  new Sigma(graph, container, {
    styles: {
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          color: {
            attribute: "cluster",
            dict: { "1": "#E8684A", "2": "#5B8FF9", "3": "#61DDAA" },
            defaultValue: "#999",
          },
          size: { attribute: "score", min: 10, max: 30, minValue: 0, maxValue: 0.001 },
        },
      ],
      edges: [DEFAULT_STYLES.edges],
    },
  });
</script>
```
