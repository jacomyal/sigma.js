import { describe, expect, test } from "vitest";

import { PackableItem, ShelfCursor, packItemsOnPage } from "./shelf-atlas";

function makeCtx(width: number, height: number): CanvasRenderingContext2D {
  return { canvas: { width, height } } as unknown as CanvasRenderingContext2D;
}

function makeItem(
  key: string,
  width: number,
  height: number,
  drawn: Array<{ key: string; x: number; y: number }>,
): PackableItem {
  return {
    key,
    width,
    height,
    draw(_ctx, x, y) {
      drawn.push({ key, x, y });
    },
  };
}

describe("packItemsOnPage", () => {
  test("it should skip an item that fits horizontally on a non-first shelf but overflows canvas height", () => {
    const drawn: Array<{ key: string; x: number; y: number }> = [];
    const ctx = makeCtx(10, 10);
    const cursor: ShelfCursor = { x: 0, y: 0, rowHeight: 0, maxRowWidth: 0 };

    const items = [
      // Row 0 (y=0..6): fills full width
      makeItem("a", 10, 6, drawn),
      // Row 1 (y=6..8): starts second shelf, leaves x=4..10
      makeItem("b", 4, 2, drawn),
      // Fits horizontally on row 1 (4 + 4 <= 10), but overflows vertically (6 + 6 > 10)
      makeItem("tall", 4, 6, drawn),
      // Fits both horizontally (4 + 4 <= 10) and vertically (6 + 4 === 10)
      makeItem("fit", 4, 4, drawn),
    ];

    const result = packItemsOnPage(items, ctx, cursor, 0);

    expect(result.atlas).toEqual({
      a: { x: 0, y: 0, width: 10, height: 6 },
      b: { x: 0, y: 6, width: 4, height: 2 },
      fit: { x: 4, y: 6, width: 4, height: 4 },
    });
    expect(result.cursor).toEqual({ x: 8, y: 6, rowHeight: 4, maxRowWidth: 10 });
    expect(result.remaining.map((item) => item.key)).toEqual(["tall"]);
    expect(drawn).toEqual([
      { key: "a", x: 0, y: 0 },
      { key: "b", x: 0, y: 6 },
      { key: "fit", x: 4, y: 6 },
    ]);
  });

  test("it should enforce default margin when padded height overflows a non-first shelf", () => {
    const drawn: Array<{ key: string; x: number; y: number }> = [];
    const ctx = makeCtx(12, 10);
    const cursor: ShelfCursor = { x: 0, y: 0, rowHeight: 0, maxRowWidth: 0 };

    const items = [
      // Row 0 (y=0..6 with default margin=2): occupies width 10 + 2 = 12, height 4 + 2 = 6
      makeItem("a", 10, 4, drawn),
      // Row 1 (y=6..10): occupies width 4 + 2 = 6, height 2 + 2 = 4
      makeItem("b", 4, 2, drawn),
      // Visible height fits (6 + 4 === 10), but padded footprint overflows (6 + 4 + 2 = 12 > 10)
      makeItem("padded-overflow", 4, 4, drawn),
      // Padded footprint fits exactly (6 + 2 + 2 === 10)
      makeItem("padded-fit", 4, 2, drawn),
    ];

    const result = packItemsOnPage(items, ctx, cursor);

    expect(result.atlas).toEqual({
      a: { x: 0, y: 0, width: 10, height: 4 },
      b: { x: 0, y: 6, width: 4, height: 2 },
      "padded-fit": { x: 6, y: 6, width: 4, height: 2 },
    });
    expect(result.cursor).toEqual({ x: 12, y: 6, rowHeight: 4, maxRowWidth: 12 });
    expect(result.remaining.map((item) => item.key)).toEqual(["padded-overflow"]);
    expect(drawn).toEqual([
      { key: "a", x: 0, y: 0 },
      { key: "b", x: 0, y: 6 },
      { key: "padded-fit", x: 6, y: 6 },
    ]);
  });

  test("it should enforce width, height, and next-shelf boundary limits", () => {
    const drawn: Array<{ key: string; x: number; y: number }> = [];
    const ctx = makeCtx(10, 10);
    const cursor: ShelfCursor = { x: 0, y: 0, rowHeight: 0, maxRowWidth: 0 };

    const items = [
      // Exceeds canvas width
      makeItem("too-wide", 11, 2, drawn),
      // Exceeds canvas height
      makeItem("too-tall", 2, 11, drawn),
      // Exact horizontal fill on row 0 (0 + 6 + 4 === 10)
      makeItem("r0-a", 6, 4, drawn),
      makeItem("r0-b", 4, 4, drawn),
      // Wraps to row 1 (y=4); too tall for remaining height (4 + 7 > 10)
      makeItem("wrap-overflow", 5, 7, drawn),
      // Wraps to row 1 (y=4); exact fit for remaining height (4 + 6 === 10)
      makeItem("wrap-exact", 5, 6, drawn),
    ];

    const result = packItemsOnPage(items, ctx, cursor, 0);

    expect(result.atlas).toEqual({
      "r0-a": { x: 0, y: 0, width: 6, height: 4 },
      "r0-b": { x: 6, y: 0, width: 4, height: 4 },
      "wrap-exact": { x: 0, y: 4, width: 5, height: 6 },
    });
    expect(result.cursor).toEqual({ x: 5, y: 4, rowHeight: 6, maxRowWidth: 10 });
    expect(result.remaining.map((item) => item.key)).toEqual(["too-wide", "too-tall", "wrap-overflow"]);

    // Exact full-canvas boundary (w === canvasW && h === canvasH) fits on an empty page
    const fullResult = packItemsOnPage([makeItem("full", 10, 10, [])], ctx, cursor, 0);
    expect(fullResult.atlas).toEqual({ full: { x: 0, y: 0, width: 10, height: 10 } });
    expect(fullResult.remaining).toEqual([]);

    // Retain unconditional h > canvasH rejection even for a negative cursor.y
    const negResult = packItemsOnPage(
      [makeItem("too-tall-neg-y", 2, 11, [])],
      ctx,
      { x: 0, y: -1, rowHeight: 0, maxRowWidth: 0 },
      0,
    );
    expect(negResult.atlas).toEqual({});
    expect(negResult.remaining.map((item) => item.key)).toEqual(["too-tall-neg-y"]);
  });
});
