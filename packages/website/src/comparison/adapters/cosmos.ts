import { Graph } from "@cosmos.gl/graph";

import type { ComparisonGraph } from "../graph";
import type { Adapter, Mode } from "../libraries";
import { VISUALS, communityColor, nodeSize } from "../scene";

/**
 * cosmos.gl, the engine behind Cosmograph, with the settings of the Cosmograph
 * app (https://run.cosmograph.app) where they differ from cosmos.gl's defaults.
 * The app documents none of them, and they differ from the Cosmograph
 * library's (https://cosmograph.app/docs-lib/api/interfaces/CosmographConfig/).
 *
 * Options: https://cosmos.gl/?path=/docs/configuration--docs
 */
export default function createCosmosAdapter(mode: Mode): Adapter {
  let graph: Graph;
  let onLayoutEnd: (() => void) | undefined;
  let neighborhoods: ReturnType<typeof adjacency> | null = null;
  const interactive = mode !== "performance";
  const styled = mode === "styles";

  return {
    async mount(stage, data) {
      const { order, edges, positions, sizes, communities } = data;
      graph = new Graph(stage as HTMLDivElement, {
        // Fits our positions, in [-0.5, 0.5], to the space:
        rescalePositions: true,
        // Fitted right after the first render instead, so that the first frame shows the whole graph:
        fitViewOnInit: false,
        backgroundColor: VISUALS.background,
        pointDefaultColor: VISUALS.nodeColor,
        // As in the Cosmograph app, points grow when zooming in:
        scalePointsOnZoom: true,
        pointSizeScale: 1.1,
        pointGreyoutColor: VISUALS.fadedColor,
        linkDefaultColor: VISUALS.edgeColor,
        // The Cosmograph app's (the default is 5000):
        simulationDecay: 2250,
        onSimulationEnd: () => onLayoutEnd?.(),
        hoveredPointCursor: "pointer",
        enableDrag: interactive,
        // Keeps the layout running while panning and zooming, as sigma.js does (off in the Cosmograph app):
        enableSimulationDuringZoom: true,
        // The styles mode (cosmos.gl has no labels):
        ...(styled && {
          pointDefaultStrokeWidth: VISUALS.borderWidth,
          pointDefaultStrokeColor: VISUALS.borderColor,
          curvedLinks: true,
          curvedLinkControlPointDistance: VISUALS.edgeCurvature,
          linkDefaultArrows: true,
        }),
        ...(interactive && {
          onPointMouseOver(index: number) {
            // Built on the first hover, as it only serves hovering:
            neighborhoods ??= adjacency(data);
            const { offsets, edges: links } = neighborhoods;
            graph.setConfigPartial({
              highlightedPointIndices: [index, ...graph.getNeighboringPointIndices(index)],
              highlightedLinkIndices: Array.from(links.subarray(offsets[index], offsets[index + 1])),
            });
          },
          onPointMouseOut() {
            graph.setConfigPartial({ highlightedPointIndices: undefined, highlightedLinkIndices: undefined });
          },
        }),
      });
      await graph.ready;

      // A copy, as cosmos.gl rescales the array it is given in place, and other views share the graph:
      graph.setPointPositions(positions.slice());
      graph.setPointSizes(sizes.map(nodeSize));
      const colors = new Float32Array(order * 4);
      for (let i = 0; i < order; i++) colors.set(toRGBA(communityColor(communities[i])), 4 * i);
      graph.setPointColors(colors);
      graph.setLinks(new Float32Array(edges));
      // Alpha 0 draws without starting the simulation, 0 ms snaps without transition (see render() in its d.ts):
      graph.render(0, 0);
      graph.fitView(0);
    },
    fitView: (duration = 0) => graph.fitView(duration),
    layout: {
      start(onEnd) {
        onLayoutEnd = onEnd;
        graph.start(1);
      },
      stop: () => graph.pause(),
    },
    destroy() {
      graph?.destroy();
    },
  };
}

function toRGBA(hex: string): number[] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).concat(1);
}

/**
 * Edge indices of each node, as slices of a flat array: node i's are at
 * [offsets[i], offsets[i + 1]).
 */
function adjacency({ order, edges }: ComparisonGraph): { offsets: Uint32Array; edges: Uint32Array } {
  const offsets = new Uint32Array(order + 1);
  for (const node of edges) offsets[node + 1]++;
  for (let i = 0; i < order; i++) offsets[i + 1] += offsets[i];
  const cursors = offsets.slice(0, order);
  const edgeIndices = new Uint32Array(edges.length);
  for (let i = 0; i < edges.length; i++) edgeIndices[cursors[edges[i]]++] = i >> 1;
  return { offsets, edges: edgeIndices };
}
