# Search field and hover highlight

> Search nodes by label, move the camera to the result, and highlight a node's neighbors on hover.

Type a name: matching nodes stay colored and the others fade. When only one node matches exactly, the camera moves to it. Hovering a node highlights its neighbors in the same way.

Both features share the same custom states and conditional styles. The code only says which nodes are active.

## Related guides

- [Hover and search highlight](https://www.sigmajs.org/how-to/interactivity/hover-search/)

## Source code

```astro
<div id="sigma-container"></div>
<div id="search" class="interaction">
  <input type="search" id="search-input" list="suggestions" placeholder="Try searching for a node..." />
  <datalist id="suggestions"></datalist>
</div>

<style>
  #sigma-container {
    width: 100%;
    height: 100%;
  }
  #search {
    position: absolute;
    right: 1em;
    top: 1em;
  }
</style>

<script>
  import Graph from "graphology";
  import Sigma from "sigma";
  import type { Coordinates } from "sigma/types";

  import data from "../_data/data.json";

  const container = document.getElementById("sigma-container") as HTMLElement;
  const searchInput = document.getElementById("search-input") as HTMLInputElement;
  const searchSuggestions = document.getElementById("suggestions") as HTMLDataListElement;

  const graph = new Graph();
  graph.import(data);

  const GREY = "#f6f6f6";

  const renderer = new Sigma(graph, container, {
    customNodeState: {
      isActive: false,
    },
    customEdgeState: {
      isActive: false,
    },
    customGraphState: {
      hasActiveSubgraph: false,
    },
    primitives: {
      depthLayers: ["edges", "nodes", "topEdges", "topNodes", "activeNodes"],
    },
    styles: {
      nodes: [
        {
          color: { attribute: "color" },
          size: { attribute: "size" },
          label: { attribute: "label" },
        },
        {
          whenState: "isHighlighted",
          then: { labelVisibility: "visible" },
        },
        {
          when: (_attrs, state, graphState) => graphState.hasActiveSubgraph && !state.isActive && !state.isHighlighted,
          then: { color: GREY, label: "" },
        },
        {
          whenState: "isActive",
          then: { depth: "topNodes", labelVisibility: "visible" },
        },
        {
          whenState: "isHovered",
          then: { depth: "activeNodes", labelVisibility: "visible" },
        },
      ],
      edges: [
        {
          color: { attribute: "color", defaultValue: "#ccc" },
          size: { attribute: "size", defaultValue: 1 },
        },
        {
          when: (_attrs, state, graphState) => graphState.hasActiveSubgraph && !state.isActive,
          then: { color: GREY },
        },
        {
          whenState: "isActive",
          then: { depth: "topEdges" },
        },
      ],
    },
  });

  searchSuggestions.innerHTML = graph
    .nodes()
    .map((node) => `<option value="${graph.getNodeAttribute(node, "label")}"></option>`)
    .join("\n");

  let hoveredNode: string | null = null;
  let activeSearchNodes: Set<string> | null = null;

  function setActiveSubgraph(activeNodes: Set<string> | null) {
    graph.forEachNode((node) => {
      renderer.setNodeState(node, { isActive: !!activeNodes && activeNodes.has(node) });
    });
    graph.forEachEdge((edge) => {
      const [source, target] = graph.extremities(edge);
      renderer.setEdgeState(edge, {
        isActive: !!activeNodes && activeNodes.has(source) && activeNodes.has(target),
      });
    });
    renderer.setGraphState({ hasActiveSubgraph: !!activeNodes && activeNodes.size > 0 });
  }

  function refreshActiveSubgraph() {
    if (hoveredNode) {
      const neighbors = new Set(graph.neighbors(hoveredNode));
      neighbors.add(hoveredNode);
      setActiveSubgraph(neighbors);
    } else {
      setActiveSubgraph(activeSearchNodes);
    }
    renderer.refresh({ skipIndexation: true });
  }

  function setSearchQuery(query: string) {
    if (searchInput.value !== query) searchInput.value = query;

    let selectedNode: string | null = null;

    if (query) {
      const lcQuery = query.toLowerCase();
      const suggestions = graph
        .nodes()
        .map((n) => ({ id: n, label: graph.getNodeAttribute(n, "label") as string }))
        .filter(({ label }) => label.toLowerCase().includes(lcQuery));

      if (suggestions.length === 1 && suggestions[0].label === query) {
        selectedNode = suggestions[0].id;
        activeSearchNodes = null;
      } else {
        activeSearchNodes = new Set(suggestions.map(({ id }) => id));
      }
    } else {
      activeSearchNodes = null;
    }

    graph.forEachNode((node) => renderer.setNodeState(node, { isHighlighted: node === selectedNode }));
    refreshActiveSubgraph();

    if (selectedNode) {
      const nodePosition = renderer.getNodeDisplayData(selectedNode) as Coordinates;
      renderer.getCamera().animate(nodePosition, { duration: 500 });
    }
  }

  searchInput.addEventListener("input", () => setSearchQuery(searchInput.value || ""));
  searchInput.addEventListener("blur", () => setSearchQuery(""));

  renderer.on("enterNode", ({ node }) => {
    hoveredNode = node;
    refreshActiveSubgraph();
  });
  renderer.on("leaveNode", () => {
    hoveredNode = null;
    refreshActiveSubgraph();
  });
</script>
```
