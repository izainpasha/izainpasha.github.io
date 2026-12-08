// One collection of everything: featured case studies, the project index, live client stores
// and Figma design files. Duplicates collapse into one entry that can carry both a live URL and
// a Figma link. `kind` drives the filters: Shopify, Apps, Web, Figma.
import { projects, work } from "./data.js";
import { figma } from "./figma.js";
import { gallery } from "./gallery.js";

// "Sahar Sun Beauty (Split Section)" → "Sahar Sun Beauty"; trims task notes left in store names.
const cleanName = (name) =>
  name
    .replace(/\s*\(.*?\)\s*/g, " ")
    .replace(/\b(Shopify Theme Change|Ongoing Maintenance|coming soon|responsive and blog page)\b/gi, "")
    .replace(/\s+Wix$/i, "")
    .replace(/\s*\/\s*/g, " / ")
    .replace(/[.\s]+$/, "")
    .replace(/\s{2,}/g, " ")
    .trim();

// Loose key for matching the same brand across sources.
const STOP = /\b(the|website|web|site|store|shop|co|uk|llc|inc|official|design|redesign|page|wireframes?)\b/g;
const keyOf = (name) => name.toLowerCase().replace(STOP, "").replace(/[^a-z0-9]/g, "");
// The site's domain; for shared hosts (GitHub Pages) the first path segment is the site.
const hostOf = (url) => {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    return host.endsWith("github.io") ? `${host}/${u.pathname.split("/")[1] || ""}` : host;
  } catch {
    return null;
  }
};
const slugOf = (name) =>
  name.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const items = [];
const byKey = new Map();
const byHost = new Map();
const add = (item) => {
  item.slug = slugOf(item.name);
  items.push(item);
  byKey.set(keyOf(item.name), item);
  const h = item.url && hostOf(item.url);
  if (h) byHost.set(h, item);
  return item;
};
const find = (name, url) => {
  const h = url && hostOf(url);
  if (h && byHost.has(h)) return byHost.get(h);
  const k = keyOf(name);
  if (k.length < 4) return byKey.get(k);
  if (byKey.has(k)) return byKey.get(k);
  for (const [key, item] of byKey) {
    if (key.length >= 5 && k.length >= 5 && (key.startsWith(k) || k.startsWith(key))) return item;
  }
  return null;
};

const kindOfType = { Shopify: "Shopify", Apps: "Apps", Web: "Web" };

// 1. Projects I documented, in the order of the project index.
for (const p of projects) {
  add({
    name: p.name,
    kind: kindOfType[p.type] || "Web",
    industry: p.industry,
    summary: p.what,
    stack: p.stack,
    url: p.url,
    image: p.image,
  });
}

// 2. Featured case studies: fold the write-up into the matching project, or add it.
for (const w of work) {
  const hit = find(w.name, w.link?.href) || add({ name: w.name, kind: "Web", image: w.image });
  Object.assign(hit, {
    featured: true,
    meta: w.meta,
    title: w.title,
    brief: w.brief,
    built: w.built,
    result: w.result,
    tags: w.tags,
    image: w.image || hit.image,
    url: hit.url || (w.link?.external ? w.link.href : undefined),
  });
}

// 3. Live client stores.
for (const g of gallery) {
  const name = cleanName(g.name);
  if (find(name, g.url)) continue;
  add({
    name,
    kind: g.platform === "Shopify" ? "Shopify" : "Web",
    platform: g.platform,
    industry: g.industry,
    url: g.url,
    image: g.image,
  });
}

// 4. Figma design files: attach to the matching build, or add as a design.
for (const f of figma) {
  const hit = find(f.name);
  if (hit) {
    hit.figma = f.url;
    continue;
  }
  add({ name: f.name, kind: "Figma", figma: f.url, image: f.image, w: f.w, h: f.h });
}

// Featured case studies lead; the rest keep their source order.
export const all = [...items.filter((i) => i.featured), ...items.filter((i) => !i.featured)];

export const kinds = [
  { id: "all", label: "all", test: () => true },
  { id: "shopify", label: "shopify", test: (i) => i.kind === "Shopify" },
  { id: "apps", label: "apps", test: (i) => i.kind === "Apps" },
  { id: "web", label: "web", test: (i) => i.kind === "Web" },
  { id: "figma", label: "figma", test: (i) => Boolean(i.figma) },
];
