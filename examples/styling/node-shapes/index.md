# Circle, square, triangle and diamond nodes

> Draw nodes with different shapes in the same graph, and choose each node's shape from its data.

Shapes are a simple way to tell types of nodes apart, with or without colors. Declare the ones you need in `primitives.nodes.shapes`. The `shape` style then picks one for each node: here, from its `shape` attribute.

Shapes stay sharp at any zoom level. You can also [write your own](https://www.sigmajs.org/examples/styling/custom-node-shape/).

## Related guides

- [Node shapes](https://www.sigmajs.org/how-to/nodes/shapes/)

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

  const container = document.getElementById("sigma-container") as HTMLElement;

  const graph = new Graph();

  const SHAPES = ["circle", "square", "triangle", "diamond"];
  const COLORS = ["#e22653", "#0055ff", "#33cc33", "#ff9900"];

  // Create a grid of nodes showing each shape at different sizes
  for (let row = 0; row < SHAPES.length; row++) {
    const shape = SHAPES[row];
    const color = COLORS[row];
    for (let col = 0; col < 4; col++) {
      const size = 10 + col * 8;
      graph.addNode(`${shape}-${col}`, {
        x: col * 200,
        y: -row * 200,
        size,
        color,
        shape,
        label: col === 0 ? shape : "",
      });
    }
  }

  new Sigma(graph, container, {
    primitives: {
      nodes: {
        shapes: [sdfCircle(), sdfSquare(), sdfTriangle(), sdfDiamond()],
        layers: [layerFill()],
      },
    },
    styles: {
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          shape: { attribute: "shape" },
        },
      ],
    },
  });
</script>
```
