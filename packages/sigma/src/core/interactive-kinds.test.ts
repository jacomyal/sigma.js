import { describe, expect, test } from "vitest";

import {
  KIND_NAMES,
  PickingState,
  allocateLabelIds,
  createPickingState,
  hitAt,
  pickingIdOf,
  registerItem,
  resetKind,
} from "./interactive-kinds";
import { AnyInternals } from "./sigma-internals";

const internals = (nodeLabelEvents: unknown, edgeLabelEvents: unknown = false): AnyInternals =>
  ({ settings: { nodeLabelEvents, edgeLabelEvents } }) as AnyInternals;

// Items are found by their index in the picking state itself, as sigma does
// from its item positions.
function createState(): PickingState {
  const state: PickingState = createPickingState({
    node: (key) => state.keys.node.indexOf(key),
    edge: (key) => state.keys.edge.indexOf(key),
  });
  return state;
}

/** All allocated (kind, key, id) triples. */
function allAllocations(state: PickingState): { kind: string; key: string; id: number }[] {
  return KIND_NAMES.flatMap((kind) =>
    state.keys[kind]
      .filter((key): key is string => key !== undefined)
      .map((key) => ({ kind, key, id: pickingIdOf(state, kind, key) })),
  );
}

function expectConsistent(state: PickingState): void {
  const allocations = allAllocations(state);
  // No two (kind, key) pairs share a picking ID
  const ids = allocations.map((a) => a.id);
  expect(new Set(ids).size).toBe(ids.length);
  // Every allocated ID resolves back to its own (kind, key)
  for (const { kind, key, id } of allocations) {
    expect(hitAt(state, id)).toEqual({ kind, key });
  }
}

function fullProcess(state: PickingState): void {
  resetKind(state, "node");
  registerItem(state, "node", "n1");
  registerItem(state, "node", "n2");
  resetKind(state, "edge");
  registerItem(state, "edge", "e1");
}

describe("allocateLabelIds", () => {
  test("a full process gives every kind a disjoint range", () => {
    const state = createState();
    fullProcess(state);
    allocateLabelIds(state, internals("separate", "separate"));

    expectConsistent(state);
  });

  test("a nodes-only reprocess keeps label IDs disjoint from preserved edge IDs", () => {
    const state = createState();
    fullProcess(state);
    allocateLabelIds(state, internals("separate"));
    const before = allAllocations(state);

    // Nodes-only reprocess: edges keep their cached IDs
    resetKind(state, "node");
    registerItem(state, "node", "n1");
    registerItem(state, "node", "n2");
    allocateLabelIds(state, internals("separate"));

    expectConsistent(state);
    // Same graph, same order: the allocation is stable (no spurious invalidation)
    expect(allAllocations(state)).toEqual(before);
  });

  test("a nodes-only reprocess with a removed node leaves no collision", () => {
    const state = createState();
    fullProcess(state);
    allocateLabelIds(state, internals("separate"));

    // n2 is gone; the edge keeps its cached ID beyond the shrunk node range
    resetKind(state, "node");
    registerItem(state, "node", "n1");
    allocateLabelIds(state, internals("separate"));

    expectConsistent(state);
  });
});
