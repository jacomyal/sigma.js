/**
 * Sigma.js Glyph Atlas Texture
 * ============================
 *
 * GPU side of the SDF glyph atlas shared by node and edge label programs.
 * Every atlas page becomes one layer of a 2D texture array, and each glyph
 * samples the layer of the page it was packed on.
 *
 * @module
 */

/**
 * Creates the texture array holding the glyph atlas pages.
 */
export function createGlyphAtlasTexture(gl: WebGL2RenderingContext): WebGLTexture | null {
  const texture = gl.createTexture();
  if (!texture) return null;

  gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, null);

  return texture;
}

/**
 * Returns the size of one layer of the glyph atlas texture: pages are captured
 * at the size they actually use, so layers are sized to fit the largest one.
 */
export function getGlyphAtlasLayerSize(pages: ImageData[]): [number, number] {
  let width = 1;
  let height = 1;
  for (const page of pages) {
    width = Math.max(width, page.width);
    height = Math.max(height, page.height);
  }
  return [width, height];
}

/**
 * Uploads every glyph atlas page to its own layer of the texture array.
 */
export function uploadGlyphAtlasPages(gl: WebGL2RenderingContext, texture: WebGLTexture, pages: ImageData[]): void {
  const [width, height] = getGlyphAtlasLayerSize(pages);

  gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
  gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA, width, height, pages.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  pages.forEach((page, layer) => {
    gl.texSubImage3D(
      gl.TEXTURE_2D_ARRAY,
      0,
      0,
      0,
      layer,
      page.width,
      page.height,
      1,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      page.data,
    );
  });
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, null);
}
