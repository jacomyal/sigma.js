# Contour lines with several levels

> Draw nested contour levels around the nodes, like the elevation lines of a map.

The closer the nodes, the higher the level. Each level has a color and a threshold, and the layer fills the space between them, from the densest areas to the empty ones.

It uses the same `createContoursProgram` as [the contours around communities](https://www.sigmajs.org/examples/webgl-layers/highlight-group/), with nine levels instead of one.

## Related guides

- [Custom WebGL layers](https://www.sigmajs.org/how-to/layers/webgl-layers/)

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
  import { bindWebGLLayer, createContoursProgram } from "@sigma/layer-webgl";
  import Graph from "graphology";
  import Sigma, { DEFAULT_STYLES } from "sigma";
  import { DEFAULT_DEPTH_LAYERS } from "sigma/primitives";

  import data from "../_data/data.json";
  import { layerBorder } from "@sigma/node-border";

  const graph = new Graph();
  graph.import(data);
  graph.forEachNode((node, { size }) => graph.setNodeAttribute(node, "size", size / 2));

  const container = document.getElementById("sigma-container") as HTMLElement;
  const renderer = new Sigma(graph, container, {
    primitives: {
      depthLayers: ["contours", ...DEFAULT_DEPTH_LAYERS],
      nodes: {
        layers: [
          layerBorder({
            borders: [
              { size: 0.3, color: "black", mode: "relative" },
              { fill: true, color: "white" },
            ],
          }),
        ],
      },
    },
    styles: {
      nodes: [DEFAULT_STYLES.nodes, { labelBackgroundColor: "#fff7f3cc" }],
      edges: [DEFAULT_STYLES.edges, { color: "black" }],
    },
  });

  bindWebGLLayer(
    "contours",
    renderer,
    createContoursProgram(graph.nodes(), {
      radius: 150,
      feather: 1,
      border: {
        color: "#000000",
        thickness: 4,
      },
      levels: [
        { color: "#fff7f3", threshold: 4.0 },
        { color: "#fde0dd", threshold: 3.5 },
        { color: "#fcc5c0", threshold: 3.0 },
        { color: "#fa9fb5", threshold: 2.5 },
        { color: "#f768a1", threshold: 2.0 },
        { color: "#dd3497", threshold: 1.5 },
        { color: "#ae017e", threshold: 1.0 },
        { color: "#7a0177", threshold: 0.5 },
        { color: "#49006a", threshold: -0.1 },
      ],
    }),
  );
</script>
```
