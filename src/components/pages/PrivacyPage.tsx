import { Eyebrow, PageShell } from "@/components/site/Shell";
import { CONTACT } from "@/lib/site-content";
import { useT } from "@/lib/i18n";

export function PrivacyPage() {
  const p = useT().privacyPage;
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-6 pt-14 pb-20 md:pt-20">
        <Eyebrow>{p.eyebrow}</Eyebrow>
        <h1 className="text-balance text-4xl font-extrabold leading-[1.1] text-foreground md:text-5xl">
          {p.title}
        </h1>
        <p className="mt-6 text-pretty text-muted-foreground md:text-lg">{p.intro}</p>
        {p.sections.map((s) => (
          <section key={s.title} className="mt-10">
            <h2 className="text-xl font-extrabold text-foreground">{s.title}</h2>
            <p className="mt-2 text-pretty text-muted-foreground">{s.body}</p>
          </section>
        ))}
        <p className="mt-10 font-semibold text-foreground">
          <a href={`mailto:${CONTACT.email}`} className="text-brand hover:underline">
            {CONTACT.email}
          </a>
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{p.updated}</p>
      </article>
    </PageShell>
  );
}
