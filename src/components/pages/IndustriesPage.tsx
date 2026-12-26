import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand, Eyebrow, PageShell } from "@/components/site/Shell";
import { PAGE_PATHS, useLocalePath, useT } from "@/lib/i18n";
import ctaLight from "@/assets/profile/pillar-ai.jpg";

/* Best-fit service per client type, in the same order as `audiences`. */
const AUDIENCE_PATHS = [
  PAGE_PATHS.contentStudio,
  PAGE_PATHS.aiTransformation,
  PAGE_PATHS.aiTransformation,
];

/** /industries — who we help, kept to one short list. */
export function IndustriesPage() {
  const t = useT();
  const p = t.industriesPage;
  const L = useLocalePath();
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-16 md:pt-20 md:pb-20">
        <Eyebrow>{p.eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-balance text-4xl font-extrabold uppercase leading-[1.02] text-foreground md:text-6xl">
          {p.titleA}
          <span className="text-brand">{p.titleB}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">
          {p.sub}
        </p>
        <div className="mt-10 md:mt-12">
          <AudienceList />
        </div>
        <Link
          to={L("/contact")}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-brand"
        >
          {p.note} <ArrowRight className="h-4 w-4 shrink-0" />
        </Link>
      </section>
      <CtaBand image={ctaLight} />
    </PageShell>
  );
}

/** One row per client type: who, what they need, where we help. Also used on the home page. */
export function AudienceList() {
  const t = useT();
  const L = useLocalePath();
  return (
    <ul className="divide-y divide-border/80 overflow-hidden rounded-[2rem] border border-border/80 bg-card">
      {t.audiences.map((a, i) => (
        <li key={a.name}>
          <Link
            to={L(AUDIENCE_PATHS[i])}
            className="group grid gap-4 p-6 transition-colors hover:bg-secondary/60 md:p-8 lg:grid-cols-[1fr_1.5fr_auto] lg:items-center lg:gap-10"
          >
            <span className="font-display text-2xl font-extrabold leading-tight text-foreground">
              {a.name}
            </span>
            <span>
              <span className="block text-pretty text-foreground">{a.need}</span>
              <span className="mt-3 flex flex-wrap gap-2">
                {a.helps.map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {h}
                  </span>
                ))}
              </span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand lg:w-56 lg:justify-end">
              {a.cta}
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
