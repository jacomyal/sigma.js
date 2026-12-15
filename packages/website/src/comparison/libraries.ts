/**
 * The libraries in the live comparison, and what each one provides: an adapter,
 * and a description.
 */
import type { ComparisonGraph } from "./graph";

// Cumulative: each mode adds features to the previous one:
export const MODES = {
  performance: "Performance",
  interactions: "Interactions",
  styles: "Styles",
};
export type Mode = keyof typeof MODES;

export interface Adapter {
  // Converts the graph to the library's format, and schedules a first render in the stage:
  mount(stage: HTMLElement, graph: ComparisonGraph): Promise<void>;
  // Fits the camera to the whole graph, instantly or animated:
  fitView(duration?: number): void;
  layout: {
    // Calls onEnd if the layout ends on its own:
    start(onEnd: () => void): void;
    stop(): void;
  };
  destroy(): void;
}

export interface Library {
  name: string;
  // How this comparison runs the library, shown under its view:
  notes: string;
  // Features the library lacks in the interactions and styles modes:
  missing?: string[];
  // Lazy, so that the page only downloads the libraries it runs:
  load(): Promise<(mode: Mode) => Adapter>;
}

export const LIBRARIES: Library[] = [
  {
    name: "sigma.js",
    notes:
      "WebGL, labels included. sigma.js picks the labels to show: a few per screen area, largest nodes first. Hovering fades the rest of the graph with a translucent WebGL layer, drawn under the hovered neighborhood, as in the sigma.js homepage demo, instead of restyling every node and edge. Layout: GPU ForceAtlas 2, one iteration per frame.",
    load: async () => (await import("./adapters/sigma")).default,
  },
  {
    name: "cosmos.gl",
    notes:
      "WebGL, with the settings of the Cosmograph app, except that the layout keeps running while zooming, and that the deprecated spaceSize is left at its default. Layout: cosmos.gl's GPU force simulation, one step per frame.",
    missing: ["labels (Cosmograph adds them)"],
    load: async () => (await import("./adapters/cosmos")).default,
  },
];
