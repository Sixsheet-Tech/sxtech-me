import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Building2, CheckCircle2, Hash, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Eyebrow, PageShell, Section } from "@/components/site/Shell";
import { TOPICS, validateContactSearch, type Topic } from "@/lib/contact";
import { CONTACT, TEAM } from "@/lib/site-content";
import { useLang, useLocalePath, useT } from "@/lib/i18n";

export function ContactPage() {
  const c = useT().contactPage;
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-6 pt-14 pb-2 md:pt-20">
        <Eyebrow>{c.eyebrow}</Eyebrow>
        <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.02] text-foreground md:text-6xl">
          {c.titleA}
          <span className="text-brand">{c.titleB}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">
          {c.sub}
        </p>
      </section>
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <ContactForm />
          <ContactDetails />
        </div>
      </Section>
    </PageShell>
  );
}

function ContactForm() {
  const c = useT().contactPage;
  const services = useT().serviceCatalog.items;
  const lang = useLang();
  const L = useLocalePath();
  const topic = useRouterState({
    select: (s) => validateContactSearch(s.location.search as Record<string, unknown>).topic,
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed" | "invalid">("idle");
  const [mailto, setMailto] = useState("");
  const topicLabels = [...services.map((s) => s.name), c.topicOther];

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const picked = topicLabels[TOPICS.indexOf(d.topic as Topic)] ?? c.topicOther;
    const body = [
      `${c.name}: ${d.name}`,
      `${c.email}: ${d.email}`,
      `${c.phone}: ${d.phone}`,
      `${c.company}: ${d.company}`,
      `${c.topicLabel}: ${picked}`,
      "",
      d.message,
    ].join("\n");
    setMailto(
      `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${c.subject} — ${d.name}`)}&body=${encodeURIComponent(body)}`,
    );
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, lang }),
      });
      setStatus(res.ok ? "sent" : res.status === 400 ? "invalid" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div
        role="status"
        className="grid place-content-center justify-items-center rounded-[2rem] border border-border/80 bg-card p-10 text-center shadow-elevated"
      >
        <CheckCircle2 className="h-12 w-12 text-brand" />
        <p className="mt-5 text-2xl font-extrabold text-foreground">{c.sentTitle}</p>
        <p className="mt-2 text-muted-foreground">{c.sentBody}</p>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-border/80 bg-card p-6 shadow-elevated md:p-10">
      <div className="eyebrow text-xs font-semibold uppercase tracking-[0.2em] text-brand">
        {c.newInquiry}
      </div>
      <form key={topic} onSubmit={onSubmit} className="mt-6 space-y-5">
        <fieldset>
          <legend className="text-sm font-medium">{c.topicLabel}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {TOPICS.map((value, i) => (
              <label
                key={value}
                className="cursor-pointer rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground has-[:checked]:border-foreground has-[:checked]:bg-foreground has-[:checked]:text-background has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
              >
                <input
                  type="radio"
                  name="topic"
                  value={value}
                  defaultChecked={value === (topic ?? "other")}
                  className="sr-only"
                />
                {topicLabels[i]}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">{c.name}</Label>
            <Input
              id="name"
              name="name"
              required
              maxLength={120}
              autoComplete="name"
              placeholder={c.namePh}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">{c.email}</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              placeholder={c.emailPh}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">{c.phone}</Label>
            <Input
              id="phone"
              name="phone"
              maxLength={80}
              autoComplete="tel"
              placeholder={c.phonePh}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">{c.company}</Label>
            <Input
              id="company"
              name="company"
              maxLength={160}
              autoComplete="organization"
              placeholder={c.companyPh}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">{c.message}</Label>
          <Textarea
            id="message"
            name="message"
            required
            maxLength={5000}
            rows={5}
            placeholder={c.messagePh}
          />
        </div>
        {/* Honeypot for bots; hidden from people and assistive tech. */}
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="absolute -left-[9999px] h-px w-px"
        />
        <Button
          type="submit"
          size="lg"
          disabled={status === "sending"}
          className="h-12 w-full rounded-full bg-gradient-primary px-8 text-base font-semibold text-white shadow-glow hover:opacity-95"
        >
          {status === "sending" ? c.sending : c.send} <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        {status === "invalid" && (
          <p role="alert" className="text-center text-sm text-destructive">
            {c.invalid}
          </p>
        )}
        {status === "failed" && (
          <div role="alert" className="rounded-2xl bg-secondary p-5 text-sm text-foreground">
            <p>{c.failed}</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-brand">
              <a href={mailto} className="underline-offset-4 hover:underline">
                {c.failedEmail}
              </a>
              <a href={CONTACT.phoneHref} className="underline-offset-4 hover:underline">
                {CONTACT.phone}
              </a>
            </div>
          </div>
        )}
        <p className="text-center text-xs text-muted-foreground">
          {c.privacyNote}{" "}
          <Link to={L("/privacy")} className="underline underline-offset-4 hover:text-foreground">
            {c.privacyLink}
          </Link>
        </p>
      </form>
    </div>
  );
}

function ContactDetails() {
  const c = useT().contactPage;
  const lang = useLang();
  const L = useLocalePath();
  const items = [
    { icon: Mail, label: c.labelEmail, value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: c.labelPhone, value: CONTACT.phone, href: CONTACT.phoneHref },
    {
      icon: MapPin,
      label: c.labelOffice,
      value: lang === "th" ? CONTACT.address : CONTACT.addressEn,
    },
    { icon: Building2, label: c.labelCompany, value: c.companyValue },
    { icon: Hash, label: c.labelRegistration, value: CONTACT.registration },
  ];
  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-border/80 bg-card p-8">
        <ul className="space-y-5">
          {items.map((it) => (
            <li key={it.label} className="flex gap-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-brand">
                <it.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="eyebrow text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {it.label}
                </div>
                {it.href ? (
                  <a href={it.href} className="font-semibold text-foreground hover:text-brand">
                    {it.value}
                  </a>
                ) : (
                  <div className="text-sm leading-relaxed text-foreground">{it.value}</div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Link
        to={L("/about")}
        hash="team"
        className="group flex items-center justify-between rounded-[2rem] border border-border/80 bg-card p-6 transition-all hover:shadow-glow"
      >
        <div className="flex -space-x-3">
          {TEAM.map((m) => (
            <img
              key={m.name}
              src={m.photo}
              alt={m.name}
              className="h-11 w-11 rounded-full border-2 border-card object-cover object-top"
            />
          ))}
        </div>
        <span className="flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-brand">
          {c.meetTeam} <ArrowRight className="h-4 w-4" />
        </span>
      </Link>
    </div>
  );
}
