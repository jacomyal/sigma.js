# Label positions around nodes

> Place node labels on the right, on the left, above, below or over nodes of any shape.

Each row shows a label position, and each column a node shape. Use the controls to change the angle of the labels and their distance to the nodes.

`labelPosition` is a style, so it can change from one node to another. The margin is set once for all nodes, in `primitives.nodes.label`.

## Related guides

- [Label styles and positioning](https://www.sigmajs.org/how-to/labels/styles-positioning/)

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
  import { layerFill, sdfCircle, sdfDiamond, sdfSquare, sdfTriangle } from "sigma/rendering";
  import type { LabelPosition } from "sigma/types";
  import { registerControls } from "../_controls";

  const container = document.getElementById("sigma-container") as HTMLElement;

  const ROW_POSITIONS: LabelPosition[] = ["right", "left", "above", "below", "over"];
  const COLORS = ["#9242D5", "#5B8FF9", "#5AD8A6", "#F6BD16", "#E8684A"];
  const SHAPES = ["circle", "square", "triangle", "diamond"] as const;

  const SPACING = 50;
  const NODE_SIZE = 15;

  const graph = new Graph();

  for (let row = 0; row < ROW_POSITIONS.length; row++) {
    const position = ROW_POSITIONS[row];
    for (let col = 0; col < SHAPES.length; col++) {
      const shape = SHAPES[col];
      graph.addNode(`node-${row}-${col}`, {
        x: col * SPACING,
        y: -row * SPACING,
        size: NODE_SIZE,
        color: COLORS[row],
        label: `${shape} / ${position}`,
        shape,
        labelPosition: position,
      });
    }
  }

  const { labelAngle, labelMargin } = registerControls({
    labelAngle: { type: "number", label: "Angle (°)", default: 0, min: -180, max: 180, step: 5 },
    labelMargin: { type: "number", label: "Margin (px)", default: 0, min: 0, max: 50, step: 1 },
  });

  new Sigma(graph, container, {
    primitives: {
      nodes: {
        shapes: [sdfCircle(), sdfSquare(), sdfTriangle(), sdfDiamond()],
        layers: [layerFill()],
        label: { margin: labelMargin },
      },
    },
    styles: {
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          shape: { attribute: "shape" },
          labelColor: { attribute: "color" },
          labelBackgroundColor: "#ffffff66",
          labelPosition: { attribute: "labelPosition", defaultValue: "right" },
          labelAngle: () => (labelAngle * Math.PI) / 180,
          labelVisibility: "visible",
        },
      ],
    },
    settings: {
      itemSizesReference: "positions",
      zoomToSizeRatioFunction: (x: number) => x,
      autoRescale: true,
    },
  });
</script>
```
