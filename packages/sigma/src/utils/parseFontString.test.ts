import { parseFontString } from "sigma/utils";
import { describe, expect, test } from "vitest";

describe("parseFontString", () => {
  test("it should return a plain family string as-is", () => {
    expect(parseFontString("Arial")).toEqual({ family: "Arial", weight: "normal", style: "normal" });
    expect(parseFontString("sans-serif")).toEqual({ family: "sans-serif", weight: "normal", style: "normal" });
  });

  test("it should handle comma-separated font family lists", () => {
    expect(parseFontString("Arial, sans-serif")).toEqual({
      family: "Arial, sans-serif",
      weight: "normal",
      style: "normal",
    });
    expect(parseFontString("'Courier New', monospace")).toEqual({
      family: "'Courier New', monospace",
      weight: "normal",
      style: "normal",
    });
  });

  test("it should extract bold weight", () => {
    expect(parseFontString("bold Arial, sans-serif")).toEqual({
      family: "Arial, sans-serif",
      weight: "bold",
      style: "normal",
    });
  });

  test("it should extract italic style", () => {
    expect(parseFontString("italic Georgia, serif")).toEqual({
      family: "Georgia, serif",
      weight: "normal",
      style: "italic",
    });
  });

  test("it should extract both weight and style", () => {
    expect(parseFontString("italic bold Arial")).toEqual({
      family: "Arial",
      weight: "bold",
      style: "italic",
    });
    expect(parseFontString("bold italic Arial")).toEqual({
      family: "Arial",
      weight: "bold",
      style: "italic",
    });
  });

  test("it should handle numeric font weights", () => {
    expect(parseFontString("700 Arial")).toEqual({ family: "Arial", weight: "700", style: "normal" });
    expect(parseFontString("300 Georgia, serif")).toEqual({
      family: "Georgia, serif",
      weight: "300",
      style: "normal",
    });
  });

  test("it should handle numeric font weights outside the three-digit range", () => {
    // CSS numeric weights run from 1 to 1000, variable fonts included:
    expect(parseFontString("50 Arial")).toEqual({ family: "Arial", weight: "50", style: "normal" });
    expect(parseFontString("1000 Arial")).toEqual({ family: "Arial", weight: "1000", style: "normal" });
    expect(parseFontString("450.5 Arial, sans-serif")).toEqual({
      family: "Arial, sans-serif",
      weight: "450.5",
      style: "normal",
    });
    expect(parseFontString("italic 1000 Arial")).toEqual({ family: "Arial", weight: "1000", style: "italic" });
  });

  test("it should not treat out-of-range numbers as font weights", () => {
    expect(parseFontString("0 Arial")).toEqual({ family: "0 Arial", weight: "normal", style: "normal" });
    expect(parseFontString("1001 Arial")).toEqual({ family: "1001 Arial", weight: "normal", style: "normal" });
  });

  test("it should handle 'normal' keyword as a no-op prefix", () => {
    expect(parseFontString("normal Arial")).toEqual({ family: "Arial", weight: "normal", style: "normal" });
    expect(parseFontString("normal normal Arial")).toEqual({ family: "Arial", weight: "normal", style: "normal" });
  });

  test("it should handle oblique style", () => {
    expect(parseFontString("oblique Verdana")).toEqual({ family: "Verdana", weight: "normal", style: "oblique" });
  });

  test("it should handle oblique style with an angle", () => {
    // CSS font-style allows "oblique <angle>", and the angle belongs to the
    // style, not to the family name:
    expect(parseFontString("oblique 10deg Verdana, sans-serif")).toEqual({
      family: "Verdana, sans-serif",
      weight: "normal",
      style: "oblique 10deg",
    });
    expect(parseFontString("oblique -20deg bold Verdana")).toEqual({
      family: "Verdana",
      weight: "bold",
      style: "oblique -20deg",
    });
    expect(parseFontString("bold oblique 0.25turn Verdana")).toEqual({
      family: "Verdana",
      weight: "bold",
      style: "oblique 0.25turn",
    });
  });

  test("it should not treat an out-of-range oblique angle as part of the style", () => {
    // CSS restricts oblique angles to [-90deg, 90deg]:
    expect(parseFontString("oblique 120deg Verdana")).toEqual({
      family: "120deg Verdana",
      weight: "normal",
      style: "oblique",
    });
  });

  test("it should handle bolder and lighter weights", () => {
    expect(parseFontString("bolder Arial")).toEqual({ family: "Arial", weight: "bolder", style: "normal" });
    expect(parseFontString("lighter Arial")).toEqual({ family: "Arial", weight: "lighter", style: "normal" });
  });

  test("it should trim whitespace", () => {
    expect(parseFontString("  bold Arial  ")).toEqual({ family: "Arial", weight: "bold", style: "normal" });
  });

  test("it should fall back to the full string when only keywords are present", () => {
    expect(parseFontString("bold")).toEqual({ family: "bold", weight: "bold", style: "normal" });
  });
});
