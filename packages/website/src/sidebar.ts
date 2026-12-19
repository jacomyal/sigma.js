/**
 * The sidebar's groups, which also make the sections of llms.txt.
 */
import topics from "./examples/_topics.json";

// The "get-started" examples have no page of their own, as their guides cover them:
const EXAMPLES_SIDEBAR = (["core", "styling", "cookbook", "map-layers", "webgl-layers"] as const).map((topic) => ({
  label: topics[topic].title,
  collapsed: true,
  items: [{ autogenerate: { directory: `examples/${topic}` } }],
}));

export const DOCS_SIDEBAR = [
  {
    label: "Get started",
    items: [
      { slug: "get-started/quickstart" },
      { slug: "get-started/load-a-dataset" },
      { slug: "get-started/style-the-graph" },
      { slug: "get-started/add-interactivity" },
    ],
  },
  {
    label: "How-to guides",
    items: [
      {
        label: "Styling nodes",
        items: [
          { slug: "how-to/nodes/colors-sizes" },
          { slug: "how-to/nodes/shapes" },
          { slug: "how-to/nodes/fill-layers" },
          { slug: "how-to/nodes/backdrops" },
        ],
      },
      {
        label: "Styling edges",
        items: [
          { slug: "how-to/edges/types-colors" },
          { slug: "how-to/edges/fill-layers" },
          { slug: "how-to/edges/extremities" },
          { slug: "how-to/edges/parallel-edges-self-loops" },
        ],
      },
      {
        label: "Styling labels",
        items: [{ slug: "how-to/labels/styles-positioning" }, { slug: "how-to/labels/attachments" }],
      },
      {
        label: "Adding interactivity",
        items: [
          { slug: "how-to/interactivity/interactions-events" },
          { slug: "how-to/interactivity/hover-search" },
          { slug: "how-to/interactivity/drag-drop" },
          { slug: "how-to/interactivity/camera-viewport" },
        ],
      },
      {
        label: "Adding layers",
        items: [
          { slug: "how-to/layers/map-layers" },
          { slug: "how-to/layers/webgl-layers" },
          { slug: "how-to/layers/sync-html-svg" },
        ],
      },
      {
        label: "Technical guides",
        items: [
          { slug: "how-to/technical/loading-data" },
          { slug: "how-to/technical/custom-sizes" },
          { slug: "how-to/technical/export-image" },
          { slug: "how-to/technical/performance" },
          { slug: "how-to/technical/framework-integration" },
          { slug: "how-to/technical/migration-v3-v4" },
        ],
      },
    ],
  },
  {
    label: "Concepts",
    items: [
      { slug: "concepts/styles-and-primitives" },
      { slug: "concepts/lifecycle" },
      { slug: "concepts/rendering" },
      { slug: "concepts/depth-and-z-order" },
      { slug: "concepts/coordinate-systems" },
      { slug: "concepts/sizes" },
    ],
  },
  {
    label: "Reference",
    items: [
      { slug: "reference/sigma-api" },
      { slug: "reference/camera-api" },
      { slug: "reference/settings" },
      { slug: "reference/events" },
      { slug: "reference/style-properties" },
      { slug: "reference/style-value-types" },
      { slug: "reference/primitives-schema" },
      { slug: "reference/state-flags" },
      { slug: "reference/browser-bundle" },
    ],
  },
  {
    label: "Comparisons",
    items: [
      { slug: "compare", label: "Overview" },
      { slug: "compare/feature-comparison" },
      { slug: "compare/live-comparison" },
    ],
  },
  {
    label: "Examples",
    collapsed: true,
    items: [{ slug: "examples", label: "All examples" }, ...EXAMPLES_SIDEBAR],
  },
  {
    label: "About",
    items: [{ slug: "about/professional-services" }, { slug: "about/cite" }],
  },
];

export const CONTRIBUTING_SIDEBAR = {
  label: "Contributing",
  items: [{ slug: "contributing/publish" }, { slug: "contributing/new-packages" }],
};
