/**
 * The scene every library draws, and the helpers adapters share to draw it
 * the same way.
 */

export const VISUALS = {
  background: "#ffffff",
  nodeColor: "#cccccc",
  edgeColor: "#cccccc",
  // Non-highlighted nodes and edges, while a node is hovered:
  fadedColor: "#f0f0f0",
  // In the styles mode, in CSS pixels:
  borderColor: "#333333",
  borderWidth: 1,
  // In the styles mode, as a share of the edge length:
  edgeCurvature: 0.25,
  // Node diameters in layout units, from the lowest to the highest PageRank:
  minNodeSize: 2,
  maxNodeSize: 16,
  // One color per community, from the largest one (smaller ones get nodeColor):
  palette: [
    "#e6194b",
    "#3cb44b",
    "#4363d8",
    "#f58231",
    "#911eb4",
    "#42d4f4",
    "#f032e6",
    "#bfef45",
    "#9a6324",
    "#469990",
  ],
};

export function communityColor(community: number): string {
  return VISUALS.palette[community] ?? VISUALS.nodeColor;
}

export function nodeSize(size: number): number {
  return VISUALS.minNodeSize + size * (VISUALS.maxNodeSize - VISUALS.minNodeSize);
}
