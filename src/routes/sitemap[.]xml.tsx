import { createFileRoute } from "@tanstack/react-router";
import { getPosts } from "@/lib/blog";
import { PAGE_PATHS, SITE, localePath } from "@/lib/i18n";
import { TEAM } from "@/lib/site-content";

const LANGS = ["en", "th"] as const;

function sitemap() {
  /** Locale-neutral path → the languages it exists in. */
  const pages = new Map<string, { langs: (typeof LANGS)[number][]; lastmod?: string }>();
  for (const path of Object.values(PAGE_PATHS)) pages.set(path, { langs: [...LANGS] });
  for (const m of TEAM) pages.set(`/team/${m.slug}`, { langs: [...LANGS] });
  for (const lang of LANGS) {
    for (const p of getPosts(lang).filter((p) => !p.draft)) {
      const path = `/blog/${p.slug}`;
      const page = pages.get(path) ?? { langs: [] };
      page.langs.push(lang);
      page.lastmod = p.updated ?? p.date;
      pages.set(path, page);
    }
  }
  const body = [...pages]
    .flatMap(([path, { langs, lastmod }]) => {
      const alts = langs
        .map(
          (l) =>
            `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${localePath(l, path)}"/>`,
        )
        .join("");
      const mod = lastmod ? `<lastmod>${lastmod}</lastmod>` : "";
      return langs.map((l) => `  <url><loc>${SITE}${localePath(l, path)}</loc>${mod}${alts}</url>`);
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(sitemap(), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
