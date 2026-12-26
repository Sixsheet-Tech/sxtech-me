/*
 * Structured data (JSON-LD) and <head> builders for every page.
 * Every article links to a Person entity for its founder (with LinkedIn in
 * sameAs), and every Person links back to the Organization.
 */
import { DICTS, PAGE_PATHS, SITE, localePath, type Lang } from "@/lib/i18n";
import { authorBySlug, hasTranslation, type Post } from "@/lib/blog";
import { SERVICES } from "@/lib/services";
import { CONTACT, TEAM, type TeamMember } from "@/lib/site-content";

const ORG_ID = `${SITE}/#organization`;
const WEBSITE_ID = `${SITE}/#website`;
const abs = (url: string) => (url.startsWith("http") ? url : SITE + url);
/** Inline JSON-LD for a route head's scripts array. */
export const ldScript = (data: object) => ({
  type: "application/ld+json",
  children: JSON.stringify(data),
});
const personId = (slug: string) => `${SITE}/team/${slug}#person`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "SIXSHEET Tech",
    legalName: CONTACT.companyEn,
    alternateName: CONTACT.companyTh,
    url: SITE,
    slogan: DICTS.en.footer.slogan,
    description: DICTS.en.meta.home.description,
    logo: `${SITE}/logo-512.png`,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address,
      addressLocality: "Bangkok",
      postalCode: "10400",
      addressCountry: "TH",
    },
    areaServed: { "@type": "Country", name: "Thailand" },
    knowsAbout: [
      "Creative technology",
      "Artificial intelligence",
      "AI content production",
      "AI agents and workflow automation",
      "Corporate AI training",
      "AI transformation",
    ],
    brand: [
      { "@type": "Brand", name: "PopCont", url: "https://popcont.ai/" },
      { "@type": "Brand", name: "Captures", url: "https://captures.photo/booth" },
    ],
    makesOffer: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@id": serviceId(s.path) },
    })),
    // Named here as well as linked, so the founders resolve on every page.
    founder: TEAM.map((m) => ({
      "@type": "Person",
      "@id": personId(m.slug),
      name: m.name,
      url: `${SITE}/team/${m.slug}`,
      sameAs: [m.linkedin],
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "SIXSHEET Tech",
    alternateName: "sxtech.me",
    url: SITE,
    inLanguage: ["en", "th"],
    publisher: { "@id": ORG_ID },
  };
}

const serviceId = (path: string) => `${SITE}${path}#service`;

function serviceSchema(lang: Lang, i: number) {
  const { path } = SERVICES[i];
  const copy = DICTS[lang].serviceCatalog.items[i];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(path),
    name: copy.name,
    serviceType: copy.name,
    description: `${copy.short} ${copy.deliver}`,
    url: SITE + localePath(lang, path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Thailand" },
  };
}

function faqSchema(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

/** Schemas for a fixed page; FAQ entries mirror the questions visible on that page. */
function pageSchemas(lang: Lang, page: keyof typeof PAGE_PATHS): object[] {
  const t = DICTS[lang];
  const at = (path: string) => SITE + localePath(lang, path);
  if (page === "home") return [];
  const home = { name: t.nav.home, url: at("/") };
  const serviceIndex = SERVICES.findIndex((s) => s.path === PAGE_PATHS[page]);
  if (serviceIndex >= 0) {
    const s = SERVICES[serviceIndex];
    return [
      serviceSchema(lang, serviceIndex),
      faqSchema(t.serviceFaq[s.key]),
      breadcrumbSchema([
        home,
        { name: t.nav.services, url: at("/services") },
        { name: t.serviceCatalog.items[serviceIndex].name, url: at(s.path) },
      ]),
    ];
  }
  const crumbs = breadcrumbSchema([
    home,
    { name: t.nav[page as keyof typeof t.nav], url: at(PAGE_PATHS[page]) },
  ]);
  if (page === "services") return [...SERVICES.map((_, i) => serviceSchema(lang, i)), crumbs];
  if (page === "about") return [faqSchema(t.companyFaq.items), crumbs];
  return [crumbs];
}

/** Per-page <head>: localized title/description, canonical, hreflang and JSON-LD. */
export function pageHead(lang: Lang, page: keyof typeof PAGE_PATHS) {
  const { title, description } = DICTS[lang].meta[page];
  const path = PAGE_PATHS[page];
  const url = SITE + localePath(lang, path);
  return {
    meta: baseMeta(lang, title, description, url),
    links: [{ rel: "canonical", href: url }, ...alternates(path, ["en", "th"])],
    scripts: pageSchemas(lang, page).map(ldScript),
  };
}

export function personSchema(member: TeamMember, index: number, lang: Lang) {
  const copy = DICTS[lang].team[index];
  return {
    "@type": "Person",
    "@id": personId(member.slug),
    name: member.name,
    alternateName: member.nickname,
    jobTitle: copy.role,
    description: copy.bio,
    knowsAbout: copy.focus,
    image: abs(member.photo),
    url: SITE + localePath(lang, `/team/${member.slug}`),
    sameAs: [member.linkedin],
    worksFor: { "@id": ORG_ID },
  };
}

function alternates(path: string, langs: Lang[]) {
  const links: { rel: string; hrefLang: string; href: string }[] = langs.map((l) => ({
    rel: "alternate",
    hrefLang: l,
    href: SITE + localePath(l, path),
  }));
  if (langs.includes("en"))
    links.push({ rel: "alternate", hrefLang: "x-default", href: SITE + path });
  return links;
}

function baseMeta(lang: Lang, title: string, description: string, url: string, type = "website") {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: type },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:locale", content: lang === "th" ? "th_TH" : "en_US" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

export function postHead(post: Post) {
  const path = `/blog/${post.slug}`;
  const url = SITE + localePath(post.lang, path);
  const author = authorBySlug(post.author);
  const t = DICTS[post.lang];
  const langs = (["en", "th"] as const).filter((l) => hasTranslation(post.slug, l));

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    inLanguage: post.lang,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: url,
    image: post.cover ? abs(post.cover) : undefined,
    keywords: post.tags.join(", "),
    author: author ? personSchema(author.member, author.index, post.lang) : undefined,
    publisher: { "@id": ORG_ID },
  };
  const breadcrumb = breadcrumbSchema([
    { name: t.nav.home, url: SITE + localePath(post.lang, "/") },
    { name: t.nav.blog, url: SITE + localePath(post.lang, "/blog") },
    { name: post.title, url },
  ]);
  const faq = post.faq.length ? faqSchema(post.faq) : null;

  return {
    meta: [
      ...baseMeta(post.lang, `${post.title} | SIXSHEET Tech`, post.description, url, "article"),
      { property: "article:published_time", content: post.date },
      ...(author ? [{ name: "author", content: author.member.name }] : []),
      ...(post.cover ? [{ property: "og:image", content: abs(post.cover) }] : []),
      ...(post.draft ? [{ name: "robots", content: "noindex" }] : []),
    ],
    scripts: [ldScript(article), ldScript(breadcrumb), ...(faq ? [ldScript(faq)] : [])],
    links: [{ rel: "canonical", href: url }, ...alternates(path, langs)],
  };
}

export function authorHead(lang: Lang, slug: string) {
  const author = authorBySlug(slug);
  if (!author) return {};
  const { member, index } = author;
  const copy = DICTS[lang].team[index];
  const path = `/team/${slug}`;
  const url = SITE + localePath(lang, path);
  const title = `${member.name} (${member.nickname}) — ${copy.role} | SIXSHEET Tech`;
  return {
    meta: [
      ...baseMeta(lang, title, copy.bio, url, "profile"),
      { property: "og:image", content: abs(member.photo) },
    ],
    scripts: [
      ldScript({
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url,
        mainEntity: personSchema(member, index, lang),
      }),
    ],
    links: [{ rel: "canonical", href: url }, ...alternates(path, ["en", "th"])],
  };
}
