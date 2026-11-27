/**
 * Tests for how sigma reacts to graphology structural updates, after it is mounted.
 */
import Graph, { MultiGraph } from "graphology";
import Sigma, { DEFAULT_STYLES } from "sigma";
import { pathCurved, pathLine } from "sigma/rendering";
import { Coordinates, SigmaOptions } from "sigma/types";
import { createElement } from "sigma/utils";
import { afterEach, describe, expect, test, vi } from "vitest";

import { findPickingPosition, hoverNode } from "./_test-helpers";
import { hitAt, pickingIdOf } from "./core/interactive-kinds";

const instances: Sigma[] = [];

function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

function mount(graph: Graph, options: SigmaOptions = {}): Sigma {
  const container = createElement("div", { width: "200px", height: "200px" });
  document.body.append(container);
  const sigma = new Sigma(graph, container, options);
  instances.push(sigma);
  return sigma;
}

function createTestGraph(): Graph {
  const graph = new Graph();
  graph.addNode("n1", { x: 0, y: 0, label: "Node 1" });
  graph.addNode("n2", { x: 100, y: 100, label: "Node 2" });
  graph.addNode("n3", { x: 200, y: 0, label: "Node 3" });
  graph.addEdgeWithKey("e12", "n1", "n2");
  graph.addEdgeWithKey("e23", "n2", "n3");
  return graph;
}

function expectPickableAtPosition(sigma: Sigma, node: string): void {
  const expected = sigma.graphToViewport(sigma.getGraph().getNodeAttributes(node) as Coordinates);
  const actual = findPickingPosition(sigma, "node", node);
  expect(actual).not.toBeNull();
  expect(actual!.x).toBeCloseTo(expected.x, -1);
  expect(actual!.y).toBeCloseTo(expected.y, -1);
}

afterEach(() => {
  for (const sigma of instances.splice(0)) {
    sigma.getContainer().remove();
    sigma.kill();
  }
});

describe("Adding items", () => {
  test("an added node gets display data from the styles", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();

    graph.addNode("n4", { x: 100, y: 0, color: "#ff0000" });
    await nextFrame();

    expect(sigma.getNodeDisplayData("n4")).toMatchObject({ color: "#ff0000" });
  });

  test("an added node is pickable at its position", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();

    graph.addNode("n4", { x: 100, y: 0 });
    await nextFrame();

    expectPickableAtPosition(sigma, "n4");
  });

  test("an added edge gets display data from the styles", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();

    graph.addEdgeWithKey("e13", "n1", "n3", { color: "#ff0000" });
    await nextFrame();

    expect(sigma.getEdgeDisplayData("e13")).toMatchObject({ color: "#ff0000" });
  });

  test("importing into a displayed graph adds the new items", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();

    graph.import({
      nodes: [{ key: "n4", attributes: { x: 300, y: 300 } }],
      edges: [{ key: "e34", source: "n3", target: "n4" }],
    });
    await nextFrame();

    expect(sigma.getNodeDisplayData("n4")).toBeDefined();
    expect(sigma.getEdgeDisplayData("e34")).toBeDefined();
    expect(sigma.getNodeDisplayData("n1")).toBeDefined();
  });

  test("an added node outside the graph extends the bounding box", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph, { settings: { autoRescaleContent: "positions" } });
    await nextFrame();

    graph.addNode("far", { x: 1000, y: 0 });
    await nextFrame();

    expect(sigma.getBBox().x[1]).toBe(1000);
  });

  test("adding an edge updates a degree-based reducer on its extremities", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph, { nodeReducer: (key, data) => ({ ...data, size: graph.degree(key) * 5 }) });
    await nextFrame();
    expect(sigma.getNodeDisplayData("n1")?.size).toBe(5);

    graph.addEdgeWithKey("e13", "n1", "n3");
    await nextFrame();

    expect(sigma.getNodeDisplayData("n1")?.size).toBe(10);
  });

  test("an added node is evaluated once", async () => {
    const graph = createTestGraph();
    let calls = 0;
    mount(graph, {
      nodeReducer: (_key, data) => {
        calls++;
        return data;
      },
    });
    await nextFrame();

    calls = 0;
    graph.addNode("n4", { x: 300, y: 0 });
    await nextFrame();

    expect(calls).toBe(1);
  });

  test("an added edge is evaluated once", async () => {
    const graph = createTestGraph();
    let calls = 0;
    mount(graph, {
      edgeReducer: (_key, data) => {
        calls++;
        return data;
      },
    });
    await nextFrame();

    calls = 0;
    graph.addEdgeWithKey("e13", "n1", "n3");
    await nextFrame();

    expect(calls).toBe(1);
  });
});

describe("Dropping items", () => {
  test("dropping a node removes it and its edges from the display data", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();

    graph.dropNode("n1");
    await nextFrame();

    expect(sigma.getNodeDisplayData("n1")).toBeUndefined();
    expect(sigma.getEdgeDisplayData("e12")).toBeUndefined();
    expect(sigma.getNodeDisplayData("n2")).toBeDefined();
    expect(sigma.getNodeDisplayData("n3")).toBeDefined();
    expect(sigma.getEdgeDisplayData("e23")).toBeDefined();
  });

  test("a dropped node is no longer pickable", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();
    expect(findPickingPosition(sigma, "node", "n1")).not.toBeNull();

    graph.dropNode("n1");
    await nextFrame();

    expect(findPickingPosition(sigma, "node", "n1")).toBeNull();
  });

  test("remaining nodes are still pickable at their position after a drop", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();

    graph.dropNode("n1");
    await nextFrame();

    expectPickableAtPosition(sigma, "n2");
    expectPickableAtPosition(sigma, "n3");
  });

  test("dropping a node with a forced label removes its label", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph, { styles: { nodes: [DEFAULT_STYLES.nodes, { labelVisibility: "visible" }] } });
    await nextFrame();
    expect(sigma.getNodeDisplayedLabels().has("n1")).toBe(true);

    graph.dropNode("n1");
    await nextFrame();

    expect(sigma.getNodeDisplayedLabels().has("n1")).toBe(false);
  });

  test("dropping a node outside the graph shrinks the bounding box", async () => {
    const graph = createTestGraph();
    graph.addNode("far", { x: 1000, y: 0 });
    const sigma = mount(graph, { settings: { autoRescaleContent: "positions" } });
    await nextFrame();
    expect(sigma.getBBox().x[1]).toBe(1000);

    graph.dropNode("far");
    await nextFrame();

    expect(sigma.getBBox().x[1]).toBe(200);
  });

  test("dropping an edge updates a degree-based reducer on its extremities", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph, { nodeReducer: (key, data) => ({ ...data, size: graph.degree(key) * 5 }) });
    await nextFrame();
    expect(sigma.getNodeDisplayData("n2")?.size).toBe(10);

    graph.dropEdge("e12");
    await nextFrame();

    expect(sigma.getNodeDisplayData("n2")?.size).toBe(5);
  });
});

describe("Parallel edges", () => {
  function mountMulti(graph: MultiGraph): Sigma {
    return mount(graph, {
      primitives: { edges: { paths: [pathLine(), pathCurved()] } },
      styles: { nodes: DEFAULT_STYLES.nodes, edges: [DEFAULT_STYLES.edges, { parallelPath: "curved" }] },
    });
  }

  test("adding a parallel edge curves both edges", async () => {
    const graph = new MultiGraph();
    graph.addNode("n1", { x: 0, y: 0 });
    graph.addNode("n2", { x: 100, y: 100 });
    graph.addEdgeWithKey("e1", "n1", "n2");
    const sigma = mountMulti(graph);
    await nextFrame();
    expect(sigma.getEdgeDisplayData("e1")).toMatchObject({ curvature: 0 });

    graph.addEdgeWithKey("e2", "n1", "n2");
    await nextFrame();

    // Default parallelSpread is 0.25, so the two edges sit at +/- 0.125
    expect(sigma.getEdgeDisplayData("e1")).toMatchObject({ curvature: -0.125 });
    expect(sigma.getEdgeDisplayData("e2")).toMatchObject({ curvature: 0.125 });
  });

  test("dropping a parallel edge straightens the remaining one", async () => {
    const graph = new MultiGraph();
    graph.addNode("n1", { x: 0, y: 0 });
    graph.addNode("n2", { x: 100, y: 100 });
    graph.addEdgeWithKey("e1", "n1", "n2");
    graph.addEdgeWithKey("e2", "n1", "n2");
    const sigma = mountMulti(graph);
    await nextFrame();
    expect(sigma.getEdgeDisplayData("e1")).not.toMatchObject({ curvature: 0 });

    graph.dropEdge("e2");
    await nextFrame();

    expect(sigma.getEdgeDisplayData("e1")).toMatchObject({ curvature: 0 });
  });
});

describe("Graph state after removals", () => {
  test("dropping the only highlighted node clears hasHighlighted", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();
    sigma.setNodeState("n1", { isHighlighted: true });
    expect(sigma.getGraphState().hasHighlighted).toBe(true);

    graph.dropNode("n1");
    await nextFrame();

    expect(sigma.getGraphState().hasHighlighted).toBe(false);
  });

  test("dropping one of several highlighted nodes keeps hasHighlighted", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();
    sigma.setNodesState(["n1", "n2"], { isHighlighted: true });
    expect(sigma.getGraphState().hasHighlighted).toBe(true);

    graph.dropNode("n1");
    await nextFrame();

    expect(sigma.getGraphState().hasHighlighted).toBe(true);
  });

  test("dropping the dragged node clears isDragging", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();
    sigma.setNodeState("n1", { isDragged: true });
    expect(sigma.getGraphState().isDragging).toBe(true);

    graph.dropNode("n1");
    await nextFrame();

    expect(sigma.getGraphState().isDragging).toBe(false);
  });

  test("dropping the hovered node clears hasHovered", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();
    await hoverNode(sigma, "n1");
    expect(sigma.getGraphState().hasHovered).toBe(true);

    graph.dropNode("n1");
    await nextFrame();

    expect(sigma.getGraphState().hasHovered).toBe(false);
  });

  test("dropping the hovered edge clears hasHovered", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();
    sigma.setEdgeState("e12", { isHovered: true });
    expect(sigma.getGraphState().hasHovered).toBe(true);

    graph.dropEdge("e12");
    await nextFrame();

    expect(sigma.getGraphState().hasHovered).toBe(false);
  });

  test("clearing the graph clears hasHovered", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();
    await hoverNode(sigma, "n1");
    expect(sigma.getGraphState().hasHovered).toBe(true);

    graph.clear();

    await vi.waitFor(() => expect(sigma.getGraphState().hasHovered).toBe(false), { timeout: 5000 });
  });

  test("styles depending on the graph state update when the highlighted node is dropped", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph, {
      styles: {
        nodes: [
          DEFAULT_STYLES.nodes,
          { color: "#666" },
          {
            when: (_attrs, state, graphState) => graphState.hasHighlighted && !state.isHighlighted,
            then: { color: "#e0e0e0" },
          },
        ],
      },
    });
    await nextFrame();
    sigma.setNodeState("n1", { isHighlighted: true });
    await nextFrame();
    expect(sigma.getNodeDisplayData("n2")?.color).toBe("#e0e0e0");

    graph.dropNode("n1");
    await nextFrame();

    expect(sigma.getNodeDisplayData("n2")?.color).toBe("#666");
  });
});

describe("Stale hover reads (regression)", () => {
  test("a hover read resolving after graph.clear() does not hover the removed node", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();
    await hoverNode(sigma, "n1");

    const internals = sigma["internals"];
    const resolver = internals.hoverResolver;
    const staleId = pickingIdOf(internals.pickingState, "node", "n1");
    const lastEvent = resolver["lastEvent"]!;

    graph.clear();
    // Simulates an async picking read landing before the next render.
    resolver["options"].onIndex(staleId, lastEvent);

    expect(sigma.getNodeState("n1").isHovered).toBe(false);
    expect(sigma.getGraphState().hasHovered).toBe(false);
    expect(() => sigma.refresh()).not.toThrow();
  });

  test("a hover read resolving after a drop and re-add does not hover the new node", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();
    await hoverNode(sigma, "n1");

    const internals = sigma["internals"];
    const resolver = internals.hoverResolver;
    const staleId = pickingIdOf(internals.pickingState, "node", "n1");
    const lastEvent = resolver["lastEvent"]!;

    graph.dropNode("n1");
    graph.addNode("n1", { x: 200, y: 200 });

    // Simulates an async picking read landing before the next render.
    resolver["options"].onIndex(staleId, lastEvent);

    expect(sigma.getNodeState("n1").isHovered).toBe(false);
    expect(sigma.getGraphState().hasHovered).toBe(false);
  });
});

describe("Batch drops (regression #1516)", () => {
  test("dropping nodes does not re-evaluate every remaining node", async () => {
    const graph = new Graph();
    for (let i = 0; i < 100; i++) graph.addNode(`n${i}`, { x: i * 100, y: 0 });

    let calls = 0;
    const sigma = mount(graph, {
      nodeReducer: (_key, data) => {
        calls++;
        return data;
      },
    });
    let processes = 0;
    let renders = 0;
    sigma.on("beforeProcess", () => processes++);
    sigma.on("beforeRender", () => renders++);
    await nextFrame();

    calls = processes = renders = 0;
    for (let i = 0; i < 10; i++) graph.dropNode(`n${i}`);
    expect(processes).toBe(0);
    expect(renders).toBe(0);

    await nextFrame();
    expect(calls).toBe(0);
    expect(processes).toBe(1);
    expect(renders).toBe(1);
  });

  test("dropping edges does not re-evaluate every remaining edge", async () => {
    const graph = new Graph();
    for (let i = 0; i < 101; i++) graph.addNode(`n${i}`, { x: i * 100, y: 0 });
    for (let i = 0; i < 100; i++) graph.addEdgeWithKey(`e${i}`, `n${i}`, `n${i + 1}`);

    let calls = 0;
    const sigma = mount(graph, {
      edgeReducer: (_key, data) => {
        calls++;
        return data;
      },
    });
    let processes = 0;
    let renders = 0;
    sigma.on("beforeProcess", () => processes++);
    sigma.on("beforeRender", () => renders++);
    await nextFrame();

    calls = processes = renders = 0;
    for (let i = 0; i < 10; i++) graph.dropEdge(`e${i}`);
    expect(processes).toBe(0);
    expect(renders).toBe(0);

    await nextFrame();
    expect(calls).toBe(0);
    expect(processes).toBe(1);
    expect(renders).toBe(1);
  });
});

describe("Data texture slots (regression)", () => {
  // Adds `count` nodes and a chain of `count - 1` edges, with prefixed keys.
  function fill(graph: Graph, prefix: string, count: number): void {
    for (let i = 0; i < count; i++) graph.addNode(`${prefix}n${i}`, { x: i * 100, y: 0 });
    for (let i = 1; i < count; i++) graph.addEdgeWithKey(`${prefix}e${i}`, `${prefix}n${i - 1}`, `${prefix}n${i}`);
  }

  test("clearing and refilling the graph reuses texture slots", async () => {
    const graph = new Graph();
    fill(graph, "c0", 100);
    const sigma = mount(graph);
    await nextFrame();

    for (let cycle = 1; cycle <= 5; cycle++) {
      graph.clear();
      fill(graph, `c${cycle}`, 100);
      await nextFrame();
    }

    expect(sigma.getNodeDataTexture().getHighWaterMark()).toBe(100);
    expect(sigma["internals"].edgeDataTexture!.getHighWaterMark()).toBe(99);
  });

  test("dropping and adding nodes reuses texture slots", async () => {
    const graph = new Graph();
    fill(graph, "c0", 100);
    const sigma = mount(graph);
    await nextFrame();

    for (let cycle = 1; cycle <= 5; cycle++) {
      for (let i = 0; i < 100; i++) graph.dropNode(`c${cycle - 1}n${i}`);
      fill(graph, `c${cycle}`, 100);
      await nextFrame();
    }

    expect(sigma.getNodeDataTexture().getHighWaterMark()).toBe(100);
    expect(sigma["internals"].edgeDataTexture!.getHighWaterMark()).toBe(99);
  });
});

describe("Edge slots and picking", () => {
  // A square n1-n2-n3-n4 with three of its sides as edges.
  function createSquareGraph(): Graph {
    const graph = new Graph();
    graph.addNode("n1", { x: 0, y: 0 });
    graph.addNode("n2", { x: 100, y: 0 });
    graph.addNode("n3", { x: 100, y: 100 });
    graph.addNode("n4", { x: 0, y: 100 });
    graph.addEdgeWithKey("e12", "n1", "n2", { size: 6, label: "E12" });
    graph.addEdgeWithKey("e23", "n2", "n3", { size: 6, label: "E23" });
    graph.addEdgeWithKey("e34", "n3", "n4", { size: 6, label: "E34" });
    return graph;
  }

  const edgeEvents: SigmaOptions = { settings: { enableEdgeEvents: true } };

  function expectEdgePickableAtMidpoint(sigma: Sigma, edge: string): void {
    const graph = sigma.getGraph();
    const source = graph.getNodeAttributes(graph.source(edge)) as Coordinates;
    const target = graph.getNodeAttributes(graph.target(edge)) as Coordinates;
    const expected = sigma.graphToViewport({ x: (source.x + target.x) / 2, y: (source.y + target.y) / 2 });
    const actual = findPickingPosition(sigma, "edge", edge);
    expect(actual, edge).not.toBeNull();
    expect(actual!.x).toBeCloseTo(expected.x, -1);
    expect(actual!.y).toBeCloseTo(expected.y, -1);
  }

  // Every node and edge has its own picking ID, which resolves back to it.
  function expectDistinctPickingIds(sigma: Sigma): void {
    const state = sigma["internals"].pickingState;
    const graph = sigma.getGraph();
    const items = [
      ...graph.nodes().map((key) => ({ kind: "node" as const, key })),
      ...graph.edges().map((key) => ({ kind: "edge" as const, key })),
    ];
    const ids = items.map(({ kind, key }) => pickingIdOf(state, kind, key));
    expect(ids.every((id) => id > 0)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
    items.forEach((item, i) => expect(hitAt(state, ids[i])).toEqual(item));
  }

  test("an edge added in a freed slot is pickable, and the dropped one is not", async () => {
    const graph = createSquareGraph();
    const sigma = mount(graph, edgeEvents);
    await nextFrame();

    const state = sigma["internals"].pickingState;
    const texture = sigma["internals"].edgeDataTexture!;
    const freedSlot = texture.getIndex("e12");
    const staleId = pickingIdOf(state, "edge", "e12");

    graph.dropEdge("e12");
    graph.addEdgeWithKey("e41", "n4", "n1", { size: 6 });
    expect(texture.getIndex("e41")).toBe(freedSlot);
    // A picking read landing before the next render finds nothing.
    expect(hitAt(state, staleId)).toBeNull();

    await nextFrame();
    expect(findPickingPosition(sigma, "edge", "e12")).toBeNull();
    for (const edge of ["e23", "e34", "e41"]) expectEdgePickableAtMidpoint(sigma, edge);
    expectDistinctPickingIds(sigma);
  });

  test("a partial repaint of an edge keeps its picking ID", async () => {
    const graph = createSquareGraph();
    const sigma = mount(graph, edgeEvents);
    await nextFrame();

    sigma.refresh({ partialGraph: { edges: ["e23"] }, skipIndexation: true });
    await nextFrame();

    for (const edge of graph.edges()) expectEdgePickableAtMidpoint(sigma, edge);
    expectDistinctPickingIds(sigma);
  });

  test("moving a node keeps edge picking IDs valid without reprocessing edges", async () => {
    const graph = createSquareGraph();
    const sigma = mount(graph, edgeEvents);
    await nextFrame();
    const processEdges = vi.spyOn(sigma as unknown as { processEdges(): void }, "processEdges");

    graph.setNodeAttribute("n2", "y", 50);
    await nextFrame();

    expect(processEdges).not.toHaveBeenCalled();
    for (const edge of graph.edges()) expectEdgePickableAtMidpoint(sigma, edge);
    expectDistinctPickingIds(sigma);
  });

  test("adding a node keeps node and edge picking IDs disjoint", async () => {
    const graph = createSquareGraph();
    const sigma = mount(graph, edgeEvents);
    await nextFrame();

    graph.addNode("n5", { x: 50, y: 50 });
    await nextFrame();

    expectPickableAtPosition(sigma, "n5");
    for (const edge of graph.edges()) expectEdgePickableAtMidpoint(sigma, edge);
    expectDistinctPickingIds(sigma);
  });

  test("re-adding a dropped node keeps node and edge picking IDs disjoint", async () => {
    const graph = createSquareGraph();
    const sigma = mount(graph, edgeEvents);
    await nextFrame();

    graph.dropNode("n4");
    await nextFrame();
    graph.addNode("n4", { x: 0, y: 100 });
    await nextFrame();

    expectPickableAtPosition(sigma, "n4");
    for (const edge of graph.edges()) expectEdgePickableAtMidpoint(sigma, edge);
    expectDistinctPickingIds(sigma);
  });

  test("a dropped edge leaves no stale edge label hit", async () => {
    const graph = createSquareGraph();
    const sigma = mount(graph, {
      settings: { enableEdgeEvents: true, renderEdgeLabels: true, edgeLabelEvents: "separate" },
      edgeReducer: (_key, data) => ({ ...data, labelVisibility: "visible" }),
    });
    await nextFrame();

    const state = sigma["internals"].pickingState;
    const staleLabelId = pickingIdOf(state, "edgeLabel", "e12");
    expect(staleLabelId).toBeGreaterThan(0);

    graph.dropEdge("e12");
    expect(hitAt(state, staleLabelId)).toBeNull();

    await nextFrame();
    const labelId = pickingIdOf(state, "edgeLabel", "e23");
    expect(hitAt(state, labelId)).toEqual({ kind: "edgeLabel", key: "e23" });
    expect(findPickingPosition(sigma, "edgeLabel", "e23")).not.toBeNull();
  });
});

describe("setGraph with parallel edges", () => {
  test("groups the parallel edges of the new graph", () => {
    const sigma = mount(createTestGraph());
    const next = new MultiGraph();
    next.addNode("a", { x: 0, y: 0 });
    next.addNode("b", { x: 1, y: 1 });
    next.addEdgeWithKey("p1", "a", "b");
    next.addEdgeWithKey("p2", "a", "b");
    sigma.setGraph(next);

    expect(sigma.getEdgeState("p1").parallelCount).toBe(2);
  });

  test("resets parallelCount of an edge left alone in the new graph", () => {
    const first = new MultiGraph();
    first.addNode("a", { x: 0, y: 0 });
    first.addNode("b", { x: 1, y: 1 });
    first.addEdgeWithKey("p1", "a", "b");
    first.addEdgeWithKey("p2", "a", "b");
    const sigma = mount(first);

    const next = new MultiGraph();
    next.addNode("a", { x: 0, y: 0 });
    next.addNode("b", { x: 1, y: 1 });
    next.addEdgeWithKey("p1", "a", "b");
    sigma.setGraph(next);

    expect(sigma["stateManager"].peekEdgeState("p1").parallelCount).toBe(1);
  });
});

describe("Position-only updates", () => {
  test("moving nodes still evaluates styles when positions are computed", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph, {
      styles: { nodes: [DEFAULT_STYLES.nodes, { x: (attributes) => attributes.x as number }] },
    });
    await nextFrame();

    const addNode = vi.spyOn(sigma as unknown as { addNode: () => void }, "addNode");
    graph.updateEachNodeAttributes((_, attributes) => ({ ...attributes, x: attributes.x * 2 }), {
      attributes: ["x"],
    });
    await nextFrame();

    expect(addNode).toHaveBeenCalled();
    for (const node of graph.nodes()) expectPickableAtPosition(sigma, node);
  });

  test("updating positions and other attributes still evaluates styles", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();

    const addNode = vi.spyOn(sigma as unknown as { addNode: () => void }, "addNode");
    graph.updateEachNodeAttributes((_, attributes) => ({ ...attributes, x: attributes.x * 2, color: "#ff0000" }), {
      attributes: ["x", "color"],
    });
    await nextFrame();

    expect(addNode).toHaveBeenCalled();
    for (const node of graph.nodes()) {
      expect(sigma.getNodeDisplayData(node)?.color).toBe("#ff0000");
      expectPickableAtPosition(sigma, node);
    }
  });

  test("moving every node does not re-evaluate node styles", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();

    const addNode = vi.spyOn(sigma as unknown as { addNode: () => void }, "addNode");
    graph.updateEachNodeAttributes((_, attributes) => ({ ...attributes, x: attributes.x * 2, y: attributes.y + 50 }), {
      attributes: ["x", "y"],
    });
    await nextFrame();

    expect(addNode).not.toHaveBeenCalled();
    for (const node of graph.nodes()) {
      expectPickableAtPosition(sigma, node);
      const expected = sigma.graphToViewport(graph.getNodeAttributes(node) as Coordinates);
      const actual = sigma.framedGraphToViewport(sigma.getNodeDisplayData(node)!);
      expect(actual.x).toBeCloseTo(expected.x);
      expect(actual.y).toBeCloseTo(expected.y);
    }
  });
});

describe("Window resizes", () => {
  test("a window resize keeps one pixel per graph unit without autoRescale", async () => {
    const graph = new Graph();
    graph.addNode("n", { x: 50, y: 0, size: 10 });
    const sigma = mount(graph, { settings: { autoRescale: false } });
    await nextFrame();

    // With a stale extent, the node would be drawn 1.5 times farther from the center:
    sigma.getContainer().style.width = "300px";
    sigma.getContainer().style.height = "300px";
    window.dispatchEvent(new Event("resize"));
    await nextFrame();

    const position = sigma.graphToViewport({ x: 50, y: 0 });
    expect(position.x).toBeCloseTo(200);
    expect(position.y).toBeCloseTo(150);
    expectPickableAtPosition(sigma, "n");
  });

  test("a window resize does not re-index edges", async () => {
    const graph = createTestGraph();
    const sigma = mount(graph);
    await nextFrame();

    const addAllEdges = vi.spyOn(sigma as unknown as { addAllEdges: () => void }, "addAllEdges");
    sigma.getContainer().style.width = "300px";
    window.dispatchEvent(new Event("resize"));
    await nextFrame();

    expect(addAllEdges).not.toHaveBeenCalled();
    for (const node of graph.nodes()) expectPickableAtPosition(sigma, node);
  });
});
