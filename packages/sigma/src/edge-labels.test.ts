import Graph from "graphology";
import Sigma from "sigma";
import { layerPlain, pathLine } from "sigma/rendering";
import { createElement } from "sigma/utils";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

interface SigmaTestContext {
  sigma: Sigma;
}

function nextRender(sigma: Sigma): Promise<void> {
  return new Promise<void>((resolve) => sigma.once("afterRender", () => resolve()));
}

describe("Edge label programs", () => {
  beforeEach<SigmaTestContext>((context) => {
    const graph = new Graph();
    graph.addNode("a", { x: 0, y: 0 });
    graph.addNode("b", { x: 1, y: 1 });
    graph.addEdgeWithKey("ab", "a", "b", { label: "edge" });
    const container = createElement("div", { width: "100px", height: "100px" });
    document.body.append(container);

    context.sigma = new Sigma(graph, container, {
      edgeReducer: (_key, data) => ({ ...data, labelVisibility: "visible" }),
    });
  });

  afterEach<SigmaTestContext>(({ sigma }) => {
    sigma.kill();
    sigma.getContainer().remove();
  });

  test<SigmaTestContext>("they should render edge labels enabled after construction", async ({ sigma }) => {
    expect(sigma.getEdgeDisplayedLabels().size).toEqual(0);

    sigma.setSettings({ renderEdgeLabels: true });
    await nextRender(sigma);
    expect([...sigma.getEdgeDisplayedLabels()]).toEqual(["ab"]);
  });

  test<SigmaTestContext>("they should render edge labels again after a WebGL context restore", async ({ sigma }) => {
    sigma.setSettings({ renderEdgeLabels: true });
    await nextRender(sigma);

    const loseContext = sigma.getWebGLContext().getExtension("WEBGL_lose_context")!;
    const lost = vi.fn();
    const restored = vi.fn();
    sigma.on("webglContextLost", lost);
    sigma.on("webglContextRestored", restored);

    loseContext.loseContext();
    await vi.waitFor(() => expect(lost).toHaveBeenCalledOnce());

    const rendered = nextRender(sigma);
    loseContext.restoreContext();
    await vi.waitFor(() => expect(restored).toHaveBeenCalledOnce());
    await rendered;
    expect([...sigma.getEdgeDisplayedLabels()]).toEqual(["ab"]);
  });

  test<SigmaTestContext>("they should not prevent killing sigma before edge labels are ever rendered", ({ sigma }) => {
    expect(() => sigma.kill()).not.toThrow();
  });
});

interface EdgeLabelSizeOptions {
  labelSize: number;
  fontSizeMode: "fixed" | "scaled";
  cameraRatio: number;
}

// Anti-aliased edges can shift by a level on software rasterizers.
const CHANNEL_TOLERANCE = 2;

function renderEdgeLabel({ labelSize, fontSizeMode, cameraRatio }: EdgeLabelSizeOptions, label: string | null) {
  const graph = new Graph();
  graph.addNode("n1", { x: 0, y: 0, size: 5 });
  graph.addNode("n2", { x: 100, y: 0, size: 5 });
  graph.addEdgeWithKey("e1", "n1", "n2", { size: 1 });
  if (label !== null) graph.setEdgeAttribute("e1", "label", label);

  const container = createElement("div", { width: "400px", height: "300px" });
  document.body.append(container);
  const sigma = new Sigma(graph, container, {
    primitives: {
      edges: { paths: [pathLine()], layers: [layerPlain()], label: { fontSizeMode } },
    },
    edgeReducer: (_key, data) => ({ ...data, labelSize, labelVisibility: "visible" }),
    settings: {
      renderLabels: false,
      renderEdgeLabels: true,
      edgeLabelAnchors: "allNodes",
    },
  });

  try {
    sigma.getCamera().setState({ ratio: cameraRatio });
    // Edge labels generate their glyphs while rendering, and only draw them on
    // the next frame.
    sigma.refresh();
    sigma.refresh();

    const gl = sigma.getWebGLContext();
    const width = gl.drawingBufferWidth;
    const pixels = new Uint8Array(width * gl.drawingBufferHeight * 4);
    gl.readPixels(0, 0, width, gl.drawingBufferHeight, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    expect(gl.getError()).toBe(gl.NO_ERROR);
    return { pixels, width, pixelRatio: width / 400 };
  } finally {
    sigma.kill();
    container.remove();
  }
}

/**
 * Returns the width, in CSS pixels, of the area that differs with and
 * without the label.
 */
function measureEdgeLabelWidth(options: EdgeLabelSizeOptions): number {
  const withLabel = renderEdgeLabel(options, "Sigma");
  const withoutLabel = renderEdgeLabel(options, null);

  let minX = Infinity;
  let maxX = -Infinity;
  for (let i = 0; i < withLabel.pixels.length; i += 4) {
    for (let channel = 0; channel < 4; channel++) {
      if (Math.abs(withLabel.pixels[i + channel] - withoutLabel.pixels[i + channel]) > CHANNEL_TOLERANCE) {
        const x = (i / 4) % withLabel.width;
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        break;
      }
    }
  }

  expect(maxX, "the edge label did not render").toBeGreaterThanOrEqual(minX);
  return (maxX - minX + 1) / withLabel.pixelRatio;
}

describe("Edge label sizes", () => {
  test("they should follow the labelSize style", () => {
    const small = measureEdgeLabelWidth({ labelSize: 12, fontSizeMode: "fixed", cameraRatio: 1 });
    const large = measureEdgeLabelWidth({ labelSize: 24, fontSizeMode: "fixed", cameraRatio: 1 });
    expect(large / small).toBeCloseTo(2, 0);
  });

  // Scaled labels render at labelSize / zoomToSizeRatioFunction(ratio) pixels,
  // and the default zoom function is Math.sqrt.
  test.each([1, 2])("they should follow the zoom in scaled mode (camera ratio %d)", (cameraRatio) => {
    const fixed = measureEdgeLabelWidth({ labelSize: 24, fontSizeMode: "fixed", cameraRatio });
    const scaled = measureEdgeLabelWidth({ labelSize: 24, fontSizeMode: "scaled", cameraRatio });
    // Pixel rounding on ~60px wide labels stays well under 10%.
    expect(Math.abs(scaled / fixed - 1 / Math.sqrt(cameraRatio))).toBeLessThan(0.1);
  });
});
