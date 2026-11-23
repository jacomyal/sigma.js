/**
 * Sigma.js Edge Group Index
 * =========================
 *
 * Tracks groups of edges that share the same endpoint pair (parallel edges),
 * including self-loops that share the same node. Maintains a sorted order
 * within each group so that forward-direction edges come before reverse-direction
 * ones, and notifies sigma whenever a group changes so that parallelIndex/
 * parallelCount state fields stay up to date.
 *
 * Only groups of several edges are indexed: most graphs have few or none, so
 * an edge alone between its endpoints costs nothing.
 *
 * @module
 */
import Graph from "graphology-types";

/**
 * Manages grouping and ordering of parallel edges (edges that share both
 * endpoints). Calls the provided callback whenever a group's membership or
 * order changes so that callers can update per-edge state accordingly.
 */
export class EdgeGroupIndex {
  // Groups of several edges, by smaller endpoint key, then larger endpoint key.
  private groups: Map<string, Map<string, string[]>> = new Map();

  constructor(
    public graph: Graph,
    // Called with the full ordered group and its size whenever the group changes.
    private onGroupChanged: (edges: string[], count: number) => void,
  ) {}

  private getGroup(source: string, target: string): string[] | undefined {
    return this.groups.get(source < target ? source : target)?.get(source < target ? target : source);
  }

  private setGroup(source: string, target: string, group: string[] | null): void {
    const lo = source < target ? source : target;
    const hi = source < target ? target : source;
    let byHi = this.groups.get(lo);
    if (group) {
      if (!byHi) this.groups.set(lo, (byHi = new Map()));
      byHi.set(hi, group);
    } else if (byHi) {
      byHi.delete(hi);
      if (byHi.size === 0) this.groups.delete(lo);
    }
  }

  // Edges leaving the smaller endpoint sort before reverse-direction ones.
  private sortGroup(group: string[], canonicalSource: string): void {
    group.sort((a, b) => {
      const aForward = this.graph.source(a) === canonicalSource || !this.graph.isDirected(a) ? 0 : 1;
      const bForward = this.graph.source(b) === canonicalSource || !this.graph.isDirected(b) ? 0 : 1;
      return aForward - bForward;
    });
  }

  register(edge: string, source: string, target: string): void {
    // An unindexed pair holds at most one other edge, found in the graph.
    const group = this.getGroup(source, target) ?? this.graph.edges(source, target).filter((e) => e !== edge);
    if (!group.includes(edge)) group.push(edge);
    // A lone edge keeps its default state, as in rebuild.
    if (group.length < 2) return;
    this.sortGroup(group, source < target ? source : target);
    this.setGroup(source, target, group);
    this.onGroupChanged(group, group.length);
  }

  // Takes the endpoints because the edge is already gone from the graph.
  unregister(edge: string, source: string, target: string): void {
    const group = this.getGroup(source, target);
    if (!group) return;

    const idx = group.indexOf(edge);
    if (idx === -1) return;
    group.splice(idx, 1);

    if (group.length < 2) this.setGroup(source, target, null);
    if (group.length > 0) this.onGroupChanged(group, group.length);
  }

  getSiblings(edge: string, source: string, target: string): string[] {
    return (this.getGroup(source, target) ?? []).filter((e) => e !== edge);
  }

  /**
   * Regroups all edges, from one endpoint-pair code per edge: edges share
   * their endpoints exactly when their codes are equal. Codes are numbers, so
   * finding groups needs no lookup by key.
   *
   * @param pairCodes - The pair code of each edge, by edge index
   * @param edgeAt - The key of the edge at an index
   */
  rebuild(pairCodes: Float64Array, edgeAt: (index: number) => string): void {
    this.groups.clear();

    const sorted = pairCodes.slice().sort();
    const sharedCodes = new Set<number>();
    for (let i = 1, l = sorted.length; i < l; i++) {
      if (sorted[i] === sorted[i - 1]) sharedCodes.add(sorted[i]);
    }
    if (sharedCodes.size === 0) return;

    // Groups keep edge index order, which addAllEdges makes the graph's edge order.
    const groupsByCode = new Map<number, string[]>();
    for (let i = 0, l = pairCodes.length; i < l; i++) {
      const code = pairCodes[i];
      if (!sharedCodes.has(code)) continue;
      let group = groupsByCode.get(code);
      if (!group) groupsByCode.set(code, (group = []));
      group.push(edgeAt(i));
    }

    for (const group of groupsByCode.values()) {
      const source = this.graph.source(group[0]);
      const target = this.graph.target(group[0]);
      this.sortGroup(group, source < target ? source : target);
      this.setGroup(source, target, group);
      this.onGroupChanged(group, group.length);
    }
  }

  clear(): void {
    this.groups.clear();
  }
}
