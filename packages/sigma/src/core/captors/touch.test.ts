import Graph from "graphology";
import { SerializedGraph } from "graphology-types";
import Sigma from "sigma";
import { Coordinates } from "sigma/types";
import { createElement } from "sigma/utils";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { add, expectObjectsToBeClose, remove, rotate, simulateTouchEvent } from "../../_test-helpers";

interface SigmaTestContext {
  sigma: Sigma;
  graph: Graph;
  target: HTMLElement;
}

// Tests context:
const STAGE_WIDTH = 200;
const STAGE_HEIGHT = 400;
const ID_A = 1;
const ID_B = 2;
const T_A = { id: ID_A, x: STAGE_WIDTH / 3, y: STAGE_HEIGHT / 3 };
const T_B = { id: ID_B, x: (STAGE_WIDTH * 2) / 3, y: (STAGE_HEIGHT * 2) / 3 };

const GRAPH: Pick<SerializedGraph, "nodes" | "edges"> = {
  nodes: [
    { key: "n1", attributes: { x: 0, y: 0, size: 5 } },
    { key: "n2", attributes: { x: 50, y: 50, size: 5 } },
  ],
  edges: [{ source: "n1", target: "n2" }],
};

beforeEach<SigmaTestContext>(async (context) => {
  const graph = new Graph();
  graph.import(structuredClone(GRAPH));
  const container = createElement("div", { width: `${STAGE_WIDTH}px`, height: `${STAGE_HEIGHT}px` }) as HTMLDivElement;
  document.body.append(container);

  context.sigma = new Sigma(graph, container, {
    settings: {
      zoomDuration: 30,
      inertiaDuration: 30,
      doubleClickZoomingDuration: 30,
    },
  });
  context.graph = graph;
  context.target = context.sigma.getMouseLayer();
});

afterEach<SigmaTestContext>(async ({ sigma }) => {
  sigma.kill();
  sigma.getContainer().remove();
});

// Actual tests:
describe("Sigma multi-touch management", () => {
  test<SigmaTestContext>("the camera should not move when touches are down and up, without moving at all", async ({
    sigma,
    target,
  }) => {
    const initialCameraState = { ...sigma.getCamera().getState() };

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchstart", [T_A, T_B]);
    await simulateTouchEvent(target, "touchmove", [T_A, T_B]);

    await simulateTouchEvent(target, "touchend", [T_B]);
    await simulateTouchEvent(target, "touchend", []);

    expect(sigma.getCamera().getState()).toEqual(initialCameraState);
  });

  test<SigmaTestContext>("the camera should move (no zoom, no rotation) when both touches move the same", async ({
    sigma,
    target,
  }) => {
    const camera = sigma.getCamera();
    const initialCameraState = camera.getState();

    const diff = { x: 100, y: 100 };
    const targetA = add(T_A, diff);
    const targetB = add(T_B, diff);
    const expectedCameraState = {
      ...initialCameraState,
      ...sigma.viewportToFramedGraph(remove(sigma.framedGraphToViewport(initialCameraState), diff)),
    };

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchstart", [T_A, T_B]);

    await simulateTouchEvent(target, "touchmove", [targetA, targetB]);

    await simulateTouchEvent(target, "touchend", [targetB]);
    await simulateTouchEvent(target, "touchend", []);

    const newCameraState = camera.getState();
    expectObjectsToBeClose(newCameraState, expectedCameraState);
  });

  test<SigmaTestContext>("the camera should zoom (no move, no rotation) when both touches move, while keeping the same center and orientation", async ({
    sigma,
    target,
  }) => {
    const camera = sigma.getCamera();
    const initialCameraState = camera.getState();

    const targetA = { id: ID_A, x: 0, y: 0 };
    const targetB = { id: ID_B, x: STAGE_WIDTH, y: STAGE_HEIGHT };
    const expectedCameraState = { ...initialCameraState, ratio: initialCameraState.ratio / 3 };

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchstart", [T_A, T_B]);

    await simulateTouchEvent(target, "touchmove", [targetA, targetB]);

    await simulateTouchEvent(target, "touchend", [targetB]);
    await simulateTouchEvent(target, "touchend", []);

    const newCameraState = camera.getState();
    expectObjectsToBeClose(newCameraState, expectedCameraState);
  });

  test<SigmaTestContext>("the camera should rotate (no move, no zoom) when both touches move, while keeping the same center and distance", async ({
    sigma,
    target,
  }) => {
    const camera = sigma.getCamera();
    const initialCameraState = camera.getState();

    const center = { x: STAGE_WIDTH / 2, y: STAGE_HEIGHT / 2 };
    const targetA = rotate(T_A, center, Math.PI / 2);
    const targetB = rotate(T_B, center, Math.PI / 2);
    const expectedCameraState = {
      ...initialCameraState,
      angle: initialCameraState.angle + Math.PI / 2,
    };

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchstart", [T_A, T_B]);

    await simulateTouchEvent(target, "touchmove", [targetA, targetB]);

    await simulateTouchEvent(target, "touchend", [targetB]);
    await simulateTouchEvent(target, "touchend", []);

    const newCameraState = camera.getState();
    expectObjectsToBeClose(newCameraState, expectedCameraState);
  });
});

describe("Sigma multi-touch release", () => {
  test<SigmaTestContext>("the remaining touch keeps panning the camera once the other one is lifted", async ({
    sigma,
    target,
  }) => {
    const camera = sigma.getCamera();
    const initialCameraState = camera.getState();

    const diff = { x: 40, y: 30 };
    const expectedCameraState = {
      ...initialCameraState,
      ...sigma.viewportToFramedGraph(remove(sigma.framedGraphToViewport(initialCameraState), diff)),
    };

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchstart", [T_A, T_B]);
    await simulateTouchEvent(target, "touchend", [T_B]);

    await simulateTouchEvent(target, "touchmove", [add(T_B, { x: 20, y: 15 })]);
    await simulateTouchEvent(target, "touchmove", [add(T_B, diff)]);

    expectObjectsToBeClose(camera.getState(), expectedCameraState);

    await simulateTouchEvent(target, "touchend", []);
  });

  test<SigmaTestContext>("lifting the last touch after a pinch ends the gesture", async ({ sigma, target }) => {
    const touchUp = vi.fn();
    sigma.getTouchCaptor().on("touchup", touchUp);

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchstart", [T_A, T_B]);
    await simulateTouchEvent(target, "touchmove", [add(T_A, { x: 10, y: 10 }), T_B]);
    await simulateTouchEvent(target, "touchend", [T_B]);
    await simulateTouchEvent(target, "touchmove", [add(T_B, { x: 20, y: 20 })]);
    await simulateTouchEvent(target, "touchmove", [add(T_B, { x: 40, y: 40 })]);

    expect(sigma.getGraphState().isPanning).toBe(true);
    touchUp.mockClear();

    await simulateTouchEvent(target, "touchend", []);

    expect(touchUp).toHaveBeenCalledTimes(1);
    expect(sigma.getGraphState().isPanning).toBe(false);
    expect(sigma.getGraphState().isIdle).toBe(true);
  });

  test<SigmaTestContext>("a pinch released without moving is not a tap", async ({ sigma, target }) => {
    const tap = vi.fn();
    sigma.getTouchCaptor().on("tap", tap);

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchstart", [T_A, T_B]);
    await simulateTouchEvent(target, "touchend", [T_B]);
    await simulateTouchEvent(target, "touchend", []);

    expect(tap).not.toHaveBeenCalled();
    expect(sigma.getGraphState().isPanning).toBe(false);

    // A genuine tap right after still works:
    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchend", []);

    expect(tap).toHaveBeenCalledTimes(1);
  });
});

describe("Sigma touch gesture routing", () => {
  test<SigmaTestContext>("with gestureTarget 'shared', single-finger drags are left to the page and show the hint", async ({
    sigma,
    target,
  }) => {
    sigma.setSetting("gestureTarget", "shared");
    const initialCameraState = { ...sigma.getCamera().getState() };

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchmove", [add(T_A, { x: 50, y: 50 })]);
    await simulateTouchEvent(target, "touchend", []);

    expect(sigma.getCamera().getState()).toEqual(initialCameraState);
    const hint = sigma.getContainer().querySelector(".sigma-gesture-hint");
    expect(hint).not.toBeNull();
    expect(hint?.textContent).toBe(sigma.getSetting("sharedGestureTouchMessage"));
  });

  test<SigmaTestContext>("with gestureTarget 'shared', single-finger node drags still work", async ({
    sigma,
    graph,
    target,
  }) => {
    sigma.setSetting("gestureTarget", "shared");
    sigma.setSetting("enableNodeDrag", true);
    const initialCameraState = { ...sigma.getCamera().getState() };
    const start = { ...sigma.graphToViewport(graph.getNodeAttributes("n1") as Coordinates), id: ID_A };

    // The drag session starts on the first move (with a zero displacement),
    // so the node only moves effectively from the second touchmove on:
    await simulateTouchEvent(target, "touchstart", [start]);
    await simulateTouchEvent(target, "touchmove", [add(start, { x: 15, y: 15 })]);
    await simulateTouchEvent(target, "touchmove", [add(start, { x: 30, y: 30 })]);
    await simulateTouchEvent(target, "touchend", []);

    // The node moved, the camera did not, and no hint was shown:
    expect(graph.getNodeAttribute("n1", "x")).not.toBe(0);
    expect(sigma.getCamera().getState()).toEqual(initialCameraState);
    expect(sigma.getContainer().querySelector(".sigma-gesture-hint")).toBeNull();
  });

  test<SigmaTestContext>("with gestureTarget 'shared', two-finger gestures still pan the camera", async ({
    sigma,
    target,
  }) => {
    sigma.setSetting("gestureTarget", "shared");
    const camera = sigma.getCamera();
    const initialCameraState = camera.getState();

    const diff = { x: 100, y: 100 };
    const expectedCameraState = {
      ...initialCameraState,
      ...sigma.viewportToFramedGraph(remove(sigma.framedGraphToViewport(initialCameraState), diff)),
    };

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchstart", [T_A, T_B]);
    await simulateTouchEvent(target, "touchmove", [add(T_A, diff), add(T_B, diff)]);
    await simulateTouchEvent(target, "touchend", [add(T_B, diff)]);
    await simulateTouchEvent(target, "touchend", []);

    expectObjectsToBeClose(camera.getState(), expectedCameraState);
  });

  test<SigmaTestContext>("with gestureTarget 'page', touch gestures never reach the camera", async ({
    sigma,
    target,
  }) => {
    sigma.setSetting("gestureTarget", "page");
    const initialCameraState = { ...sigma.getCamera().getState() };

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchmove", [add(T_A, { x: 50, y: 50 })]);
    await simulateTouchEvent(target, "touchend", []);

    await simulateTouchEvent(target, "touchstart", [T_A]);
    await simulateTouchEvent(target, "touchstart", [T_A, T_B]);
    await simulateTouchEvent(target, "touchmove", [add(T_A, { x: 50, y: 50 }), add(T_B, { x: 50, y: 50 })]);
    await simulateTouchEvent(target, "touchend", []);

    expect(sigma.getCamera().getState()).toEqual(initialCameraState);
    expect(sigma.getContainer().querySelector(".sigma-gesture-hint")).toBeNull();
  });
});
