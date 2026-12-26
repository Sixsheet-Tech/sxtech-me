/*
 * Building blocks shared by the Services hub, the three service pages and the
 * home page: service cards, the comparison table, FAQ and cross-links.
 */
import { Link } from "@tanstack/react-router";
import { ArrowRight, Plus } from "lucide-react";
import { Section } from "@/components/site/Shell";
import { useLocalePath, useT } from "@/lib/i18n";
import { SERVICES, type ServiceKey } from "@/lib/services";
import { num } from "@/lib/site-content";

/** The three services as cards; `exclude` hides the current service on its own page. */
export function ServiceCards({ exclude }: { exclude?: ServiceKey }) {
  const c = useT().serviceCatalog;
  const L = useLocalePath();
  const list = SERVICES.map((s, i) => ({ ...s, i, copy: c.items[i] })).filter(
    (s) => s.key !== exclude,
  );
  return (
    <div className={`grid gap-6 ${list.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
      {list.map(({ key, path, icon: Icon, i, copy }) => {
        const featured = key === "build" && list.length === 3;
        return (
          <Link
            key={key}
            to={L(path)}
            className={`group flex flex-col rounded-[2rem] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow ${
              featured ? "bg-gradient-ink text-white" : "border border-border/80 bg-card"
            }`}
          >
            <div className="flex items-center justify-between">
              <div
                className={`grid h-12 w-12 place-items-center rounded-2xl ${
                  featured
                    ? "bg-white/10 text-[color:var(--brand-lilac)]"
                    : "bg-secondary text-brand"
                }`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <span
                className={`text-4xl font-light ${featured ? "text-white/30" : "text-brand/40"}`}
              >
                {num(i)}
              </span>
            </div>
            <div
              className={`font-display mt-6 text-sm font-extrabold uppercase tracking-[0.18em] ${
                featured ? "text-[color:var(--brand-lilac)]" : "text-brand"
              }`}
            >
              {copy.verb}
            </div>
            <h3 className="mt-1 text-2xl font-extrabold leading-tight">{copy.name}</h3>
            <p className={`mt-3 text-sm ${featured ? "text-white/75" : "text-muted-foreground"}`}>
              {copy.short}
            </p>
            {key === "create" && (
              <span
                className={`mt-4 inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                  featured ? "bg-white/10 text-white" : "bg-secondary text-brand"
                }`}
              >
                {c.poweredBy}
              </span>
            )}
            <span
              className={`mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold ${
                featured ? "text-white group-hover:text-[color:var(--brand-lilac)]" : "text-brand"
              }`}
            >
              {copy.cta}{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/** Challenge → service comparison, so a visitor can self-select. */
export function ServiceChooser() {
  const c = useT().serviceCatalog;
  const L = useLocalePath();
  const rows = ["need", "deliver", "outcome", "model"] as const;
  return (
    <div className="overflow-x-auto rounded-[2rem] border border-border/80 bg-card">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead>
          <tr className="border-b border-border/80">
            <th className="w-[18%] p-5" />
            {SERVICES.map(({ key, path }, i) => (
              <th key={key} className="p-5 align-bottom">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                  {num(i)} · {c.items[i].verb}
                </div>
                <Link
                  to={L(path)}
                  className="font-display mt-1 block text-lg font-extrabold text-foreground hover:text-brand"
                >
                  {c.items[i].name}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r} className="border-b border-border/60 last:border-0">
              <th className="p-5 align-top text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {c.labels[r]}
              </th>
              {c.items.map((it) => (
                <td
                  key={it.name}
                  className={`p-5 align-top ${r === "need" ? "font-semibold text-foreground" : "text-foreground/80"}`}
                >
                  {it[r]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** FAQ list; the same items feed the FAQPage JSON-LD in lib/seo.ts. Open/close uses native <details>, so it works without JS. */
export function ServiceFaq({ service }: { service: ServiceKey }) {
  const f = useT().serviceFaq;
  return <FaqSection eyebrow={f.eyebrow} title={f.title} items={f[service]} />;
}

export function FaqSection({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: { q: string; a: string }[];
}) {
  return (
    <Section eyebrow={eyebrow} title={title}>
      <div className="max-w-3xl divide-y divide-border/70 rounded-3xl border border-border/80 bg-card">
        {items.map((item) => (
          <details key={item.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-semibold text-foreground">
              {item.q}
              <Plus className="mt-0.5 h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-3 text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/** "Other services" strip at the bottom of each service page. */
export function OtherServices({ current }: { current: ServiceKey }) {
  const c = useT().serviceCatalog;
  return (
    <Section eyebrow={c.other}>
      <ServiceCards exclude={current} />
    </Section>
  );
}
