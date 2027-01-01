/**
 * Unit tests for SDFAtlasManager's texture paging, and its handling of texts
 * that need shaping.
 *
 * Glyphs are packed into fixed-size pages, and every finalized page is captured
 * with `getImageData`. The capture width has to reflect what the page actually
 * holds: cropping a page that already carries completed rows discards its
 * glyphs, and since the label programs only ever upload page 0, that shows up
 * as labels rendering with no visible text at all.
 */
import { describe, expect, test, vi } from "vitest";

import { SDFAtlasManager } from "./sdf-atlas";

const FONT = { family: "sans-serif", weight: "normal", style: "normal" };

// Enough distinct characters to fill several rows of a deliberately tiny page.
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function createManager(maxTextureSize: number) {
  return new SDFAtlasManager({ fontSize: 32, maxTextureSize, debounceTimeout: null });
}

describe("SDFAtlasManager", () => {
  test("keeps a page that holds completed rows at full width when overflowing", () => {
    const maxTextureSize = 128;
    const manager = createManager(maxTextureSize);
    const fontKey = manager.registerFont(FONT);

    manager.ensureGlyphs(GLYPHS, fontKey);
    manager.flush();

    const textures = manager.getTextures();

    // The point of the tiny page size: this must actually have overflowed.
    expect(textures.length).toBeGreaterThan(1);
    expect(textures[0].width).toBe(maxTextureSize);
    for (const [index, page] of textures.entries()) {
      expect(page.width, `page ${index} was cropped`).toBeGreaterThan(1);
    }

    manager.destroy();
  });

  test("packs a small glyph set into a single page", () => {
    const manager = createManager(2048);
    const fontKey = manager.registerFont(FONT);

    manager.ensureGlyphs("abc", fontKey);
    manager.flush();

    const textures = manager.getTextures();

    expect(textures).toHaveLength(1);
    expect(textures[0].width).toBeGreaterThan(1);
    expect(manager.getGlyphCount()).toBe(3);

    manager.destroy();
  });

  test("keeps a text that needs shaping in one glyph, and splits other texts by character", () => {
    const manager = createManager(2048);
    const fontKey = manager.registerFont(FONT);

    manager.ensureGlyphs("abc", fontKey);
    manager.ensureGlyphs("سلام", fontKey);
    manager.flush();

    expect(manager.getGlyphCount()).toBe(4);
    expect(manager.getGlyph("a", fontKey)).toBe(manager.getGlyph("a".codePointAt(0)!, fontKey));
    expect(manager.getGlyph("سلام", fontKey)).toBeDefined();
    expect(manager.getGlyph("س", fontKey)).toBeUndefined();

    manager.destroy();
  });

  test("measures a text that needs shaping without adding it to the atlas", () => {
    const manager = createManager(2048);
    const fontKey = manager.registerFont(FONT);

    const measured = manager.measureGlyphs("سلام", fontKey);
    expect(manager.getGlyphCount()).toBe(0);
    expect(measured.width).toBeCloseTo(manager.measureText("سلام", fontKey), 5);

    manager.ensureGlyphs("سلام", fontKey);
    manager.flush();
    const drawn = manager.measureGlyphs("سلام", fontKey);
    expect(drawn.width).toBeCloseTo(measured.width, 5);
    expect(drawn.ascent).toBeCloseTo(measured.ascent, 5);
    expect(drawn.descent).toBeCloseTo(measured.descent, 5);

    manager.destroy();
  });

  test("covers the whole text when the browser measures its right side too short", () => {
    // Like Firefox does for texts that mix directions
    const measureText = CanvasRenderingContext2D.prototype.measureText;
    const spy = vi.spyOn(CanvasRenderingContext2D.prototype, "measureText").mockImplementation(function (
      this: CanvasRenderingContext2D,
      text: string,
    ) {
      const metrics = measureText.call(this, text);
      return {
        width: metrics.width,
        actualBoundingBoxAscent: metrics.actualBoundingBoxAscent,
        actualBoundingBoxDescent: metrics.actualBoundingBoxDescent,
        actualBoundingBoxLeft: metrics.actualBoundingBoxLeft,
        actualBoundingBoxRight: metrics.actualBoundingBoxRight / 2,
      } as TextMetrics;
    });

    try {
      const manager = createManager(2048);
      const fontKey = manager.registerFont(FONT);
      const text = "Node 12 سلام";

      manager.ensureGlyphs(text, fontKey);
      manager.flush();

      const { width, advance } = manager.getGlyph(text, fontKey)!;
      expect(width).toBeGreaterThan(advance * 0.9);

      manager.destroy();
    } finally {
      spy.mockRestore();
    }
  });

  test("fits a long text that needs shaping in a page", () => {
    const maxTextureSize = 256;
    const manager = createManager(maxTextureSize);
    const fontKey = manager.registerFont(FONT);
    const text = "سلام ".repeat(40);

    manager.ensureGlyphs(text, fontKey);
    manager.flush();

    const { advance, atlasX, atlasWidth, atlasScale } = manager.getGlyph(text, fontKey)!;
    expect(advance).toBeGreaterThan(maxTextureSize);
    expect(atlasX + atlasWidth).toBeLessThanOrEqual(maxTextureSize);
    expect(atlasWidth / atlasScale).toBeGreaterThan(advance * 0.9);

    manager.destroy();
  });
});
