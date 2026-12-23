# Drag and drop

> Let users drag nodes, one or several at a time, with a force layout or snapping to a grid.

Sigma includes built-in node drag support via the `enableNodeDrag` setting. Combined with `autoRescale: "once"`, it handles coordinate conversion, camera panning suppression, and state management automatically.

## Live example

In this example, you can drag any node to reposition it. The force layout pins dragged nodes, and resumes when released.

```typescript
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
```

## Basic setup

Enable drag with two settings:

```typescript
const renderer = new Sigma(graph, container, {
  settings: {
    autoRescale: "once",
    enableNodeDrag: true,
  },
});
```

`autoRescale: "once"` freezes the coordinate system after the first render, preventing the viewport from rescaling as nodes are dragged outside the original bounding box.

## Styling dragged nodes

Sigma exposes `isDragged` as a node state flag and `isDragging` as a graph state flag, both usable in the styles API:

```typescript
const renderer = new Sigma(graph, container, {
  settings: {
    autoRescale: "once",
    enableNodeDrag: true,
  },
  styles: {
    nodes: [
      DEFAULT_STYLES.nodes,
      // Dragged nodes appear on top with their label visible
      { whenState: "isDragged", then: { depth: "topNodes", labelVisibility: "visible" } },
    ],
  },
});
```

## Integration with force layouts

Since sigma tracks the `isDragged` state on each node, the force layout can read it directly via `getNodeState()`. No event handlers or extra attributes is needed:

```typescript
import ForceSupervisor from "graphology-layout-force/worker";

const renderer = new Sigma(graph, container, {
  settings: { autoRescale: "once", enableNodeDrag: true },
});

const layout = new ForceSupervisor(graph, {
  isNodeFixed: (node) => renderer.getNodeState(node).isDragged,
});
layout.start();
```

## Cancelling drag for specific nodes

The `getDraggedNodes` setting allows telling Sigma which nodes should be dragged. This can be used to drag multiple nodes at once, or in the contrary, prevent some nodes to be dragged:

```typescript
const renderer = new Sigma(graph, container, {
  settings: {
    // ...
    getDraggedNodes: (node) => (graph.getNodeAttribute(node, "locked") ? [] : [node]),
    // ...
  },
});
```

Alternatively, you can use `preventSigmaDefault()` on the `nodeDragStart` event to make nodes non-draggable:

```typescript
renderer.on("nodeDragStart", ({ node, preventSigmaDefault }) => {
  if (graph.getNodeAttribute(node, "locked")) {
    preventSigmaDefault();
  }
});
```

## Multi-node drag with selection and grid snapping

The following example combines several drag features on a grid graph:

- **Click** a node to select it, **shift+click** for multi-select, click the **stage** to clear
- **Drag** a selected node to move the entire selection
- Positions **snap** to a sub-grid via `dragPositionToAttributes`
- Selection state is managed through **custom sigma state types** (`isSelected` on nodes, `selectionSize` on the graph)
- Non-selected nodes and edges are **dimmed** when a selection exists

```typescript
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
```

### Custom state types

The example extends sigma’s built-in state with application-specific flags:

```typescript
const renderer = new Sigma(graph, container, {
  // ...
  customNodeState: {
    isSelected: false,
  },
  customGraphState: {
    selectionSize: 0,
  },
  // ...
});
```

These custom flags can then be used in style predicates (`"isSelected"`) and read/written via `getNodeState()` / `setNodeState()` / `setGraphState()`.

### The `getDraggedNodes` setting

This callback connects your selection state to drag. When the dragged node is selected, all selected nodes move together:

```typescript
const renderer = new Sigma(graph, container, {
  settings: {
    // ...
    getDraggedNodes: (node) => {
      if (renderer.getNodeState(node).isSelected) {
        return graph.filterNodes((n: string) => renderer.getNodeState(n).isSelected);
      }
      return [node];
    },
    // ...
  },
});
```

### Position constraints

`dragPositionToAttributes` transforms positions before they are written to the graph. It receives the computed graph-space position and returns the attributes to set:

```typescript
const SNAP_SIZE = 0.5;
const renderer = new Sigma(graph, container, {
  settings: {
    // ...
    dragPositionToAttributes: (position) => ({
      x: Math.round(position.x / SNAP_SIZE) * SNAP_SIZE,
      y: Math.round(position.y / SNAP_SIZE) * SNAP_SIZE,
    }),
    // ...
  },
});
```

When position attributes differ from `x`/`y` (e.g. via styles mapping `x: { attribute: "lng" }`), sigma infers the correct attribute names automatically. Use `dragPositionToAttributes` when you need to transform values (snapping, scaling) or write to different attributes than the ones used for reading.

### Positions stored outside the graph

When node positions live elsewhere than in the graph (for instance in a GPU layout, while it runs), replace the graph reads and writes with `getNodeDragPosition` and `setNodeDragPosition`:

```typescript
const renderer = new Sigma(graph, container, {
  settings: {
    // ...
    getNodeDragPosition: (node) => store.getPosition(node),
    setNodeDragPosition: (node, position) => store.setPosition(node, position),
    // ...
  },
});
```

`getNodeDragPosition` is called once per dragged node, when the drag starts (after `nodeDragStart`). `setNodeDragPosition` is called on every pointer move, with the node’s absolute new position. It replaces `dragPositionToAttributes`, so both cannot be set together: apply transforms such as snapping inside `setNodeDragPosition`.

The GPU ForceAtlas2 layout (`@sigma/layout-fa2-gpu`) relies on these settings: its `getNodePosition` and `setNodePosition` methods read and move nodes directly in the running simulation, without waiting for positions to be synced back to the graph. In the following example, start the layout, then drag nodes while it runs:

```typescript
import { ForceAtlas2GPULayout } from "@sigma/layout-fa2-gpu";
import { getCameraStateToFitBBox } from "@sigma/utils";
import Graph from "graphology";
import random from "graphology-layout/random";
import forceAtlas2 from "graphology-layout-forceatlas2";
import seedrandom from "seedrandom";
import Sigma, { DEFAULT_STYLES } from "sigma";

import { DATASETS } from "../../../scripts/datasets.mjs";
import { registerControls } from "../_controls";
import { mountFPSMeter } from "./_fa2-gpu-meter";
import { pathLine } from "sigma/rendering";

let layout: ForceAtlas2GPULayout;

const { dataset, iterationsPerFrame, setToggle, setDisabled } = registerControls({
  dataset: {
    type: "select",
    label: "Dataset",
    default: "soc-epinions",
    options: Object.entries(DATASETS).map(([value, { label }]) => ({ value, label })),
  },
  iterationsPerFrame: {
    type: "select",
    label: "Iterations / frame",
    default: "auto",
    options: [
      { label: "Auto (adaptive)", value: "auto" },
      { label: "1", value: "1" },
      { label: "5", value: "5" },
      { label: "10", value: "10" },
      { label: "25", value: "25" },
      { label: "50", value: "50" },
      { label: "100", value: "100" },
    ],
  },
  fa2: {
    type: "toggle",
    label: "Toggle GPU ForceAtlas2",
    default: false,
    action: (running) => {
      if (running) layout.start();
      else layout.stop();
    },
  },
  fitView: {
    type: "button",
    label: "Fit view",
    // Reads the boundaries from the GPU, so it works while the layout runs:
    action: () => {
      if (layout) renderer.getCamera().animate(getCameraStateToFitBBox(renderer, layout.getBoundaries()));
    },
  },
});

// The layout only exists once the graph is loaded:
setDisabled("fa2", true);

const loaderLabel = document.getElementById("loader-label") as HTMLElement;
const loaderFill = document.getElementById("loader-bar-fill") as HTMLElement;
const loaderCounts = document.getElementById("loader-counts") as HTMLElement;

/**
 * Streams a SNAP edge list ("#" comments, then one "source target" pair
 * per line) into a graph, reporting progress as lines are parsed (the
 * "# Edges:" header counts file lines, not merged edges).
 */
async function loadEdgeList(url: string, onProgress: (graph: Graph, ratio: number | null) => void): Promise<Graph> {
  const graph = new Graph({ type: "undirected" });
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`Cannot fetch ${url} (HTTP ${res.status})`);

  // The server sends the raw gzip bytes (no "Content-Encoding" header), so
  // the browser does not decompress them for us:
  const reader = res.body
    .pipeThrough(new DecompressionStream("gzip"))
    .pipeThrough(new TextDecoderStream())
    .getReader();
  let buffer = "";
  let total: number | null = null;
  let edges = 0;
  let lastPaint = performance.now();

  function handleLine(line: string) {
    if (line[0] === "#") {
      if (total === null) {
        const match = line.match(/Edges:\s*(\d+)/);
        if (match) total = +match[1];
      }
      return;
    }
    const tab = line.indexOf("\t");
    if (tab < 0) return;
    const source = line.slice(0, tab);
    const target = line.slice(tab + 1).trim();
    edges++;
    // Self-loops don't affect the layout, skip them:
    if (source !== target) graph.mergeEdge(source, target);
  }

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += value;
    const lines = buffer.split("\n");
    buffer = lines.pop() as string;

    for (const line of lines) handleLine(line);

    onProgress(graph, total ? edges / total : null);
    // reader.read() resolves as a microtask, which never lets the page
    // paint. So, explicitly wait for a frame from time to time so the
    // progress bar actually shows up:
    if (performance.now() - lastPaint > 100) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      lastPaint = performance.now();
    }
  }

  // If the file does not end with a newline, its last line is still in the
  // buffer:
  if (buffer) handleLine(buffer);

  return graph;
}

const info = DATASETS[dataset as keyof typeof DATASETS] ?? DATASETS["soc-epinions"];
loaderLabel.textContent = `Loading ${info.label}...`;

const graph = await loadEdgeList(`/data/${info.file}`, (graph, ratio) => {
  const counts = `${graph.order.toLocaleString("en-US")} nodes, ${graph.size.toLocaleString("en-US")} edges`;
  if (ratio !== null) {
    const percent = Math.min(100, ratio * 100);
    loaderFill.style.width = `${percent}%`;
    loaderCounts.textContent = `${counts} - ${Math.round(percent)}%`;
  } else {
    loaderCounts.textContent = counts;
  }
}).catch((error) => {
  loaderLabel.textContent = "Failed to load dataset";
  loaderCounts.textContent = String(error);
  throw error;
});

loaderLabel.textContent = "Preparing graph...";
await new Promise((resolve) => requestAnimationFrame(resolve));

const rng = seedrandom("sigma");
random.assign(graph, { scale: Math.sqrt(graph.order) * 100, center: 0, rng });
graph.updateEachNodeAttributes((node, attrs) => ({
  ...attrs,
  size: (1 + Math.log1p(graph.degree(node))) * 10,
}));

(document.getElementById("loader") as HTMLElement).style.display = "none";

const container = document.getElementById("sigma-container") as HTMLElement;
const renderer = new Sigma(graph, container, {
  // Override edge paths to remove pathLoop:
  primitives: { edges: { paths: [pathLine()] } },
  styles: {
    edges: [DEFAULT_STYLES.edges, { color: "#e6e6e6" }],
    nodes: [DEFAULT_STYLES.nodes, { labelVisibility: "hidden" }],
  },
  settings: {
    enableNodeDrag: true,
    autoRescale: "once",
    minEdgeThickness: 0.5,
    minNodeSize: 1,
    // Drags read and move the layout's positions directly, without waiting for backports:
    getNodeDragPosition: (node) => layout.getNodePosition(node),
    setNodeDragPosition: (node, position) => layout.setNodePosition(node, position),
  },
});

const { gravity, scalingRatio, slowDown, strongGravityMode } = forceAtlas2.inferSettings(graph);
layout = new ForceAtlas2GPULayout(renderer, {
  gravity,
  scalingRatio,
  slowDown,
  strongGravityMode,
  quadTreeTheta: 0.5,
  iterationsPerFrame: iterationsPerFrame === "auto" ? "auto" : Number(iterationsPerFrame),
  backportInterval: Infinity,
});

renderer.on("nodeDragStart", ({ allDraggedNodes }) => {
  allDraggedNodes.forEach((node) => layout.setNodeFixed(node, true));
});
renderer.on("nodeDragEnd", ({ allDraggedNodes }) => {
  allDraggedNodes.forEach((node) => layout.setNodeFixed(node, false));
});

layout.on("stopped", () => setToggle("fa2", false));
mountFPSMeter(renderer, layout);
setDisabled("fa2", false);
```

## Events

Three events are available for observing the drag lifecycle. All payloads include `node`, `allDraggedNodes`, and the wrapped `MouseCoords` event:

| Event           | Description                                                     |
| --------------- | --------------------------------------------------------------- |
| `nodeDragStart` | Fired when drag begins. Call `preventSigmaDefault()` to cancel. |
| `nodeDrag`      | Fired on every pointer move during drag.                        |
| `nodeDragEnd`   | Fired when the pointer is released.                             |

- `node` is the node under the pointer (the one the user grabbed).
- `allDraggedNodes` is the full set of nodes being moved (from `getDraggedNodes`).
