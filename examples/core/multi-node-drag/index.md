# Drag a selection, with a grid

> Select several nodes, drag them together, and snap their positions to a grid.

Click a node, and Shift+click others to select them too. Then drag one of them: the whole selection moves, and each node snaps to a grid.

`getDraggedNodes` returns the selection when the dragged node is part of it. `dragPositionToAttributes` rounds the positions before they are saved in the graph. The selection itself is a custom node state, `isSelected`.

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
  import Sigma, { DEFAULT_STYLES } from "sigma";
  import type { Attributes } from "graphology-types";

  const GRID_SIZE = 8;
  const SNAP_SIZE = GRID_SIZE / 4;
  const GRID_COLS = 6;
  const GRID_ROWS = 6;

  const container = document.getElementById("sigma-container") as HTMLElement;
  const graph = new Graph();

  // Create a grid of nodes
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const id = `${row}-${col}`;
      graph.addNode(id, {
        x: col * GRID_SIZE,
        y: row * GRID_SIZE,
      });
    }
  }

  // Connect neighbors (right and down)
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const id = `${row}-${col}`;
      if (col < GRID_COLS - 1) graph.addEdge(id, `${row}-${col + 1}`);
      if (row < GRID_ROWS - 1) graph.addEdge(id, `${row + 1}-${col}`);
    }
  }

  const renderer: Sigma<Attributes, Attributes, Attributes, { isSelected: boolean }, {}, { selectionSize: number }> =
    new Sigma(graph, container, {
      customNodeState: {
        isSelected: false,
      },
      customGraphState: {
        selectionSize: 0,
      },
      settings: {
        autoRescale: "once",
        itemSizesReference: "positions",
        enableNodeDrag: true,
        // Multi-node drag: if the dragged node is selected, drag the whole selection
        getDraggedNodes: (node) => {
          if (renderer.getNodeState(node).isSelected) {
            return graph.filterNodes((n: string) => renderer.getNodeState(n).isSelected);
          }
          return [node];
        },
        // Snap positions to sub-grid
        dragPositionToAttributes: (position) => ({
          x: Math.round(position.x / SNAP_SIZE) * SNAP_SIZE,
          y: Math.round(position.y / SNAP_SIZE) * SNAP_SIZE,
        }),
      },
      styles: {
        nodes: [
          DEFAULT_STYLES.nodes,
          {
            color: "grey",
            size: 2,
            backdropColor: "#ffffff",
            backdropShadowColor: "transparent",
            backdropBorderColor: "black",
            backdropBorderWidth: 2,
            backdropPadding: 4,
            cursor: "grab",
          },
          {
            when: (_, state, graphState) =>
              (!!graphState.selectionSize && !state.isSelected) ||
              (!graphState.selectionSize && graphState.isDragging && !state.isDragged),
            then: {
              color: "lightgrey",
            },
          },
          // Selected nodes
          {
            whenState: "isSelected",
            then: {
              backdropVisibility: "visible",
            },
          },
          // Dragged nodes appear on top
          {
            whenState: "isDragged",
            then: {
              depth: "topNodes",
              cursor: "grabbing",
            },
          },
        ],
        edges: {
          size: 1,
          color: (_, _state, graphState) => (graphState.selectionSize || graphState.isDragging ? "lightgrey" : "grey"),
        },
        stage: {
          whenState: "isDragging",
          then: { cursor: "grabbing" },
        },
      },
    });

  // Click to toggle selection, shift+click for multi-select
  renderer.on("clickNode", ({ node, event }) => {
    const isSelected = renderer.getNodeState(node).isSelected;
    let selectionSize = renderer.getGraphState().selectionSize ?? 0;

    if (!event.original.shiftKey) {
      // Clear previous selection
      selectionSize = 0;
      graph.forEachNode((n) => {
        if (renderer.getNodeState(n).isSelected) {
          renderer.setNodeState(n, { isSelected: false });
        }
      });
    }

    selectionSize += !isSelected ? 1 : -1;
    renderer.setNodeState(node, { isSelected: !isSelected });
    renderer.setGraphState({ selectionSize: Math.max(selectionSize, 0) });
  });

  // Click on stage clears selection
  renderer.on("clickStage", () => {
    renderer.setGraphState({ selectionSize: 0 });
    graph.forEachNode((n) => {
      if (renderer.getNodeState(n).isSelected) {
        renderer.setNodeState(n, { isSelected: false });
      }
    });
  });

  // Reset selection state on start dragging an unselected node
  renderer.on("nodeDragStart", ({ node }) => {
    if (!renderer.getNodeState(node).isSelected) {
      graph.forEachNode((n) => {
        renderer.setNodeState(n, { isSelected: false });
      });
      renderer.setGraphState({ selectionSize: 0 });
    }
  });
</script>
```
