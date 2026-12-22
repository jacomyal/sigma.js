import Graph from "graphology";
import { describe, expect, test, vi } from "vitest";

import { animateNodes } from "./animate";

describe("animateNodes", () => {
  test("it should apply targets immediately when duration is 0", () => {
    const graph = new Graph();
    graph.addNode("a", { x: 0, y: 0 });
    const callback = vi.fn();

    animateNodes(graph, { a: { x: 10, y: 20 } }, { duration: 0 }, callback);

    expect(graph.getNodeAttributes("a")).toEqual({ x: 10, y: 20 });
    expect(callback).toHaveBeenCalledTimes(1);
  });

  test("it should apply targets immediately when duration is negative", () => {
    const graph = new Graph();
    graph.addNode("a", { x: 0, y: 0 });
    const callback = vi.fn();

    animateNodes(graph, { a: { x: 10, y: 20 } }, { duration: -100 }, callback);

    expect(graph.getNodeAttributes("a")).toEqual({ x: 10, y: 20 });
    expect(callback).toHaveBeenCalledTimes(1);
  });
});
