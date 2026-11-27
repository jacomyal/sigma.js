import { getCameraStateToFitBBox } from "@sigma/utils";
import Graph from "graphology";
import Sigma from "sigma";
import { createElement } from "sigma/utils";
import { afterEach, beforeEach, describe, expect, test } from "vitest";

interface SigmaTestContext {
  sigma: Sigma;
}

beforeEach<SigmaTestContext>(async (context) => {
  const graph = new Graph();
  graph.import({
    nodes: [
      { key: "n1", attributes: { x: 0, y: 0, size: 5 } },
      { key: "n2", attributes: { x: 40, y: 0, size: 5 } },
      { key: "n3", attributes: { x: 0, y: 40, size: 5 } },
      { key: "n4", attributes: { x: 40, y: 40, size: 5 } },
    ],
  });
  const container = createElement("div", { width: "100px", height: "100px" });
  document.body.append(container);
  context.sigma = new Sigma(graph, container);
});

afterEach<SigmaTestContext>(async ({ sigma }) => {
  sigma.kill();
  sigma.getContainer().remove();
});

function expectCameraState(actual: { x: number; y: number; ratio: number; angle: number }, expected: typeof actual) {
  expect(actual.x).toBeCloseTo(expected.x);
  expect(actual.y).toBeCloseTo(expected.y);
  expect(actual.ratio).toBeCloseTo(expected.ratio);
  expect(actual.angle).toBe(expected.angle);
}

describe("@sigma/utils", () => {
  describe("getCameraStateToFitBBox", () => {
    test<SigmaTestContext>("it should return the default camera state for the graph's bounding box", ({ sigma }) => {
      expectCameraState(getCameraStateToFitBBox(sigma, sigma.getBBox()), { x: 0.5, y: 0.5, ratio: 1, angle: 0 });
    });

    test<SigmaTestContext>("it should zoom in on a smaller box", ({ sigma }) => {
      expectCameraState(getCameraStateToFitBBox(sigma, { x: [0, 20], y: [0, 20] }), {
        x: 0.25,
        y: 0.25,
        ratio: 0.5,
        angle: 0,
      });
    });

    test<SigmaTestContext>("it should zoom out on a larger box", ({ sigma }) => {
      expectCameraState(getCameraStateToFitBBox(sigma, { x: [-40, 80], y: [0, 40] }), {
        x: 0.5,
        y: 0.5,
        ratio: 3,
        angle: 0,
      });
    });

    test<SigmaTestContext>("it should keep ratio 1 for a single point", ({ sigma }) => {
      expectCameraState(getCameraStateToFitBBox(sigma, { x: [40, 40], y: [40, 40] }), {
        x: 1,
        y: 1,
        ratio: 1,
        angle: 0,
      });
    });

    test<SigmaTestContext>("it should put the box's center at the viewport's center", ({ sigma }) => {
      sigma.getCamera().setState(getCameraStateToFitBBox(sigma, { x: [0, 20], y: [0, 20] }));
      sigma.refresh();

      const center = sigma.graphToViewport({ x: 10, y: 10 });
      expect(center.x).toBeCloseTo(50);
      expect(center.y).toBeCloseTo(50);
    });
  });
});
