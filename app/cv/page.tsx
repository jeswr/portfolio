import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { resume, CV_PDF_PATH } from "@/config/resume";
import {
  firstAuthorPublications,
  coAuthoredPublications,
  type Publication,
} from "@/config/publications";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Curriculum vitae of Jesse Wright: Solid Project Lead at the Open Data Institute and DPhil candidate at the University of Oxford.",
  alternates: { canonical: `${siteConfig.url}/cv` },
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="cv-section mt-7 first:mt-0 print:mt-5">
      <h2 className="mb-3 border-b border-zinc-300 pb-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-blue-700">
        {title}
      </h2>
      {children}
    </section>
  );
}

function A({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href) return <>{children}</>;

  return (
    <a
      className="underline decoration-zinc-300 underline-offset-2 hover:decoration-blue-600"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

function PubList({ items }: { items: Publication[] }) {
  return (
    <ol className="flex flex-col gap-1.5">
      {items.map((p) => (
        <li key={p.title} className="cv-avoid-break text-[0.8rem] leading-snug">
          <A href={p.href}>
            <span className="font-medium text-zinc-900">{p.title}</span>
          </A>
          <span className="text-zinc-600">
            {" "}
            · {p.venue}
            {p.note ? ` · ${p.note}` : ""}
          </span>
        </li>
      ))}
    </ol>
  );
}

const contactLinks = [
  { label: "jeswr.org", href: siteConfig.url },
  { label: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "github.com/jeswr", href: siteConfig.links.github },
  { label: "linkedin.com/in/jeswr", href: siteConfig.links.linkedin },
  { label: "ORCID 0000-0002-5771-988X", href: siteConfig.links.orcid },
];

export default function CVPage() {
  return (
    <div className="py-8 print:py-0">
      {/* Screen-only toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="text-sm text-default-500">
          Curriculum vitae · generated from this website
        </p>
        <div className="flex gap-2">
          <PrintButton />
          <a
            download
            className="inline-flex h-8 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
            href={CV_PDF_PATH}
          >
            Download PDF
          </a>
        </div>
      </div>

      {/* The sheet: always rendered as light "paper", on screen and in print. */}
      <article
        className="cv-sheet mx-auto max-w-[210mm] rounded-xl bg-white px-8 py-10 text-zinc-800 shadow-2xl ring-1 ring-black/5 sm:px-12 print:max-w-none print:rounded-none print:p-0 print:shadow-none print:ring-0"
        id="cv"
      >
        <header className="flex flex-col gap-1 border-b-2 border-zinc-900 pb-4">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
            Jesse Wright
          </h1>
          <p className="text-[0.95rem] font-medium text-zinc-700">
            {resume.headline}
          </p>
          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[0.75rem] text-zinc-600">
            <span>{resume.location}</span>
            {contactLinks.map((l) => (
              <A key={l.href} href={l.href}>
                {l.label}
              </A>
            ))}
          </p>
        </header>

        <div className="mt-5">
          <Section title="Profile">
            <p className="text-[0.85rem] leading-relaxed">{resume.summary}</p>
          </Section>

          <Section title="Experience">
            <ol className="flex flex-col gap-4 print:gap-3">
              {resume.experience.map((r) => (
                <li key={`${r.org}-${r.start}`} className="cv-avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-[0.9rem] font-semibold text-zinc-950">
                      {r.title}
                      <span className="font-normal text-zinc-700">
                        {" · "}
                        <A href={r.orgHref}>{r.org}</A>
                      </span>
                    </h3>
                    <p className="text-[0.75rem] tabular-nums text-zinc-500">
                      {r.start} – {r.end}
                      {r.location ? ` · ${r.location}` : ""}
                    </p>
                  </div>
                  <ul className="mt-1 list-disc pl-4 text-[0.8rem] leading-snug marker:text-zinc-400">
                    {r.bullets.map((b) => (
                      <li key={b} className="mt-0.5">
                        {b}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Education">
            <ol className="flex flex-col gap-3">
              {resume.education.map((d) => (
                <li key={d.degree} className="cv-avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-[0.9rem] font-semibold text-zinc-950">
                      {d.degree}
                      <span className="font-normal text-zinc-700">
                        {" · "}
                        <A href={d.institutionHref}>{d.institution}</A>
                      </span>
                    </h3>
                    <p className="text-[0.75rem] tabular-nums text-zinc-500">
                      {d.start} – {d.end}
                    </p>
                  </div>
                  <ul className="mt-1 list-disc pl-4 text-[0.8rem] leading-snug marker:text-zinc-400">
                    {d.details.map((x) => (
                      <li key={x} className="mt-0.5">
                        {x}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Standards & open source">
            <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 print:grid-cols-2">
              {resume.standards.map((s) => (
                <li key={s.label} className="cv-avoid-break text-[0.8rem]">
                  <p className="font-semibold text-zinc-950">
                    <A href={s.href}>{s.label}</A>
                  </p>
                  <p className="text-zinc-600">{s.detail}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Selected publications">
            <h3 className="mb-1.5 text-[0.75rem] font-semibold text-zinc-500">
              First author
            </h3>
            <PubList items={firstAuthorPublications} />
            <h3 className="mb-1.5 mt-3 text-[0.75rem] font-semibold text-zinc-500">
              Co-authored
            </h3>
            <PubList items={coAuthoredPublications} />
          </Section>

          <Section title="Selected talks">
            <ul className="flex flex-col gap-1.5">
              {resume.talks.map((t) => (
                <li
                  key={t.title}
                  className="cv-avoid-break text-[0.8rem] leading-snug"
                >
                  <A href={t.href}>
                    <span className="font-medium text-zinc-900">{t.title}</span>
                  </A>
                  <span className="text-zinc-600">
                    {" "}
                    · {t.event} {t.year}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Skills">
            <dl className="grid gap-x-6 gap-y-1.5 text-[0.8rem] sm:grid-cols-2 print:grid-cols-2">
              {resume.skills.map((s) => (
                <div key={s.group} className="cv-avoid-break">
                  <dt className="font-semibold text-zinc-950">{s.group}</dt>
                  <dd className="text-zinc-600">{s.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </article>
    </div>
  );
}
