/**
 * Adds the social preview image of each page: its thumbnail for an example, the project banner otherwise.
 */
import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { getImage } from "astro:assets";

import { EXAMPLE_THUMBNAILS } from "./examples";

const DEFAULT_IMAGE = { src: "/img/og-image.jpg", width: 1200, height: 630 };

export const onRequest = defineRouteMiddleware(async (context) => {
  const { id, head } = context.locals.starlightRoute;
  const thumbnail = id.startsWith("examples/") ? EXAMPLE_THUMBNAILS[id.replace(/^examples\//, "")] : undefined;
  const image = thumbnail
    ? { src: (await getImage({ src: thumbnail, format: "jpg" })).src, width: thumbnail.width, height: thumbnail.height }
    : DEFAULT_IMAGE;

  head.push(
    // Social networks need an absolute URL:
    { tag: "meta", attrs: { property: "og:image", content: new URL(image.src, context.site).href } },
    { tag: "meta", attrs: { property: "og:image:width", content: String(image.width) } },
    { tag: "meta", attrs: { property: "og:image:height", content: String(image.height) } },
  );
});
