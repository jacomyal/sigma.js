/**
 * Sigma.js State Manager
 * ======================
 *
 * Owns all per-item and graph-level state: node states, edge states,
 * graph state, hover tracking, and the dirty sets that drive selective
 * style refresh. Sigma calls into StateManager to read/mutate state;
 * StateManager calls back into Sigma only via the scheduleRefresh callback.
 *
 * @module
 */
import {
  BaseEdgeState,
  BaseGraphState,
  BaseNodeState,
  FullEdgeState,
  FullGraphState,
  FullNodeState,
  createEdgeState,
  createGraphState,
  createNodeState,
} from "../types/styles";
import { hasNewPartialProps } from "../utils";
import { Hit, KindName, kindsDependingOn } from "./interactive-kinds";

export class StateManager<NS = {}, ES = {}, GS = {}> {
  // Per-item state maps (lazily populated on first access).
  private nodeStates: Map<string, FullNodeState<NS>> = new Map();
  private edgeStates: Map<string, FullEdgeState<ES>> = new Map();
  // Shared by all items without a stored state, so most items never get one.
  private defaultNodeState: FullNodeState<NS>;
  private defaultEdgeState: FullEdgeState<ES>;

  // Graph-level state, kept up to date by updateGraphStateFrom* methods.
  graphState: FullGraphState<GS>;

  // At most one item is hovered at a time, of any kind.
  hovered: Hit | null = null;

  // Dirty sets consumed by sigma's refreshState / render cycle.
  dirtyNodes: Set<string> = new Set();
  dirtyEdges: Set<string> = new Set();
  graphStateChanged = false;
  // True when any item state changed and graph-level flags (hasHovered, etc.)
  // need to be recomputed before the next flush.
  private graphStateFlagsDirty = false;
  // Items per graph-level flag, so that computing these flags does not scan
  // all stored states, which only grow:
  private nodeFlagCounts = { isHovered: 0, isHighlighted: 0, isDragged: 0 };
  private hoveredEdgesCount = 0;

  constructor(
    private scheduleRefresh: () => void,
    private customNodeStateDefaults?: NS,
    private customEdgeStateDefaults?: ES,
    private customGraphStateDefaults?: GS,
  ) {
    this.graphState = createGraphState<GS>(customGraphStateDefaults);
    this.defaultNodeState = Object.freeze(createNodeState<NS>(customNodeStateDefaults));
    this.defaultEdgeState = Object.freeze(createEdgeState<ES>(customEdgeStateDefaults));
  }

  // State accessors, for the public API.
  // Use peek*State internally instead
  getNodeState(key: string): FullNodeState<NS> {
    key = "" + key;
    let state = this.nodeStates.get(key);
    if (!state) {
      state = createNodeState<NS>(this.customNodeStateDefaults);
      this.nodeStates.set(key, state);
    }
    return state;
  }
  getEdgeState(key: string): FullEdgeState<ES> {
    key = "" + key;
    let state = this.edgeStates.get(key);
    if (!state) {
      state = createEdgeState<ES>(this.customEdgeStateDefaults);
      this.edgeStates.set(key, state);
    }
    return state;
  }
  // Return the shared default state when the item has none.
  // For internal use only.
  peekNodeState(key: string): FullNodeState<NS> {
    if (this.nodeStates.size === 0) return this.defaultNodeState;
    return this.nodeStates.get("" + key) ?? this.defaultNodeState;
  }
  peekEdgeState(key: string): FullEdgeState<ES> {
    if (this.edgeStates.size === 0) return this.defaultEdgeState;
    return this.edgeStates.get("" + key) ?? this.defaultEdgeState;
  }
  getGraphState(): FullGraphState<GS> {
    this.flushGraphStateFlags();
    return this.graphState;
  }
  getHighlightedNodes(): Set<string> {
    const highlighted = new Set<string>();
    for (const [key, state] of this.nodeStates) if (state.isHighlighted) highlighted.add(key);
    return highlighted;
  }

  // State mutations (public API, exposed on Sigma)
  setNodeState(key: string, state: Partial<BaseNodeState> | Partial<FullNodeState<NS>>): void {
    key = "" + key;
    const currentState = this.peekNodeState(key);
    if (!hasNewPartialProps(currentState as Record<string, unknown>, state as Record<string, unknown>)) return;

    const newState = { ...currentState, ...state };
    this.storeNodeState(key, currentState, newState);
    this.dirtyNodes.add(key);
    this.updateHoveredNodeTracking(key, currentState, newState);
    this.graphStateFlagsDirty = true;
    this.scheduleRefresh();
  }
  setEdgeState(key: string, state: Partial<BaseEdgeState> | Partial<FullEdgeState<ES>>): void {
    key = "" + key;
    const currentState = this.peekEdgeState(key);
    if (!hasNewPartialProps(currentState as Record<string, unknown>, state as Record<string, unknown>)) return;

    const newState = { ...currentState, ...state };
    this.storeEdgeState(key, currentState, newState);
    this.dirtyEdges.add(key);
    this.updateHoveredEdgeTracking(key, currentState, newState);
    this.graphStateFlagsDirty = true;
    this.scheduleRefresh();
  }
  // Sigma sets these fields itself and re-evaluates the edges, so nothing is marked dirty.
  setParallelState(key: string, parallelIndex: number, parallelCount: number): void {
    const state = this.peekEdgeState(key);
    if (state.parallelIndex === parallelIndex && state.parallelCount === parallelCount) return;
    this.edgeStates.set("" + key, { ...state, parallelIndex, parallelCount });
  }
  setGraphState(state: Partial<BaseGraphState> | Partial<FullGraphState<GS>>): void {
    if (!hasNewPartialProps(this.graphState as Record<string, unknown>, state as Record<string, unknown>)) return;

    const merged = { ...this.graphState, ...state } as FullGraphState<GS>;
    merged.isIdle = !merged.isPanning && !merged.isZooming && !merged.isDragging;
    this.graphState = merged;
    this.graphStateChanged = true;
    this.scheduleRefresh();
  }
  setNodesState(keys: string[], state: Partial<BaseNodeState> | Partial<FullNodeState<NS>>): void {
    let changed = false;
    for (let key of keys) {
      key = "" + key;
      const currentState = this.peekNodeState(key);
      if (!hasNewPartialProps(currentState as Record<string, unknown>, state as Record<string, unknown>)) continue;
      const newState = { ...currentState, ...state };
      this.storeNodeState(key, currentState, newState);
      this.dirtyNodes.add(key);
      this.updateHoveredNodeTracking(key, currentState, newState);
      changed = true;
    }
    if (changed) {
      this.graphStateFlagsDirty = true;
      this.scheduleRefresh();
    }
  }
  setEdgesState(keys: string[], state: Partial<BaseEdgeState> | Partial<FullEdgeState<ES>>): void {
    let changed = false;
    for (let key of keys) {
      key = "" + key;
      const currentState = this.peekEdgeState(key);
      if (!hasNewPartialProps(currentState as Record<string, unknown>, state as Record<string, unknown>)) continue;
      const newState = { ...currentState, ...state };
      this.storeEdgeState(key, currentState, newState);
      this.dirtyEdges.add(key);
      this.updateHoveredEdgeTracking(key, currentState, newState);
      changed = true;
    }
    if (changed) {
      this.graphStateFlagsDirty = true;
      this.scheduleRefresh();
    }
  }
  markNodesDirty(keys: string[]): void {
    for (const key of keys) this.dirtyNodes.add(key);
    this.scheduleRefresh();
  }

  // Lifecycle: when an item is removed, clear hover for that item and any
  // dependent kind (e.g. a node's removal clears both `node` and `nodeLabel`).
  // Graph flags may change too, so they are recomputed on the next refresh.
  removeNode(key: string): void {
    this.storeNodeState(key, this.peekNodeState(key), this.defaultNodeState);
    this.nodeStates.delete(key);
    this.dirtyNodes.delete(key);
    this.clearHoveredFor("node", key);
    this.graphStateFlagsDirty = true;
    this.scheduleRefresh();
  }
  removeEdge(key: string): void {
    this.storeEdgeState(key, this.peekEdgeState(key), this.defaultEdgeState);
    this.edgeStates.delete(key);
    this.dirtyEdges.delete(key);
    this.clearHoveredFor("edge", key);
    this.graphStateFlagsDirty = true;
    this.scheduleRefresh();
  }

  pruneNodes(keep: (key: string) => boolean): void {
    for (const key of this.nodeStates.keys()) if (!keep(key)) this.removeNode(key);
  }
  pruneEdges(keep: (key: string) => boolean): void {
    for (const key of this.edgeStates.keys()) if (!keep(key)) this.removeEdge(key);
  }
  resetParallelStates(): void {
    for (const key of this.edgeStates.keys()) this.setParallelState(key, 0, 1);
  }

  clearNodes(): void {
    this.nodeStates.clear();
    this.nodeFlagCounts = { isHovered: 0, isHighlighted: 0, isDragged: 0 };
    this.dirtyNodes.clear();
    this.clearHoveredForKinds(kindsDependingOn("node"));
    this.graphStateFlagsDirty = true;
    this.scheduleRefresh();
  }
  clearEdges(): void {
    this.edgeStates.clear();
    this.hoveredEdgesCount = 0;
    this.dirtyEdges.clear();
    this.clearHoveredForKinds(kindsDependingOn("edge"));
    this.graphStateFlagsDirty = true;
    this.scheduleRefresh();
  }
  resetGraphState(): void {
    this.graphState = createGraphState<GS>(this.customGraphStateDefaults);
    this.graphStateChanged = false;
    this.graphStateFlagsDirty = false;
  }
  clearDirtyTracking(): void {
    this.dirtyNodes.clear();
    this.dirtyEdges.clear();
    this.graphStateChanged = false;
  }

  setHovered(hit: Hit | null): void {
    this.hovered = hit;
  }

  private clearHoveredFor(target: KindName, key: string): void {
    if (this.hovered && this.hovered.key === key && kindsDependingOn(target).includes(this.hovered.kind)) {
      this.hovered = null;
    }
  }
  private clearHoveredForKinds(kinds: KindName[]): void {
    if (this.hovered && kinds.includes(this.hovered.kind)) this.hovered = null;
  }

  // Graph flag computation
  updateGraphStateFromNodes(): void {
    let hasHovered = this.nodeFlagCounts.isHovered > 0;
    const hasHighlighted = this.nodeFlagCounts.isHighlighted > 0;
    const isDragging = this.nodeFlagCounts.isDragged > 0;

    // Also check edges for hover
    if (!hasHovered && this.hovered?.kind === "edge") hasHovered = true;

    const isIdle = !this.graphState.isPanning && !this.graphState.isZooming && !isDragging;

    if (
      this.graphState.hasHovered !== hasHovered ||
      this.graphState.hasHighlighted !== hasHighlighted ||
      this.graphState.isDragging !== isDragging ||
      this.graphState.isIdle !== isIdle
    ) {
      this.graphStateChanged = true;
    }

    this.graphState = { ...this.graphState, hasHovered, hasHighlighted, isDragging, isIdle };
  }
  updateGraphStateFromEdges(): void {
    const hasHovered = this.hovered?.kind === "node" || this.hoveredEdgesCount > 0;

    if (this.graphState.hasHovered !== hasHovered) {
      this.graphStateChanged = true;
    }

    this.graphState = { ...this.graphState, hasHovered };
  }
  flushGraphStateFlags(): void {
    if (!this.graphStateFlagsDirty) return;
    this.updateGraphStateFromNodes();
    this.updateGraphStateFromEdges();
    this.graphStateFlagsDirty = false;
  }

  private storeNodeState(key: string, oldState: FullNodeState<NS>, newState: FullNodeState<NS>): void {
    const counts = this.nodeFlagCounts;
    if (!!oldState.isHovered !== !!newState.isHovered) counts.isHovered += newState.isHovered ? 1 : -1;
    if (!!oldState.isHighlighted !== !!newState.isHighlighted) counts.isHighlighted += newState.isHighlighted ? 1 : -1;
    if (!!oldState.isDragged !== !!newState.isDragged) counts.isDragged += newState.isDragged ? 1 : -1;
    if (newState !== this.defaultNodeState) this.nodeStates.set(key, newState);
  }
  private storeEdgeState(key: string, oldState: FullEdgeState<ES>, newState: FullEdgeState<ES>): void {
    if (!!oldState.isHovered !== !!newState.isHovered) this.hoveredEdgesCount += newState.isHovered ? 1 : -1;
    if (newState !== this.defaultEdgeState) this.edgeStates.set(key, newState);
  }

  // When `isHovered` flips on a node/edge, keep the top-level `hovered` slot
  // consistent (one body-hovered item at a time).
  private updateHoveredNodeTracking(key: string, oldState: FullNodeState<NS>, newState: FullNodeState<NS>): void {
    if (oldState.isHovered === newState.isHovered) return;

    if (newState.isHovered) {
      if (this.hovered?.kind === "node" && this.hovered.key !== key) {
        const prevKey = this.hovered.key;
        const prevState = this.peekNodeState(prevKey);
        this.storeNodeState(prevKey, prevState, { ...prevState, isHovered: false });
        this.dirtyNodes.add(prevKey);
      }
      this.hovered = { kind: "node", key };
    } else if (this.hovered?.kind === "node" && this.hovered.key === key) {
      this.hovered = null;
    }
  }
  private updateHoveredEdgeTracking(key: string, oldState: FullEdgeState<ES>, newState: FullEdgeState<ES>): void {
    if (oldState.isHovered === newState.isHovered) return;

    if (newState.isHovered) {
      if (this.hovered?.kind === "edge" && this.hovered.key !== key) {
        const prevKey = this.hovered.key;
        const prevState = this.peekEdgeState(prevKey);
        this.storeEdgeState(prevKey, prevState, { ...prevState, isHovered: false });
        this.dirtyEdges.add(prevKey);
      }
      this.hovered = { kind: "edge", key };
    } else if (this.hovered?.kind === "edge" && this.hovered.key === key) {
      this.hovered = null;
    }
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyStateManager = StateManager<any, any, any>;
