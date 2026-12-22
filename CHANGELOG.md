# sigma.js - changelog:

## 4.1.4

### Bug fixes

- [#1574](https://github.com/jacomyal/sigma.js/pull/1574) - Fixes node drag after `setGraph()`: dragged nodes now move
  in the new graph, and a drag in progress is dropped if its node is not in it

## 4.1.3

### Bug fixes

- [#1573](https://github.com/jacomyal/sigma.js/pull/1573) - Fixes one-finger pan after a pinch: the remaining finger
  now pans the camera, and lifting it emits "touchup"
- [#1572](https://github.com/jacomyal/sigma.js/pull/1572) - Fixes parsing of `rgb()` colors with percentages, or with
  the space-separated syntax (`rgb(255 0 0 / 50%)`)
- Fixes node and edge labels when several depth layers render labels
- `@sigma/utils@4.1.2` - Fixes `fitViewportToNodes` for a single node (keeps the current zoom) or aligned nodes
- `@sigma/utils@4.1.2` - Accepts Sigma instances with custom attributes, states or primitives

### Performance

- Computes graph state flags from counters, instead of scanning all item states

## 4.1.2

### Bug fixes

- [#1571](https://github.com/jacomyal/sigma.js/pull/1571) - Fixes parsing of 4-digit hex colors (`#RGBA`)

## 4.1.1

### Bug fixes

- [#1569](https://github.com/jacomyal/sigma.js/pull/1569) - Fixes label attachments overflowing the bottom of their
  atlas: they are now skipped, with the overflow warning

## 4.1.0

### Behavior changes

- Styles are compiled once, when given: mutating the `styles` object afterwards has no effect (use the new `setStyles`
  method instead), and malformed rules throw right away, even if they never match

### Features

- Adds `setStyles(styles)`, to replace the styles declaration after construction
- Adds `minNodeSize` setting: smallest node radius, in pixels (default `0`). It also applies to the label size threshold
  and to auto-rescale fitting
- Adds `getNodeDragPosition` and `setNodeDragPosition` settings, to read and write dragged node positions somewhere
  other than the graph attributes (`setNodeDragPosition` cannot be combined with `dragPositionToAttributes`)
- `@sigma/utils@4.1.0` - Adds `getCameraStateToFitBBox(sigma, bbox)`, to fit the camera to a graph bounding box
- `@sigma/utils@4.1.0` - Applies `minNodeSize` in `getNodesInViewport` (requires `sigma@^4.1.0`)
- `@sigma/layout-fa2-gpu@4.1.0` - Adds `getNodePosition` and `setNodePosition`, which read and write GPU positions
  during live runs (works with sigma's new drag position settings)
- `@sigma/layout-fa2-gpu@4.1.0` - Adds `getBoundaries()`, which reads the bounding box from the GPU during live runs

### Bug fixes

- [#1552](https://github.com/jacomyal/sigma.js/issues/1552) - Fixes labels whose glyphs land beyond the first atlas page
- [#1567](https://github.com/jacomyal/sigma.js/issues/1567) - Applies the `labelSize` style to edge labels (it was
  hardcoded to 12)
- [#1567](https://github.com/jacomyal/sigma.js/issues/1567) - Fixes `"scaled"` edge labels applying the zoom twice
- Applies the `else` branch of conditional style rules (`when`, `whenState`, `whenData`)
- Clears the stage background when stage styles stop setting it
- Fixes parallel edge groups after `setGraph`
- Fixes picking IDs after nodes are removed and added again

### Performance

- Compiles styles once, at construction
- Skips style evaluation when only `x`/`y` attributes change
- Reprocesses only nodes on viewport resize, instead of a full refresh
- Picks items by ID ranges per kind, instead of maps per item
- Speeds up edge storage and sorting (data texture slots, depth sort without buckets, parallel edge indexing only)
- Avoids storing default item states, and skips sorts when all `zIndex` values are equal
- Passes attributes directly to `addNode`/`addEdge` on full refresh

## 4.0.6

### Bug fixes

- [#1565](https://github.com/jacomyal/sigma.js/issues/1565) - Replaces the hardcoded 4096 texture width cap with the context `MAX_TEXTURE_SIZE`
- `@sigma/node-image@4.0.2` - [#1565](https://github.com/jacomyal/sigma.js/issues/1565) - Same fix, for the image atlas size

## 4.0.5

### Bug fixes

- Fixes graph state and styles depending on it after node or edge removals
- Re-evaluates nodes when their edges change, when node styles depend on the graph state
- Fixes stale hover hits on removed nodes and edges
- Keeps edges pickable during a full refresh, until they are reprocessed
- Frees data texture slots of dropped and cleared items, that made textures grow indefinitely
- `@sigma/layer-maplibre@4.0.1` - Adds MapLibre 5 and 6 to the `maplibre-gl` peer range

### Performance

- [#1516](https://github.com/jacomyal/sigma.js/issues/1516) - Stops re-evaluating the whole graph on each node or edge drop
- Evaluates added nodes and edges only once

## 4.0.4

### Bug fixes

- [#1544](https://github.com/jacomyal/sigma.js/issues/1544) - Keeps edge labels upright, as in v3 (set the new `keepUpright` edge label option to `false` to keep the previous v4 behavior)
- [#1562](https://github.com/jacomyal/sigma.js/issues/1562) - Fixes WebGL errors in label picking
- Fixes pending edge label refresh running after `kill()`

### Performance

- Creates edge label programs lazily, on the first frame that renders edge labels (`createEdgeProgram` bundles now
  expose `createLabelPrograms()` instead of label program instances)
- Speeds up edge groups rebuild (parallel edges, self-loops)
- Stops `addCustomLayerProgram` from triggering a full graph refresh

## 4.0.3

### Bug fixes

- [#1560](https://github.com/jacomyal/sigma.js/issues/1560) - Fixes `getStyles()` typing vs `SigmaOptions`
- [#1561](https://github.com/jacomyal/sigma.js/issues/1561) - Keeps `DEFAULT_STYLES` literal type

## 4.0.2

### Bug fixes

- [#1559](https://github.com/jacomyal/sigma.js/issues/1559) - Fixes blank frame on shader regeneration

## 4.0.1

### Features

- Adds and exports `SigmaOptions` type

### Bug fixes

- [#1558](https://github.com/jacomyal/sigma.js/issues/1558) - Fixes hover flicker on overlapping nodes
- `@sigma/node-image@4.0.1` - Keeps image crop inside the image

## 4.0.0

This new version carries a **complete rewrite** of the programs system, initially to address various depth or opacity
related issues, but that ended up covering much more (_styles_ and _primitives_ APIs, better node shapes and edge paths
support...). Please read the ["Migrating from v3 to v4"](https://www.sigmajs.org/how-to/technical/migration-v3-v4/)
guide to know more.

### Rendering engine

- Migrates nodes and edges labels to WebGL using
  [Signed Distance Fields](https://en.wikipedia.org/wiki/Signed_distance_function)
- Merges all WebGL layers into one single layer
- Drops WebGL 1 support in favor of WebGL 2

### New programs system

- Replaces multi-programs support with
  [**primitives**](https://www.sigmajs.org/concepts/styles-and-primitives/#primitives) (node shapes, edge paths and
  extremities...) based single-program compilation
- Implements declarative [**styles**](https://www.sigmajs.org/concepts/styles-and-primitives/#styles) API, to link graph
  data and state to the primitives (should replace `nodeReducer` and `edgeReducer` in most cases)
- Implements `depth` layers, to allow rendering any type of items at any depth
- Adds various styles and primitives, to render [label attachments](https://www.sigmajs.org/how-to/labels/attachments/),
  [label backdrops](https://www.sigmajs.org/how-to/labels/backdrops/) and label backgrounds
- Adds various built-in edge paths (`pathLine`, `pathCurved`, `pathCurvedS`, `pathStep`, `pathStepCurved`, `pathLoop`)
- Adds `layerDashed` for edges ([#1497](https://github.com/jacomyal/sigma.js/issues/1497))
- Adds `opacity` for nodes and edges ([#1426](https://github.com/jacomyal/sigma.js/issues/1426))
- Removes `@sigma/edge-curve` and `@sigma/node-square`, replaced with built-in path and shape primitives

### New features

- Adds internal **state** for nodes, edges and graph
- Adds internal logic in sigma to handle **parallel edges** and **self-loops** natively
- Adds built-in **node dragging** support
- Adds node and edge label events
- Adds right-click drag camera rotation
- Adds picking padding settings to increase hit box sizes ([#1493](https://github.com/jacomyal/sigma.js/issues/1493))
- Upgrades `@sigma/layer-leaflet` and `@sigma/layer-maplibre`, with one-way sync from sigma to the map
- Upgrades `@sigma/layer-webgl`, with simple color layer, and more complex heatmap layer

### Other breaking changes

- Replaces `hidden` and `forceLabel` data attributes with new `visibility` and `labelVisibility` style properties
- Switches `itemSizesReference` default setting value from `screen` to `positions`

### Documentation

- Rewrites website and examples on Astro Starlight, with a `starlight-typedoc`-generated API reference (and drops
  Storybook at the same time)

## 3.0.2

### Bug fixes

- [#1517](https://github.com/jacomyal/sigma.js/issues/1517) - Fixing calling `setGraph` with highlighted nodes (thanks to @AeternusSamurai)
- Fixing an issue, with sigma not properly cleaning WebGL contexts in its `kill()` method ([commit](https://github.com/jacomyal/sigma.js/commit/c292888d69cf5d9b111194d554df0cb3a86f4a60))

## 3.0.1

### Bug fix

- [#1500](https://github.com/jacomyal/sigma.js/issues/1500) - Fixing lag on stop dragging (thanks @ouzhou for the report and the research)

## 3.0.0

### Breaking changes

- **Completely rewrites programs API**
- **Renames all existing programs**
- **Restructures sources as a multi-package repository (using [Lerna](https://lerna.js.org/))**
- **Replaces the default node program by `NodeCircleProgram`**
- **Moves the `node.image` renderer as a new package [`@sigma/node-image`](https://www.npmjs.com/package/@sigma/node-image)**
- **Moves `labelRenderer`, `hoverRenderer` and `edgeLabelRenderer` from settings to each renderer**

### Features

- [#1386](https://github.com/jacomyal/sigma.js/issues/1386) Improves `Sigma.kill` method
- [#1382](https://github.com/jacomyal/sigma.js/issues/1382) Handles click/hover nodes and edges with [picking](https://webglfundamentals.org/webgl/lessons/webgl-picking.html) rather than with custom computations
- [#1372](https://github.com/jacomyal/sigma.js/issues/1372) Improves render/refresh lifecycle and APIs
- [#1322](https://github.com/jacomyal/sigma.js/issues/1322) Implements [WebGL instancing](https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/drawArraysInstanced) in programs
- [#1346](https://github.com/jacomyal/sigma.js/issues/1346) Adds documentation in the website
- [#1034](https://github.com/jacomyal/sigma.js/issues/1034) Adds new `Sigma.setCamera` method
- [#1185](https://github.com/jacomyal/sigma.js/issues/1185) Adds new `zoomToSizeRatioFunction` and `itemSizesReference` setting
- [#1231](https://github.com/jacomyal/sigma.js/issues/1231) Adds new [`@sigma/edge-curve`](https://www.npmjs.com/package/@sigma/edge-curve) renderer, as a new package
- Adds new [`@sigma/node-border`](https://www.npmjs.com/package/@sigma/node-border) renderer, as a new package

## 2.4.0

### Features

- [#1289](https://github.com/jacomyal/sigma.js/issues/1289) - Adding `Camera.updateState`
- Program classes given in settings (`nodeProgramClasses`, `edgeProgramClasses`) are now merged with default ones for convenience
- [#1287](https://github.com/jacomyal/sigma.js/pull/1287) - Adding the `hoverNodeProgramClasses` setting so that it is possible to have different programs rendering nodes and their hover
- [#1273](https://github.com/jacomyal/sigma.js/issues/1273) - Adding the `Sigma.setGraph` method to renderers
- Adding renderer generic type to specify graph type (thanks to @lf-)

### Bug fixes

- [#1285](https://github.com/jacomyal/sigma.js/issues/1285) - Fixing label selection when camera is rotated
- [#1206](https://github.com/jacomyal/sigma.js/pull/1206), [#1257](https://github.com/jacomyal/sigma.js/issues/1257) - Fixing `node.image` program (thanks to @kaij and @boogheta)
- [#1286](https://github.com/jacomyal/sigma.js/issues/1286) - Fixing right-click erroneously triggering camera drag events
- [#1242](https://github.com/jacomyal/sigma.js/pull/1242), [#1282](https://github.com/jacomyal/sigma.js/pull/1282) - Fixing multiple issues related to touch captor (thanks to @kaij and @boogheta)
- [#1272](https://github.com/jacomyal/sigma.js/issues/1272) - Fixing quadtree-related stack overflows
- Fixing graph event leak on `Sigma.kill`
- [#1253](https://github.com/jacomyal/sigma.js/issues/1253) - Fixing `edge.fast` program not respecting `hidden`
- Fixing `edge.fast` vert shader not unpacking color correctly
- [#1251](https://github.com/jacomyal/sigma.js/pull/1251) - Fixing alpha value parsing of hex colors (thanks to @kaij)

## 2.3.1

### Feature

- [#1239](https://github.com/jacomyal/sigma.js/pull/1239) - Adds `getContainer` method to public API (thanks to @stefanprobst)

### Bug fixes

- [#1230](https://github.com/jacomyal/sigma.js/pull/1230) - Updates broken link to graphology in README.md (thanks to @alexduhem)
- [#1236](https://github.com/jacomyal/sigma.js/issues/1236) - Fixes `#.preventSigmaDefault` scoping
- [#1237](https://github.com/jacomyal/sigma.js/issues/1237) - Updates `pixelRatio` on resize
- [#1240](https://github.com/jacomyal/sigma.js/issues/1240) - Fixes click events for touch devices
- [#1244](https://github.com/jacomyal/sigma.js/issues/1244) - Stops relying on graphology for types (issue only partially fixed yet)
- [#1249](https://github.com/jacomyal/sigma.js/issues/1249) - Fixes hovered nodes layer not being cleared

## 2.3.0

### Features

- _undocumented_ - Publishes examples to the website
- [#1142](https://github.com/jacomyal/sigma.js/issues/1142) - Improves TypeScript typings for events
- [#1170](https://github.com/jacomyal/sigma.js/issues/1170) - Simplifies and optimizes `multiplyVec` internal function
- [#1196](https://github.com/jacomyal/sigma.js/issues/1196) - Adds new `allowInvalidContainer` to prevent sigma.js from throwing errors when it does not find valid width and/or height
- [#1205](https://github.com/jacomyal/sigma.js/issues/1205) - Adds a new example showcasing sigma's scalability and performances
- [#1215](https://github.com/jacomyal/sigma.js/issues/1215) - (ticket still opened) Improves `animateNodes`
- [#1224](https://github.com/jacomyal/sigma.js/issues/1224) - Adds new internal function `floatArrayColor`
- [#1225](https://github.com/jacomyal/sigma.js/issues/1225) - Adds new `beforeRender` and `resize` events
- [#1227](https://github.com/jacomyal/sigma.js/issues/1227) - Implements `#preventSigmaDefault` for mouse move events

### Bug fixes

- [#1214](https://github.com/jacomyal/sigma.js/issues/1214) - Cleans graph lifecycle events handling
- [#1216](https://github.com/jacomyal/sigma.js/issues/1216) - Fixes CodeSandbox configuration for multiple examples (and the template)
- [#1219](https://github.com/jacomyal/sigma.js/issues/1219) - Fixes hidden / excess renderings from `node.ts` program
- [#1223](https://github.com/jacomyal/sigma.js/issues/1223) - Fixes dynamic constant color in various fragment shaders
- [#1226](https://github.com/jacomyal/sigma.js/issues/1226) - Fixes broken `node.ts` program

## 2.2.0

### Features

- [#1161](https://github.com/jacomyal/sigma.js/issues/1161) - Adds `minZoom` and `maxZoom` settings
- [#1166](https://github.com/jacomyal/sigma.js/issues/1166) - Adds HTML colors support
- [#1167](https://github.com/jacomyal/sigma.js/issues/1167) - Adds events TypeScript types
- [#1176](https://github.com/jacomyal/sigma.js/issues/1176) - Cleans and improves event payloads
- [#1177](https://github.com/jacomyal/sigma.js/issues/1177) - Allows overriding arguments with `#graphToViewport` and `#viewportToGraph`
- [#1182](https://github.com/jacomyal/sigma.js/issues/1182) - Adds cached data (from custom reducers) to custom renderers
- [#1187](https://github.com/jacomyal/sigma.js/issues/1187) - Adds `forceLabel` for nodes and edges
- [#1188](https://github.com/jacomyal/sigma.js/issues/1188) - Drops `graphology-metrics` dependency

### Bug fixes

- _undocumented_ - Updates dependencies
- _undocumented_ - Fixes various bugs with the `node.image` program
- _undocumented_ - Fixes the `build/sigma.js` and `build/sigma.min.js` expositions of sigma
- [#1172](https://github.com/jacomyal/sigma.js/issues/1172) - Fixes labels grid display (changes which node labels are displayed by default)
- [#1192](https://github.com/jacomyal/sigma.js/issues/1192) - Fixes alpha blending for most recent WebGL layers
- [#1193](https://github.com/jacomyal/sigma.js/issues/1193) - Fixes dragging with mouse out of stage
- [#1194](https://github.com/jacomyal/sigma.js/issues/1194) - Fixes camera transitions to `angle: 0`
- [#1195](https://github.com/jacomyal/sigma.js/issues/1195) - Improves edge events handling (thanks to @avenzi)
- [#1199](https://github.com/jacomyal/sigma.js/issues/1199) - Fixes issue with hidden nodes and labels rendering (thanks to @avenzi)
- [#1200](https://github.com/jacomyal/sigma.js/issues/1200) - Fixes issue with node labels `""`
- [#1203](https://github.com/jacomyal/sigma.js/issues/1203) - Fixes examples build process

## 2.1.3

### Bug fixes

- [#1178](https://github.com/jacomyal/sigma.js/issues/1178) - Fixes uncaught error in Firefox when using node.image with images with no size
- [#1180](https://github.com/jacomyal/sigma.js/issues/1180) - Fixes edge events not being fired when edge size not set in the graph
- [#1183](https://github.com/jacomyal/sigma.js/issues/1183) - Moves edge labels layer behind nodes layer
- [#1186](https://github.com/jacomyal/sigma.js/issues/1186) - Fixes hovered nodes when mouse not hover sigma container

## 2.1.2

### Bug fixes

- [#1168](https://github.com/jacomyal/sigma.js/issues/1168) - Fixes hover and click events when mouse is hovering a hidden node
- [#1169](https://github.com/jacomyal/sigma.js/issues/1169) - Fixes x / y values in sigma events when mouse is not hovering the sigma container
- [#1173](https://github.com/jacomyal/sigma.js/issues/1173) - Fixes issue where unused program no longer deallocate back to zero
- [#1175](https://github.com/jacomyal/sigma.js/issues/1175) - Fixes zoom scrolling in a scrolled webpage

## 2.1.1

### Bug fix

- [#1165](https://github.com/jacomyal/sigma.js/issues/1165) - Fixes "ghost hovered nodes" issue

## 2.1.0

### Features

- _undocumented_ - Adds edge events
- _undocumented_ - Cleans and fixes all nodes and edges programs
- [#1153](https://github.com/jacomyal/sigma.js/issues/1153) - Adds double-click and wheel events for nodes and edges, with a new `#preventSigmaDefault()` method
- [#1149](https://github.com/jacomyal/sigma.js/issues/1149) - Graphology (and related libs) update to 0.22.1
- [#1102](https://github.com/jacomyal/sigma.js/issues/1102) - Allows custom node and edge label colors
- [#1150](https://github.com/jacomyal/sigma.js/issues/1150) - Adds public methods to enable implementing a proper PNG export, adds related [`png-export` example](https://codesandbox.io/s/github/jacomyal/sigma.js/tree/main/examples/png-snapshot)

### Bug fixes

- _undocumented_ - Edges thickness rendering is now pixel perfect at camera ratio 1, and no more twice bigger on Retina displays
- _undocumented_ - Cleans some browser warnings
- [#1157](https://github.com/jacomyal/sigma.js/issues/1157) - Fixes unexpected node interaction with zIndex
- [#1148](https://github.com/jacomyal/sigma.js/issues/1148) - Fixes `mousemove` unexpected behaviors
- [#1163](https://github.com/jacomyal/sigma.js/issues/1163) - Implements edge labels ellipsis

## 2.0.0

- Complete rewrite of the library.
