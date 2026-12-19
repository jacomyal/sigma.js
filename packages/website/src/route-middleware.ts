/**
 * Adds the social preview image of each example page.
 */
import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { getImage } from "astro:assets";

import { EXAMPLE_THUMBNAILS } from "./examples";

export const onRequest = defineRouteMiddleware(async (context) => {
  const { id, head } = context.locals.starlightRoute;
  const thumbnail = EXAMPLE_THUMBNAILS[id.replace(/^examples\//, "")];
  if (!id.startsWith("examples/") || !thumbnail) return;

  const image = await getImage({ src: thumbnail, format: "jpg" });
  head.push(
    // Social networks need an absolute URL:
    { tag: "meta", attrs: { property: "og:image", content: new URL(image.src, context.site).href } },
    { tag: "meta", attrs: { property: "og:image:width", content: String(thumbnail.width) } },
    { tag: "meta", attrs: { property: "og:image:height", content: String(thumbnail.height) } },
  );
});
