/**
 * A graph in a library-neutral format, so that converting it to each
 * library's own format is part of its first frame time.
 */
export interface ComparisonGraph {
  order: number;
  // Undirected edges, as [source, target] node index pairs:
  edges: Uint32Array;
  // Fixed positions in [-0.5, 0.5], centered on [0, 0], y pointing down, as [x, y] pairs:
  positions: Float32Array;
  // Node sizes in [0, 1], from PageRank:
  sizes: Float32Array;
  // Louvain community of each node, ranked by size (0 is the largest):
  communities: Uint32Array;
}

/**
 * Loads a gzipped binary graph, as built by
 * scripts/prepare-comparison-data.mjs.
 */
export async function loadComparisonGraph(url: string): Promise<ComparisonGraph> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Cannot fetch ${url} (HTTP ${res.status})`);
  let buffer = await res.arrayBuffer();
  // Some servers send .gz files with "Content-Encoding: gzip", so they arrive decompressed:
  const [b0, b1] = new Uint8Array(buffer, 0, 2);
  if (b0 === 0x1f && b1 === 0x8b)
    buffer = await new Response(new Blob([buffer]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();

  const [order, size] = new Uint32Array(buffer, 0, 2);
  let offset = 8;
  const read = <T>(Type: new (buffer: ArrayBuffer, offset: number, length: number) => T, length: number): T => {
    const array = new Type(buffer, offset, length);
    offset += 4 * length;
    return array;
  };

  return {
    order,
    edges: read(Uint32Array, 2 * size),
    positions: read(Float32Array, 2 * order),
    sizes: read(Float32Array, order),
    communities: read(Uint32Array, order),
  };
}
