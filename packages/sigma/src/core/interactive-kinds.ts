/**
 * Sigma.js Interactive Kinds
 * ==========================
 *
 * Internal abstraction over the things sigma can pick and hover: nodes, edges,
 * node labels, edge labels. Each kind has a metadata + handler entry in
 * `KIND_REGISTRY`. Dispatch helpers (`setHover`, `getCursor`, `eventName`, …)
 * route through this table by kind name; nothing in the rest of the codebase
 * branches on kind.
 *
 * The picking state owns all ID encoding: `pickingIdOf` is the only thing
 * other modules ever read. Future interactive kinds (autonomous or
 * parent-linked) plug in by adding a registry entry. The dispatch loops and
 * the allocator don't need to change.
 *
 * @module
 */
import { MouseInteraction, SigmaEventPayload } from "../types";
import { BaseEdgeState, BaseNodeState } from "../types/styles";
import { hasAnyEnabled, hasAnySeparate, resolveLabelMode } from "./label-events";
import { AnyInternals } from "./sigma-internals";

export type KindName = "node" | "edge" | "nodeLabel" | "edgeLabel";

/** A resolved pick. The lookup table maps picking IDs to these. */
export interface Hit {
  kind: KindName;
  key: string;
}

/** Per-kind metadata + behavior. */
export interface KindEntry {
  /** For parent-linked kinds, the parent kind whose key this kind borrows. */
  parent: KindName | null;
  /** Event suffix: `${verb}${eventSuffix}` (e.g. enterNode, clickNodeLabel). */
  eventSuffix: string;
  /** Property name under which `Hit.key` lives in event payloads. */
  payloadKey: "node" | "edge";
  /** Does this kind allocate picking IDs this frame? */
  isEnabled(i: AnyInternals): boolean;
  /** Does this kind's renderer write picking IDs this frame? */
  writesPickingThisFrame(i: AnyInternals): boolean;
  /** Flip the kind's hover flag on the (parent) item state. */
  setHover(i: AnyInternals, key: string, on: boolean): void;
  /** Cursor to show when an item of this kind is hovered. */
  getCursor(i: AnyInternals, key: string): string | undefined;
  /** Optional per-verb routing (labels: extend/separate/false). */
  resolveForVerb?(hit: Hit, verb: MouseInteraction, i: AnyInternals): Hit | null;
  /** Optional post-filter: drop hits for items that shouldn't react. */
  isHitValid?(i: AnyInternals, key: string): boolean;
}

export const KIND_REGISTRY: Record<KindName, KindEntry> = {
  node: {
    parent: null,
    eventSuffix: "Node",
    payloadKey: "node",
    isEnabled: () => true,
    writesPickingThisFrame: () => true,
    setHover: (i, k, on) => i.setNodeState(k, { isHovered: on } as Partial<BaseNodeState>),
    getCursor: (i, k) => i.nodeDataCache[k]?.cursor,
    isHitValid: (i, k) => i.nodeDataCache[k]?.visibility !== "hidden",
  },
  edge: {
    parent: null,
    eventSuffix: "Edge",
    payloadKey: "edge",
    isEnabled: (internals) => !!internals.settings.enableEdgeEvents,
    writesPickingThisFrame: (internals) => !!internals.settings.enableEdgeEvents,
    setHover: (internals, k, on) => internals.setEdgeState(k, { isHovered: on } as Partial<BaseEdgeState>),
    getCursor: (internals, k) => internals.edgeData[internals.edgeDataTexture?.getIndex(k) ?? -1]?.cursor,
  },
  nodeLabel: {
    parent: "node",
    eventSuffix: "NodeLabel",
    payloadKey: "node",
    isEnabled: (internals) => hasAnySeparate(internals.settings.nodeLabelEvents),
    writesPickingThisFrame: (internals) => hasAnyEnabled(internals.settings.nodeLabelEvents),
    setHover: (internals, k, on) => internals.setNodeState(k, { isLabelHovered: on } as Partial<BaseNodeState>),
    getCursor: (internals, k) => internals.nodeDataCache[k]?.labelCursor,
    resolveForVerb: (hit, verb, internals) => {
      const mode = resolveLabelMode(internals.settings.nodeLabelEvents, verb);
      if (mode === false) return null;
      if (mode === "extend") return { kind: "node", key: hit.key };
      return hit;
    },
  },
  edgeLabel: {
    parent: "edge",
    eventSuffix: "EdgeLabel",
    payloadKey: "edge",
    isEnabled: (internals) => hasAnySeparate(internals.settings.edgeLabelEvents),
    writesPickingThisFrame: (internals) => hasAnyEnabled(internals.settings.edgeLabelEvents),
    setHover: (internals, k, on) => internals.setEdgeState(k, { isLabelHovered: on } as Partial<BaseEdgeState>),
    getCursor: (internals, k) => internals.edgeData[internals.edgeDataTexture?.getIndex(k) ?? -1]?.labelCursor,
    resolveForVerb: (hit, verb, internals) => {
      const mode = resolveLabelMode(internals.settings.edgeLabelEvents, verb);
      if (mode === false) return null;
      if (mode === "extend") return { kind: "edge", key: hit.key };
      return hit;
    },
  },
};

/** Kind names in allocation order. Parents come before their children. */
export const KIND_NAMES: KindName[] = ["node", "edge", "nodeLabel", "edgeLabel"];

// ============================================================================
// Picking state - sole authority on picking-ID encoding
// ============================================================================

/**
 * Picking state, rebuilt incrementally during each render cycle. Owns the
 * full picking-ID layout; programs query `pickingIdOf` to know what to write,
 * and `hitAt` resolves a framebuffer pixel back to a hit.
 *
 * Each kind owns a contiguous range of IDs: the item at index `i` of a kind's
 * `keys` has ID `offsets[kind] + i`. Registering an item is an array push, so
 * no map is built per item. Going from a key to its ID uses `indexOf`, which
 * sigma answers from its own item positions.
 */
export interface PickingState {
  /** First picking ID of each kind's range. ID 0 is reserved. */
  offsets: Record<KindName, number>;
  /**
   * Keys by index in each kind's range, undefined once unregistered. A label
   * kind shares its parent's array when enabled, and is empty otherwise.
   */
  keys: Record<KindName, (string | undefined)[]>;
  /** Index of a node or edge in its kind's range, or -1. */
  indexOf: Record<ParentKindName, (key: string) => number>;
}

type ParentKindName = "node" | "edge";

export function createPickingState(indexOf: Record<ParentKindName, (key: string) => number>): PickingState {
  return {
    offsets: { node: 1, edge: 1, nodeLabel: 1, edgeLabel: 1 },
    keys: { node: [], edge: [], nodeLabel: [], edgeLabel: [] },
    indexOf,
  };
}

/** The picking ID for `(kind, key)`, or 0 if unallocated. */
export function pickingIdOf(state: PickingState, kind: KindName, key: string): number {
  const keys = state.keys[kind];
  if (keys.length === 0) return 0;
  const index = state.indexOf[(KIND_REGISTRY[kind].parent ?? kind) as ParentKindName](key);
  return index >= 0 && keys[index] === key ? state.offsets[kind] + index : 0;
}

/** The hit at picking ID `id`, or null. */
export function hitAt(state: PickingState, id: number): Hit | null {
  for (const kind of KIND_NAMES) {
    const index = id - state.offsets[kind];
    const keys = state.keys[kind];
    if (index < 0 || index >= keys.length) continue;
    const key = keys[index];
    return key === undefined ? null : { kind, key };
  }
  return null;
}

/**
 * Clear `kind`'s allocations and any descendant (label-style) kind, and start
 * `kind`'s range right after the kinds that come before it. Call before
 * iterating items to (re)assign IDs.
 */
export function resetKind(state: PickingState, kind: KindName): void {
  for (const k of KIND_NAMES) {
    if (k === kind || KIND_REGISTRY[k].parent === kind) state.keys[k] = [];
  }
  let start = 1;
  for (const k of KIND_NAMES) {
    if (k === kind) break;
    start += state.keys[k].length;
  }
  state.offsets[kind] = start;
}

/** Assign the next picking ID of `kind` to `key`. Returns the ID. */
export function registerItem(state: PickingState, kind: KindName, key: string): number {
  const keys = state.keys[kind];
  keys.push(key);
  return state.offsets[kind] + keys.length - 1;
}

/**
 * Forget a node or edge, and so its label kinds, so stale picking reads
 * resolve to null. Must be called before sigma forgets the item's position.
 */
export function unregisterItem(state: PickingState, kind: ParentKindName, key: string): void {
  const index = state.indexOf[kind](key);
  const keys = state.keys[kind];
  if (index >= 0 && keys[index] === key) keys[index] = undefined;
}

/**
 * After node + edge IDs are assigned, give each enabled parent-linked kind
 * its own contiguous range right after the existing allocation. Label kinds
 * borrow their parent's keys in the parent's order.
 */
export function allocateLabelIds(state: PickingState, i: AnyInternals): void {
  // After a partial process, restart after the highest parent ID
  let nextId = 1;
  for (const name of KIND_NAMES) {
    if (KIND_REGISTRY[name].parent !== null) continue;
    nextId = Math.max(nextId, state.offsets[name] + state.keys[name].length);
  }

  for (const name of KIND_NAMES) {
    const entry = KIND_REGISTRY[name];
    if (entry.parent === null) continue;
    state.offsets[name] = nextId;
    state.keys[name] = entry.isEnabled(i) ? state.keys[entry.parent] : [];
    nextId += state.keys[name].length;
  }
}

/** A copy of the allocation, to compare with a later one. */
export type PickingAllocation = Pick<PickingState, "offsets" | "keys">;

export function snapshotPickingAllocation(state: PickingState): PickingAllocation {
  return { offsets: { ...state.offsets }, keys: { ...state.keys } };
}

/** Do two allocations map every (kind, key) to the same picking ID? */
export function samePickingAllocation(a: PickingAllocation, b: PickingAllocation): boolean {
  for (const kind of KIND_NAMES) {
    const keysA = a.keys[kind];
    const keysB = b.keys[kind];
    if (keysA.length !== keysB.length) return false;
    if (keysA.length === 0) continue;
    if (a.offsets[kind] !== b.offsets[kind]) return false;
    if (keysA === keysB) continue;
    for (let j = 0, l = keysA.length; j < l; j++) if (keysA[j] !== keysB[j]) return false;
  }
  return true;
}

// ============================================================================
// Dispatch helpers - called by event-handlers and sigma
// ============================================================================

export function setHover(i: AnyInternals, hit: Hit, on: boolean): void {
  KIND_REGISTRY[hit.kind].setHover(i, hit.key, on);
}

export function getCursor(i: AnyInternals, hit: Hit): string | undefined {
  return KIND_REGISTRY[hit.kind].getCursor(i, hit.key);
}

export function eventName(kind: KindName, verb: MouseInteraction): string {
  return `${verb}${KIND_REGISTRY[kind].eventSuffix}`;
}

export function eventPayload(hit: Hit, base: SigmaEventPayload): Record<string, unknown> {
  return { ...base, [KIND_REGISTRY[hit.kind].payloadKey]: hit.key };
}

export function resolveForVerb(i: AnyInternals, hit: Hit, verb: MouseInteraction): Hit | null {
  const resolver = KIND_REGISTRY[hit.kind].resolveForVerb;
  return resolver ? resolver(hit, verb, i) : hit;
}

export function isHitValid(i: AnyInternals, hit: Hit): boolean {
  const check = KIND_REGISTRY[hit.kind].isHitValid;
  return check ? check(i, hit.key) : true;
}

/** Kinds whose hover state must clear when an item of `target` is removed. */
export function kindsDependingOn(target: KindName): KindName[] {
  return KIND_NAMES.filter((n) => n === target || KIND_REGISTRY[n].parent === target);
}
