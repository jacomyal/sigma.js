import { bindWebGLLayer, createColorLayerProgram } from "@sigma/layer-webgl";
import { ForceAtlas2GPULayout } from "@sigma/layout-fa2-gpu";
import { layerBorder } from "@sigma/node-border";
import { getCameraStateToFitBBox } from "@sigma/utils";
import Graph from "graphology";
import forceAtlas2 from "graphology-layout-forceatlas2";
import Sigma, { DEFAULT_STYLES } from "sigma";
import { extremityArrow, pathCurved, pathLine } from "sigma/rendering";

import type { Adapter, Mode } from "../libraries";
import { VISUALS, communityColor, nodeSize } from "../scene";

/**
 * sigma.js, with the GPU ForceAtlas2 layout set as in the website's example
 * (packages/website/src/examples/core/fa2-gpu-layout.astro).
 */
export default function createSigmaAdapter(mode: Mode): Adapter {
  let graph: Graph;
  let renderer: Sigma;
  let layout: ForceAtlas2GPULayout;
  const interactive = mode !== "performance";
  const styled = mode === "styles";

  return {
    async mount(stage, data) {
      const { order, edges, positions, sizes, communities } = data;
      graph = new Graph({ type: "undirected" });
      // Side of the layout, in the same units as node sizes:
      const scale = Math.sqrt(order) * 20;
      for (let i = 0; i < order; i++)
        graph.addNode(i, {
          x: positions[2 * i] * scale,
          // sigma's y axis points up:
          y: -positions[2 * i + 1] * scale,
          // sigma sizes are radiuses:
          size: nodeSize(sizes[i]) / 2,
          color: communityColor(communities[i]),
          // SNAP graphs have no names:
          label: `Node ${i}`,
        });
      // Only curved paths read the curvature:
      for (let i = 0; i < edges.length; i += 2)
        graph.addEdge(edges[i], edges[i + 1], { curvature: VISUALS.edgeCurvature });

      // Typed from its options, so that the overlay layer is known:
      const sigma = new Sigma(graph, stage, {
        primitives: {
          // The overlay fades all but the highlighted items, above it:
          depthLayers: ["edges", "nodes", "overlay", "topEdges", "topNodes"],
          ...(styled
            ? {
                nodes: {
                  layers: [
                    layerBorder({
                      borders: [
                        { size: VISUALS.borderWidth, color: VISUALS.borderColor, mode: "pixels" },
                        { size: 0, color: { attribute: "color" }, fill: true },
                      ],
                    }),
                  ],
                },
                edges: { paths: [pathCurved()], extremities: [extremityArrow()] },
              }
            : // Unused paths still cost vertices:
              { edges: { paths: [pathLine()] } }),
        },
        styles: {
          stage: { background: VISUALS.background },
          nodes: [
            DEFAULT_STYLES.nodes,
            {
              size: { attribute: "size" },
              labelColor: "#000000",
              labelSize: 12,
              labelFont: "sans-serif",
              labelVisibility: interactive ? "auto" : "hidden",
              backdropVisibility: "hidden",
              cursor: "pointer",
            },
            { whenState: "isHighlighted", then: { depth: "topNodes", labelVisibility: "visible" } },
          ],
          edges: [
            DEFAULT_STYLES.edges,
            { color: VISUALS.edgeColor, size: 1 },
            ...(styled ? [{ path: "curved", head: "arrow" }] : []),
            { whenState: "isHighlighted", then: { depth: "topEdges" } },
          ],
        },
        settings: {
          // Sizes scale with the zoom, as in cosmos.gl:
          zoomToSizeRatioFunction: (ratio) => ratio,
          autoRescale: "once",
          // For very large graphs: thin edges, visible nodes, easier hovering:
          minEdgeThickness: 0.5,
          minNodeSize: 1,
          nodePickingPadding: 5,
          enableNodeDrag: interactive,
          getNodeDragPosition: (node) => layout.getNodePosition(node),
          setNodeDragPosition: (node, position) => layout.setNodePosition(node, position),
        },
      });
      renderer = sigma;

      if (interactive) {
        // Restyling every item on each hover would be slow on large graphs:
        const overlay = createColorLayerProgram({ color: `${VISUALS.background}00` });
        bindWebGLLayer("overlay", sigma, overlay);

        let highlighted: { nodes: string[]; edges: string[] } = { nodes: [], edges: [] };
        const highlight = (node?: string) => {
          renderer.setNodesState(highlighted.nodes, { isHighlighted: false });
          renderer.setEdgesState(highlighted.edges, { isHighlighted: false });
          highlighted = node
            ? { nodes: [node, ...graph.neighbors(node)], edges: graph.edges(node) }
            : { nodes: [], edges: [] };
          renderer.setNodesState(highlighted.nodes, { isHighlighted: true });
          renderer.setEdgesState(highlighted.edges, { isHighlighted: true });
          // 85% opaque white over VISUALS.nodeColor gives about VISUALS.fadedColor:
          overlay.setColor(`${VISUALS.background}${node ? "d9" : "00"}`);
        };
        renderer.on("enterNode", ({ node }) => highlight(node));
        renderer.on("leaveNode", () => highlight());

        renderer.on("nodeDragStart", ({ allDraggedNodes }) => {
          allDraggedNodes.forEach((node) => layout.setNodeFixed(node, true));
        });
        renderer.on("nodeDragEnd", ({ allDraggedNodes }) => {
          allDraggedNodes.forEach((node) => layout.setNodeFixed(node, false));
        });
      }

      const { gravity, scalingRatio, slowDown, strongGravityMode } = forceAtlas2.inferSettings(graph);
      layout = new ForceAtlas2GPULayout(renderer, {
        gravity,
        scalingRatio,
        slowDown,
        strongGravityMode,
        quadTreeTheta: 0.5,
        iterationsPerFrame: 1,
        // Positions stay on the GPU while the layout runs:
        backportInterval: Infinity,
      });
    },
    fitView(duration = 0) {
      const state = getCameraStateToFitBBox(renderer, layout.getBoundaries());
      if (duration) renderer.getCamera().animate(state, { duration });
      else renderer.getCamera().setState(state);
    },
    layout: {
      start: () => layout.start(),
      stop: () => layout.stop(),
    },
    destroy() {
      layout?.kill();
      renderer?.kill();
    },
  };
}
