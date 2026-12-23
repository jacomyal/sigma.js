# Draggable nodes with a force layout

> Drag nodes while a force layout runs: the dragged node is pinned, its neighbors follow, and some nodes are locked.

Drag a node: its neighbors follow, as a force layout keeps running in a web worker. `enableNodeDrag` turns dragging on, and `autoRescale: "once"` keeps the view still when a node leaves the initial bounds.

While a node is dragged, its `isDragged` state tells the layout to leave it alone, and shows its label and backdrop. `getDraggedNodes` decides which nodes can move: here, nodes with a “b” in their label are locked.

## Related guides

- [Drag and drop](https://www.sigmajs.org/how-to/interactivity/drag-drop/)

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
  import ForceSupervisor from "graphology-layout-force/worker";
  import Sigma, { DEFAULT_STYLES } from "sigma";

  import data from "../_data/data.json";

  const container = document.getElementById("sigma-container") as HTMLElement;

  const graph = new Graph();
  graph.import(data);

  const renderer = new Sigma(graph, container, {
    settings: {
      autoRescale: "once",
      itemSizesReference: "positions",
      enableNodeDrag: true,
      getDraggedNodes: (node) => (graph.getNodeAttribute(node, "label").includes("b") ? [] : [node]),
    },
    styles: {
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          size: (attributes) => attributes.size / 2,
          cursor: "grab",
        },
        {
          whenState: "isDragged",
          then: {
            labelVisibility: "visible",
            backdropVisibility: "visible",
            cursor: "grabbing",
          },
        },
      ],
      stage: [
        {
          whenState: "isDragging",
          then: { cursor: "grabbing" },
        },
      ],
    },
  });

  // Force layout: pin nodes while they are being dragged
  const layout = new ForceSupervisor(graph, {
    settings: {
      repulsion: 0.2,
      attraction: 0.0002,
    },
    isNodeFixed: (node) => renderer.getNodeState(node).isDragged,
  });
  layout.start();
</script>
```
