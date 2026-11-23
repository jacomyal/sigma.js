import Graph from "graphology";
import { describe, expect, test } from "vitest";

import { EdgeGroupIndex } from "./edge-groups";

type Counts = Record<string, { index: number; count: number }>;

// Rebuilds the index the way sigma does: one endpoint-pair code per edge.
function rebuild(index: EdgeGroupIndex, graph: Graph): void {
  const nodeIndex = new Map(graph.nodes().map((node, i) => [node, i]));
  const edges = graph.edges();
  const codes = Float64Array.from(edges, (edge) => {
    const s = nodeIndex.get(graph.source(edge))!;
    const t = nodeIndex.get(graph.target(edge))!;
    return s < t ? s * graph.order + t : t * graph.order + s;
  });
  index.rebuild(codes, (i) => edges[i]);
}

function createIndex(graph: Graph): { index: EdgeGroupIndex; counts: Counts } {
  const counts: Counts = {};
  const index = new EdgeGroupIndex(graph, (edges, count) => {
    edges.forEach((edge, i) => (counts[edge] = { index: i, count }));
  });
  return { index, counts };
}

function buildIndex(graph: Graph): Counts {
  const { index, counts } = createIndex(graph);
  rebuild(index, graph);
  return counts;
}

describe("EdgeGroupIndex #rebuild", () => {
  test("it should not report single edges", () => {
    const graph = new Graph({ multi: true, type: "directed" });
    graph.mergeEdgeWithKey("ab", "a", "b");
    graph.mergeEdgeWithKey("bc", "b", "c");

    expect(buildIndex(graph)).toEqual({});
  });

  test("it should group edges in both directions and self-loops", () => {
    const graph = new Graph({ multi: true, type: "directed" });
    graph.mergeEdgeWithKey("ab", "a", "b");
    graph.mergeEdgeWithKey("ba", "b", "a");
    graph.mergeEdgeWithKey("aa1", "a", "a");
    graph.mergeEdgeWithKey("aa2", "a", "a");
    graph.mergeEdgeWithKey("bc", "b", "c");

    expect(buildIndex(graph)).toEqual({
      ab: { index: 0, count: 2 },
      ba: { index: 1, count: 2 },
      aa1: { index: 0, count: 2 },
      aa2: { index: 1, count: 2 },
    });
  });

  test("it should keep edges of the same direction adjacent, canonical direction first", () => {
    const graph = new Graph({ multi: true, type: "directed" });
    graph.mergeEdgeWithKey("ab1", "a", "b");
    graph.mergeEdgeWithKey("ba1", "b", "a");
    graph.mergeEdgeWithKey("ba2", "b", "a");
    graph.mergeEdgeWithKey("ab2", "a", "b");

    expect(buildIndex(graph)).toEqual({
      ab1: { index: 0, count: 4 },
      ab2: { index: 1, count: 4 },
      ba1: { index: 2, count: 4 },
      ba2: { index: 3, count: 4 },
    });
  });
});

describe("EdgeGroupIndex #register", () => {
  test("it should not report a new edge alone between its endpoints", () => {
    const graph = new Graph({ multi: true, type: "directed" });
    const { index, counts } = createIndex(graph);

    graph.mergeEdgeWithKey("ab", "a", "b");
    index.register("ab", "a", "b");

    expect(counts).toEqual({});
    expect(index.getSiblings("ab", "a", "b")).toEqual([]);
  });

  test("it should group a new edge with the single edge already between its endpoints", () => {
    const graph = new Graph({ multi: true, type: "directed" });
    graph.mergeEdgeWithKey("ab", "a", "b");
    const { index, counts } = createIndex(graph);
    rebuild(index, graph);
    expect(counts).toEqual({});

    graph.mergeEdgeWithKey("ba", "b", "a");
    index.register("ba", "b", "a");

    expect(counts).toEqual({ ab: { index: 0, count: 2 }, ba: { index: 1, count: 2 } });
    expect(index.getSiblings("ba", "b", "a")).toEqual(["ab"]);
  });
});

describe("EdgeGroupIndex #unregister", () => {
  test("it should report the remaining edges once the edge is gone from the graph", () => {
    const graph = new Graph({ multi: true, type: "directed" });
    graph.mergeEdgeWithKey("ab", "a", "b");
    graph.mergeEdgeWithKey("ba", "b", "a");
    const { index, counts } = createIndex(graph);
    rebuild(index, graph);

    graph.dropEdge("ab");
    expect(index.getSiblings("ab", "a", "b")).toEqual(["ba"]);
    index.unregister("ab", "a", "b");

    expect(counts.ba).toEqual({ index: 0, count: 1 });
    expect(index.getSiblings("ba", "b", "a")).toEqual([]);
  });
});
