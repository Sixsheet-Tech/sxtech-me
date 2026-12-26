import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BrainCircuit, Cpu, Palette } from "lucide-react";
import {
  CtaBand,
  Eyebrow,
  GhostButton,
  ImageCard,
  PageShell,
  PrimaryButton,
  Section,
} from "@/components/site/Shell";
import { ServiceCards } from "@/components/site/ServiceBlocks";
import { INDUSTRY_IMAGES, MOMENT_IMAGES, WHY_IMAGES, num } from "@/lib/site-content";
import { useLocalePath, useT } from "@/lib/i18n";
import heroHall from "@/assets/workshop/hero-hall.jpg";
import beliefFounders from "@/assets/workshop/belief-founders.jpg";
import ctaLight from "@/assets/profile/pillar-ai.jpg";
import popcontProduct from "@/assets/profile/popcont-product.jpg";
import capturesBooth from "@/assets/profile/captures-booth.jpg";
import capturesProduct from "@/assets/profile/captures-product.jpg";

export function HomePage() {
  return (
    <PageShell>
      <Hero />
      <CoreBelief />
      <Formula />
      <Moments />
      <ServicesOverview />
      <IndustriesTeaser />
      <Platforms />
      <Why />
      <CtaBand image={ctaLight} />
    </PageShell>
  );
}

function Hero() {
  const t = useT();
  const h = t.home;
  const L = useLocalePath();
  return (
    <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pt-14 pb-16 md:pt-20 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <Eyebrow>{h.heroEyebrow}</Eyebrow>
        <h1 className="hero-title text-balance text-4xl font-extrabold uppercase leading-[1.02] text-foreground md:text-6xl">
          {h.heroA}
          {h.heroBreak && <br />}
          <span className="text-brand">
            {h.heroB}
            <span className="whitespace-nowrap">{h.heroBTail}</span>
          </span>
          {h.heroC}
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-base text-muted-foreground md:text-lg">
          {h.heroSub}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PrimaryButton to="/services">{h.ctaPrimary}</PrimaryButton>
          <GhostButton to="/services/forward-deployed-ai">{h.ctaSecondary}</GhostButton>
        </div>
        <Link
          to={L("/services/forward-deployed-ai")}
          className="group mt-8 flex max-w-xl gap-4 rounded-2xl border border-border/80 bg-card/80 p-5 transition-all hover:shadow-glow"
        >
          <span className="mt-1 h-auto w-[3px] shrink-0 rounded-full bg-gradient-primary" />
          <span>
            <span className="font-display block text-sm font-extrabold uppercase tracking-wide text-foreground">
              {h.fdeTitle}
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">{h.fdeLine}</span>
            <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand">
              {h.fdeMore}{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </span>
        </Link>
      </div>
      <div className="relative">
        <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-primary opacity-25 blur-3xl" />
        <HeroCollage />
      </div>
    </section>
  );
}

/** Our own work as Creative / Tech / AI: a PopCont clip, Captures and a real workshop. */
function HeroCollage() {
  const [creative, tech, ai] = useT().pillars;
  return (
    <div className="grid aspect-[4/5] grid-cols-2 grid-rows-[2fr_3fr] gap-3 md:gap-4">
      <HeroTile label={creative.key} className="row-span-2">
        <video
          src="/content-studio/vid-unboxing.mp4"
          poster="/content-studio/vid-unboxing.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          className="h-full w-full object-cover"
        />
      </HeroTile>
      <HeroTile label={tech.key}>
        <img
          src={capturesBooth}
          alt="Captures photobooth software"
          className="h-full w-full object-cover"
        />
      </HeroTile>
      <HeroTile label={ai.key}>
        <img
          src={heroHall}
          alt="SIXSHEET Tech AI workshop"
          className="h-full w-full object-cover"
        />
      </HeroTile>
    </div>
  );
}

function HeroTile({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`relative min-h-0 overflow-hidden rounded-3xl shadow-elevated ${className}`}>
      {children}
      <span className="font-display absolute bottom-3 left-3 rounded-full bg-card px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-foreground md:bottom-4 md:left-4 md:text-sm">
        {label}
      </span>
    </div>
  );
}

function CoreBelief() {
  const t = useT();
  const h = t.home;
  return (
    <Section>
      <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-border/80 bg-card p-8 md:p-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Eyebrow>{h.beliefEyebrow}</Eyebrow>
          <h2 className="text-balance text-3xl font-extrabold leading-[1.1] text-foreground md:text-5xl">
            {h.beliefA}
            <span className="text-brand">{h.beliefB}</span>
            {h.beliefC}
            <span className="text-brand">{h.beliefD}</span>
            {h.beliefE}
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            {h.beliefSub1}
            <br />
            {h.beliefSub2}
          </p>
          <div className="mt-8 grid max-w-md grid-cols-2 gap-6">
            {t.pillars.slice(0, 2).map((p) => (
              <div key={p.key} className="border-l-2 border-[color:var(--brand-violet)] pl-4">
                <div className="text-sm font-bold uppercase tracking-wide text-foreground">
                  {p.key}
                </div>
                <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                  {p.traits.map((tr) => (
                    <li key={tr}>{tr}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <img
          src={beliefFounders}
          alt=""
          loading="lazy"
          className="aspect-[4/5] w-full rounded-3xl object-cover"
        />
      </div>
    </Section>
  );
}

const PILLAR_ICONS = [Palette, Cpu, BrainCircuit];

/** Creative × Tech × AI as one joined panel. */
function PillarCards() {
  const t = useT();
  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-gradient-ink text-white md:grid-cols-3">
      {t.pillars.map((p, i) => {
        const Icon = PILLAR_ICONS[i];
        return (
          <div
            key={p.key}
            className="relative flex flex-col border-white/15 p-8 not-first:border-t md:p-10 md:not-first:border-l md:not-first:border-t-0"
          >
            {i > 0 && (
              <span
                aria-hidden
                className="absolute -top-5 left-8 grid h-10 w-10 place-items-center rounded-full bg-white text-xl font-bold text-[color:var(--brand-violet)] md:-left-5 md:top-10"
              >
                ×
              </span>
            )}
            <Icon className="h-7 w-7 text-[color:var(--brand-lilac)] md:ml-4" />
            <div className="font-display mt-5 text-4xl font-extrabold uppercase leading-none md:ml-4 md:text-5xl">
              {p.key}
            </div>
            <div className="mt-6 text-lg font-semibold text-[color:var(--brand-lilac)] md:ml-4">
              {p.title}
            </div>
            <p className="mt-2 text-white/75 md:ml-4">{p.line}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-8 md:ml-4">
              {p.traits.map((tr) => (
                <span key={tr} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                  {tr}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Formula() {
  const h = useT().home;
  return (
    <Section>
      <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-extrabold uppercase leading-[1.05] text-foreground md:text-5xl">
          Creative × Tech × AI
        </h2>
        <div className="flex items-center gap-4">
          <ArrowRight className="h-10 w-10 text-brand" />
          <div className="font-display text-2xl font-extrabold uppercase leading-[1.1] text-brand md:text-3xl">
            {h.impactA}
            <br />
            {h.impactB}
          </div>
        </div>
      </div>
      <PillarCards />
    </Section>
  );
}

function Moments() {
  const t = useT();
  const h = t.home;
  return (
    <Section
      eyebrow={h.momentsEyebrow}
      title={
        <>
          {h.momentsA}
          <span className="text-brand">{h.momentsB}</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.moments.map((m, i) => (
          <ImageCard key={m.title} image={MOMENT_IMAGES[i]}>
            <div className="font-display text-sm font-extrabold uppercase tracking-wide text-foreground">
              {m.title}
            </div>
            <p className="mt-3 text-pretty text-muted-foreground">“{m.quote}”</p>
          </ImageCard>
        ))}
      </div>
      <div className="mt-12 text-center">
        <p className="text-xl font-semibold text-foreground md:text-2xl">{h.momentsClose}</p>
        <p className="font-display mt-2 text-3xl font-extrabold uppercase tracking-wide text-brand md:text-4xl">
          {h.momentsWord}
        </p>
      </div>
    </Section>
  );
}

/** The three services, linking to each service page. */
function ServicesOverview() {
  const h = useT().servicesHub;
  return (
    <Section
      eyebrow={h.eyebrow}
      title={
        <>
          {h.titleA}
          <span className="text-brand">{h.titleB}</span>
        </>
      }
      subtitle={h.sub}
    >
      <ServiceCards />
    </Section>
  );
}

function IndustriesTeaser() {
  const t = useT();
  const h = t.home;
  const L = useLocalePath();
  return (
    <Section
      eyebrow={h.industriesEyebrow}
      title={
        <>
          {h.industriesA}
          <span className="text-brand">{h.industriesB}</span>
        </>
      }
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {t.industries.map((ind, i) => (
          <Link key={ind.title} to={L("/industries")} className="block">
            <ImageCard image={INDUSTRY_IMAGES[i]}>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-light text-brand">{num(i)}</span>
                <div className="font-display text-lg font-extrabold uppercase leading-tight text-foreground">
                  {ind.title}
                </div>
              </div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-brand">
                {ind.tag}
              </div>
              <p className="mt-2 font-semibold leading-snug text-foreground">{ind.outcome}</p>
            </ImageCard>
          </Link>
        ))}
      </div>
    </Section>
  );
}

function Platforms() {
  const h = useT().home;
  const items = [
    {
      name: "PopCont",
      tag: h.popcontTag,
      image: popcontProduct,
      features: h.popcontFeatures,
      url: "https://popcont.ai/",
    },
    {
      name: "Captures Booth",
      tag: h.capturesTag,
      image: capturesProduct,
      features: h.capturesFeatures,
      url: "https://captures.photo/booth",
    },
  ];
  return (
    <Section
      eyebrow={h.platformsEyebrow}
      title={
        <>
          {h.platformsA}
          <br />
          {h.platformsB}
          <span className="text-brand">{h.platformsC}</span>
        </>
      }
      subtitle={h.platformsSub}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {items.map((p) => (
          <ImageCard key={p.name} image={p.image} imgClass="aspect-[16/9] bg-secondary">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-display text-2xl font-extrabold uppercase text-foreground">
                  {p.name}
                </div>
                <p className="mt-1 text-sm text-brand">{p.tag}</p>
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${h.visitLabel} ${p.name}`}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.features.map((f) => (
                <span
                  key={f}
                  className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground"
                >
                  {f}
                </span>
              ))}
            </div>
          </ImageCard>
        ))}
      </div>
      <div className="mt-8">
        <GhostButton to="/ventures">{h.platformsAll}</GhostButton>
      </div>
    </Section>
  );
}

function Why() {
  const t = useT();
  return (
    <Section eyebrow={t.home.whyEyebrow} title={t.home.whyTitle}>
      <WhyCards />
    </Section>
  );
}

export function WhyCards() {
  const t = useT();
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {t.why.map((w, i) => (
        <ImageCard key={w.title} image={WHY_IMAGES[i]}>
          <div className="text-sm font-bold text-brand">{num(i)}</div>
          <div className="font-display mt-1 text-lg font-extrabold leading-snug text-foreground">
            {w.title}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{w.body}</p>
        </ImageCard>
      ))}
    </div>
  );
}

export { PillarCards };
