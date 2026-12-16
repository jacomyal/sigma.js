/**
 * The interactive examples, with the doc pages about them.
 */
import { getCollection } from "astro:content";

const FILES = import.meta.glob<string>("./examples/**/*.astro", { query: "?raw", import: "default", eager: true });

// Example id -> its source code:
export const EXAMPLE_SOURCES: Record<string, string> = Object.fromEntries(
  Object.entries(FILES).map(([path, source]) => [path.slice("./examples/".length, -".astro".length), source]),
);

export function exampleSourceUrl(id: string) {
  return `https://github.com/jacomyal/sigma.js/blob/main/packages/website/src/examples/${id}.astro`;
}

interface Page {
  url: string;
  title: string;
}

// The example's own page, if it has one, and the guides that embed it:
export async function getExamplePages(id: string): Promise<{ page?: Page; guides: Page[] }> {
  const docs = await getCollection("docs");
  const toPage = ({ id: slug, data }: (typeof docs)[number]) => ({ url: `/${slug}/`, title: data.title });
  const own = docs.find((doc) => doc.id === `examples/${id}`);
  const embed = new RegExp(`<SigmaExample\\s[^>]*id="${id}"`);
  return { page: own && toPage(own), guides: docs.filter(({ body = "" }) => embed.test(body)).map(toPage) };
}
