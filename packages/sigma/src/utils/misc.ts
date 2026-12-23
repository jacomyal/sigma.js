import { PlainObject } from "../types";

const FONT_STYLE_KEYWORDS = new Set(["italic", "oblique"]);
const FONT_WEIGHT_KEYWORDS = new Set(["bold", "bolder", "lighter"]);

/**
 * CSS numeric font weights range from 1 to 1000 (variable fonts use values
 * such as 50, 450.5 or 1000), so a token only counts as a weight inside
 * that range: a family starting with a larger number stays a family.
 */
function isNumericFontWeight(token: string): boolean {
  if (!/^\d+(\.\d+)?$/.test(token)) return false;
  const weight = Number(token);
  return weight >= 1 && weight <= 1000;
}

/**
 * CSS font-style allows "oblique <angle>", with the angle restricted to
 * [-90deg, 90deg]. A token only counts as that angle inside that range, so
 * an out-of-range angle stays part of the family, as before.
 */
function isObliqueAngle(token: string): boolean {
  const match = token.match(/^([+-]?(?:\d+(?:\.\d+)?|\.\d+))(deg|grad|rad|turn)$/);
  if (!match) return false;
  const amount = Number(match[1]);
  const degrees =
    match[2] === "grad"
      ? amount * 0.9
      : match[2] === "rad"
        ? (amount * 180) / Math.PI
        : match[2] === "turn"
          ? amount * 360
          : amount;
  return degrees >= -90 && degrees <= 90;
}

/**
 * Parses a CSS-like font string into separate family, weight, and style.
 * Handles strings like "bold Arial, sans-serif" or "italic Georgia, serif".
 * Keywords "normal" are consumed but treated as default.
 */
export function parseFontString(font: string): { family: string; weight: string; style: string } {
  let weight = "normal";
  let style = "normal";

  const trimmed = font.trim();
  // Split only on spaces before the first comma or end of first word-run,
  // to avoid splitting font family lists like "Arial, sans-serif"
  const parts = trimmed.split(/\s+/);

  let familyStart = 0;
  for (let i = 0; i < parts.length; i++) {
    const lower = parts[i].toLowerCase();
    if (FONT_STYLE_KEYWORDS.has(lower)) {
      style = lower;
      familyStart = i + 1;
      // "oblique <angle>": the angle belongs to the style, not the family:
      if (lower === "oblique" && i + 1 < parts.length && isObliqueAngle(parts[i + 1].toLowerCase())) {
        style = `oblique ${parts[i + 1].toLowerCase()}`;
        familyStart = i + 2;
        i++;
      }
    } else if (FONT_WEIGHT_KEYWORDS.has(lower) || isNumericFontWeight(lower)) {
      weight = lower;
      familyStart = i + 1;
    } else if (lower === "normal") {
      familyStart = i + 1;
    } else {
      break;
    }
  }

  const family = parts.slice(familyStart).join(" ");
  return { family: family || trimmed, weight, style };
}

/**
 * Function used to create DOM elements easily.
 */
export function createElement<T extends HTMLElement>(
  tag: string,
  style?: Partial<CSSStyleDeclaration>,
  attributes?: PlainObject<string>,
): T {
  const element: T = document.createElement(tag) as T;

  if (style) {
    for (const k in style) {
      element.style[k] = style[k] as string;
    }
  }

  if (attributes) {
    for (const k in attributes) {
      element.setAttribute(k, attributes[k]);
    }
  }

  return element;
}

/**
 * Function returning the browser's pixel ratio.
 */
export function getPixelRatio(): number {
  if (typeof window.devicePixelRatio !== "undefined") return window.devicePixelRatio;

  return 1;
}
