import { getNodesInViewport } from "@sigma/utils";
import Graph from "graphology";
import { SerializedGraph } from "graphology-types";
import Sigma from "sigma";
import { createElement } from "sigma/utils";
import { afterEach, beforeEach, describe, expect, test } from "vitest";

const GRAPH: Pick<SerializedGraph, "nodes" | "edges"> = {
  nodes: [
    { key: "n1", attributes: { x: 0, y: 0, size: 5 } },
    { key: "n2", attributes: { x: 40, y: 0, size: 5 } },
    { key: "n3", attributes: { x: 0, y: 40, size: 5 } },
    { key: "n4", attributes: { x: 40, y: 40, size: 5 } },
  ],
  edges: [],
};

interface SigmaTestContext {
  sigma: Sigma;
}

beforeEach<SigmaTestContext>(async (context) => {
  const graph = new Graph();
  graph.import(GRAPH);
  const container = createElement("div", { width: "100px", height: "100px" });
  document.body.append(container);
  context.sigma = new Sigma(graph, container);
});

afterEach<SigmaTestContext>(async ({ sigma }) => {
  sigma.kill();
  sigma.getContainer().remove();
});

describe("@sigma/utils", () => {
  describe("getNodesInViewport", () => {
    test<SigmaTestContext>("it should return the nodes visible in the viewport", ({ sigma }) => {
      expect(getNodesInViewport(sigma).sort()).toEqual(["n1", "n2", "n3", "n4"]);
    });

    test<SigmaTestContext>("it should not return hidden nodes", ({ sigma }) => {
      sigma.setNodeState("n2", { isHidden: true });
      sigma.refresh();
      expect(sigma.getNodeDisplayData("n2")?.visibility).toBe("hidden");
      expect(getNodesInViewport(sigma).sort()).toEqual(["n1", "n3", "n4"]);
    });

    test<SigmaTestContext>("it should not return nodes outside the viewport", ({ sigma }) => {
      sigma.getCamera().setState({ x: 0, y: 0, ratio: 0.1 });
      sigma.refresh();
      expect(getNodesInViewport(sigma)).toEqual(["n1"]);
    });
  });
});
