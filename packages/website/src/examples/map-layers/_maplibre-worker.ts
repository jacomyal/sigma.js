/**
 * MapLibre starts its web worker from a file next to its own code, which bundlers do not copy: without it, vector
 * tiles never load. Import this file once, before creating a map, to give MapLibre the bundled worker URL.
 */
import { setWorkerUrl } from "maplibre-gl";
// eslint-disable-next-line import/extensions -- the file only exists with this name
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";

setWorkerUrl(workerUrl);
