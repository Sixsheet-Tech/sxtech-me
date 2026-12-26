import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  CtaBand,
  GhostButton,
  PageShell,
  PrimaryButton,
  Section,
  Eyebrow,
} from "@/components/site/Shell";
import { ServiceCards, ServiceChooser } from "@/components/site/ServiceBlocks";
import { useLocalePath, useT } from "@/lib/i18n";
import { SERVICES } from "@/lib/services";
import { num } from "@/lib/site-content";
import workshopImage from "@/assets/workshop/belief-founders.jpg";
import ctaLight from "@/assets/profile/pillar-ai.jpg";

/** /services — overview of the three services and how to choose between them. */
export function ServicesHubPage() {
  const h = useT().servicesHub;
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-2 md:pt-20">
        <Eyebrow>{h.eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-balance text-4xl font-extrabold uppercase leading-[1.02] text-foreground md:text-6xl">
          {h.titleA}
          <span className="text-brand">{h.titleB}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">
          {h.sub}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PrimaryButton to="/contact">{h.ctaPrimary}</PrimaryButton>
          <GhostButton to="/services" hash="compare">
            {h.ctaSecondary}
          </GhostButton>
        </div>
      </section>
      <Section>
        <ServiceCards />
      </Section>
      <Section
        id="compare"
        eyebrow={h.chooserEyebrow}
        title={
          <>
            {h.chooserA}
            <span className="text-brand">{h.chooserB}</span>
          </>
        }
      >
        <ServiceChooser />
      </Section>
      <Journey />
      <Proof />
      <CtaBand image={ctaLight} />
    </PageShell>
  );
}

/** Create → Build → Transform: how the services connect into one path. */
function Journey() {
  const t = useT();
  const h = t.servicesHub;
  const L = useLocalePath();
  return (
    <Section>
      <div className="rounded-[2rem] bg-gradient-ink p-8 text-white md:p-12">
        <div className="max-w-3xl">
          <div className="eyebrow text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-lilac)]">
            {h.journeyEyebrow}
          </div>
          <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] md:text-4xl">
            {h.journeyA}
            <span className="text-[color:var(--brand-lilac)]">{h.journeyB}</span>
          </h2>
          <p className="mt-4 text-white/75">{h.journeySub}</p>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {SERVICES.map(({ key, path, icon: Icon }, i) => {
            const it = t.serviceCatalog.items[i];
            return (
              <li key={key} className="relative">
                <Link
                  to={L(path)}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-[color:var(--brand-lilac)]" />
                    <span className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-[color:var(--brand-lilac)]">
                      {num(i)} {it.verb}
                    </span>
                  </div>
                  <div className="mt-3 text-lg font-bold">{it.tagline}</div>
                  <p className="mt-2 text-sm text-white/70">{it.outcome}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-white/90 group-hover:text-white">
                    {it.name} <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
                {i < SERVICES.length - 1 && (
                  <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-white/40 md:block" />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

function Proof() {
  const h = useT().servicesHub;
  return (
    <Section
      eyebrow={h.proofEyebrow}
      title={
        <>
          {h.proofA}
          <span className="text-brand">{h.proofB}</span>
        </>
      }
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        <img
          src={workshopImage}
          alt=""
          loading="lazy"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-elevated"
        />
        <dl className="grid grid-cols-2 gap-5">
          {h.proof.map((p) => (
            <div key={p.l} className="rounded-3xl border border-border/80 bg-card p-6">
              <dt className="font-display text-4xl font-extrabold text-brand">{p.v}</dt>
              <dd className="mt-2 text-sm text-muted-foreground">{p.l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
