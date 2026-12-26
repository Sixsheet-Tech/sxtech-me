import { createFileRoute } from "@tanstack/react-router";
import { getPosts } from "@/lib/blog";
import { DICTS, SITE } from "@/lib/i18n";
import { SERVICES } from "@/lib/services";
import { CONTACT, TEAM } from "@/lib/site-content";

/** Plain-text company summary for AI assistants (llmstxt.org), built from the site copy. */
function llms() {
  const t = DICTS.en;
  const link = (name: string, path: string, note: string) => `- [${name}](${SITE}${path}): ${note}`;
  return [
    "# SIXSHEET Tech",
    `> ${t.meta.home.description}`,
    `Legal name: ${CONTACT.companyEn} (${CONTACT.companyTh}). Contact: ${CONTACT.email}, ${CONTACT.phone}. The site is in English, with a Thai version under ${SITE}/th.`,
    "## Services",
    SERVICES.map((s, i) => {
      const it = t.serviceCatalog.items[i];
      return link(it.name, s.path, `${it.short} Engagement: ${it.model}.`);
    }).join("\n"),
    "## Products",
    [
      `- [PopCont](https://popcont.ai/): ${t.platformsPage.popcont.body}`,
      `- [Captures](https://captures.photo/booth): ${t.platformsPage.captures.body}`,
    ].join("\n"),
    "## Company",
    [
      link("About", "/about", t.meta.about.description),
      link("Who we help", "/industries", t.meta.industries.description),
      link("Platforms and ventures", "/ventures", t.meta.platforms.description),
      link("Contact", "/contact", t.meta.contact.description),
      ...TEAM.map((m, i) => link(m.name, `/team/${m.slug}`, t.team[i].role)),
    ].join("\n"),
    "## Questions and answers",
    t.companyFaq.items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n"),
    "## Articles",
    getPosts("en")
      .filter((p) => !p.draft)
      .map((p) => link(p.title, `/blog/${p.slug}`, p.description))
      .join("\n"),
  ].join("\n\n");
}

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(llms() + "\n", {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
