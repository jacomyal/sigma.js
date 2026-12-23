# Visualizing text embeddings

> Draw 485,000 text embeddings of the Simple English Wikipedia as an interactive WebGL scatter plot with sigma.js, with cluster labels by zoom level, search, highlights and density contours.

Sigma.js is not limited to networks: a graph without edges is a scatter plot. This example uses it to draw a semantic map of 485,000 text embeddings, projected in 2D. Each point is a paragraph of the [Simple English Wikipedia](https://simple.wikipedia.org), and close points have close meanings. The data comes from the [DataMapPlot](https://github.com/TutteInstitute/datamapplot) examples.

What it shows:

- **Large point clouds with WebGL**: the points come as a gzipped binary file, read while it downloads, and added to the graph by batches.
- **Cluster labels by zoom level**: clusters are nodes that only show their label, and each zoom step shows a finer level of the clusters tree.
- **Highlights by state**: styles only depend on node states, so that hovering or selecting an article or a cluster only restyles its own points.
- **Density layers**: a search draws the matching articles as contours, and a selected cluster gets its own outline.

Hover a point to see the other paragraphs of its article, and click it to read the article. Hover or click a cluster, from its label on the map or from the tree of topics, to highlight its paragraphs. Search titles to see where the matching articles are, or pick an article or a cluster to move the camera to it. Click the background to deselect.

## Source code

```astro
---
import ICON_BACK from "@phosphor-icons/core/assets/regular/arrow-left.svg?raw";
import ICON_EXTERNAL from "@phosphor-icons/core/assets/regular/arrow-square-out.svg?raw";
import ICON_ZOOM_RESET from "@phosphor-icons/core/assets/regular/arrows-in.svg?raw";
import ICON_SEARCH from "@phosphor-icons/core/assets/regular/magnifying-glass.svg?raw";
import ICON_MAP from "@phosphor-icons/core/assets/regular/map-trifold.svg?raw";
import ICON_ZOOM_OUT from "@phosphor-icons/core/assets/regular/minus.svg?raw";
import ICON_ZOOM_IN from "@phosphor-icons/core/assets/regular/plus.svg?raw";
import ICON_CLEAR from "@phosphor-icons/core/assets/regular/x.svg?raw";

import "./embeddings-map/styles.css";
---

<div id="layout">
  <aside id="sidebar">
    <header>
      <h1><Fragment set:html={ICON_MAP} /> Atlas of Simple Wikipedia</h1>
      <p>
        A <a href="https://www.sigmajs.org" target="_blank" rel="noopener">sigma.js</a> demo, and an unofficial tribute to
        Wikipedia: half a million paragraphs, streamed and drawn with WebGL.
      </p>
      <p>
        Each dot is a paragraph of the
        <a href="https://simple.wikipedia.org" target="_blank" rel="noopener">Simple English Wikipedia</a>, placed by a
        2D projection of its embedding. Data from
        <a href="https://github.com/TutteInstitute/datamapplot" target="_blank" rel="noopener">DataMapPlot</a>.
      </p>
      <p class="muted">Zoom in for finer topics. Hover a dot to see its article, click it to read.</p>
    </header>
    <div id="search" hidden>
      <label>
        <Fragment set:html={ICON_SEARCH} />
        <input type="search" id="search-input" list="suggestions" placeholder="Search article titles" />
        <button id="search-clear" type="button" title="Clear search" hidden><Fragment set:html={ICON_CLEAR} /></button>
      </label>
      <datalist id="suggestions"></datalist>
      <p id="search-count" class="muted"></p>
    </div>
    <section id="topics-view" hidden>
      <h2>Topics</h2>
      <div id="selection" hidden>
        <p><span class="selection-label">Selected cluster:</span> <span id="breadcrumbs"></span></p>
        <button id="selection-clear" type="button" title="Deselect"><Fragment set:html={ICON_CLEAR} /></button>
      </div>
      <div id="topics"></div>
    </section>
    <section id="article-view" hidden>
      <button id="article-back" type="button"><Fragment set:html={ICON_BACK} /> All topics</button>
      <h2 id="article-title"></h2>
      <img id="article-image" alt="" hidden />
      <p id="article-extract"></p>
      <a id="article-link" target="_blank" rel="noopener">
        Read on Simple Wikipedia <Fragment set:html={ICON_EXTERNAL} />
      </a>
    </section>
    <footer>
      Not affiliated with Wikipedia or the Wikimedia Foundation. Article texts are available under
      <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA</a>.
    </footer>
  </aside>
  <div id="stage">
    <div id="sigma-container"></div>
    <div id="zoom-buttons" hidden>
      <button id="zoom-in" type="button" title="Zoom in"><Fragment set:html={ICON_ZOOM_IN} /></button>
      <button id="zoom-out" type="button" title="Zoom out"><Fragment set:html={ICON_ZOOM_OUT} /></button>
      <button id="zoom-reset" type="button" title="Reset zoom"><Fragment set:html={ICON_ZOOM_RESET} /></button>
    </div>
    <div id="loader">
      <div id="loader-label">Loading titles and clusters...</div>
      <div class="loader-bar"><div id="loader-bar-fill"></div></div>
    </div>
  </div>
</div>

<script>
  import { bindWebGLLayer, createColorLayerProgram, createContoursProgram } from "@sigma/layer-webgl";
  import { getCameraStateToFitViewportToNodes } from "@sigma/utils";
  import Graph from "graphology";
  import iwanthue from "iwanthue";
  import Sigma, { DEPTHLESS_STYLES } from "sigma";

  import { getClusterPoints, getRoots, loadMetadata, loadTitles, streamPoints } from "./embeddings-map/data";
  import {
    createClustersTree,
    initSearch,
    onArticleBack,
    showArticle,
    showLoaded,
    showProgress,
  } from "./embeddings-map/sidebar";

  interface NodeAttributes {
    x: number;
    y: number;
    size?: number;
    color?: string;
    label?: string;
    article?: number;
    cluster?: number;
    isCluster?: boolean;
  }

  const TEXT = "#202122";
  const LINK = "#3366cc";
  const GREY = "#c8ccd1";
  const SANS = "Helvetica, Arial, sans-serif";
  const VEIL_ON = "#f8f9facc";
  const VEIL_OFF = "#f8f9fa00";
  const MAX_LEVEL = 5;
  const MIN_SIZE = 1;
  const MAX_SIZE = 3;

  const [{ pointsCount, extent, clusters }, titles] = await Promise.all([loadMetadata(), loadTitles()]);
  const roots = getRoots(clusters);
  const topics = clusters.flatMap((cluster, i) => (cluster.level === 0 ? [i] : []));
  const palette = iwanthue(topics.length, { seed: "simple-wikipedia" });
  const topicColors = Object.fromEntries(topics.map((cluster, i) => [cluster, palette[i]]));

  // Each cluster is a node that only shows its label:
  const graph = new Graph<NodeAttributes>();
  const clustersByLevel: string[][] = Array.from({ length: MAX_LEVEL + 1 }, () => []);
  clusters.forEach(({ x, y, label, level }, i) => {
    graph.addNode(`cluster-${i}`, { x, y, label, cluster: i, isCluster: true });
    clustersByLevel[level].push(`cluster-${i}`);
  });

  const renderer = new Sigma(graph, document.getElementById("sigma-container")!, {
    settings: {
      itemSizesReference: "screen",
      labelRenderedSizeThreshold: 24,
      nodeLabelEvents: "extend",
    },
    customNodeState: { isShown: false, isActive: false, isInArticle: false, isInCluster: false },
    primitives: {
      depthLayers: ["nodes", "veil", "matches", "activeNodes", "clusterLabels", "hoveredNodes"],
    },
    styles: {
      nodes: [
        DEPTHLESS_STYLES.nodes,
        {
          depth: "nodes",
          color: { attribute: "color", defaultValue: GREY },
          labelFont: SANS,
          labelPosition: "above",
          labelSize: 13,
          labelColor: TEXT,
          cursor: "pointer",
          labelCursor: "pointer",
          backdropColor: TEXT,
          backdropArea: "node",
          backdropPadding: 2,
          backdropShadowColor: "transparent",
        },
        { whenState: "isInCluster", then: { depth: "activeNodes" } },
        {
          whenState: "isInArticle",
          then: {
            depth: "activeNodes",
            labelColor: "#ffffff",
            labelBackgroundColor: TEXT,
            labelBackgroundPadding: 6,
            backdropVisibility: "visible",
          },
        },
        { whenState: "isHovered", then: { depth: "hoveredNodes", labelDepth: "hoveredNodes" } },
        {
          whenData: "isCluster",
          then: {
            size: 0.01,
            opacity: 0, // only the node is transparent, not its label
            labelDepth: "clusterLabels",
            labelPosition: "over",
            labelFont: `bold ${SANS}`,
            labelBackgroundColor: "#ffffff",
            labelBackgroundPadding: 4,
            backdropVisibility: "hidden",
            labelVisibility: "hidden",
          },
        },
        { whenState: "isShown", then: { labelVisibility: "visible" } },
        {
          whenState: "isActive",
          then: { labelVisibility: "visible", labelColor: "#ffffff", labelBackgroundColor: TEXT },
        },
      ],
      // No edge to render:
      edges: {},
    },
  });
  renderer.setCustomBBox(extent);

  const veil = createColorLayerProgram({ color: VEIL_OFF });
  bindWebGLLayer("veil", renderer, veil);

  function drawContours(nodes: string[], levels: { color: string; threshold: number }[]) {
    return bindWebGLLayer(
      "matches",
      renderer,
      createContoursProgram(nodes, { radius: 30, border: { color: LINK, thickness: 1 }, levels }),
    );
  }

  function moveState(state: "isShown" | "isActive" | "isInArticle" | "isInCluster", from: string[], to: string[]) {
    renderer.setNodesState(from, { [state]: false });
    renderer.setNodesState(to, { [state]: true });
  }

  // Points arrive sorted by topic then article, so that the nodes of each
  // highlight are contiguous and drawn in a few calls:
  const articlePoints: string[][] = [];
  const pointClusters = new Int32Array(pointsCount);
  await streamPoints((points) => {
    for (const { index, x, y, article, cluster, size } of points) {
      graph.addNode(String(index), {
        x,
        y,
        article,
        label: titles[article],
        color: cluster === null ? undefined : topicColors[roots[cluster]],
        size: MIN_SIZE + (MAX_SIZE - MIN_SIZE) * size,
      });
      (articlePoints[article] ??= []).push(String(index));
      pointClusters[index] = cluster ?? -1;
    }
    showProgress(Math.round((100 * graph.order) / (pointsCount + clusters.length)));
  });
  showLoaded(`${pointsCount.toLocaleString("en")} paragraphs from ${titles.length.toLocaleString("en")} articles.`);

  const clusterPoints = new Map<number, string[]>();
  function getPoints(cluster: number): string[] {
    if (cluster < 0) return [];
    if (!clusterPoints.has(cluster))
      clusterPoints.set(cluster, getClusterPoints(clusters, pointClusters, cluster).map(String));
    return clusterPoints.get(cluster)!;
  }
  const clusterNode = (cluster: number) => (cluster >= 0 ? [`cluster-${cluster}`] : []);

  /**
   * Camera: each zoom step shows a finer level of cluster labels.
   */
  const camera = renderer.getCamera();
  let labelLevel = -1;
  function refreshLabelLevel() {
    const level = Math.max(0, Math.floor(-Math.log2(camera.ratio)));
    if (level === labelLevel) return;
    moveState("isShown", clustersByLevel[labelLevel] ?? [], clustersByLevel[level] ?? []);
    labelLevel = level;
  }
  refreshLabelLevel();
  camera.on("updated", refreshLabelLevel);

  document.getElementById("zoom-in")!.addEventListener("click", () => camera.zoomIn());
  document.getElementById("zoom-out")!.addEventListener("click", () => camera.zoomOut());
  document.getElementById("zoom-reset")!.addEventListener("click", () => camera.reset());

  // A single point keeps the current zoom, hence maxRatio:
  function focus(nodes: string[], maxRatio: number) {
    const { x, y, ratio } = getCameraStateToFitViewportToNodes(renderer, nodes);
    camera.animate({ x, y, ratio: Math.min(ratio * 1.2, maxRatio) }, { duration: 500 });
  }

  /**
   * Highlights: hovering previews an article or a cluster, selecting keeps it
   * until the background is clicked.
   */
  let hovered = { article: -1, cluster: -1 };
  let selected = { article: -1, cluster: -1 };
  let highlighted = { article: -1, cluster: -1 };
  let clearMatches: (() => void) | null = null;
  let clearSelection: (() => void) | null = null;

  function refreshHighlights() {
    const isHovering = hovered.article >= 0 || hovered.cluster >= 0;
    const { article, cluster } = isHovering ? hovered : selected;
    if (article !== highlighted.article)
      moveState("isInArticle", articlePoints[highlighted.article] ?? [], articlePoints[article] ?? []);
    if (cluster !== highlighted.cluster) {
      moveState("isInCluster", getPoints(highlighted.cluster), getPoints(cluster));
      moveState("isActive", clusterNode(highlighted.cluster), clusterNode(cluster));
    }
    highlighted = { article, cluster };
    veil.setColor(article >= 0 || cluster >= 0 || clearMatches ? VEIL_ON : VEIL_OFF);
    renderer.scheduleRender();
  }

  function hover(article: number, cluster: number) {
    hovered = { article, cluster };
    refreshHighlights();
  }

  function select(article: number, cluster: number) {
    selected = { article, cluster };
    refreshHighlights();
    clearSelection?.();
    clearSelection = cluster >= 0 ? drawContours(getPoints(cluster), [{ color: `${LINK}33`, threshold: 0.5 }]) : null;
    setSelectedCluster(cluster);
    showArticle(article >= 0 ? titles[article] : null);
  }

  /**
   * Interactions, on the map and in the sidebar.
   */
  const nodeTarget = (node: string) =>
    [graph.getNodeAttribute(node, "article") ?? -1, graph.getNodeAttribute(node, "cluster") ?? -1] as const;
  renderer.on("enterNode", ({ node }) => hover(...nodeTarget(node)));
  renderer.on("leaveNode", () => hover(-1, -1));
  renderer.on("clickNode", ({ node }) => select(...nodeTarget(node)));
  renderer.on("clickStage", () => select(-1, -1));
  onArticleBack(() => select(-1, -1));

  const setSelectedCluster = createClustersTree(clusters, topicColors, {
    onHover: (cluster) => hover(-1, cluster),
    onClick: (cluster) => select(-1, selected.cluster === cluster ? -1 : cluster),
  });

  initSearch(titles, clusters, {
    onQuery: (articles) => {
      clearMatches?.();
      clearMatches = articles.length
        ? drawContours(
            articles.flatMap((article) => articlePoints[article]),
            [
              { color: `${LINK}cc`, threshold: 10 },
              { color: `${LINK}80`, threshold: 3 },
              { color: `${LINK}33`, threshold: 0.5 },
            ],
          )
        : null;
      refreshHighlights();
    },
    onPick: (article, cluster) => {
      select(article, cluster);
      focus(article >= 0 ? articlePoints[article] : getPoints(cluster), article >= 0 ? 1 / 16 : 1);
    },
  });
</script>
```
