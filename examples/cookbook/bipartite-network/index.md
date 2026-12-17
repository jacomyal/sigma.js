# A bipartite network of diseases and genes

> Tell two types of nodes apart with their own shapes, fonts and label positions, and save the result as a PNG.

This network links diseases to the genes they are related to. Diseases are circles with a bold label at their center, and genes are diamonds with a small tilted label.

`matchData` gives each type its own set of styles, so there is no need for one condition per property. A button saves the view as a PNG image, with `@sigma/export-image`.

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
  import { downloadAsPNG } from "@sigma/export-image";
  import Graph from "graphology";
  import { parse } from "graphology-gexf/browser";
  import Sigma, { DEFAULT_STYLES } from "sigma";
  import { layerFill, sdfCircle, sdfDiamond } from "sigma/rendering";

  import { registerControls } from "../_controls";

  const container = document.getElementById("sigma-container") as HTMLElement;

  const res = await fetch("/data/diseasome.gexf");
  const gexf = await res.text();
  const graph = parse(Graph, gexf);

  const renderer = new Sigma(graph, container, {
    primitives: {
      nodes: {
        shapes: [sdfCircle(), sdfDiamond()],
        layers: [layerFill()],
        label: {
          margin: 5,
        },
      },
    },
    styles: {
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          whenState: "isHovered",
          then: {
            backdropVisibility: "visible",
            backdropColor: "#ffffff",
            backdropShadowColor: "rgba(0, 0, 0, 0.5)",
            backdropShadowBlur: 12,
            backdropPadding: 6,
          },
        },
        {
          matchData: "type",
          cases: {
            disease: {
              shape: "circle",
              labelFont: "bold Arial, sans-serif",
              labelSize: 16,
              labelPosition: "over",
            },
            gene: {
              shape: "diamond",
              labelFont: "'Courier New', monospace",
              labelSize: 10,
              labelPosition: "right",
              labelAngle: Math.PI / 4,
            },
          },
        },
      ],
    },
    settings: {
      itemSizesReference: "positions",
      zoomToSizeRatioFunction: (x: number) => x,
      autoRescale: true,
    },
  });

  registerControls({
    save: {
      type: "button",
      label: "Save as PNG",
      action: () => {
        downloadAsPNG(renderer, { fileName: "bipartite-network", backgroundColor: "#ffffff" });
      },
    },
  });
</script>
```
