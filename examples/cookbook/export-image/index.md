# Export the graph as PNG or JPEG

> Save the current view, or the whole graph, as a PNG or JPEG file with @sigma/export-image.

Choose a format, then save the image. By default, the file shows the graph as it is on screen. Check “Reset camera” to export the whole graph instead, whatever the current zoom.

The background is transparent by default. Set `backgroundColor` for JPEG files, as they cannot be transparent.

## Related guides

- [Export as image](https://www.sigmajs.org/how-to/technical/export-image/)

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
  import { downloadAsImage } from "@sigma/export-image";
  import Sigma from "sigma";

  import { getSmallGraph } from "../_data/small-graph";
  import { registerControls } from "../_controls";

  const container = document.getElementById("sigma-container") as HTMLElement;

  const graph = getSmallGraph();

  const { format, resetCamera } = registerControls({
    format: {
      type: "select",
      label: "Format",
      default: "png",
      options: [
        { label: "PNG", value: "png" },
        { label: "JPEG", value: "jpeg" },
      ],
    },
    resetCamera: { type: "boolean", label: "Reset camera", default: false },
    save: {
      type: "button",
      label: "Save image",
      action: () => {
        downloadAsImage(renderer, {
          format: format as "png" | "jpeg",
          fileName: "graph",
          backgroundColor: "#ffffff",
          cameraState: resetCamera ? { x: 0.5, y: 0.5, angle: 0, ratio: 1 } : undefined,
        });
      },
    },
  });

  const renderer = new Sigma(graph, container);
</script>
```
