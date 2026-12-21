import type { CameraState, Extent } from "sigma/types";

import type { AnySigma } from "./types";

/**
 * This function takes a Sigma instance and a bounding box in graph coordinates, and returns a CameraState so that the
 * camera fits the box (i.e. the camera is as zoomed as possible while keeping the whole box on screen). Fitting the
 * graph's own bounding box gives the default camera state.
 *
 * @param sigma A Sigma instance
 * @param bbox  A bounding box, in graph coordinates
 */
export function getCameraStateToFitBBox(sigma: AnySigma, bbox: { x: Extent; y: Extent }): CameraState {
  const min = sigma.graphToFramedGraph({ x: bbox.x[0], y: bbox.y[0] });
  const max = sigma.graphToFramedGraph({ x: bbox.x[1], y: bbox.y[1] });

  // The box's size on screen with the default camera, where ratio 1 fills the padded viewport:
  const cameraState = { x: 0.5, y: 0.5, ratio: 1, angle: 0 };
  const a = sigma.framedGraphToViewport(min, { cameraState });
  const b = sigma.framedGraphToViewport(max, { cameraState });
  const { width, height } = sigma.getDimensions();
  const padding = sigma.getStagePadding();
  const ratio = Math.max(Math.abs(b.x - a.x) / (width - 2 * padding), Math.abs(b.y - a.y) / (height - 2 * padding));

  return {
    x: (min.x + max.x) / 2,
    y: (min.y + max.y) / 2,
    angle: 0,
    // A single point has no size to fit:
    ratio: ratio || 1,
  };
}
