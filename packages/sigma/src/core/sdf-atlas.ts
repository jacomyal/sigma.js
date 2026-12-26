/**
 * Sigma.js SDF Atlas Manager
 * ===========================
 *
 * Manages SDF (Signed Distance Field) glyph generation and atlas packing
 * for WebGL text rendering. Supports multiple fonts in the same atlas.
 *
 * The SDF generation is based on the Felzenszwalb & Huttenlocher EDT algorithm
 * (https://cs.brown.edu/~pff/papers/dt-final.pdf), previously provided by
 * @mapbox/tiny-sdf. We inline it here to fix glyph clipping bugs (see
 * https://github.com/mapbox/tiny-sdf/issues/34).
 *
 * @module
 */
import { EventEmitter } from "events";

/**
 * Metrics for a single glyph in the atlas.
 */
export interface GlyphMetrics {
  /** Character code (Unicode code point, the first one for shaped text) */
  charCode: number;
  /** Glyph width in pixels (at base font size) */
  width: number;
  /** Glyph height in pixels (at base font size) */
  height: number;
  /** Horizontal bearing (offset from origin to atlas region left edge, includes SDF buffer) */
  bearingX: number;
  /** Vertical bearing (offset from baseline to atlas region top edge, includes SDF buffer) */
  bearingY: number;
  /** Horizontal advance (distance to next character origin) */
  advance: number;
  /** X position in atlas texture (pixels) */
  atlasX: number;
  /** Y position in atlas texture (pixels) */
  atlasY: number;
  /** Width in atlas texture (pixels, includes SDF buffer) */
  atlasWidth: number;
  /** Height in atlas texture (pixels, includes SDF buffer) */
  atlasHeight: number;
  /** Index of the atlas texture (for multiple texture support) */
  atlasIndex: number;
  /** Atlas pixels per pixel at base font size: 1 for characters, less for shaped text */
  atlasScale: number;
}

/**
 * Font identifier string, e.g., "Arial-normal-normal" or "Roboto-bold-italic"
 */
export type FontKey = string;

/**
 * Describes a font for SDF generation.
 */
export interface FontDescriptor {
  /** Font family name, e.g., "Arial", "Roboto" */
  family: string;
  /** Font weight, e.g., "normal", "bold", "600" */
  weight: string;
  /** Font style, e.g., "normal", "italic" */
  style: string;
}

/**
 * Options for the SDF atlas manager.
 */
export interface SDFAtlasOptions {
  /** Base font size for SDF generation (default: 24) */
  fontSize: number;
  /** SDF buffer size in pixels (default: 3) */
  buffer: number;
  /** Radius for SDF calculation (default: 8) */
  radius: number;
  /** Cutoff for SDF values (default: 0.25) */
  cutoff: number;
  /** Maximum texture size in pixels (default: 2048) */
  maxTextureSize: number;
  /** Debounce timeout for texture generation in ms (default: 100) */
  debounceTimeout: number | null;
}

/**
 * Default options for SDFAtlasManager.
 */
export const DEFAULT_SDF_ATLAS_OPTIONS: SDFAtlasOptions = {
  fontSize: 64,
  buffer: 8,
  radius: 24,
  cutoff: 0.25,
  maxTextureSize: 2048,
  debounceTimeout: 100,
};

/**
 * Margin between glyphs in the atlas to prevent texture filtering bleeding.
 * Must be at least 2 to avoid LINEAR filtering sampling from adjacent glyphs.
 */
const GLYPH_MARGIN = 2;

/**
 * Font size of shaped text in the atlas. Each shaped text takes its own room
 * there, so it is drawn smaller than characters, which all labels share.
 */
const SHAPED_TEXT_FONT_SIZE = 32;

/**
 * Matches text that cannot be drawn one character at a time. It is built from
 * strings, as Babel expands Unicode properties to long lists in regex literals.
 */
const SHAPED_TEXT_REGEX = new RegExp(
  "[" +
    // Combining marks
    String.raw`\p{M}` +
    // Emoji sequences: flags, skin tones, and emojis joined together
    String.raw`\p{RI}\p{EMod}\u200d` +
    // Thai and Lao vowels that lean on the previous letter
    String.raw`\u0e33\u0eb3` +
    // Hangul jamo, and Mongolian
    String.raw`\u1100-\u11ff\u1807-\u18aa` +
    // Right-to-left scripts
    String.raw`\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc\u{10800}-\u{10fff}\u{1e800}-\u{1efff}` +
    "]",
  "u",
);

const INF = 1e20;

/**
 * Checks if a text must be drawn as a whole, for the browser to join, reorder
 * and combine its characters.
 */
export function needsShaping(text: string): boolean {
  return SHAPED_TEXT_REGEX.test(text);
}

/**
 * Splits a text into what the atlas stores as one glyph each: its characters,
 * or the whole text when it needs shaping.
 */
export function splitGlyphs(text: string): Iterable<string> {
  return needsShaping(text) ? [text] : text;
}

// ============================================================================
// SDF glyph generation
// ============================================================================

/**
 * Result of generating an SDF glyph.
 */
interface SDFGlyph {
  data: Uint8ClampedArray;
  width: number;
  height: number;
  glyphWidth: number;
  glyphHeight: number;
  glyphTop: number;
  glyphLeft: number;
  glyphAdvance: number;
}

/**
 * Per-font state for SDF generation: a canvas context configured for this
 * font, plus reusable scratch arrays for the EDT.
 */
interface SDFGeneratorState {
  ctx: CanvasRenderingContext2D;
  canvasWidth: number;
  canvasHeight: number;
  scale: number;
  gridOuter: Float64Array;
  gridInner: Float64Array;
  f: Float64Array;
  z: Float64Array;
  v: Uint16Array;
}

function createSDFGenerator(
  font: FontDescriptor,
  fontSize: number,
  canvasWidth: number,
  canvasHeight = canvasWidth,
  scale = 1,
): SDFGeneratorState {
  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D;
  ctx.scale(scale, scale);
  ctx.font = `${font.style} ${font.weight} ${fontSize}px ${font.family}`;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.fillStyle = "black";

  const maxSide = Math.max(canvasWidth, canvasHeight);
  return {
    ctx,
    canvasWidth,
    canvasHeight,
    scale,
    gridOuter: new Float64Array(canvasWidth * canvasHeight),
    gridInner: new Float64Array(canvasWidth * canvasHeight),
    f: new Float64Array(maxSide),
    z: new Float64Array(maxSide + 1),
    v: new Uint16Array(maxSide),
  };
}

/**
 * Measures a glyph, in pixels at base font size.
 */
function measureGlyph(ctx: CanvasRenderingContext2D, text: string) {
  const metrics = ctx.measureText(text);
  const glyphTop = Math.ceil(metrics.actualBoundingBoxAscent);
  // actualBoundingBoxLeft is positive when the glyph extends LEFT of origin
  const glyphLeft = Math.ceil(metrics.actualBoundingBoxLeft);
  // Firefox gives a right side that is too short for text that mixes directions
  const right = needsShaping(text)
    ? Math.max(metrics.actualBoundingBoxRight, metrics.width)
    : metrics.actualBoundingBoxRight;

  return {
    glyphTop,
    glyphLeft,
    glyphWidth: Math.max(0, glyphLeft + Math.ceil(right)),
    glyphHeight: glyphTop + Math.ceil(metrics.actualBoundingBoxDescent),
    glyphAdvance: metrics.width,
  };
}

function generateSDFGlyph(
  gen: SDFGeneratorState,
  char: string,
  buffer: number,
  radius: number,
  cutoff: number,
): SDFGlyph {
  const { ctx, canvasWidth, canvasHeight, scale } = gen;

  const metrics = measureGlyph(ctx, char);
  const { glyphTop, glyphLeft, glyphAdvance } = metrics;
  const glyphWidth = Math.min(canvasWidth / scale - buffer, metrics.glyphWidth);
  const glyphHeight = Math.min(canvasHeight / scale - buffer, metrics.glyphHeight);

  const width = Math.ceil((glyphWidth + 2 * buffer) * scale);
  const height = Math.ceil((glyphHeight + 2 * buffer) * scale);

  // Area of the canvas that holds the glyph, without the SDF buffer
  const inset = Math.floor(buffer * scale);
  const innerWidth = width - 2 * inset;
  const innerHeight = height - 2 * inset;

  const len = Math.max(width * height, 0);
  const data = new Uint8ClampedArray(len);
  const glyph: SDFGlyph = { data, width, height, glyphWidth, glyphHeight, glyphTop, glyphLeft, glyphAdvance };
  if (glyphWidth === 0 || glyphHeight === 0) return glyph;

  const { gridInner, gridOuter } = gen;

  // Draw glyph at (buffer + glyphLeft) so the full extent is captured
  // starting from x=buffer in the image data
  ctx.clearRect(buffer, buffer, glyphWidth, glyphHeight);
  ctx.fillText(char, buffer + glyphLeft, buffer + glyphTop);
  const imgData = ctx.getImageData(inset, inset, innerWidth, innerHeight);

  // Initialize grids
  gridOuter.fill(INF, 0, len);
  gridInner.fill(0, 0, len);

  for (let y = 0; y < innerHeight; y++) {
    for (let x = 0; x < innerWidth; x++) {
      const a = imgData.data[4 * (y * innerWidth + x) + 3] / 255;
      if (a === 0) continue;

      const j = (y + inset) * width + x + inset;

      if (a === 1) {
        gridOuter[j] = 0;
        gridInner[j] = INF;
      } else {
        const d = 0.5 - a;
        gridOuter[j] = d > 0 ? d * d : 0;
        gridInner[j] = d < 0 ? d * d : 0;
      }
    }
  }

  edt(gridOuter, 0, 0, width, height, width, gen.f, gen.v, gen.z);
  edt(gridInner, inset, inset, innerWidth, innerHeight, width, gen.f, gen.v, gen.z);

  for (let i = 0; i < len; i++) {
    const d = Math.sqrt(gridOuter[i]) - Math.sqrt(gridInner[i]);
    data[i] = Math.round(255 - 255 * (d / (radius * scale) + cutoff));
  }

  return glyph;
}

// 2D Euclidean squared distance transform (Felzenszwalb & Huttenlocher)
function edt(
  data: Float64Array,
  x0: number,
  y0: number,
  width: number,
  height: number,
  gridSize: number,
  f: Float64Array,
  v: Uint16Array | Float64Array,
  z: Float64Array,
): void {
  for (let x = x0; x < x0 + width; x++) edt1d(data, y0 * gridSize + x, gridSize, height, f, v, z);
  for (let y = y0; y < y0 + height; y++) edt1d(data, y * gridSize + x0, 1, width, f, v, z);
}

// 1D squared distance transform
function edt1d(
  grid: Float64Array,
  offset: number,
  stride: number,
  length: number,
  f: Float64Array,
  v: Uint16Array | Float64Array,
  z: Float64Array,
): void {
  v[0] = 0;
  z[0] = -INF;
  z[1] = INF;
  f[0] = grid[offset];

  for (let q = 1, k = 0, s = 0; q < length; q++) {
    f[q] = grid[offset + q * stride];
    const q2 = q * q;
    do {
      const r = v[k];
      s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
    } while (s <= z[k] && --k > -1);

    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = INF;
  }

  for (let q = 0, k = 0; q < length; q++) {
    while (z[k + 1] < q) k++;
    const r = v[k];
    const qr = q - r;
    grid[offset + q * stride] = f[r] + qr * qr;
  }
}

// ============================================================================
// Atlas manager
// ============================================================================

/**
 * Internal state for a registered font.
 */
interface FontState {
  descriptor: FontDescriptor;
  generator: SDFGeneratorState;
  /** Glyphs by character, or by text when it needs shaping */
  glyphs: Map<string, GlyphMetrics>;
}

/**
 * Cursor for tracking position when packing glyphs into atlas.
 */
interface AtlasCursor {
  x: number;
  y: number;
  rowHeight: number;
  atlasIndex: number;
}

/**
 * Manages SDF glyph generation and atlas packing for WebGL text rendering.
 */
export class SDFAtlasManager extends EventEmitter {
  /** Event emitted when atlas textures are updated */
  static ATLAS_UPDATED_EVENT = "atlasUpdated";

  private options: SDFAtlasOptions;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private measureCanvas: HTMLCanvasElement;
  private measureCtx: CanvasRenderingContext2D;

  private fonts: Map<FontKey, FontState> = new Map();
  private textures: ImageData[] = [];
  private cursor: AtlasCursor = { x: 0, y: 0, rowHeight: 0, atlasIndex: 0 };
  private pendingGlyphs: Array<{ fontKey: FontKey; char: string }> = [];
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(options: Partial<SDFAtlasOptions> = {}) {
    super();
    this.options = { ...DEFAULT_SDF_ATLAS_OPTIONS, ...options };

    // Create canvas for atlas texture generation
    this.canvas = document.createElement("canvas");
    this.canvas.width = this.options.maxTextureSize;
    this.canvas.height = this.options.maxTextureSize;
    this.ctx = this.canvas.getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D;

    // Create canvas for text measurement
    this.measureCanvas = document.createElement("canvas");
    this.measureCtx = this.measureCanvas.getContext("2d") as CanvasRenderingContext2D;

    // Initialize with empty first texture
    this.textures.push(this.ctx.getImageData(0, 0, 1, 1));
  }

  /**
   * Creates a unique font key from a font descriptor.
   */
  getFontKey(font: FontDescriptor): FontKey {
    return `${font.family}-${font.weight}-${font.style}`;
  }

  /**
   * Registers a font for SDF generation.
   */
  registerFont(font: FontDescriptor): FontKey {
    const key = this.getFontKey(font);

    if (this.fonts.has(key)) {
      return key;
    }

    const { fontSize, buffer } = this.options;
    const generator = createSDFGenerator(font, fontSize, fontSize + buffer * 4);

    this.fonts.set(key, {
      descriptor: font,
      generator,
      glyphs: new Map(),
    });

    return key;
  }

  /**
   * Ensures all characters in a string have glyphs in the atlas.
   */
  ensureGlyphs(text: string, fontKey: FontKey): void {
    const fontState = this.fonts.get(fontKey);
    if (!fontState) {
      throw new Error(`Font "${fontKey}" is not registered. Call registerFont() first.`);
    }

    let hasNewGlyphs = false;

    for (const char of splitGlyphs(text)) {
      if (!fontState.glyphs.has(char)) {
        this.pendingGlyphs.push({ fontKey, char });
        hasNewGlyphs = true;
      }
    }

    if (hasNewGlyphs) {
      this.scheduleTextureGeneration();
    }
  }

  /**
   * Measures the width of a text string.
   */
  measureText(text: string, fontKey: FontKey): number {
    const fontState = this.fonts.get(fontKey);
    if (!fontState) {
      throw new Error(`Font "${fontKey}" is not registered.`);
    }

    const { family, weight, style } = fontState.descriptor;
    this.measureCtx.font = `${style} ${weight} ${this.options.fontSize}px ${family}`;

    return this.measureCtx.measureText(text).width;
  }

  /**
   * Measures a text the way labels are laid out, in pixels at base font size.
   * Missing characters are added to the atlas. Shaped text is not, as it can be
   * measured long before it gets displayed, if ever.
   */
  measureGlyphs(text: string, fontKey: FontKey): { width: number; ascent: number; descent: number } {
    const fontState = this.fonts.get(fontKey);
    if (!fontState) {
      throw new Error(`Font "${fontKey}" is not registered.`);
    }

    if (needsShaping(text) && !fontState.glyphs.has(text)) {
      const { buffer } = this.options;
      const { glyphAdvance, glyphTop, glyphHeight } = measureGlyph(fontState.generator.ctx, text);
      return { width: glyphAdvance, ascent: glyphTop + buffer, descent: glyphHeight - glyphTop + buffer };
    }

    this.ensureGlyphs(text, fontKey);
    if (this.hasPendingGlyphs()) this.flush();

    let width = 0;
    let ascent = 0;
    let descent = 0;
    for (const char of splitGlyphs(text)) {
      const glyph = fontState.glyphs.get(char);
      if (!glyph) continue;
      width += glyph.advance;
      ascent = Math.max(ascent, glyph.bearingY);
      descent = Math.max(descent, glyph.atlasHeight / glyph.atlasScale - glyph.bearingY);
    }
    return { width, ascent, descent };
  }

  /**
   * Gets glyph metrics for a character (or its code point), or for a whole text
   * when it needs shaping.
   */
  getGlyph(char: string | number, fontKey: FontKey): GlyphMetrics | undefined {
    const fontState = this.fonts.get(fontKey);
    if (!fontState) return undefined;
    return fontState.glyphs.get(typeof char === "number" ? String.fromCodePoint(char) : char);
  }

  /**
   * Gets all atlas textures.
   */
  getTextures(): ImageData[] {
    return this.textures;
  }

  /**
   * Gets the number of registered fonts.
   */
  getFontCount(): number {
    return this.fonts.size;
  }

  /**
   * Gets the total number of glyphs in the atlas.
   */
  getGlyphCount(): number {
    let count = 0;
    for (const fontState of this.fonts.values()) {
      count += fontState.glyphs.size;
    }
    return count;
  }

  /**
   * Checks if there are pending glyphs to be rendered.
   */
  hasPendingGlyphs(): boolean {
    return this.pendingGlyphs.length > 0;
  }

  /**
   * Forces immediate texture generation (bypasses debounce).
   */
  flush(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.generateTextures();
  }

  /**
   * Destroys the atlas manager and releases resources.
   */
  destroy(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
    this.fonts.clear();
    this.textures = [];
    this.pendingGlyphs = [];
    this.removeAllListeners();
  }

  /**
   * Schedules texture generation with debouncing.
   */
  private scheduleTextureGeneration(): void {
    if (this.debounceTimer !== null) return;

    if (this.options.debounceTimeout === null) {
      this.generateTextures();
    } else {
      this.debounceTimer = setTimeout(() => {
        this.debounceTimer = null;
        this.generateTextures();
      }, this.options.debounceTimeout);
    }
  }

  /**
   * Generates textures for all pending glyphs.
   */
  private generateTextures(): void {
    if (this.pendingGlyphs.length === 0) return;

    const { maxTextureSize, buffer, radius, cutoff } = this.options;

    for (const { fontKey, char } of this.pendingGlyphs) {
      const fontState = this.fonts.get(fontKey);
      if (!fontState || fontState.glyphs.has(char)) continue;

      const generator = needsShaping(char) ? this.createShapedTextGenerator(char, fontState) : fontState.generator;
      const { scale } = generator;
      const glyph = generateSDFGlyph(generator, char, buffer, radius, cutoff);

      const glyphWidth = glyph.width;
      const glyphHeight = glyph.height;

      // Check if glyph fits in current row
      if (this.cursor.x + glyphWidth + GLYPH_MARGIN > maxTextureSize) {
        this.cursor.x = 0;
        this.cursor.y += this.cursor.rowHeight + GLYPH_MARGIN;
        this.cursor.rowHeight = 0;
      }

      // Check if we need a new texture
      if (this.cursor.y + glyphHeight + GLYPH_MARGIN > maxTextureSize) {
        this.finalizeCurrentTexture();
        this.cursor = { x: 0, y: 0, rowHeight: 0, atlasIndex: this.cursor.atlasIndex + 1 };
        this.ctx.clearRect(0, 0, maxTextureSize, maxTextureSize);
      }

      // Convert single-channel SDF data to RGBA for the atlas texture
      const sdfData = glyph.data;
      const rgbaData = new Uint8ClampedArray(glyphWidth * glyphHeight * 4);
      for (let i = 0; i < sdfData.length; i++) {
        const rgbaIndex = i * 4;
        rgbaData[rgbaIndex] = 255;
        rgbaData[rgbaIndex + 1] = 255;
        rgbaData[rgbaIndex + 2] = 255;
        rgbaData[rgbaIndex + 3] = sdfData[i];
      }
      const imageData = new ImageData(rgbaData, glyphWidth, glyphHeight);
      this.ctx.putImageData(imageData, this.cursor.x, this.cursor.y);

      // bearingX/bearingY point to the atlas region's top-left corner relative
      // to the character origin. The atlas region includes the SDF buffer, so
      // the bearing already accounts for it.
      const metrics: GlyphMetrics = {
        charCode: char.codePointAt(0)!,
        width: glyph.glyphWidth,
        height: glyph.glyphHeight,
        bearingX: -glyph.glyphLeft - buffer,
        bearingY: glyph.glyphTop + buffer,
        advance: glyph.glyphAdvance,
        atlasX: this.cursor.x,
        atlasY: this.cursor.y,
        atlasWidth: (glyph.glyphWidth + 2 * buffer) * scale,
        atlasHeight: (glyph.glyphHeight + 2 * buffer) * scale,
        atlasIndex: this.cursor.atlasIndex,
        atlasScale: scale,
      };

      fontState.glyphs.set(char, metrics);

      this.cursor.x += glyphWidth + GLYPH_MARGIN;
      this.cursor.rowHeight = Math.max(this.cursor.rowHeight, glyphHeight);
    }

    this.finalizeCurrentTexture();

    this.pendingGlyphs = [];

    this.emit(SDFAtlasManager.ATLAS_UPDATED_EVENT, {
      textures: this.textures,
      glyphCount: this.getGlyphCount(),
    });
  }

  /**
   * Creates a generator with a canvas that fits a shaped text. A text too long
   * for an atlas page is drawn smaller.
   */
  private createShapedTextGenerator(text: string, { descriptor, generator }: FontState): SDFGeneratorState {
    const { fontSize, buffer, maxTextureSize } = this.options;
    const { glyphWidth, glyphHeight } = measureGlyph(generator.ctx, text);
    const width = glyphWidth + 2 * buffer;
    const height = glyphHeight + 2 * buffer;
    const scale = Math.min(1, SHAPED_TEXT_FONT_SIZE / fontSize, (maxTextureSize - GLYPH_MARGIN) / width);

    return createSDFGenerator(descriptor, fontSize, Math.ceil(width * scale), Math.ceil(height * scale), scale);
  }

  /**
   * Finalizes the current texture by capturing it as ImageData.
   */
  private finalizeCurrentTexture(): void {
    const { maxTextureSize } = this.options;

    // A page that already holds a completed row spans the full width, even when the
    // cursor sits at x = 0: overflow finalizes right after the row wrap reset x and
    // rowHeight, and reading cursor.x alone would then crop the page down to 1px.
    const hasCompletedRow = this.cursor.y > 0 || this.cursor.rowHeight > 0;
    const effectiveWidth = Math.min(maxTextureSize, Math.max(this.cursor.x, hasCompletedRow ? maxTextureSize : 1));
    const effectiveHeight = Math.min(maxTextureSize, this.cursor.y + this.cursor.rowHeight + GLYPH_MARGIN);

    const textureData = this.ctx.getImageData(0, 0, effectiveWidth, effectiveHeight);

    if (this.cursor.atlasIndex >= this.textures.length) {
      this.textures.push(textureData);
    } else {
      this.textures[this.cursor.atlasIndex] = textureData;
    }
  }
}
