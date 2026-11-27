/**
 * Sigma.js Settings
 * =================================
 *
 * The list of settings and some handy functions.
 * @module sigma/settings
 */
import { AtLeastOne, AutoRescaleContent, Coordinates, LabelEventsSetting } from "./types";
import { assign } from "./utils";

/**
 * Sigma.js settings
 * =================================
 *
 * Settings control camera, interaction, and rendering behavior.
 * Styling is handled separately via the `styles` option.
 * Program generation is handled via the `primitives` option.
 */
export interface Settings {
  // Performance
  hideEdgesOnMove: boolean;
  hideLabelsOnMove: boolean;
  renderLabels: boolean;
  renderEdgeLabels: boolean;
  edgeLabelAnchors: "nodeLabels" | "allNodes";
  enableEdgeEvents: boolean;
  nodeLabelEvents: LabelEventsSetting;
  edgeLabelEvents: LabelEventsSetting;
  pickingDownSizingRatio: number;
  nodePickingPadding: number;
  edgePickingPadding: number;
  labelPickingPadding: number;
  stagePadding: number;
  minEdgeThickness: number;
  minNodeSize: number;
  antiAliasingFeather: number;
  antialiasEdges: boolean;
  antialiasNodes: boolean;

  // Mouse and touch settings
  dragTimeout: number;
  draggedEventsTolerance: number;
  inertiaDuration: number;
  inertiaRatio: number;
  zoomDuration: number;
  zoomingRatio: number;
  doubleClickTimeout: number;
  doubleClickZoomingRatio: number;
  doubleClickZoomingDuration: number;
  tapMoveTolerance: number;

  // Size and scaling
  zoomToSizeRatioFunction: (ratio: number) => number;
  itemSizesReference: "screen" | "positions";
  autoRescale: boolean | "once";
  autoRescaleContent: AutoRescaleContent;

  // Node drag
  enableNodeDrag: boolean;
  getDraggedNodes: (draggedNode: string) => string[];
  getNodeDragPosition: ((node: string) => Coordinates) | null;
  setNodeDragPosition: ((node: string, position: Coordinates) => void) | null;
  dragPositionToAttributes: ((position: Coordinates, node: string) => Record<string, unknown>) | null;
  // Note: setNodeDragPosition and dragPositionToAttributes can't be used both together

  // Label rendering optimization
  labelDensity: number;
  labelGridCellSize: number;
  labelRenderedSizeThreshold: number;
  labelPixelSnapping: boolean;

  // Camera and features
  minCameraRatio: null | number;
  maxCameraRatio: null | number;
  enableCameraZooming: boolean;
  enableCameraPanning: boolean;
  enableCameraRotation: boolean;
  enableCameraMouseRotation: boolean;
  cameraPanBoundaries:
    null | true | AtLeastOne<{ tolerance: number; boundaries: { x: [number, number]; y: [number, number] } }>;
  gestureTarget: "graph" | "shared" | "page";
  sharedGestureWheelMessage: string;
  sharedGestureAppleWheelMessage: string;
  sharedGestureTouchMessage: string;

  // Lifecycle
  allowInvalidContainer: boolean;

  // Debug
  DEBUG_displayPickingLayer: boolean;
  DEBUG_logShaders: boolean;
  DEBUG_logRenderStats: boolean;
  DEBUG_gpuTimerQueries: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  // Performance
  hideEdgesOnMove: false,
  hideLabelsOnMove: false,
  renderLabels: true,
  renderEdgeLabels: false,
  edgeLabelAnchors: "nodeLabels",
  enableEdgeEvents: false,
  nodeLabelEvents: false,
  edgeLabelEvents: false,
  pickingDownSizingRatio: 2,
  nodePickingPadding: 0,
  edgePickingPadding: 4,
  labelPickingPadding: 10,
  stagePadding: 30,
  minEdgeThickness: 1.7,
  minNodeSize: 0,
  antiAliasingFeather: 1,
  antialiasEdges: true,
  antialiasNodes: true,

  // Mouse and touch settings
  dragTimeout: 100,
  draggedEventsTolerance: 3,
  inertiaDuration: 200,
  inertiaRatio: 3,
  zoomDuration: 250,
  zoomingRatio: 1.7,
  doubleClickTimeout: 300,
  doubleClickZoomingRatio: 2.2,
  doubleClickZoomingDuration: 200,
  tapMoveTolerance: 10,

  // Size and scaling
  zoomToSizeRatioFunction: Math.sqrt,
  itemSizesReference: "positions",
  autoRescale: true,
  autoRescaleContent: "positions",

  // Node drag
  enableNodeDrag: false,
  getDraggedNodes: (node: string) => [node],
  getNodeDragPosition: null,
  setNodeDragPosition: null,
  dragPositionToAttributes: null,

  // Label rendering optimization
  labelDensity: 1,
  labelGridCellSize: 100,
  labelRenderedSizeThreshold: 6,
  labelPixelSnapping: true,

  // Camera and features
  minCameraRatio: null,
  maxCameraRatio: null,
  enableCameraZooming: true,
  enableCameraPanning: true,
  enableCameraRotation: true,
  enableCameraMouseRotation: true,
  cameraPanBoundaries: null,
  gestureTarget: "graph",
  sharedGestureWheelMessage: "Use Ctrl + scroll to zoom the graph",
  sharedGestureAppleWheelMessage: "Use ⌘ + scroll to zoom the graph",
  sharedGestureTouchMessage: "Use two fingers to move the graph",

  // Lifecycle
  allowInvalidContainer: false,

  // Debug
  DEBUG_displayPickingLayer: false,
  DEBUG_logShaders: false,
  DEBUG_logRenderStats: false,
  DEBUG_gpuTimerQueries: false,
};

export function validateSettings(settings: Settings): void {
  if (typeof settings.labelDensity !== "number" || settings.labelDensity < 0) {
    throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");
  }

  const { minCameraRatio, maxCameraRatio } = settings;
  if (typeof minCameraRatio === "number" && typeof maxCameraRatio === "number" && maxCameraRatio < minCameraRatio) {
    throw new Error(
      "Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.",
    );
  }

  if (settings.setNodeDragPosition && settings.dragPositionToAttributes) {
    throw new Error(
      "Settings: `setNodeDragPosition` and `dragPositionToAttributes` cannot be used together. Apply the transform inside `setNodeDragPosition` instead.",
    );
  }
}

export function resolveSettings(settings: Partial<Settings>): Settings {
  return assign({}, DEFAULT_SETTINGS, settings);
}
