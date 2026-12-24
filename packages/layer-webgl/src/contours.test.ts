import { ContoursOptions, bindWebGLLayer, createContoursProgram } from "@sigma/layer-webgl";
import Graph from "graphology";
import Sigma from "sigma";
import { createElement } from "sigma/utils";
import { afterEach, beforeEach, describe, expect, test } from "vitest";

// Sigma stores opaque colors with an alpha of 254, and the output is premultiplied:
const RED = [254, 0, 0, 254];
const GREEN = [0, 254, 0, 254];
const BLUE = [0, 0, 254, 254];
const TRANSPARENT = [0, 0, 0, 0];

const LOW = { color: "#ff0000", threshold: 0.2 };
const MEDIUM = { color: "#00ff00", threshold: 0.4 };
const HIGH = { color: "#0000ff", threshold: 0.6 };

interface SigmaTestContext {
  sigma: Sigma;
}

beforeEach<SigmaTestContext>((context) => {
  const graph = new Graph();
  // The node itself is not visible, so that only its contours are drawn:
  graph.addNode("node", { x: 0, y: 0, size: 0 });
  const container = createElement("div", { width: "100px", height: "100px" });
  document.body.append(container);
  context.sigma = new Sigma(graph, container, { settings: { minNodeSize: 0 } });
});

afterEach<SigmaTestContext>(({ sigma }) => {
  sigma.kill();
  sigma.getContainer().remove();
});

/**
 * Renders, and returns the color at the center of the stage, where the node is.
 */
function getCenterColor(sigma: Sigma): number[] {
  sigma.refresh();
  const gl = sigma.getWebGLContext();
  const pixel = new Uint8Array(4);
  gl.readPixels(gl.drawingBufferWidth / 2, gl.drawingBufferHeight / 2, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  return Array.from(pixel);
}

/**
 * Returns the color where the density is exactly the given one.
 */
function getColorAtDensity(sigma: Sigma, levels: ContoursOptions["levels"], density: number): number[] {
  const clean = bindWebGLLayer("nodes", sigma, createContoursProgram(["node"], { levels, getWeight: () => density }));
  const color = getCenterColor(sigma);
  clean();
  return color;
}

describe("createContoursProgram", () => {
  [
    { order: "ascending", levels: [LOW, MEDIUM, HIGH] },
    { order: "descending", levels: [HIGH, MEDIUM, LOW] },
    { order: "unsorted", levels: [MEDIUM, HIGH, LOW] },
  ].forEach(({ order, levels }) => {
    test<SigmaTestContext>(`each level should use its own color, with ${order} levels`, ({ sigma }) => {
      expect(getColorAtDensity(sigma, levels, 0.1)).toEqual(TRANSPARENT);
      expect(getColorAtDensity(sigma, levels, 0.3)).toEqual(RED);
      expect(getColorAtDensity(sigma, levels, 0.5)).toEqual(GREEN);
      expect(getColorAtDensity(sigma, levels, 0.9)).toEqual(BLUE);
    });
  });

  test<SigmaTestContext>("contours should disappear with their last node", ({ sigma }) => {
    sigma.getGraph().addNode("other", { x: 0, y: 0, size: 0 });
    bindWebGLLayer("nodes", sigma, createContoursProgram(["node"], { levels: [LOW] }));
    expect(getCenterColor(sigma)).toEqual(RED);

    sigma.getGraph().dropNode("node");
    expect(getCenterColor(sigma)).toEqual(TRANSPARENT);
  });
});
