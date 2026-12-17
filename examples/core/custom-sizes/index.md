# How sizes react to zoom and rescaling

> Compare the sigma.js settings that control node and edge sizes: autoRescale, itemSizesReference and zoomToSizeRatioFunction.

Change a setting, then zoom in and out on this grid to see how nodes and edges scale.

- `itemSizesReference` says whether sizes are in screen pixels or in the same unit as positions.
- `zoomToSizeRatioFunction` says how fast sizes grow with the zoom.
- `autoRescale` says whether the graph is fitted to its container.

[Node and edge sizes](https://www.sigmajs.org/concepts/sizes/) explains the ideas behind these settings.

## Related guides

- [Custom size handling](https://www.sigmajs.org/how-to/technical/custom-sizes/)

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
  import Graph from "graphology";
  import Sigma, { DEFAULT_STYLES } from "sigma";
  import { registerControls } from "../_controls";
  import { sdfSquare } from "sigma/rendering";

  const container = document.getElementById("sigma-container") as HTMLElement;

  const { autoRescale, itemSizesReference, zoomScaling } = registerControls({
    autoRescale: {
      type: "select",
      label: "autoRescale",
      default: "true",
      options: [
        { label: "true", value: "true" },
        { label: "false", value: "false" },
        { label: "once", value: "once" },
      ],
    },
    itemSizesReference: {
      type: "select",
      label: "itemSizesReference",
      default: "screen",
      options: [
        { label: "screen", value: "screen" },
        { label: "positions", value: "positions" },
      ],
    },
    zoomScaling: {
      type: "select",
      label: "zoomToSizeRatioFunction",
      default: "sqrt",
      options: [
        { label: "sqrt (default)", value: "sqrt" },
        { label: "linear", value: "linear" },
        { label: "constant", value: "constant" },
      ],
    },
  });

  const ZOOM_FUNCTIONS: Record<string, (ratio: number) => number> = {
    sqrt: Math.sqrt,
    linear: (ratio: number) => ratio,
    constant: () => 1,
  };

  const graph = new Graph();

  // Grid layout with varying sizes
  const COLS = 8;
  const ROWS = 6;
  const SPACING = 100;
  const COLORS = ["#e22653", "#277da1", "#33cc33", "#ff9900", "#9b59b6", "#1abc9c"];

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const id = `${row}-${col}`;
      graph.addNode(id, {
        x: (col - (COLS - 1) / 2) * SPACING,
        y: ((ROWS - 1) / 2 - row) * SPACING,
        color: COLORS[(row + col) % COLORS.length],
      });

      if (col > 0) graph.addEdge(`${row}-${col - 1}`, id);
      if (row > 0) graph.addEdge(`${row - 1}-${col}`, id);
    }
  }

  let autoRescaleValue: boolean | "once";
  if (autoRescale === "true") autoRescaleValue = true;
  else if (autoRescale === "once") autoRescaleValue = "once";
  else autoRescaleValue = false;

  new Sigma(graph, container, {
    settings: {
      autoRescale: autoRescaleValue,
      itemSizesReference: itemSizesReference as "screen" | "positions",
      zoomToSizeRatioFunction: ZOOM_FUNCTIONS[zoomScaling],
    },
    primitives: {
      nodes: {
        shapes: [sdfSquare()],
      },
    },
    styles: {
      edges: [
        DEFAULT_STYLES.edges,
        {
          size: 10,
          color: "darkgrey",
        },
      ],
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          size: 10,
        },
      ],
    },
  });
</script>
```
