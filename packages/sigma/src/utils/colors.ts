import { Vec4 } from "../rendering";
import { pickingPixelCoords } from "./coordinates";

export const HTML_COLORS: Record<string, string> = {
  black: "#000000",
  silver: "#C0C0C0",
  gray: "#808080",
  grey: "#808080",
  white: "#FFFFFF",
  maroon: "#800000",
  red: "#FF0000",
  purple: "#800080",
  fuchsia: "#FF00FF",
  green: "#008000",
  lime: "#00FF00",
  olive: "#808000",
  yellow: "#FFFF00",
  navy: "#000080",
  blue: "#0000FF",
  teal: "#008080",
  aqua: "#00FFFF",
  darkblue: "#00008B",
  mediumblue: "#0000CD",
  darkgreen: "#006400",
  darkcyan: "#008B8B",
  deepskyblue: "#00BFFF",
  darkturquoise: "#00CED1",
  mediumspringgreen: "#00FA9A",
  springgreen: "#00FF7F",
  cyan: "#00FFFF",
  midnightblue: "#191970",
  dodgerblue: "#1E90FF",
  lightseagreen: "#20B2AA",
  forestgreen: "#228B22",
  seagreen: "#2E8B57",
  darkslategray: "#2F4F4F",
  darkslategrey: "#2F4F4F",
  limegreen: "#32CD32",
  mediumseagreen: "#3CB371",
  turquoise: "#40E0D0",
  royalblue: "#4169E1",
  steelblue: "#4682B4",
  darkslateblue: "#483D8B",
  mediumturquoise: "#48D1CC",
  indigo: "#4B0082",
  darkolivegreen: "#556B2F",
  cadetblue: "#5F9EA0",
  cornflowerblue: "#6495ED",
  rebeccapurple: "#663399",
  mediumaquamarine: "#66CDAA",
  dimgray: "#696969",
  dimgrey: "#696969",
  slateblue: "#6A5ACD",
  olivedrab: "#6B8E23",
  slategray: "#708090",
  slategrey: "#708090",
  lightslategray: "#778899",
  lightslategrey: "#778899",
  mediumslateblue: "#7B68EE",
  lawngreen: "#7CFC00",
  chartreuse: "#7FFF00",
  aquamarine: "#7FFFD4",
  skyblue: "#87CEEB",
  lightskyblue: "#87CEFA",
  blueviolet: "#8A2BE2",
  darkred: "#8B0000",
  darkmagenta: "#8B008B",
  saddlebrown: "#8B4513",
  darkseagreen: "#8FBC8F",
  lightgreen: "#90EE90",
  mediumpurple: "#9370DB",
  darkviolet: "#9400D3",
  palegreen: "#98FB98",
  darkorchid: "#9932CC",
  yellowgreen: "#9ACD32",
  sienna: "#A0522D",
  brown: "#A52A2A",
  darkgray: "#A9A9A9",
  darkgrey: "#A9A9A9",
  lightblue: "#ADD8E6",
  greenyellow: "#ADFF2F",
  paleturquoise: "#AFEEEE",
  lightsteelblue: "#B0C4DE",
  powderblue: "#B0E0E6",
  firebrick: "#B22222",
  darkgoldenrod: "#B8860B",
  mediumorchid: "#BA55D3",
  rosybrown: "#BC8F8F",
  darkkhaki: "#BDB76B",
  mediumvioletred: "#C71585",
  indianred: "#CD5C5C",
  peru: "#CD853F",
  chocolate: "#D2691E",
  tan: "#D2B48C",
  lightgray: "#D3D3D3",
  lightgrey: "#D3D3D3",
  thistle: "#D8BFD8",
  orchid: "#DA70D6",
  goldenrod: "#DAA520",
  palevioletred: "#DB7093",
  crimson: "#DC143C",
  gainsboro: "#DCDCDC",
  plum: "#DDA0DD",
  burlywood: "#DEB887",
  lightcyan: "#E0FFFF",
  lavender: "#E6E6FA",
  darksalmon: "#E9967A",
  violet: "#EE82EE",
  palegoldenrod: "#EEE8AA",
  lightcoral: "#F08080",
  khaki: "#F0E68C",
  aliceblue: "#F0F8FF",
  honeydew: "#F0FFF0",
  azure: "#F0FFFF",
  sandybrown: "#F4A460",
  wheat: "#F5DEB3",
  beige: "#F5F5DC",
  whitesmoke: "#F5F5F5",
  mintcream: "#F5FFFA",
  ghostwhite: "#F8F8FF",
  salmon: "#FA8072",
  antiquewhite: "#FAEBD7",
  linen: "#FAF0E6",
  lightgoldenrodyellow: "#FAFAD2",
  oldlace: "#FDF5E6",
  magenta: "#FF00FF",
  deeppink: "#FF1493",
  orangered: "#FF4500",
  tomato: "#FF6347",
  hotpink: "#FF69B4",
  coral: "#FF7F50",
  darkorange: "#FF8C00",
  lightsalmon: "#FFA07A",
  orange: "#FFA500",
  lightpink: "#FFB6C1",
  pink: "#FFC0CB",
  gold: "#FFD700",
  peachpuff: "#FFDAB9",
  navajowhite: "#FFDEAD",
  moccasin: "#FFE4B5",
  bisque: "#FFE4C4",
  mistyrose: "#FFE4E1",
  blanchedalmond: "#FFEBCD",
  papayawhip: "#FFEFD5",
  lavenderblush: "#FFF0F5",
  seashell: "#FFF5EE",
  cornsilk: "#FFF8DC",
  lemonchiffon: "#FFFACD",
  floralwhite: "#FFFAF0",
  snow: "#FFFAFA",
  lightyellow: "#FFFFE0",
  ivory: "#FFFFF0",
};

/**
 * Memoized function returning a float-encoded color from various string
 * formats describing colors.
 */
const INT8 = new Int8Array(4);
const INT32 = new Int32Array(INT8.buffer, 0, 1);
const FLOAT32 = new Float32Array(INT8.buffer, 0, 1);

const RGBA_TEST_REGEX = /^\s*rgba?\s*\(/i;
const HSLA_TEST_REGEX = /^\s*hsla?\s*\(/i;
// A channel or alpha value: a number (e.g. "255", "0.5", ".5") or a percentage (e.g. "100%")
const RGBA_VALUE = String.raw`[+-]?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)%?`;
// Legacy comma-separated notation: rgb(255, 0, 0), rgba(100%, 0%, 0%, 50%)
const RGBA_LEGACY_REGEX = new RegExp(
  String.raw`^\s*rgba?\(\s*(${RGBA_VALUE})\s*,\s*(${RGBA_VALUE})\s*,\s*(${RGBA_VALUE})(?:\s*,\s*(${RGBA_VALUE}))?\s*\)\s*$`,
  "i",
);
// Modern space-separated notation: rgb(255 0 0), rgb(100% 0% 0% / 50%)
const RGBA_MODERN_REGEX = new RegExp(
  String.raw`^\s*rgba?\(\s*(${RGBA_VALUE})\s+(${RGBA_VALUE})\s+(${RGBA_VALUE})(?:\s*/\s*(${RGBA_VALUE}))?\s*\)\s*$`,
  "i",
);

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function parseRGBChannel(value: string): number {
  if (value.endsWith("%")) return Math.round((clamp(parseFloat(value), 0, 100) / 100) * 255);
  return Math.round(clamp(parseFloat(value), 0, 255));
}

// A hue: a number of degrees, or an angle with a deg/grad/rad/turn unit
const HSL_HUE = String.raw`[+-]?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?:deg|grad|rad|turn)?`;
// Saturation and lightness are percentages in both notations
const HSL_PERCENT = String.raw`[+-]?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)%`;
// Legacy comma-separated notation: hsl(120, 100%, 50%), hsla(120, 100%, 50%, 0.5)
const HSLA_LEGACY_REGEX = new RegExp(
  String.raw`^\s*hsla?\(\s*(${HSL_HUE})\s*,\s*(${HSL_PERCENT})\s*,\s*(${HSL_PERCENT})(?:\s*,\s*(${RGBA_VALUE}))?\s*\)\s*$`,
  "i",
);
// Modern space-separated notation: hsl(120 100% 50%), hsl(120deg 100% 50% / 50%)
const HSLA_MODERN_REGEX = new RegExp(
  String.raw`^\s*hsla?\(\s*(${HSL_HUE})\s+(${HSL_PERCENT})\s+(${HSL_PERCENT})(?:\s*/\s*(${RGBA_VALUE}))?\s*\)\s*$`,
  "i",
);

function parseHue(value: string): number {
  const lower = value.toLowerCase();
  const amount = parseFloat(lower);
  let degrees = amount;
  if (lower.endsWith("grad")) degrees = amount * 0.9;
  else if (lower.endsWith("rad")) degrees = (amount * 180) / Math.PI;
  else if (lower.endsWith("turn")) degrees = amount * 360;
  // Wrap into [0, 360)
  return ((degrees % 360) + 360) % 360;
}

function hslToRgb(hue: number, saturation: number, lightness: number): { r: number; g: number; b: number } {
  const s = clamp(saturation, 0, 100) / 100;
  const l = clamp(lightness, 0, 100) / 100;
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const x = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = l - chroma / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hue < 60) [r, g] = [chroma, x];
  else if (hue < 120) [r, g] = [x, chroma];
  else if (hue < 180) [g, b] = [chroma, x];
  else if (hue < 240) [g, b] = [x, chroma];
  else if (hue < 300) [r, b] = [x, chroma];
  else [r, b] = [chroma, x];
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

function parseAlpha(value: string): number {
  if (value.endsWith("%")) return clamp(parseFloat(value), 0, 100) / 100;
  return clamp(parseFloat(value), 0, 1);
}

type RGBAColor = { r: number; g: number; b: number; a: number };

export function parseColor(val: string): RGBAColor {
  val = val.trim();

  let r = 0; // byte
  let g = 0; // byte
  let b = 0; // byte
  let a = 1; // float

  const lowerVal = val.toLowerCase();

  // Handle "transparent" special case
  if (lowerVal === "transparent") {
    return { r: 0, g: 0, b: 0, a: 0 };
  }

  // Handle named CSS colors
  if (lowerVal in HTML_COLORS) {
    return parseColor(HTML_COLORS[lowerVal]);
  }

  // Handling hexadecimal notation
  if (val[0] === "#") {
    if (val.length === 4 || val.length === 5) {
      r = parseInt(val.charAt(1) + val.charAt(1), 16);
      g = parseInt(val.charAt(2) + val.charAt(2), 16);
      b = parseInt(val.charAt(3) + val.charAt(3), 16);
      if (val.length === 5) {
        a = parseInt(val.charAt(4) + val.charAt(4), 16) / 255;
      }
    } else {
      r = parseInt(val.charAt(1) + val.charAt(2), 16);
      g = parseInt(val.charAt(3) + val.charAt(4), 16);
      b = parseInt(val.charAt(5) + val.charAt(6), 16);
    }
    if (val.length === 9) {
      a = parseInt(val.charAt(7) + val.charAt(8), 16) / 255;
    }
  }

  // Handling rgb notation
  else if (RGBA_TEST_REGEX.test(val)) {
    const match = val.match(RGBA_LEGACY_REGEX) || val.match(RGBA_MODERN_REGEX);
    if (match) {
      r = parseRGBChannel(match[1]);
      g = parseRGBChannel(match[2]);
      b = parseRGBChannel(match[3]);

      if (match[4]) a = parseAlpha(match[4]);
    }
  }

  // Handling hsl notation
  else if (HSLA_TEST_REGEX.test(val)) {
    const match = val.match(HSLA_LEGACY_REGEX) || val.match(HSLA_MODERN_REGEX);
    if (match) {
      ({ r, g, b } = hslToRgb(parseHue(match[1]), parseFloat(match[2]), parseFloat(match[3])));

      if (match[4]) a = parseAlpha(match[4]);
    }
  }

  return { r, g, b, a };
}

export function colorToVec4(val: string, premultipliedAlpha = false): Vec4 {
  const { r, g, b, a } = parseColor(val);

  if (premultipliedAlpha) return [(r / 255) * a, (g / 255) * a, (b / 255) * a, a];

  return [r / 255, g / 255, b / 255, a];
}

const FLOAT_COLOR_CACHE: { [key: string]: number } = {};
for (const htmlColor in HTML_COLORS) {
  FLOAT_COLOR_CACHE[htmlColor] = floatColor(HTML_COLORS[htmlColor]);
  // Replicating cache for hex values for free
  FLOAT_COLOR_CACHE[HTML_COLORS[htmlColor]] = FLOAT_COLOR_CACHE[htmlColor];
}

export function rgbaToFloat(r: number, g: number, b: number, a: number, masking?: boolean): number {
  INT32[0] = (a << 24) | (b << 16) | (g << 8) | r;
  if (masking) INT32[0] = INT32[0] & 0xfeffffff;
  return FLOAT32[0];
}
export function floatColor(val: string): number {
  // The html color names are case-insensitive
  val = val.toLowerCase();

  // If the color is already computed, we yield it
  if (typeof FLOAT_COLOR_CACHE[val] !== "undefined") return FLOAT_COLOR_CACHE[val];

  const parsed = parseColor(val);
  const { r, g, b } = parsed;
  let { a } = parsed;
  a = (a * 255) | 0;

  const color = rgbaToFloat(r, g, b, a, true);

  FLOAT_COLOR_CACHE[val] = color;

  return color;
}
export function colorToArray(val: string, masking?: boolean): [number, number, number, number] {
  FLOAT32[0] = floatColor(val);
  let intValue = INT32[0];

  if (masking) {
    intValue = intValue | 0x01000000;
  }

  const r = intValue & 0xff;
  const g = (intValue >> 8) & 0xff;
  const b = (intValue >> 16) & 0xff;
  const a = (intValue >> 24) & 0xff;

  return [r, g, b, a];
}

/**
 * Encode a picking ID into a packed RGBA uint32.
 * The result should be written into the `Uint32Array` view of the attribute
 * buffer. It should never be assigned to a `Float32Array` slot, or JS may
 * canonicalize NaN bit patterns.
 */
export function indexToColor(index: number): number {
  const r = (index >>> 8) & 0xff;
  const g = (index >>> 16) & 0xff;
  const b = (index >>> 24) & 0xff;
  const a = index & 0xff;
  return ((a << 24) | (b << 16) | (g << 8) | r) >>> 0;
}

/**
 * Decode picking framebuffer bytes back to a picking ID. `(0,0,0,0)` -> 0.
 */
export function colorToIndex(r: number, g: number, b: number, a: number): number {
  return ((b << 24) | (g << 16) | (r << 8) | a) >>> 0;
}

export function getPixelColor(
  gl: WebGL2RenderingContext,
  frameBuffer: WebGLBuffer | null,
  x: number,
  y: number,
  pixelRatio: number,
  downSizingRatio: number,
): [number, number, number, number] {
  const [bufferX, bufferY] = pickingPixelCoords(gl, x, y, pixelRatio, downSizingRatio);

  const pixel = new Uint8Array(4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, frameBuffer);
  gl.readPixels(bufferX, bufferY, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);

  const [r, g, b, a] = pixel;
  return [r, g, b, a];
}

/**
 * Converts a color string to a GLSL vec4 string representation.
 * The output can be used directly in GLSL shaders.
 *
 * @param val - Color string (hex, rgb, rgba, or HTML color name)
 * @returns GLSL vec4 string, e.g. "vec4(1.0, 0.0, 0.0, 1.0)" for red
 *
 * @example
 * colorToGLSLString("#ff0000")     // "vec4(1.0, 0.0, 0.0, 1.0)"
 * colorToGLSLString("red")          // "vec4(1.0, 0.0, 0.0, 1.0)"
 * colorToGLSLString("rgb(255, 0, 0)") // "vec4(1.0, 0.0, 0.0, 1.0)"
 * colorToGLSLString("rgba(255, 0, 0, 0.5)") // "vec4(1.0, 0.0, 0.0, 0.5)"
 */
export function colorToGLSLString(val: string): string {
  const { r, g, b, a } = parseColor(val);

  // Convert 0-255 range to 0.0-1.0 and format as GLSL floats
  const rFloat = (r / 255).toFixed(6);
  const gFloat = (g / 255).toFixed(6);
  const bFloat = (b / 255).toFixed(6);
  const aFloat = a.toFixed(6);

  return `vec4(${rFloat}, ${gFloat}, ${bFloat}, ${aFloat})`;
}
