/**
 * Regression test for label glyphs packed beyond the first SDF atlas page.
 *
 * The atlas manager opens a new page whenever the current one is full, but the
 * label programs used to upload page 0 only. Glyphs packed onto later pages
 * then sampled page 0 at their own coordinates, and rendered as whichever
 * glyph page 0 held there. Distinct glyph counts large enough to overflow a
 * page are common with CJK labels (see #1552).
 *
 * Each case renders the same label twice: once from a fresh atlas, and once
 * after filling the first page, so that the label's glyphs land on a later
 * page. Both renders must match, up to texture coordinate rounding.
 */
import Graph from "graphology";
import Sigma from "sigma";
import { createElement } from "sigma/utils";
import { describe, expect, test } from "vitest";

import type { SDFAtlasManager } from "../core/sdf-atlas";

type LabelKind = "node" | "edge";

const LABEL = "Sigma";

// CJK Unified Ideographs, none of which appear in LABEL. Even if no installed
// font covers them, each still takes a cell, and the block has enough of them
// to fill a page.
const FILLER_START = 0x4e00;
const FILLER_END = 0xa000;
const FILLER_BATCH = 512;

// The glyph sits at different atlas coordinates in both renders, which can
// shift anti-aliased edges by a level on software rasterizers.
const CHANNEL_TOLERANCE = 2;

interface GlyphAtlasProgram {
  getAtlasManager(): SDFAtlasManager;
  ensureGlyphsReady(texts: string[]): void;
}

function getLabelProgram(sigma: Sigma, kind: LabelKind): GlyphAtlasProgram {
  const { labelProgram, edgeLabelProgram } = sigma["internals"];
  const program = kind === "node" ? labelProgram : edgeLabelProgram;
  if (!program) throw new Error(`no ${kind} label program`);
  return program as unknown as GlyphAtlasProgram;
}

function fillFirstAtlasPage(sigma: Sigma, kind: LabelKind): void {
  const program = getLabelProgram(sigma, kind);
  const atlas = program.getAtlasManager();

  for (let start = FILLER_START; start < FILLER_END; start += FILLER_BATCH) {
    if (atlas.getTextures().length > 1) return;
    let text = "";
    for (let codePoint = start; codePoint < start + FILLER_BATCH; codePoint++) text += String.fromCodePoint(codePoint);
    program.ensureGlyphsReady([text]);
  }

  throw new Error("the glyph atlas did not overflow its first page");
}

function renderLabel(kind: LabelKind, label: string | null, overflowAtlas: boolean): Uint8Array {
  const graph = new Graph();
  graph.addNode("n1", { x: 0, y: 0, size: 10 });
  graph.addNode("n2", { x: 100, y: 0, size: 10 });
  graph.addEdgeWithKey("e1", "n1", "n2", { size: 2 });

  const container = createElement("div", { width: "400px", height: "300px" });
  document.body.append(container);
  const sigma = new Sigma(graph, container, {
    settings: {
      renderLabels: kind === "node",
      renderEdgeLabels: kind === "edge",
      edgeLabelAnchors: "allNodes",
      labelRenderedSizeThreshold: 0,
      itemSizesReference: "screen",
    },
  });

  try {
    if (overflowAtlas) fillFirstAtlasPage(sigma, kind);

    if (label !== null) {
      if (kind === "node") graph.setNodeAttribute("n1", "label", label);
      else graph.setEdgeAttribute("e1", "label", label);
    }
    // Edge labels generate their glyphs while rendering, and only draw them on
    // the next frame.
    sigma.refresh();
    sigma.refresh();

    const labels = kind === "node" ? sigma.getNodeDisplayedLabels() : sigma.getEdgeDisplayedLabels();
    expect(labels.size).toBe(label === null ? 0 : 1);

    const gl = sigma.getWebGLContext();
    const pixels = new Uint8Array(gl.drawingBufferWidth * gl.drawingBufferHeight * 4);
    gl.readPixels(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    expect(gl.getError()).toBe(gl.NO_ERROR);
    return pixels;
  } finally {
    sigma.kill();
    container.remove();
  }
}

function countDifferentPixels(a: Uint8Array, b: Uint8Array): number {
  let count = 0;
  for (let i = 0; i < a.length; i += 4) {
    for (let channel = 0; channel < 4; channel++) {
      if (Math.abs(a[i + channel] - b[i + channel]) > CHANNEL_TOLERANCE) {
        count++;
        break;
      }
    }
  }
  return count;
}

describe("Label glyphs packed beyond the first atlas page", () => {
  test.each(["node", "edge"] as const)("render %s labels like glyphs on the first page", (kind) => {
    const expected = renderLabel(kind, LABEL, false);
    const withoutLabel = renderLabel(kind, null, false);
    expect(countDifferentPixels(expected, withoutLabel), "the label did not render").toBeGreaterThan(0);

    const actual = renderLabel(kind, LABEL, true);
    expect(countDifferentPixels(actual, expected)).toBe(0);
  });
});
