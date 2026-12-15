/**
 * The element each library instance draws in, and the time it takes to draw.
 */
import type { ComparisonGraph } from "./graph";
import type { Adapter } from "./libraries";

/**
 * Appends a fresh, full-size stage for one library instance.
 */
export function createStage(container: HTMLElement): HTMLDivElement {
  const stage = document.createElement("div");
  stage.style.cssText = "position: absolute; inset: 0; z-index: 0;";
  container.append(stage);
  return stage;
}

// A 1-pixel read blocks until the GPU has finished all submitted work:
function flushWebGL(gl: WebGLRenderingContext | WebGL2RenderingContext) {
  const framebuffer = gl.getParameter(gl.FRAMEBUFFER_BINDING);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
}

// Same for every canvas in the stage, 2D ones included, as they can be GPU-accelerated too. getContext() returns the
// context a canvas already has, but creates one on a canvas without any, so libraries must have created theirs:
function flushCanvases(stage: HTMLElement) {
  stage.querySelectorAll("canvas").forEach((canvas) => {
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (gl) flushWebGL(gl);
    else canvas.getContext("2d")?.getImageData(0, 0, 1, 1);
  });
}

/**
 * Mounts the graph, and returns the time until its first frame is drawn.
 */
export async function measureFirstFrame(adapter: Adapter, stage: HTMLElement, graph: ComparisonGraph): Promise<number> {
  const start = performance.now();
  await adapter.mount(stage, graph);
  // Libraries render in animation frame callbacks registered before this one:
  await new Promise((resolve) => requestAnimationFrame(resolve));
  flushCanvases(stage);
  return performance.now() - start;
}
