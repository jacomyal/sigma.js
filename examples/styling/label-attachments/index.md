# Info cards under labels on hover

> Show extra information below the label of the hovered node, drawn as SVG.

Hover a node: its type and its cluster appear below its label. A function receives the node and returns an SVG image, and sigma.js draws it with the rest of the graph.

The function is declared in `primitives.nodes.labelAttachments`. The `labelAttachment` style then says when to show it: here, when the node is hovered.

## Related guides

- [Label attachments](https://www.sigmajs.org/how-to/labels/attachments/)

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
  import { layerFill, sdfCircle } from "sigma/rendering";
  import type { LabelAttachmentContent, LabelAttachmentContext } from "sigma/types";
  import { nodeExtent } from "graphology-metrics/graph/extent";

  const container = document.getElementById("sigma-container") as HTMLElement;

  // Used to measure text width so the SVG is sized to fit its content.
  const measureCtx = document.createElement("canvas").getContext("2d")!;

  function drawInfoCard({ attributes }: LabelAttachmentContext): LabelAttachmentContent {
    const tag = attributes.tag as string;
    const clusterLabel = attributes.clusterLabel as string;
    const color = attributes.color as string;

    measureCtx.font = "11px sans-serif";
    const width =
      Math.ceil(Math.max(measureCtx.measureText(tag).width, measureCtx.measureText(clusterLabel).width)) + 8;

    return {
      type: "svg",
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="34">
        <text x="4" y="13" font-family="sans-serif" font-size="11" fill="darkgrey">${tag}</text>
        <text x="4" y="29" font-family="sans-serif" font-size="11" fill="${color}">${clusterLabel}</text>
      </svg>`,
    };
  }

  interface Dataset {
    nodes: { key: string; label: string; tag: string; cluster: string; x: number; y: number; score: number }[];
    edges: [string, string][];
    clusters: { key: string; color: string; clusterLabel: string }[];
  }

  const res = await fetch("/data/wikipedia.json");
  const dataset: Dataset = await res.json();

  const clustersByKey = Object.fromEntries(dataset.clusters.map((c) => [c.key, c]));

  const graph = new Graph();

  dataset.nodes.forEach((node) => {
    const cluster = clustersByKey[node.cluster];
    graph.addNode(node.key, {
      ...node,
      clusterLabel: cluster?.clusterLabel,
      color: cluster?.color,
    });
  });

  dataset.edges.forEach(([source, target]) => {
    graph.addEdge(source, target);
  });

  const [minScore, maxScore] = nodeExtent(graph, "score");

  new Sigma(graph, container, {
    primitives: {
      nodes: {
        shapes: [sdfCircle()],
        layers: [layerFill()],
        labelAttachments: {
          hoverInfo: drawInfoCard,
        },
      },
    },
    styles: {
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          size: {
            attribute: "score",
            min: 15,
            max: 100,
            minValue: minScore,
            maxValue: maxScore,
          },
          labelAttachment: {
            whenState: "isHovered",
            then: "hoverInfo",
          },
        },
      ],
    },
    settings: {
      labelRenderedSizeThreshold: 6,
    },
  });
</script>
```
