/**
 * Loads the Simple English Wikipedia map, from the DataMapPlot examples. Each
 * point is a paragraph. Files, in /data/simple-wikipedia/:
 * - clusters.json: the points count, their extent without outliers, and the clusters tree
 * - points.bin.gz: one 11-byte record per point, sorted by root cluster then article
 * - titles.json: the article titles
 */

export interface Cluster {
  label: string;
  // 0 for the broadest clusters, 5 for the finest:
  level: number;
  parent: number | null;
  x: number;
  y: number;
}

export interface Metadata {
  pointsCount: number;
  extent: { x: [number, number]; y: [number, number] };
  clusters: Cluster[];
}

export interface Point {
  index: number;
  x: number;
  y: number;
  article: number;
  cluster: number | null;
  // From 0 to 1:
  size: number;
}

const ROOT = "/data/simple-wikipedia";
const RECORD_SIZE = 11;
const NO_CLUSTER = 0xffff;
const BATCH_SIZE = 50000;

export async function loadMetadata(): Promise<Metadata> {
  return (await fetch(`${ROOT}/clusters.json`)).json();
}

export async function loadTitles(): Promise<string[]> {
  return (await fetch(`${ROOT}/titles.json`)).json();
}

function readPoint(view: DataView, offset: number, index: number): Point {
  const cluster = view.getUint16(offset + 8, true);
  return {
    index,
    x: view.getUint16(offset, true),
    y: view.getUint16(offset + 2, true),
    article: view.getUint32(offset + 4, true),
    cluster: cluster === NO_CLUSTER ? null : cluster,
    // Stored sizes range from 13 to 67:
    size: (view.getUint8(offset + 10) - 13) / 54,
  };
}

// Reads the points while they download, and waits for a frame after each batch to render it:
export async function streamPoints(onBatch: (points: Point[]) => void): Promise<void> {
  const response = await fetch(`${ROOT}/points.bin.gz`);
  const reader = response.body!.pipeThrough(new DecompressionStream("gzip")).getReader();

  // Bytes of a record cut between two chunks:
  let rest = new Uint8Array(0);
  let batch: Point[] = [];
  let index = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const bytes = new Uint8Array(rest.length + value.length);
    bytes.set(rest);
    bytes.set(value, rest.length);

    const view = new DataView(bytes.buffer);
    const count = Math.floor(bytes.length / RECORD_SIZE);
    for (let i = 0; i < count; i++) batch.push(readPoint(view, i * RECORD_SIZE, index++));
    rest = bytes.slice(count * RECORD_SIZE);

    if (batch.length >= BATCH_SIZE) {
      onBatch(batch);
      batch = [];
      await new Promise(requestAnimationFrame);
    }
  }

  if (batch.length) onBatch(batch);
}

export function getRoots(clusters: Cluster[]): number[] {
  return clusters.map((_, i) => {
    let root = i;
    while (clusters[root].parent !== null) root = clusters[root].parent!;
    return root;
  });
}

// Returns the points of a cluster and of its sub-clusters, given the cluster of each point (-1 for none):
export function getClusterPoints(clusters: Cluster[], pointClusters: Int32Array, cluster: number): number[] {
  const isInside = clusters.map((_, c) => {
    let ancestor: number | null = c;
    while (ancestor !== null && ancestor !== cluster) ancestor = clusters[ancestor].parent;
    return ancestor === cluster;
  });
  const points: number[] = [];
  pointClusters.forEach((c, i) => {
    if (c >= 0 && isInside[c]) points.push(i);
  });
  return points;
}
