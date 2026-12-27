import { Link } from "@tanstack/react-router";
import { ArrowRight, Handshake, Wand2 } from "lucide-react";
import { Clip } from "@/components/pages/ContentStudioPage";
import { CtaBand, Eyebrow, PageShell, Section, useContactSearch } from "@/components/site/Shell";
import { PAGE_PATHS, useLocalePath, useT } from "@/lib/i18n";
import handsOn from "@/assets/workshop/why-beyond.jpg";
import ctaLight from "@/assets/profile/pillar-ai.jpg";

/* Best-fit service per client type, in the same order as `audiences`. */
const AUDIENCE_PATHS = [
  PAGE_PATHS.contentStudio,
  PAGE_PATHS.contentStudio,
  PAGE_PATHS.aiTransformation,
];

/* Our own work per client type: a PopCont product ad, a PopCont film clip, a real workshop. */
const AUDIENCE_MEDIA = [
  <img
    key="agency"
    src="/content-studio/img-pets.webp"
    alt=""
    loading="lazy"
    className="h-full w-full object-cover object-top"
  />,
  <Clip key="production" name="hospitality" />,
  <img
    key="sme"
    src={handsOn}
    alt=""
    loading="lazy"
    className="h-full w-full object-cover object-[60%_30%]"
  />,
];

/** /industries — who we help, kept to one short list. */
export function IndustriesPage() {
  const t = useT();
  const p = t.industriesPage;
  const L = useLocalePath();
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-16 md:pt-20 md:pb-10">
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
      <StudioBand />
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
            className="group grid gap-4 p-4 transition-colors hover:bg-secondary/60 md:grid-cols-[15rem_1fr] md:items-center md:gap-8 lg:grid-cols-[17rem_1fr_auto]"
          >
            <span className="block aspect-[16/10] overflow-hidden rounded-3xl bg-secondary">
              {AUDIENCE_MEDIA[i]}
            </span>
            <span className="px-2 md:px-0">
              <span className="font-display block text-2xl font-extrabold leading-tight text-foreground">
                {a.name}
              </span>
              <span className="mt-2 block text-pretty text-foreground">{a.need}</span>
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
            <span className="inline-flex items-center gap-2 px-2 pb-2 text-sm font-semibold text-brand md:col-start-2 md:px-0 lg:col-start-3 lg:pr-6 lg:pb-0">
              {a.cta}
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const STUDIO_ICONS = [Wand2, Handshake];
const STUDIO_CLIPS = ["food", "beverage", "unboxing"];

/** AI Content Studio highlight: done for you, on our own tools, with a partner network. */
function StudioBand() {
  const s = useT().studioBand;
  const L = useLocalePath();
  const contactSearch = useContactSearch("create");
  return (
    <Section className="md:pt-10">
      <div className="grid items-center gap-10 rounded-[2rem] bg-gradient-ink p-8 text-white md:p-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="eyebrow text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-lilac)]">
            {s.eyebrow}
          </div>
          <h2 className="mt-4 text-balance text-3xl font-extrabold leading-[1.1] md:text-5xl">
            {s.titleA}
            <span className="text-[color:var(--brand-lilac)]">{s.titleB}</span>
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-white/80">{s.body}</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {s.points.map((p, i) => {
              const Icon = STUDIO_ICONS[i];
              return (
                <li key={p.title}>
                  <Icon className="h-6 w-6 text-[color:var(--brand-lilac)]" />
                  <div className="mt-3 font-semibold">{p.title}</div>
                  <p className="mt-1 text-sm text-white/75">{p.body}</p>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              to={L("/contact")}
              search={contactSearch}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[color:var(--brand-ink)] hover:bg-white/90"
            >
              {s.brief} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={L(PAGE_PATHS.contentStudio)}
              className="text-sm font-semibold text-white underline-offset-4 hover:underline"
            >
              {s.cta}
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {STUDIO_CLIPS.map((c) => (
            <div key={c} className="aspect-[9/16] overflow-hidden rounded-2xl">
              <Clip name={c} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
