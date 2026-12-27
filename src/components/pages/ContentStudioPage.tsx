import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Clapperboard,
  Image as ImageIcon,
  Layers,
  Megaphone,
  MessageSquareText,
} from "lucide-react";
import {
  CtaBand,
  Eyebrow,
  GhostButton,
  PageShell,
  PrimaryButton,
  Section,
} from "@/components/site/Shell";
import { OtherServices, ServiceFaq } from "@/components/site/ServiceBlocks";
import { useT } from "@/lib/i18n";
import { num } from "@/lib/site-content";
import popcontProduct from "@/assets/profile/popcont-product.jpg";
import ctaLight from "@/assets/profile/pillar-ai.jpg";

/* Samples from Pop Feed (popcont.ai/feed), optimised into public/content-studio/. */
const MEDIA = "/content-studio";
const HERO_VIDEOS = ["beverage", "unboxing", "food"];
const GALLERY: { type: "img" | "vid"; name: string }[] = [
  { type: "img", name: "hospitality" },
  { type: "vid", name: "beverage" },
  { type: "img", name: "wellness" },
  { type: "img", name: "fashion" },
  { type: "vid", name: "hospitality" },
  { type: "img", name: "cafe" },
  { type: "img", name: "jewelry" },
  { type: "vid", name: "unboxing" },
  { type: "img", name: "events" },
  { type: "img", name: "pets" },
  { type: "vid", name: "food" },
  { type: "img", name: "beverage" },
];
const POP_FEED = "https://popcont.ai/feed";

/** Muted looping sample. The poster shows first; the video loads once it nears the screen. */
export function Clip({ name, className = "" }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "200px" },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={near ? `${MEDIA}/vid-${name}.mp4` : undefined}
      poster={`${MEDIA}/vid-${name}.jpg`}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function ContentStudioPage() {
  const s = useT().contentStudio;
  return (
    <PageShell>
      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pt-14 pb-10 md:pt-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h1 className="text-balance text-4xl font-extrabold uppercase leading-[1.02] text-foreground md:text-6xl">
            {s.titleA}
            <span className="text-brand">{s.titleB}</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base text-muted-foreground md:text-lg">
            {s.sub}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton to="/contact">{s.ctaPrimary}</PrimaryButton>
            <GhostButton to="/services/ai-content-studio" hash="work">
              {s.ctaSecondary}
            </GhostButton>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-primary opacity-20 blur-3xl" />
          <div className="grid grid-cols-3 items-center gap-3">
            {HERO_VIDEOS.map((v, i) => (
              <div
                key={v}
                className={`aspect-[9/16] overflow-hidden rounded-3xl shadow-elevated ${i === 1 ? "" : "translate-y-8"}`}
              >
                <Clip name={v} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <Problems />
      <Offers />
      <HowItWorks />
      <Gallery />
      <Compare />
      <Platform />
      <Engage />
      <ServiceFaq service="create" />
      <OtherServices current="create" />
      <CtaBand image={ctaLight} titleA={s.ctaTitleA} titleB={s.ctaTitleB} button={s.ctaButton} />
    </PageShell>
  );
}

function Problems() {
  const s = useT().contentStudio;
  return (
    <Section eyebrow={s.problemEyebrow} title={s.problemTitle}>
      <div className="grid gap-5 md:grid-cols-3">
        {s.problems.map((p, i) => (
          <div key={p.title} className="rounded-3xl border border-border/80 bg-card p-7">
            <div className="text-4xl font-light text-brand">{num(i)}</div>
            <div className="font-display mt-3 text-lg font-extrabold text-foreground">
              {p.title}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

const OFFER_ICONS = [MessageSquareText, ImageIcon, Clapperboard, Megaphone, Layers];

function Offers() {
  const s = useT().contentStudio;
  return (
    <Section
      eyebrow={s.offerEyebrow}
      title={
        <>
          {s.offerA}
          <span className="text-brand">{s.offerB}</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {s.offers.map((o, i) => {
          const Icon = OFFER_ICONS[i];
          return (
            <div key={o.title} className="rounded-3xl border border-border/80 bg-card p-6">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <div className="font-display mt-5 font-extrabold text-foreground">{o.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{o.body}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function HowItWorks() {
  const s = useT().contentStudio;
  return (
    <Section>
      <div className="rounded-[2rem] bg-gradient-ink p-8 text-white md:p-12">
        <div className="eyebrow text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--brand-lilac)]">
          {s.howEyebrow}
        </div>
        <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] md:text-4xl">
          {s.howA}
          <span className="text-[color:var(--brand-lilac)]">{s.howB}</span>
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {s.steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <span className="text-3xl font-light text-[color:var(--brand-lilac)]">{num(i)}</span>
              <div className="font-display mt-3 font-extrabold uppercase tracking-wide">
                {step.title}
              </div>
              <p className="mt-2 text-sm text-white/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

function Gallery() {
  const s = useT().contentStudio;
  return (
    <Section
      id="work"
      eyebrow={s.galleryEyebrow}
      title={
        <>
          {s.galleryA}
          <span className="text-brand">{s.galleryB}</span>
        </>
      }
      subtitle={s.gallerySub}
    >
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {GALLERY.map((g) => (
          <div
            key={`${g.type}-${g.name}`}
            className="break-inside-avoid overflow-hidden rounded-2xl bg-secondary shadow-sm"
          >
            {g.type === "vid" ? (
              <div className="aspect-[9/16]">
                <Clip name={g.name} />
              </div>
            ) : (
              <img src={`${MEDIA}/img-${g.name}.webp`} alt="" loading="lazy" className="w-full" />
            )}
          </div>
        ))}
      </div>
      <a
        href={POP_FEED}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
      >
        {s.galleryCta} <ArrowUpRight className="h-4 w-4" />
      </a>
    </Section>
  );
}

function Compare() {
  const s = useT().contentStudio;
  return (
    <Section eyebrow={s.compareEyebrow} title={s.compareTitle}>
      <div className="overflow-x-auto rounded-[2rem] border border-border/80 bg-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-border/80">
              <th className="p-5" />
              {s.compareCols.map((col) => (
                <th key={col} className="p-5 font-display text-base font-extrabold text-foreground">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.compareRows.map((row) => (
              <tr key={row.label} className="border-b border-border/60 last:border-0">
                <th className="p-5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {row.label}
                </th>
                {row.values.map((v, i) => (
                  <td key={i} className="p-5 text-foreground/85">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

function Platform() {
  const t = useT();
  const s = t.contentStudio;
  return (
    <Section>
      <div className="grid items-center gap-10 rounded-[2rem] border border-border/80 bg-card p-8 md:p-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>{s.platformEyebrow}</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-[1.1] text-foreground md:text-4xl">
            {s.platformTitle}
          </h2>
          <p className="mt-4 text-muted-foreground">{s.platformBody}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {t.platformsPage.popcont.stats.slice(0, 3).map((st) => (
              <div key={st.l}>
                <dt className="font-display text-2xl font-extrabold text-brand">{st.v}</dt>
                <dd className="text-xs text-muted-foreground">{st.l}</dd>
              </div>
            ))}
          </dl>
          <a
            href="https://popcont.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary"
          >
            {s.platformCta} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <img
          src={popcontProduct}
          alt="PopCont"
          loading="lazy"
          className="w-full rounded-2xl shadow-elevated"
        />
      </div>
    </Section>
  );
}

function Engage() {
  const s = useT().contentStudio;
  return (
    <Section eyebrow={s.engageEyebrow} title={s.engageTitle}>
      <ol className="grid gap-5 md:grid-cols-3">
        {s.engage.map((e, i) => (
          <li key={e.title} className="rounded-3xl border border-border/80 bg-card p-7">
            <span className="text-4xl font-light text-brand">{num(i)}</span>
            <div className="font-display mt-3 text-lg font-extrabold text-foreground">
              {e.title}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{e.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
