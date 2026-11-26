/* eslint-disable no-console */
/**
 * Turns each SNAP edge list from datasets.mjs into a ready-to-use binary
 * graph for the performance comparison page, with fixed positions, node
 * sizes and communities. None of the compared libraries computes them, so
 * that no library starts with an advantage.
 *
 * - Communities: Louvain
 * - Sizes: PageRank
 * - Positions: circle packing of the Louvain communities
 *
 * Binary format (gzipped, little-endian), read by src/comparison/graph.ts:
 * - Uint32 order, Uint32 edge count
 * - Uint32 edges, as [source, target] node index pairs
 * - Float32 positions, as [x, y] pairs, in [-0.5, 0.5] and centered on [0, 0]
 * - Float32 sizes, in [0, 1]
 * - Uint32 communities, ranked by size (0 is the largest)
 *
 * Files already on disk are skipped. Delete them after editing this script.
 */
import Graph from "graphology";
import louvain from "graphology-communities-louvain";
import { circlepack } from "graphology-layout";
// eslint-disable-next-line import/extensions
import pagerank from "graphology-metrics/centrality/pagerank.js";
import { Buffer } from "node:buffer";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";

// eslint-disable-next-line import/extensions
import { DATASETS, comparisonFile } from "./datasets.mjs";

const DATA_DIR = fileURLToPath(new URL("../public/data", import.meta.url));

// Small seeded PRNG (mulberry32), so that every run gives the same files:
function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Undirected, without self-loops nor duplicate edges, nodes indexed by first appearance:
function parseSNAP(text) {
  const indices = new Map();
  const index = (id) => {
    let i = indices.get(id);
    if (i === undefined) indices.set(id, (i = indices.size));
    return i;
  };

  const seen = new Set();
  const edges = [];
  for (const line of text.split("\n")) {
    if (!line || line[0] === "#") continue;
    const [a, b] = line.trim().split(/\s+/);
    if (b === undefined || a === b) continue;
    const s = index(a);
    const t = index(b);
    // Fits in a float's integer range for up to 2^26 nodes:
    const key = Math.min(s, t) * 2 ** 26 + Math.max(s, t);
    if (seen.has(key)) continue;
    seen.add(key);
    edges.push(s, t);
  }
  return { order: indices.size, edges };
}

function prepare(text) {
  const { order, edges } = parseSNAP(text);
  const rng = random(1);
  const graph = new Graph({ type: "undirected" });
  for (let i = 0; i < order; i++) graph.addNode(i);
  for (let i = 0; i < edges.length; i += 2) graph.addEdge(edges[i], edges[i + 1]);

  louvain.assign(graph, { rng });
  const ranks = pagerank(graph);
  const maxRank = Object.values(ranks).reduce((max, rank) => Math.max(max, rank), 0);
  // Square root, so that node areas follow PageRank:
  graph.updateEachNodeAttributes((node, attr) => ({ ...attr, size: Math.sqrt(ranks[node] / maxRank) }));

  circlepack.assign(graph, { hierarchyAttributes: ["community"], rng });

  const sizes = new Map();
  graph.forEachNode((_, { community }) => sizes.set(community, (sizes.get(community) ?? 0) + 1));
  const communityRanks = new Map(
    [...sizes.keys()].sort((a, b) => sizes.get(b) - sizes.get(a)).map((c, rank) => [c, rank]),
  );

  let [minX, minY, maxX, maxY] = [Infinity, Infinity, -Infinity, -Infinity];
  graph.forEachNode((_, { x, y }) => {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  });
  // Same ratio on both axes, so that the layout keeps its shape:
  const extent = Math.max(maxX - minX, maxY - minY) || 1;
  const [centerX, centerY] = [(minX + maxX) / 2, (minY + maxY) / 2];

  const header = new Uint32Array([order, edges.length / 2]);
  const positions = new Float32Array(2 * order);
  const nodeSizes = new Float32Array(order);
  const communities = new Uint32Array(order);
  for (let i = 0; i < order; i++) {
    const { x, y, size, community } = graph.getNodeAttributes(i);
    positions[2 * i] = (x - centerX) / extent;
    positions[2 * i + 1] = (y - centerY) / extent;
    nodeSizes[i] = size;
    communities[i] = communityRanks.get(community);
  }

  return Buffer.concat(
    [header, new Uint32Array(edges), positions, nodeSizes, communities].map((a) => Buffer.from(a.buffer)),
  );
}

for (const { file } of Object.values(DATASETS)) {
  const output = comparisonFile(file);
  const outputPath = `${DATA_DIR}/${output}`;
  if (existsSync(outputPath)) {
    console.log(`[comparison] ${output} already there, skipping`);
    continue;
  }

  console.log(`[comparison] preparing ${output}`);
  const start = performance.now();
  const data = prepare(gunzipSync(readFileSync(`${DATA_DIR}/${file}`)).toString());
  // Written to a temp path first, so an interrupted run never leaves a truncated file:
  writeFileSync(`${outputPath}.part`, gzipSync(data));
  renameSync(`${outputPath}.part`, outputPath);
  console.log(`[comparison] ${output} ready in ${((performance.now() - start) / 1000).toFixed(0)}s`);
}
