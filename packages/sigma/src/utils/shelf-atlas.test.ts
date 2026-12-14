import { describe, expect, test } from "vitest";

import { PackableItem, ShelfCursor, packItemsOnPage } from "./shelf-atlas";

type ItemSize = [key: string, width: number, height: number];

// Packs items on an empty page, and checks they are drawn where the atlas says
function pack(items: ItemSize[], canvasW: number, canvasH: number, margin: number) {
  const drawn: { key: string; x: number; y: number }[] = [];
  const ctx = { canvas: { width: canvasW, height: canvasH } } as unknown as CanvasRenderingContext2D;
  const cursor: ShelfCursor = { x: 0, y: 0, rowHeight: 0, maxRowWidth: 0 };
  const packable = items.map(([key, width, height]): PackableItem => ({
    key,
    width,
    height,
    draw: (_ctx, x, y) => drawn.push({ key, x, y }),
  }));

  const result = packItemsOnPage(packable, ctx, cursor, margin);

  expect(drawn).toEqual(Object.entries(result.atlas).map(([key, { x, y }]) => ({ key, x, y })));
  return { ...result, remaining: result.remaining.map((item) => item.key) };
}

describe("packItemsOnPage", () => {
  test("skips an item that overflows the bottom of the current shelf", () => {
    const result = pack(
      [
        // Fills row 0 (y=0..6)
        ["a", 10, 6],
        // Starts row 1 (y=6..8)
        ["b", 4, 2],
        // Fits horizontally on row 1, but overflows vertically (6 + 6 > 10)
        ["tall", 4, 6],
        // Fits on row 1 (6 + 4 === 10)
        ["fit", 4, 4],
      ],
      10,
      10,
      0,
    );

    expect(result.atlas).toEqual({
      a: { x: 0, y: 0, width: 10, height: 6 },
      b: { x: 0, y: 6, width: 4, height: 2 },
      fit: { x: 4, y: 6, width: 4, height: 4 },
    });
    expect(result.remaining).toEqual(["tall"]);
    expect(result.cursor).toEqual({ x: 8, y: 6, rowHeight: 4, maxRowWidth: 10 });
  });

  test("counts the margin in the item height", () => {
    const result = pack(
      [
        // Fills row 0 (y=0..6 with margin)
        ["a", 10, 4],
        // Starts row 1 (y=6..10 with margin)
        ["b", 4, 2],
        // Fits without margin (6 + 4 === 10), but not with it (6 + 4 + 2 > 10)
        ["overflow", 4, 4],
        // Fits with margin (6 + 2 + 2 === 10)
        ["fit", 4, 2],
      ],
      12,
      10,
      2,
    );

    expect(result.atlas).toEqual({
      a: { x: 0, y: 0, width: 10, height: 4 },
      b: { x: 0, y: 6, width: 4, height: 2 },
      fit: { x: 6, y: 6, width: 4, height: 2 },
    });
    expect(result.remaining).toEqual(["overflow"]);
    expect(result.cursor).toEqual({ x: 12, y: 6, rowHeight: 4, maxRowWidth: 12 });
  });

  test("skips an item that overflows the bottom after wrapping to a new shelf", () => {
    const result = pack(
      [
        // Fill row 0 exactly (6 + 4 === 10)
        ["a", 6, 4],
        ["b", 4, 4],
        // Wraps to row 1 (y=4), but overflows vertically (4 + 7 > 10)
        ["overflow", 5, 7],
        // Wraps to row 1 (y=4), and fits exactly (4 + 6 === 10)
        ["fit", 5, 6],
      ],
      10,
      10,
      0,
    );

    expect(result.atlas).toEqual({
      a: { x: 0, y: 0, width: 6, height: 4 },
      b: { x: 6, y: 0, width: 4, height: 4 },
      fit: { x: 0, y: 4, width: 5, height: 6 },
    });
    expect(result.remaining).toEqual(["overflow"]);
    expect(result.cursor).toEqual({ x: 5, y: 4, rowHeight: 6, maxRowWidth: 10 });
  });

  test("skips items larger than the canvas", () => {
    const result = pack(
      [
        ["too-wide", 11, 2],
        ["too-tall", 2, 11],
      ],
      10,
      10,
      0,
    );

    expect(result.atlas).toEqual({});
    expect(result.remaining).toEqual(["too-wide", "too-tall"]);
  });

  test("accepts an item as large as the canvas", () => {
    const result = pack([["full", 10, 10]], 10, 10, 0);

    expect(result.atlas).toEqual({ full: { x: 0, y: 0, width: 10, height: 10 } });
    expect(result.remaining).toEqual([]);
  });
});
