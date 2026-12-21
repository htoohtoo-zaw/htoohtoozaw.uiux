import { readFile, writeFile, mkdir } from "node:fs/promises";
import sharp from "sharp";
import { projects } from "../src/data/projects.ts";
import { site } from "../src/data/site.ts";

const origin = new URL(process.env.SITE_URL || "http://localhost:4173").origin;
const html = await readFile("dist/index.html", "utf8");
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const images = {};
for (const project of projects) {
  if (!/^[a-z0-9-]+$/.test(project.slug))
    throw Error("Use lowercase kebab-case project slugs");
  const photos = [
    project.cover,
    ...(project.preview ?? []),
    ...project.blocks.flatMap((b) =>
      b.type === "image" ? [b] : b.type === "image-grid" ? b.images : [],
    ),
  ];
  for (const { src, alt, srcSet } of photos) {
    if (!alt.trim()) throw Error("Missing alt text for " + src);
    if (images[src] || !src.startsWith("/projects/")) continue;
    const input = sharp("public" + src);
    const { width, height } = await input.metadata();
    images[src] = { width, height };
    if (srcSet) continue;
    const variants = [];
    for (const w of new Set([
      Math.min(400, width),
      Math.min(800, width),
      Math.min(1200, width),
      width,
    ])) {
      if (w === width) {
        variants.push(src + " " + w + "w");
        continue;
      }
      const path = src + "-" + w + ".webp";
      await input
        .clone()
        .resize(w)
        .webp({ quality: 88 })
        .toFile("dist" + path);
      variants.push(path + " " + w + "w");
    }
    images[src].srcSet = variants.join(", ");
  }
}
const pages = [
  {
    path: "/",
    title: site.name + " — " + site.role,
    summary: site.intro,
    cover: projects.find((p) => p.featured)?.cover,
  },
  ...projects.map((p) => ({
    ...p,
    path: "/projects/" + p.slug + "/",
    title: p.title + " — " + site.name,
  })),
];
for (const { path, title, summary, cover } of pages) {
  const url = origin + path;
  const tags = {
    "og:type": "website",
    "og:title": title,
    "og:description": summary,
    "og:url": url,
    "og:image": new URL(cover.src, origin).href,
    "og:image:alt": cover.alt,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": summary,
    "twitter:image": new URL(cover.src, origin).href,
  };
  const head = `<title>${escape(title)}</title>
 <meta name="description" content="${escape(summary)}">
 <link rel="canonical" href="${escape(url)}">
 ${Object.entries(tags)
   .map(
     ([key, value]) =>
       `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escape(value)}">`,
   )
   .join("\n")}
 <script type="application/json" id="images">${JSON.stringify(images).replaceAll("<", "\\u003c")}</script>`;
  await mkdir("dist" + path, { recursive: true });
  await writeFile(
    "dist" + path + "/index.html",
    html.replace("</head>", () => head + "</head>"),
  );
}
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${origin + p.path}</loc></url>`).join("")}</urlset>`,
);
await writeFile("dist/404.html", html);
