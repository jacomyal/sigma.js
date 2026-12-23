# Airports on a MapLibre map

> Draw a network of 3,000 airports and 37,000 routes over a MapLibre vector map, with @sigma/layer-maplibre.

`bindMaplibreLayer` adds a map under the graph, and keeps both in sync when users zoom and pan. `getNodeLatLng` says where to read the latitude and the longitude of each node.

It works like [the Leaflet version](https://www.sigmajs.org/examples/map-layers/leaflet-basic/). MapLibre draws vector maps, whose [style you can change](https://www.sigmajs.org/examples/map-layers/maplibre-styles/).

## Related guides

- [Geographic map layers](https://www.sigmajs.org/how-to/layers/map-layers/)

## Source code

```astro
<div id="sigma-container"></div>
<link rel="stylesheet" href="https://unpkg.com/maplibre-gl@6.22.0/dist/maplibre-gl.css" />

<style>
  #sigma-container {
    width: 100%;
    height: 100%;
  }
</style>

<script>
  import bindMaplibreLayer from "@sigma/layer-maplibre";
  import Graph from "graphology";
  import { nodeExtent } from "graphology-metrics/graph";
  import type { Attributes, SerializedGraph } from "graphology-types";
  import Sigma, { DEFAULT_STYLES } from "sigma";

  import "./_maplibre-worker";

  const container = document.getElementById("sigma-container") as HTMLElement;

  const res = await fetch("/data/airports.json");
  const data = await res.json();
  const graph = Graph.from(data as SerializedGraph);
  graph.updateEachNodeAttributes((node, attributes) => ({
    ...attributes,
    label: attributes.fullName,
    degree: graph.degree(node),
    x: 0,
    y: 0,
  }));

  const [minDegree, maxDegree] = nodeExtent(graph, "degree");
  const renderer = new Sigma(graph, container, {
    settings: {
      labelRenderedSizeThreshold: 20,
      minEdgeThickness: 1,
    },
    styles: {
      edges: [DEFAULT_STYLES.edges, { color: "#ffaeaf", size: 0.0001 }],
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          color: "#e22352",
          size: {
            attribute: "degree",
            min: 0.001,
            max: 0.005,
            minValue: minDegree,
            maxValue: maxDegree,
          },
        },
      ],
    },
  });

  bindMaplibreLayer(renderer, {
    getNodeLatLng: (attrs: Attributes) => ({ lat: attrs.latitude, lng: attrs.longitude }),
  });
</script>
```
