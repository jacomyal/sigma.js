/**
 * Publishes the docs for LLMs, following https://llmstxt.org: an "index.md"
 * next to each page, and an "llms.txt" that lists them. Both come from the
 * built pages, so that components (examples, tables...) end up in the Markdown.
 */
import type { AstroIntegration } from "astro";
import { matches, select, selectAll } from "hast-util-select";
import fs from "node:fs/promises";
import rehypeParse from "rehype-parse";
import rehypeRemark from "rehype-remark";
import remarkGfm from "remark-gfm";
import remarkStringify from "remark-stringify";
import { unified } from "unified";

import { DOCS_SIDEBAR } from "./sidebar";

const INTRO = `# sigma.js

> Sigma.js is an open source JavaScript library that renders and explores large graphs (hundreds of thousands of nodes and edges) in the browser, with WebGL. It draws graphs from graphology, its data model. It also draws large 2D point clouds, like projections of text embeddings, as graphs without edges.

Install it with \`npm install sigma graphology\`. These pages cover v4: to port v3 code, read the [migration guide](https://www.sigmajs.org/how-to/technical/migration-v3-v4/index.md). For the full API, read the TypeScript types shipped in the npm packages.

[OuestWare](https://www.ouestware.com/en/), the company that maintains sigma.js, offers [professional support, custom development and consulting](https://www.sigmajs.org/about/professional-services/index.md) around it: write to contact@ouestware.com. To cite sigma.js in a publication, use its [DOI and BibTeX entry](https://www.sigmajs.org/about/cite/index.md).`;

// Page parts that make no sense in Markdown:
const REMOVED = "style, script, link, svg, iframe, button, form, .sl-anchor-link, .example-toolbar, .sr-only, .copy";

type Root = ReturnType<typeof parse>;
type Parent = { children: Root["children"] };

const parse = (html: string) => unified().use(rehypeParse).parse(html);
const toMarkdown = unified().use(rehypeRemark).use(remarkGfm).use(remarkStringify, { bullet: "-" });

function text(node: Root["children"][number]): string {
  if (node.type === "text") return node.value;
  return node.type === "element" ? node.children.map(text).join("") : "";
}

function clean(parent: Parent, site: URL) {
  parent.children = parent.children.filter((node) => !matches(REMOVED, node));
  for (const node of parent.children) {
    if (node.type !== "element") continue;
    // Links must work from outside the website:
    for (const key of ["href", "src"]) {
      const url = node.properties[key];
      if (typeof url === "string" && url.startsWith("/")) node.properties[key] = new URL(url, site).href;
    }
    clean(node, site);
    // Icon links lose their icon above, so they get their label as text:
    const { ariaLabel } = node.properties;
    if (node.tagName === "a" && ariaLabel && !text(node).trim()) {
      node.children = [{ type: "text", value: String(ariaLabel) }];
      delete node.properties.title;
    }
  }
}

// Returns null for pages without docs content, like redirects:
export async function convertPage(html: string, site: URL) {
  const tree = parse(html);
  const content = select("main .sl-markdown-content", tree);
  const heading = select("h1", tree);
  if (!content || !heading) return null;

  clean(content, site);
  for (const pre of selectAll("pre[data-language]", content)) {
    const code = select("code", pre);
    if (!code) continue;
    // The class name rehype-remark reads the language from:
    code.properties.className = [`language-${pre.properties.dataLanguage}`];
    // Highlighted lines are nested elements, and empty ones hold a line break:
    const lines = selectAll(".ec-line", code).map((line) => text(line).replace(/\n$/, ""));
    code.children = [{ type: "text", value: lines.join("\n") }];
  }

  const description = String(select('meta[name="description"]', tree)?.properties.content ?? "");
  const name = text(heading);
  const root = { type: "root" as const, children: content.children as Root["children"] };
  const body = toMarkdown.stringify(await toMarkdown.run(root));
  return { title: name, description, markdown: `# ${name}\n\n${description ? `> ${description}\n\n` : ""}${body}` };
}

interface SidebarItem {
  slug?: string;
  autogenerate?: { directory: string };
  items?: SidebarItem[];
}
async function slugs({ slug, autogenerate, items = [] }: SidebarItem, dir: URL): Promise<string[]> {
  if (slug) return [slug];
  if (autogenerate) {
    const { directory } = autogenerate;
    return (await fs.readdir(new URL(`${directory}/`, dir))).sort().map((name) => `${directory}/${name}`);
  }
  return (await Promise.all(items.map((item) => slugs(item, dir)))).flat();
}

export function llmsTxt(): AstroIntegration {
  let site: URL;
  return {
    name: "llms-txt",
    hooks: {
      "astro:config:done": ({ config }) => {
        site = new URL(config.site!);
      },
      "astro:build:done": async ({ dir }) => {
        const sections = [INTRO];
        for (const group of DOCS_SIDEBAR) {
          const links: string[] = [];
          for (const slug of await slugs(group, dir)) {
            const file = new URL(`${slug}/index.html`, dir);
            const html = await fs.readFile(file, "utf8");
            const page = await convertPage(html, site);
            if (!page) throw new Error(`llms.txt: no content found in /${slug}/`);
            const url = new URL(`${slug}/index.md`, site).href;
            await fs.writeFile(new URL("index.md", file), page.markdown);
            await fs.writeFile(
              file,
              html.replace("</head>", `<link rel="alternate" type="text/markdown" href="${url}"/></head>`),
            );
            links.push(`- [${page.title}](${url})${page.description && `: ${page.description}`}`);
          }
          sections.push(`## ${group.label}`, links.join("\n"));
        }
        await fs.writeFile(new URL("llms.txt", dir), `${sections.join("\n\n")}\n`);
      },
    },
  };
}
