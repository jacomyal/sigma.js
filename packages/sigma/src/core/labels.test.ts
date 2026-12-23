import { describe, expect, test } from "vitest";

import { LabelGrid } from "./labels";

function createGrid(): LabelGrid {
  const grid = new LabelGrid();
  grid.resizeAndClear({ width: 800, height: 400 }, 100);
  return grid;
}

describe("LabelGrid", () => {
  test("it should not wrap cells outside the grid onto cells inside it", () => {
    const grid = createGrid();
    // Outside to the right of row 0: with a flattened index this used to
    // land in the first cell of row 1, competing with "inside".
    grid.add("outside-right", 10, { x: 850, y: 50 });
    grid.add("inside", 5, { x: 50, y: 150 });
    // Outside to the left of row 1: this used to land in the last cell
    // of row 0, competing with "inside-right".
    grid.add("outside-left", 10, { x: -50, y: 150 });
    grid.add("inside-right", 5, { x: 750, y: 50 });
    grid.organize();

    // One label per cell: all four nodes are in distinct cells.
    expect(grid.getLabelsToDisplay(1, 1).sort()).toEqual(["inside", "inside-right", "outside-left", "outside-right"]);
  });

  test("it should return labels outside the grid when the viewport covers them", () => {
    const grid = createGrid();
    grid.add("outside-right", 10, { x: 850, y: 50 });
    grid.add("outside-left", 10, { x: -50, y: 150 });
    grid.add("inside", 5, { x: 50, y: 150 });
    grid.organize();

    const labels = grid.getLabelsToDisplay(1, 1, { x1: -100, y1: 0, x2: 900, y2: 400 });
    expect(labels.sort()).toEqual(["inside", "outside-left", "outside-right"]);
  });

  test("it should still cull labels outside the viewport", () => {
    const grid = createGrid();
    grid.add("outside-right", 10, { x: 850, y: 50 });
    grid.add("inside", 5, { x: 50, y: 150 });
    grid.organize();

    expect(grid.getLabelsToDisplay(1, 1, { x1: 0, y1: 0, x2: 799, y2: 399 })).toEqual(["inside"]);
  });
});
