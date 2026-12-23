# Rectangular nodes with images

> Draw nodes as rounded rectangles that follow the proportions of their images.

Each node takes the proportions of its image, thanks to `sdfRectangle`, which reads the `aspectRatio` of the node. `objectFit` says how the image fills the shape: `"contain"` shows all of it, `"cover"` fills the rectangle.

Use it for photos, screenshots or logos that do not fit in a circle.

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
  import { layerImage } from "@sigma/node-image";
  import Sigma, { DEFAULT_STYLES } from "sigma";
  import { extremityArrow, layerFill, pathCurved, sdfRectangle } from "sigma/rendering";

  import { registerControls } from "../_controls";
  import { getSmallGraph } from "../_data/small-graph";

  const container = document.getElementById("sigma-container") as HTMLElement;

  const { objectFit } = registerControls({
    objectFit: {
      type: "select",
      label: "Object fit",
      default: "contain",
      options: [
        { label: "Contain", value: "contain" },
        { label: "Cover", value: "cover" },
      ],
    },
  });

  const IMAGE_SIZES: Record<string, { id: number; width: number; height: number }> = {
    a: { id: 10, width: 600, height: 400 },
    b: { id: 15, width: 400, height: 600 },
    c: { id: 28, width: 600, height: 600 },
    d: { id: 29, width: 800, height: 300 },
    e: { id: 37, width: 300, height: 800 },
    f: { id: 42, width: 500, height: 350 },
  };

  const graph = getSmallGraph();

  graph.forEachNode((node) => {
    const { id, width, height } = IMAGE_SIZES[node];
    graph.mergeNodeAttributes(node, {
      image: `https://picsum.photos/id/${id}/${width}/${height}`,
      aspectRatio: width / height,
      label: `${width} x ${height}`,
    });
  });

  new Sigma(graph, container, {
    primitives: {
      nodes: {
        shapes: [sdfRectangle({ cornerRadius: 0.2 })],
        variables: {
          image: { type: "string", default: "" },
        },
        layers: [layerFill({ color: "#eee" }), layerImage({ textureManagerOptions: { objectFit: objectFit as "contain" | "cover" } })],
      },
      edges: {
        paths: [pathCurved({ curvature: 0.5 })],
        extremities: [extremityArrow({ lengthRatio: 4, widthRatio: 4 })],
      },
    },
    styles: {
      nodes: [
        DEFAULT_STYLES.nodes,
        {
          backdropArea: "label",
          labelPosition: "below",
          size: 40,
        },
      ],
      edges: [
        DEFAULT_STYLES.edges,
        {
          path: "curved",
          head: "arrow",
          size: 8,
        },
      ],
    },
    settings: {
      autoRescaleContent: "nodes",
    },
  });
</script>
```
