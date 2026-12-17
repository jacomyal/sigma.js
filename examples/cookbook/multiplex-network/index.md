# Several types of relations in one network

> Show marriages and business ties between Florentine families, as solid and dashed parallel edges.

These 16 families of Renaissance Florence were tied by marriages and by business. Some pairs have both, so the graph accepts several edges between two nodes, and `parallelPath: "curved"` spreads them.

`matchData` styles each type of relation: solid lines for marriages, dashes for business. Node sizes show the wealth of each family. You can drag the nodes, with a force layout running.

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
  import { layerBorder } from "@sigma/node-border";
  import Graph from "graphology";
  import ForceSupervisor from "graphology-layout-force/worker";
  import circular from "graphology-layout/circular";
  import Papa from "papaparse";
  import Sigma, { DEFAULT_STYLES } from "sigma";
  import { layerDashed, layerFill, layerPlain, pathCurved, pathLine } from "sigma/rendering";

  const container = document.getElementById("sigma-container") as HTMLElement;

  // Padgett & Ansell's Florentine families: 16 Renaissance families, tied by
  // marriage alliances and business relationships. Some pairs have both ties,
  // which sigma renders as parallel edges.
  // Source: UCINET data (PADGETT.DAT and PADGW.DAT), mirrored at
  // https://github.com/bavla/Nets/tree/master/data/Pajek/ucinet
  const [nodesCsv, edgesCsv] = await Promise.all([
    fetch("/data/padgett-nodes.csv").then((res) => res.text()),
    fetch("/data/padgett-edges.csv").then((res) => res.text()),
  ]);
  const { data: nodes } = Papa.parse<{ id: string; label: string; wealth: string; priorates: string }>(nodesCsv, {
    header: true,
    skipEmptyLines: true,
  });
  const { data: edges } = Papa.parse<{ source: string; target: string; type: string }>(edgesCsv, {
    header: true,
    skipEmptyLines: true,
  });

  const graph = new Graph({ multi: true, type: "undirected" });
  nodes.forEach(({ id, label, wealth }) => {
    graph.addNode(id, { label, wealth: +wealth });
  });
  edges.forEach(({ source, target, type }) => {
    graph.addEdge(source, target, { type });
  });

  circular.assign(graph, { scale: 100 });

  const renderer = new Sigma(graph, container, {
    primitives: {
      nodes: {
        layers: [
          layerFill(),
          layerBorder({
            borders: [
              { size: 0.12, color: "#43302B" },
              { size: 0.12, color: "#ffffff" },
              { color: "transparent", fill: true },
            ],
          }),
        ],
      },
      edges: {
        variables: {
          dashColor: { type: "color", default: "#000" },
          dashSize: { type: "number", default: 0 },
          gapColor: { type: "color", default: "transparent" },
        },
        paths: [pathLine(), pathCurved()],
        layers: [
          layerPlain(),
          layerDashed({
            cap: "round",
            dashColor: { attribute: "dashColor" },
            dashSize: { attribute: "dashSize", default: 0, mode: "pixels" },
            gapColor: { attribute: "gapColor" },
            gapSize: { value: 3, mode: "pixels" },
          }),
        ],
      },
    },
    styles: {
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          color: "#C1553F",
          size: { attribute: "wealth", min: 4, max: 12, minValue: 0, maxValue: 150 },
          labelVisibility: "visible",
          labelPosition: "over",
          labelFont: "Georgia, serif",
          labelColor: "#43302B",
          labelBackgroundColor: "#ffffffaa",
          cursor: "grab",
        },
        {
          whenState: "isDragged",
          then: { cursor: "grabbing" },
        },
      ],
      edges: [
        DEFAULT_STYLES.edges,
        { parallelPath: "curved", parallelSpread: 0.5 },
        {
          matchData: "type",
          cases: {
            marriage: { color: "#E8684A", size: 1.5 },
            business: { color: "transparent", dashColor: "#5B8FF9", dashSize: 2, size: 2 },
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
    settings: {
      autoRescale: "once",
      itemSizesReference: "positions",
      enableNodeDrag: true,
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
