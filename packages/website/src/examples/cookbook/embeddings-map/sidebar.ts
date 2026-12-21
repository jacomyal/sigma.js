// The sidebar only handles the DOM, and reports user actions with callbacks.
import uFuzzy from "@leeoniya/ufuzzy";
import ICON_CARET from "@phosphor-icons/core/assets/regular/caret-right.svg?raw";

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const swatch = (color: string) => `<span class="swatch" style="background: ${color}"></span>`;

export function showProgress(percent: number) {
  $("loader-label").textContent = `Loading paragraphs: ${percent}%`;
  $("loader-bar-fill").style.width = `${percent}%`;
}

// Shown under the search field when no search is active:
let stats = "";
export function showLoaded(loadedStats: string) {
  $("loader").hidden = true;
  for (const id of ["search", "topics-view", "zoom-buttons"]) $(id).hidden = false;
  stats = $("search-count").textContent = loadedStats;
}

// Returns a function to show the selected cluster (-1 for none):
export function createClustersTree(
  clusters: { label: string; parent: number | null }[],
  topicColors: Record<number, string>,
  { onHover, onClick }: { onHover: (cluster: number) => void; onClick: (cluster: number) => void },
): (selected: number) => void {
  const children = clusters.map((): number[] => []);
  clusters.forEach(({ parent }, i) => {
    if (parent !== null) children[parent].push(i);
  });
  children.forEach((list) => list.sort((a, b) => clusters[a].label.localeCompare(clusters[b].label)));

  // Only unfolded clusters have a button:
  const buttons = new Map<number, HTMLButtonElement>();
  let selected = -1;

  function createLink(cluster: number) {
    const button = document.createElement("button");
    button.className = "cluster";
    button.textContent = clusters[cluster].label;
    button.classList.toggle("selected", cluster === selected);
    button.addEventListener("mouseenter", () => onHover(cluster));
    button.addEventListener("mouseleave", () => onHover(-1));
    button.addEventListener("click", () => onClick(cluster));
    return button;
  }

  function createItem(cluster: number, color?: string) {
    const item = document.createElement("li");
    const row = document.createElement("div");
    row.className = "row";
    const toggle = document.createElement("button");
    toggle.className = "toggle";
    toggle.innerHTML = ICON_CARET;
    toggle.disabled = children[cluster].length === 0;
    row.append(toggle);
    if (color) row.insertAdjacentHTML("beforeend", swatch(color));
    const link = createLink(cluster);
    buttons.set(cluster, link);
    row.append(link);
    item.append(row);

    let list: HTMLUListElement | null = null;
    toggle.addEventListener("click", () => {
      if (!list) {
        list = document.createElement("ul");
        list.append(...children[cluster].map((child) => createItem(child)));
        item.append(list);
      } else {
        list.hidden = !list.hidden;
      }
      toggle.classList.toggle("open", !list.hidden);
    });
    return item;
  }

  const root = document.createElement("ul");
  root.append(...Object.keys(topicColors).map((topic) => createItem(+topic, topicColors[+topic])));
  $("topics").append(root);
  $("selection-clear").addEventListener("click", () => onClick(-1));

  return (cluster) => {
    buttons.get(selected)?.classList.remove("selected");
    buttons.get(cluster)?.classList.add("selected");
    selected = cluster;

    const path: number[] = [];
    for (let c: number | null = cluster; c !== null && c >= 0; c = clusters[c].parent) path.unshift(c);
    const selection = $("selection");
    selection.hidden = path.length === 0;
    // A removed link never gets its mouseleave:
    if (selection.matches(":hover")) onHover(-1);
    const color = topicColors[path[0]];
    $("breadcrumbs").innerHTML = color ? swatch(color) : "";
    $("breadcrumbs").append(
      ...path.flatMap((c, i) => {
        const link = createLink(c);
        return i === 0 ? [link] : [document.createRange().createContextualFragment(ICON_CARET), link];
      }),
    );
  };
}

// Shows an article in place of the topics, or the topics again when the title is null:
let shownTitle: string | null = null;
export async function showArticle(title: string | null) {
  shownTitle = title;
  $("topics-view").hidden = title !== null;
  $("article-view").hidden = title === null;
  if (title === null) return;

  const image = $<HTMLImageElement>("article-image");
  const extract = $("article-extract");
  const slug = encodeURIComponent(title.replaceAll(" ", "_"));
  $("article-title").textContent = title;
  $<HTMLAnchorElement>("article-link").href = `https://simple.wikipedia.org/wiki/${slug}`;
  extract.textContent = "Loading...";
  image.hidden = true;

  let summary: { extract?: string; thumbnail?: { source: string } } | null = null;
  try {
    const response = await fetch(`https://simple.wikipedia.org/api/rest_v1/page/summary/${slug}`);
    if (response.ok) summary = await response.json();
  } catch {
    // Offline or blocked: the fallback text below says so.
  }
  if (shownTitle !== title) return;
  extract.textContent = summary?.extract ?? "This article could not be loaded.";
  if (summary?.thumbnail) {
    image.src = summary.thumbnail.source;
    image.hidden = false;
  }
}

export function onArticleBack(callback: () => void) {
  $("article-back").addEventListener("click", callback);
}

// onQuery gets the matching articles while typing, onPick the article or cluster picked in the suggestions:
export function initSearch(
  titles: string[],
  clusters: { label: string; parent: number | null }[],
  { onQuery, onPick }: { onQuery: (articles: number[]) => void; onPick: (article: number, cluster: number) => void },
) {
  const input = $<HTMLInputElement>("search-input");
  const suggestions = $("suggestions");
  const count = $("search-count");
  const clusterLabels = clusters.map(({ label }) => label);
  // Some clusters share their label with an article, or with a topic:
  const clusterValues = clusters.map(({ label, parent }) => `${label} (${parent === null ? "topic" : "cluster"})`);
  const titleIndex = new Map(titles.map((title, i) => [title, i]));
  const clusterIndex = new Map(clusterValues.map((value, i) => [value, i]));
  // Tolerates one typo per word, and words in any order:
  const fuzzy = new uFuzzy({ intraMode: 1 });
  const find = (haystack: string[], query: string): number[] => {
    const [matches, info, order] = fuzzy.search(haystack, query, 3);
    // uFuzzy only ranks the matches when there are less than 1000:
    return info && order ? order.map((i) => info.idx[i]) : (matches ?? []);
  };

  function search(query: string) {
    suggestions.innerHTML = "";
    count.textContent = stats;
    if (query.length < 3) return onQuery([]);

    const matchingClusters = find(clusterLabels, query);
    const articles = find(titles, query);
    count.textContent = `${matchingClusters.length} clusters, ${articles.length} articles`;
    const values = [
      ...matchingClusters.slice(0, 5).map((cluster) => clusterValues[cluster]),
      ...articles.slice(0, 20).map((article) => titles[article]),
    ];
    for (const value of values) suggestions.append(new Option(value, value));
    onQuery(articles);
  }

  const clear = $("search-clear");
  clear.addEventListener("click", () => {
    input.value = "";
    input.dispatchEvent(new Event("input"));
    input.focus();
  });

  let timeout: number | undefined;
  input.addEventListener("input", () => {
    clearTimeout(timeout);
    clear.hidden = !input.value;
    const article = titleIndex.get(input.value) ?? -1;
    const cluster = clusterIndex.get(input.value) ?? -1;
    if (article >= 0 || cluster >= 0) {
      search("");
      onPick(article, cluster);
    } else {
      timeout = window.setTimeout(() => search(input.value), input.value ? 300 : 0);
    }
  });
}
