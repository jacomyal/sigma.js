/**
 * Regression test for labels in scripts that need text shaping (see #1578).
 *
 * Labels used to be drawn one code point at a time, from left to right. This
 * breaks right-to-left scripts (reversed order), scripts whose letters join
 * (Arabic), and scripts with combining marks (Devanagari, Thai).
 *
 * The browser's own `fillText` shapes all of these properly, so each case
 * renders a label with sigma, writes the same text in a 2D canvas with the same
 * font, and checks that both draw the same thing.
 */
import Graph from "graphology";
import Sigma from "sigma";
import { createElement } from "sigma/utils";
import { describe, expect, test } from "vitest";

type LabelKind = "node" | "edge";

interface Ink {
  width: number;
  height: number;
  has(x: number, y: number): boolean;
}

const WIDTH = 600;
const HEIGHT = 200;
const LABEL_SIZE = 40;

const LABELS: [script: string, label: string][] = [
  ["Latin", "Hello"],
  ["Arabic", "سلام دنیا"],
  ["Arabic with a zero-width non-joiner", "کتاب\u200cخانه"],
  ["Hebrew", "שלום"],
  ["Devanagari", "नमस्ते"],
  ["Thai", "สวัสดี"],
  ["mixed Latin and Arabic", "Node 12 سلام"],
];

/**
 * Crops an image to the area where something is drawn.
 */
function getInk(pixels: ArrayLike<number>, imageWidth: number, flipY = false): Ink {
  const imageHeight = pixels.length / 4 / imageWidth;
  const isDrawn = (x: number, y: number) => pixels[4 * ((flipY ? imageHeight - 1 - y : y) * imageWidth + x) + 3] > 127;

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (let y = 0; y < imageHeight; y++) {
    for (let x = 0; x < imageWidth; x++) {
      if (!isDrawn(x, y)) continue;
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }

  const width = Math.max(0, maxX - minX + 1);
  const height = Math.max(0, maxY - minY + 1);
  return {
    width,
    height,
    has: (x, y) => x >= 0 && y >= 0 && x < width && y < height && isDrawn(minX + x, minY + y),
  };
}

/**
 * Renders a graph with nothing visible but one label.
 */
function getSigmaInk(kind: LabelKind, label: string): Ink {
  const graph = new Graph();
  graph.addNode("n1", { x: 0, y: 0 });
  graph.addNode("n2", { x: 100, y: 0 });
  graph.addEdgeWithKey("e1", "n1", "n2");
  if (kind === "node") graph.setNodeAttribute("n1", "label", label);
  else graph.setEdgeAttribute("e1", "label", label);

  const container = createElement("div", { width: `${WIDTH}px`, height: `${HEIGHT}px` });
  document.body.append(container);
  const sigma = new Sigma(graph, container, {
    nodeReducer: (_key, data) => ({ ...data, size: 1, color: "transparent", labelSize: LABEL_SIZE }),
    edgeReducer: (_key, data) => ({
      ...data,
      color: "transparent",
      labelSize: LABEL_SIZE,
      labelVisibility: "visible",
    }),
    settings: {
      renderEdgeLabels: kind === "edge",
      edgeLabelAnchors: "allNodes",
      labelRenderedSizeThreshold: 0,
    },
  });

  try {
    // Edge labels generate their glyphs while rendering, and only draw them on
    // the next frame.
    sigma.refresh();
    sigma.refresh();

    const gl = sigma.getWebGLContext();
    const pixels = new Uint8Array(gl.drawingBufferWidth * gl.drawingBufferHeight * 4);
    gl.readPixels(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    return getInk(pixels, gl.drawingBufferWidth, true);
  } finally {
    sigma.kill();
    container.remove();
  }
}

/**
 * Writes the label with the browser's own text rendering.
 */
function getBrowserInk(label: string): Ink {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH * window.devicePixelRatio;
  canvas.height = HEIGHT * window.devicePixelRatio;
  const ctx = canvas.getContext("2d")!;
  ctx.font = `${LABEL_SIZE * window.devicePixelRatio}px sans-serif`;
  ctx.fillText(label, canvas.width / 4, canvas.height / 2);
  return getInk(ctx.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width);
}

/**
 * Returns the share of the ink of `a` that has no ink of `b` within one pixel,
 * as both text renderings do not round glyph edges and positions the same way.
 */
function getUnmatchedShare(a: Ink, b: Ink): number {
  let total = 0;
  let unmatched = 0;
  for (let y = 0; y < a.height; y++) {
    for (let x = 0; x < a.width; x++) {
      if (!a.has(x, y)) continue;
      total++;
      let isMatched = false;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) isMatched ||= b.has(x + dx, y + dy);
      if (!isMatched) unmatched++;
    }
  }
  return total ? unmatched / total : 1;
}

describe("Labels in scripts that need text shaping", () => {
  describe.each(["node", "edge"] as const)("%s labels", (kind) => {
    test.each(LABELS)("should look like the browser's own text: %s", (_script, label) => {
      const actual = getSigmaInk(kind, label);
      const expected = getBrowserInk(label);

      expect(getUnmatchedShare(actual, expected), "sigma draws unexpected ink").toBeLessThan(0.05);
      expect(getUnmatchedShare(expected, actual), "sigma misses some ink").toBeLessThan(0.05);
    });
  });
});
