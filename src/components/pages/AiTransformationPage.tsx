import { CheckCircle2, FileCheck2, GraduationCap } from "lucide-react";
import {
  CtaBand,
  GhostButton,
  ImageCard,
  PageHero,
  PageShell,
  PrimaryButton,
  Rule,
  Section,
} from "@/components/site/Shell";
import { OtherServices, ServiceFaq } from "@/components/site/ServiceBlocks";
import { EXPERTISE_IMAGES, PROCESS_IMAGES, num } from "@/lib/site-content";
import { useT } from "@/lib/i18n";
import servicesHero from "@/assets/workshop/services-hero.jpg";
import ctaLight from "@/assets/profile/pillar-ai.jpg";

/** /services/ai-transformation — Service 03: capability building and AI adoption. */
export function AiTransformationPage() {
  const s = useT().services;
  return (
    <PageShell>
      <PageHero
        eyebrow={s.heroEyebrow}
        title={
          <>
            {s.titleA}
            <span className="text-brand">{s.titleB}</span>
          </>
        }
        subtitle={
          <>
            <strong className="text-foreground">{s.leadStrong}</strong> {s.lead}
          </>
        }
        image={servicesHero}
      >
        <div className="flex flex-wrap gap-3">
          <PrimaryButton to="/contact">{s.ctaPrimary}</PrimaryButton>
          <GhostButton to="/services">{s.ctaSecondary}</GhostButton>
        </div>
      </PageHero>
      <Process />
      <Expertise />
      <ServiceFaq service="transform" />
      <OtherServices current="transform" />
      <CtaBand image={ctaLight} />
    </PageShell>
  );
}

function Process() {
  const t = useT();
  const s = t.services;
  return (
    <Section
      id="capability"
      eyebrow={s.processEyebrow}
      title={
        <>
          {s.processA}
          <span className="text-brand">{s.processB}</span>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {t.process.map((step, i) => (
          <ImageCard key={step.title} image={PROCESS_IMAGES[i]} imgClass="aspect-[3/1]">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-light text-brand">{num(i)}</span>
              <span className="font-display text-lg font-extrabold uppercase text-foreground">
                {step.title}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{step.sub}</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground/85">
              {step.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-5">
              <div className="rounded-2xl bg-secondary p-4">
                <div className="eyebrow text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {t.common.keyDeliverable}
                </div>
                <div className="mt-1 flex items-center gap-2 font-bold text-foreground">
                  <FileCheck2 className="h-4 w-4 text-brand" /> {step.deliverable}
                </div>
              </div>
            </div>
          </ImageCard>
        ))}
      </div>
    </Section>
  );
}

function Expertise() {
  const t = useT();
  const s = t.services;
  return (
    <Section
      id="expertise"
      eyebrow={s.expEyebrow}
      title={
        <>
          {s.expA}
          <span className="text-brand">{s.expB}</span>
        </>
      }
      subtitle={s.expSub}
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {t.expertise.map((e, i) => (
          <ImageCard key={e.title} image={EXPERTISE_IMAGES[i]}>
            <div className="text-4xl font-light text-brand">{num(i)}</div>
            <div className="font-display mt-2 text-lg font-extrabold uppercase leading-tight text-foreground">
              {e.title}
            </div>
            <Rule />
            <p className="text-sm text-muted-foreground">{e.line}</p>
            <ul className="mt-4 divide-y divide-border/70 text-sm text-foreground/85">
              {e.topics.map((topic) => (
                <li key={topic} className="py-2">
                  {topic}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-4">
              <div className="flex items-center gap-3 rounded-2xl bg-secondary p-4">
                <GraduationCap className="h-6 w-6 shrink-0 text-brand" />
                <div>
                  <div className="eyebrow text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                    {t.common.popularCourse}
                  </div>
                  <div className="font-bold text-foreground">{e.course}</div>
                </div>
              </div>
            </div>
          </ImageCard>
        ))}
      </div>
    </Section>
  );
}
