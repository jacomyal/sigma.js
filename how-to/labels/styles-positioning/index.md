# Label styles and positioning

> Set the font, color, position, background and visibility of node and edge labels.

Sigma renders labels for both nodes and edges on the GPU using SDF text. This page covers font styles, positioning, visibility, and label backgrounds for both.

## Node labels

Node label backgrounds vs. node backdrops

Both render a shape behind nodes or labels, but they sit on opposite ends of a tradeoff. **Label backgrounds** (`labelBackgroundColor`, `labelBackgroundPadding`) are a flat colored rect behind label text. They are cheap to render, intended to be always-on, and also the hit area for label events when `nodeLabelEvents` / `edgeLabelEvents` is enabled. [**Backdrops**](https://www.sigmajs.org/how-to/nodes/backdrops/) are a styled GPU shape (shadow, border, corner radius, configurable area) around a node and/or its label. They are much more expensive, meant for a handful of elements at a time, and typically tied to hover or highlight states.

### Positioning

Labels can be placed relative to their node using the `labelPosition` style property:

```typescript
styles: {
  nodes: [
    {
      label: { attribute: "label" },
      labelPosition: "right", // "right" | "left" | "above" | "below" | "over"
    },
  ],
}
```

You can also set `labelAngle` for rotated labels.

### Font and color

```typescript
styles: {
  nodes: [
    DEFAULT_STYLES.nodes,
    {
      labelColor: "#333",
      labelSize: 14,
      labelFont: "Georgia, serif",
    },
  ],
}
```

### Background

A flat colored rectangle can be drawn behind each label, controlled by two style properties:

| Property                 | Type     | Description                                     |
| ------------------------ | -------- | ----------------------------------------------- |
| `labelBackgroundColor`   | `string` | Fill color. Transparent (or omitted) = no fill. |
| `labelBackgroundPadding` | `number` | Padding around the label text, in pixels.       |

```typescript
styles: {
  nodes: [
    {
      labelBackgroundColor: "rgba(255, 255, 255, 0.8)",
      labelBackgroundPadding: 4,
    },
  ],
}
```

Label backgrounds are deliberately minimal: no border, shadow, or corner radius. Use [backdrops](https://www.sigmajs.org/how-to/nodes/backdrops/) if you need a richer styled shape.

The same rectangle also acts as the **hit area for label events**: when `nodeLabelEvents` is enabled, hovering or clicking inside it fires the corresponding `*Label` event, even when the fill is transparent. Use the `labelPickingPadding` setting to extend the hit area beyond the visual padding without enlarging the visible background.

### Visibility

By default, sigma uses density-based culling to avoid overlapping labels. You can override this per-node:

- `"auto"` (default): density-based, only the most important labels are shown, and depending on the zoom level
- `"visible"`: always displayed
- `"hidden"`: never displayed

```typescript
styles: {
  nodes: [
    { labelVisibility: "auto" },
    {
      whenState: "isHovered",
      then: { labelVisibility: "visible" },
    },
  ],
}
```

The `labelRenderedSizeThreshold` and `labelDensity` settings control the density-based culling behavior (see [Settings](https://www.sigmajs.org/reference/settings/)).

### Stacking labels above other nodes

A node’s label is painted in the same depth bucket as the node itself, which means it can be hidden by unrelated nodes that sit on top. To detach a label from its node and route it into a higher bucket, set `labelDepth`:

```typescript
primitives: {
  // Declare a higher bucket the labels will live in:
  depthLayers: ["edges", "nodes", "topEdges", "topNodes"],
},
styles: {
  nodes: [
    DEFAULT_STYLES.nodes,
    // Geometry stays in "nodes", but labels paint above everything else:
    { depth: "nodes", labelDepth: "topNodes" },
  ],
},
```

When a rule sets `depth` without `labelDepth`, the label follows the node automatically. Set `labelDepth` explicitly only when you want the label to part ways with its parent. See [Depth and z-order](https://www.sigmajs.org/concepts/depth-and-z-order/) for the full model.

This example demonstrates label rendering at various font sizes and styles:

```typescript
import Graph from "graphology";
import Sigma, { DEFAULT_STYLES } from "sigma";
import { registerControls } from "../_controls";

const container = document.getElementById("sigma-container") as HTMLElement;

const NODE_COUNT = 8;
const SPACING = 80;

const { fontFamily, baseLabelSize, labelSizeIncrement, labelAngle } = registerControls({
  fontFamily: {
    type: "select",
    label: "Font family",
    default: "sans-serif",
    options: [
      { label: "Sans-serif", value: "sans-serif" },
      { label: "Serif", value: "serif" },
    ],
  },
  baseLabelSize: { type: "number", label: "Base label size", default: 8, min: 4, max: 48, step: 1 },
  labelSizeIncrement: { type: "number", label: "Label size increment", default: 6, min: 0, max: 20, step: 1 },
  labelAngle: { type: "number", label: "Label angle (°)", default: 0, min: -180, max: 180, step: 5 },
});

const graph = new Graph();

for (let i = 0; i < NODE_COUNT; i++) {
  const size = baseLabelSize + i * labelSizeIncrement;
  graph.addNode(`node-${i}`, {
    x: 0,
    y: -i * SPACING,
    size: 10,
    label: `Size ${size}`,
    labelSize: size,
  });
}

new Sigma(graph, container, {
  styles: {
    nodes: [
      DEFAULT_STYLES.nodes,
      {
        labelVisibility: "visible",
        backdropVisibility: "visible",
        labelSize: { attribute: "labelSize" },
        labelFont: fontFamily,
        labelAngle: () => (labelAngle * Math.PI) / 180,
      },
    ],
  },
  settings: {
    itemSizesReference: "positions",
    zoomToSizeRatioFunction: (x: number) => x,
    autoRescale: true,
  },
});
```

This example shows how to play with label colors, backgrounds and positions:

```typescript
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
```

## Edge labels

Edge labels are disabled by default. Enable them with the `renderEdgeLabels` setting:

```typescript
new Sigma(graph, container, {
  settings: { renderEdgeLabels: true },
});
```

By default, label text comes from the edge’s `label` attribute:

```typescript
graph.addEdge("a", "b", { label: "connects to" });
```

However, `label` is also an edge style property, that can be rebound to another attribute, for instance.

### Position

Edge labels can be placed relative to the edge path:

| Position  | Description                                   |
| --------- | --------------------------------------------- |
| `"over"`  | Centered directly on the edge path (default)  |
| `"above"` | Offset above the edge path                    |
| `"below"` | Offset below the edge path                    |
| `"auto"`  | Above or below, whichever is on top on screen |

```typescript
styles: {
  edges: [DEFAULT_STYLES.edges, { labelPosition: "above" }],
}
```

### Font size modes

Edge labels support two font size modes, configured in `primitives.edges.label`:

- **`"fixed"`** (default): labels render at `labelSize` pixels, regardless of zoom
- **`"scaled"`**: labels render at `labelSize / zoomToSizeRatioFunction(cameraRatio)` pixels, so they grow and shrink with the zoom like node sizes do

```typescript
primitives: {
  edges: {
    label: { fontSizeMode: "scaled" },
  },
},
```

### Text border

When labels are positioned `"over"` the edge, they can be hard to read. The `textBorder` option adds an outline around each character:

```typescript
primitives: {
  edges: {
    label: {
      textBorder: { width: 2, color: "#ffffff" },
    },
  },
},
```

### Background

Edge labels accept the same `labelBackgroundColor` and `labelBackgroundPadding` properties as node labels, and similarly act as the hit area for edge label events when `edgeLabelEvents` is enabled.

This example shows how to manipulate edge label positioning, font size modes, and text borders:

```typescript
import Graph from "graphology";
import Sigma, { DEFAULT_STYLES } from "sigma";
import { extremityArrow, layerPlain, pathCurved, pathLine, pathStepCurved } from "sigma/rendering";
import type { EdgeLabelFontSizeMode, EdgeLabelPosition } from "sigma/types";

import { registerControls } from "../_controls";

const container = document.getElementById("sigma-container") as HTMLElement;

// Each column demonstrates one label styling variation. The first four use
// text borders for readability; the last one uses a label background
// (ribbon) instead — both styles live side by side.
const COLS = [
  { position: "over" as EdgeLabelPosition, background: false, label: "over / border" },
  { position: "above" as EdgeLabelPosition, background: false, label: "above / border" },
  { position: "below" as EdgeLabelPosition, background: false, label: "below / border" },
  { position: "auto" as EdgeLabelPosition, background: false, label: "auto / border" },
  { position: "over" as EdgeLabelPosition, background: true, label: "over / background" },
];
const PATHS = [
  { name: "straight", label: "Straight" },
  { name: "curved", label: "Curved" },
  { name: "stepCurved", label: "Step Curved" },
] as const;

const COL_SPACING = 100;
const ROW_SPACING = 80;
const NODE_SPACING = 50;
const EDGE_SIZE = 5;
const EDGE_COLOR = "#5B8FF9";
const LABEL_BACKGROUND_COLOR = "#c3d2f1";

const { keepUpright, fontSizeMode, headType, tailType } = registerControls({
  keepUpright: {
    type: "boolean",
    label: "Keep labels upright",
    default: true,
  },
  fontSizeMode: {
    type: "select",
    label: "Font size mode",
    default: "fixed",
    options: [
      { label: "Fixed", value: "fixed" },
      { label: "Scaled", value: "scaled" },
    ],
  },
  headType: {
    type: "select",
    label: "Head extremity",
    default: "arrow",
    options: [
      { label: "None", value: "none" },
      { label: "Arrow", value: "arrow" },
    ],
  },
  tailType: {
    type: "select",
    label: "Tail extremity",
    default: "none",
    options: [
      { label: "None", value: "none" },
      { label: "Arrow", value: "arrow" },
    ],
  },
});

const graph = new Graph();

for (let row = 0; row < PATHS.length; row++) {
  for (let col = 0; col < COLS.length; col++) {
    const pathInfo = PATHS[row];
    const colInfo = COLS[col];
    const cellX = col * COL_SPACING;
    const cellY = -row * ROW_SPACING;

    const sourceId = `${pathInfo.name}-${col}-source`;
    graph.addNode(sourceId, {
      x: cellX - NODE_SPACING / 2,
      y: cellY,
    });

    const targetId = `${pathInfo.name}-${col}-target`;
    graph.addNode(targetId, {
      x: cellX + NODE_SPACING / 2,
      y: cellY + NODE_SPACING / 2,
    });

    graph.addEdge(sourceId, targetId, {
      size: EDGE_SIZE,
      color: EDGE_COLOR,
      label: `${pathInfo.label} / ${colInfo.label}`,
      path: pathInfo.name,
      labelPosition: colInfo.position,
      curvature: pathInfo.name === "curved" ? 0.3 : 0,
      labelBackground: colInfo.background,
    });
  }
}

new Sigma(graph, container, {
  primitives: {
    edges: {
      paths: [pathLine(), pathCurved(), pathStepCurved({ cornerRadius: 1 })],
      extremities: [extremityArrow()],
      layers: [layerPlain()],
      defaultHead: headType === "none" ? undefined : headType,
      defaultTail: tailType === "none" ? undefined : tailType,
      variables: { curvature: { type: "number", default: 0 } },
      label: {
        keepUpright,
        fontSizeMode: fontSizeMode as EdgeLabelFontSizeMode,
        color: "#041a47",
        textBorder: { width: 12, color: "#ffffff" },
      },
    },
  },
  styles: {
    nodes: [DEFAULT_STYLES.nodes, { size: 6, color: "darkgrey", label: "" }],
    edges: [
      DEFAULT_STYLES.edges,
      {
        path: { attribute: "path" },
        labelVisibility: "visible",
        labelPosition: { attribute: "labelPosition", defaultValue: "over" },
      },
      {
        whenData: "labelBackground",
        then: {
          labelBackgroundColor: LABEL_BACKGROUND_COLOR,
          labelBackgroundPadding: 4,
        },
      },
    ],
  },
  settings: {
    renderEdgeLabels: true,
    itemSizesReference: "positions",
    autoRescale: true,
  },
});
```
