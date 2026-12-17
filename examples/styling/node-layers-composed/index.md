# Pictures with a double border

> Combine a fill, an image and two borders on the same nodes.

Nodes are drawn layer by layer, from back to front: a grey fill, then the image, then a dark border and a white one. The last part of `layerBorder` is transparent, to let the image show.

All the layers end up in a single WebGL program, so there is no need to write a custom one for such a mix.

## Related guides

- [Node fill layers](https://www.sigmajs.org/how-to/nodes/fill-layers/)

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
  import { layerImage } from "@sigma/node-image";
  import Sigma from "sigma";
  import { layerFill } from "sigma/rendering";

  import { getSmallGraph } from "../_data/small-graph";

  const container = document.getElementById("sigma-container") as HTMLElement;

  const graph = getSmallGraph();

  const IMAGES: Record<string, { label: string; image?: string }> = {
    a: {
      label: "Jim",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Jim_Morrison_1969.JPG",
    },
    b: {
      label: "Johnny",
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Johnny_Hallyday_%E2%80%94_Milan%2C_1973.jpg",
    },
    c: {
      label: "Jimi",
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Jimi-Hendrix-1967-Helsinki-d.jpg",
    },
    d: {
      label: "Bob",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/c/c5/Bob-Dylan-arrived-at-Arlanda-surrounded-by-twenty-bodyguards-and-assistants-391770740297_%28cropped%29.jpg",
    },
    e: {
      label: "Eric",
      image: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Eric_Clapton_1.jpg",
    },
    f: {
      label: "John Doe",
    },
  };
  graph.forEachNode((node) => {
    graph.mergeNodeAttributes(node, IMAGES[node]);
  });

  new Sigma(graph, container, {
    primitives: {
      nodes: {
        variables: {
          image: { type: "string", default: "/img/placeholder-node-image.png" },
        },
        layers: [
          layerFill({ color: "lightgrey" }),
          layerImage(),
          layerBorder({
            borders: [
              { size: 0.2, color: "#333" },
              { size: 0.2, color: "#fff" },
              { color: "transparent", fill: true },
            ],
          }),
        ],
      },
    },
  });
</script>
```
