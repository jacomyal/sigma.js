import type { AnySigma } from "./types";

/**
 * This function takes a Sigma instance and returns the list of all nodes visible in the viewport.
 *
 * @param sigma A Sigma instance
 */
export function getNodesInViewport(sigma: AnySigma): string[] {
  const { width, height } = sigma.getDimensions();
  const graph = sigma.getGraph();
  return graph.filterNodes((node) => {
    // Use the display data, so that hidden nodes are excluded and the
    // position and size are the ones actually rendered:
    const data = sigma.getNodeDisplayData(node);
    if (!data || data.visibility === "hidden") return false;
    const { x, y } = sigma.framedGraphToViewport(data);
    const size = Math.max(sigma.scaleSize(data.size), sigma.getSetting("minNodeSize"));
    return x + size >= 0 && x - size <= width && y + size >= 0 && y - size <= height;
  });
}
