import { Link } from "@nextui-org/link";
import NextImage from "next/image";

import { siteConfig } from "@/config/site";
import {
  type Publication,
  firstAuthorPublications,
  coAuthoredPublications,
} from "@/config/publications";
import { resume, CV_PDF_PATH } from "@/config/resume";
import { title, subtitle } from "@/components/primitives";
import headshot from "@/public/jesse-wright.jpg";

// The maintainer's WebID document. The page is BOTH the human-readable homepage
// and, when content-negotiated to Turtle/JSON-LD (see middleware.ts), a valid
// Solid WebID profile. The RDFa below describes <#me> (https://jeswr.org/#me);
// it is the WebID/Turtle layer and MUST be kept in sync with the JSON-LD in the
// <head> (app/layout.tsx) which describes the same entity for SEO.

type Project = {
  name: string;
  // "App" or "Library" — labels each card so the gallery reads honestly.
  kind: string;
  href?: string;
  blurb: string;
};

// What Jesse is building — an apps/tools gallery. Flagship work leads; each card
// is labelled App or Library. Links are verified to resolve publicly before use;
// a card with no public link omits the link rather than pointing at a 404.
const flagshipProjects: Project[] = [
  {
    name: "SPARQ",
    kind: "App · research · experimental",
    href: "https://github.com/jeswr/sparq",
    // Keep this wording aligned with the project's own posture: the repo carries a
    // `status: experimental` badge and its SECURITY.md states the zero-knowledge
    // verifier is pending external audit and must not be relied on in production.
    // Do not restate the ZK guarantee as delivered.
    blurb:
      "Experimental research into privacy-preserving query verification: zero-knowledge proofs that a SPARQL query result is correct over RDF and Verifiable Credentials. Pre-1.0; the cryptography is pending external audit.",
  },
  {
    name: "EYE JS",
    kind: "Library · live",
    href: "https://github.com/eyereasoner/eye-js",
    blurb:
      "A client-side N3 and RDF Surfaces reasoning engine — the EYE reasoner compiled to WebAssembly so it runs in the browser.",
  },
  {
    name: "N3.js",
    kind: "Library · live",
    href: "https://github.com/rdfjs/N3.js",
    blurb:
      "A fast, spec-compliant streaming RDF parser and serializer for JavaScript. Jesse is a core maintainer.",
  },
  {
    name: "Pod Manager",
    kind: "App",
    // The repo is public, but a live app is the more useful link for an App card.
    href: "https://app.solid-test.jeswr.org",
    blurb:
      "A modern app for managing a Solid Pod — profile, type index, sharing, and file and data views.",
  },
  {
    name: "Solid App Store",
    kind: "App",
    href: "https://github.com/jeswr/solid-app-store",
    blurb:
      "Discover and launch every app in the Solid suite. The catalog is itself Linked Data (a DCAT dataset).",
  },
];

const recommendedProjects: Project[] = [
  {
    name: "solid-issues",
    kind: "App",
    href: "https://github.com/jeswr/solid-issues",
    blurb: "An issue tracker that stores your issues in your own Solid Pod.",
  },
  {
    name: "create-solid-app",
    kind: "Library · DX · prototype",
    href: "https://github.com/jeswr/create-solid-app",
    // NB: this package is `private: true` at 0.0.0-prototype and is deliberately not
    // published. The name `create-solid-app` on npm belongs to a different author, so
    // `npx create-solid-app` does NOT run this — do not reinstate that instruction.
    blurb:
      "A prototype scaffolder for new Solid apps with the suite conventions baked in. Unpublished — clone the repo to try it.",
  },
  {
    name: "solid-components",
    kind: "Library",
    href: "https://github.com/jeswr/solid-components",
    blurb: "Declarative, codegen-friendly Solid Web Components built on Lit 3.",
  },
  {
    name: "The Pod Apps",
    kind: "App",
    href: "https://github.com/jeswr?tab=repositories&q=pod-",
    blurb:
      "A family of Solid-native apps: music, drive, photos, money, health, docs, mail, and chat.",
  },
  {
    name: "OSS → Solid forks",
    kind: "App",
    href: "https://github.com/jeswr?tab=repositories&q=excalidraw",
    blurb:
      "Popular open-source apps re-homed onto Solid Pods: Linkding, Elk, Excalidraw, Miniflux, and Actual.",
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="group flex flex-col rounded-2xl border border-default-200 bg-content1/40 p-5 transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/5">
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-lg font-semibold">
          {project.href ? (
            <Link isExternal href={project.href}>
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </h4>
        <span className="shrink-0 rounded-full bg-default-100 px-2.5 py-0.5 text-xs font-medium text-default-600">
          {project.kind}
        </span>
      </div>
      <p className="mt-2 text-default-600">{project.blurb}</p>
    </li>
  );
}

function PublicationCard({ publication }: { publication: Publication }) {
  return (
    <li className="rounded-2xl border border-default-200 bg-content1/40 p-5 transition hover:border-primary/60">
      <p className="font-medium">
        {publication.href ? (
          <Link isExternal href={publication.href}>
            {publication.title}
          </Link>
        ) : (
          publication.title
        )}
      </p>
      <p className="mt-1 text-sm text-default-500">
        {publication.venue}
        {publication.note ? ` · ${publication.note}` : ""}
      </p>
    </li>
  );
}

export default function Home() {
  return (
    <div
      // RDFa: the homepage IS the WebID document. about="#me" resolves to
      // https://jeswr.org/#me against the page base. Prefixes (foaf/schema/solid/
      // space/ldp/...) are declared on the wrapper in app/layout.tsx.
      // eslint-disable-next-line react/no-unknown-property
      about="#me"
      className="flex flex-col gap-16 py-8 md:py-12"
      // eslint-disable-next-line react/no-unknown-property
      typeof="foaf:Person schema:Person"
    >
      {/* Hero */}
      <section className="relative flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
        {/* Decorative glow behind the hero. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-full max-w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#5EA2EF]/25 via-[#0072F5]/15 to-transparent blur-3xl"
        />
        <div className="flex-1 text-center md:text-left">
          <p className="mb-5 flex w-fit mx-auto md:mx-0 flex-wrap items-center justify-center gap-2 rounded-full border border-default-200 bg-content1/60 px-3 py-1 text-xs font-medium text-default-600 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Solid Lead, ODI
            <span aria-hidden className="text-default-300">
              /
            </span>
            DPhil, Oxford
            <span aria-hidden className="text-default-300">
              /
            </span>
            W3C spec editor
          </p>
          <h1 className={title({ size: "lg" })}>
            Trustworthy AI for a&nbsp;
            <span className={title({ color: "blue", size: "lg" })}>
              decentralized Web
            </span>
          </h1>
          <p className={subtitle({ fullWidth: true })}>
            <span
              // eslint-disable-next-line react/no-unknown-property
              property="foaf:name schema:name"
            >
              Jesse Wright
            </span>{" "}
            — Solid Lead at the Open Data Institute · DPhil candidate,
            University of Oxford
          </p>
          <p className="mt-2 text-default-600 max-w-xl mx-auto md:mx-0">
            Jesse Wright is the{" "}
            <Link isExternal href={siteConfig.links.odiProfile}>
              Solid Project Lead at the Open Data Institute
            </Link>{" "}
            (ODI) and a{" "}
            <Link isExternal href={siteConfig.links.oxfordProfile}>
              DPhil candidate at the University of Oxford
            </Link>{" "}
            (Jesus College; Department of Computer Science, Human-Centred
            Computing group), where his research focuses on trustworthy AI for
            the Web and decentralized data architectures.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
            <Link
              className="rounded-full bg-primary px-5 py-2 font-medium text-primary-foreground hover:opacity-90"
              href="#projects"
            >
              View projects
            </Link>
            <Link
              className="rounded-full border border-default-300 px-5 py-2 font-medium text-foreground hover:border-primary"
              href="/cv"
            >
              CV
            </Link>
            <Link
              isExternal
              className="rounded-full px-5 py-2 font-medium"
              href={`mailto:${siteConfig.email}`}
              property="schema:email"
            >
              Get in touch
            </Link>
          </div>
        </div>
        <div className="shrink-0">
          <NextImage
            priority
            alt="Jesse Wright"
            className="rounded-3xl shadow-2xl ring-1 ring-default-200"
            height={200}
            // schema:image + foaf:img point at the self-hosted profile photo.
            property="schema:image foaf:img"
            src={headshot}
            width={200}
          />
        </div>
      </section>

      {/* About */}
      <section className="scroll-mt-20" id="about">
        <h2 className={title({ size: "sm" })}>About</h2>
        <div className="mt-4 flex flex-col gap-4 text-default-700 max-w-3xl">
          {/* The schema:description literal stays on a clean, link-free sentence
              so the WebID profile carries a tidy description; the linked, more
              readable prose follows in the paragraphs below. */}
          <p
            // eslint-disable-next-line react/no-unknown-property
            property="schema:description"
          >
            Jesse Wright leads the{" "}
            <Link isExternal href="https://solidproject.org">
              Solid
            </Link>{" "}
            Project at the{" "}
            <Link isExternal href="https://theodi.org">
              Open Data Institute
            </Link>
            . There he coordinates the technical architecture, the
            specifications, and the open-source ecosystem.
          </p>
          <p>
            He is also a DPhil candidate at the{" "}
            <Link isExternal href="https://www.ox.ac.uk">
              University of Oxford
            </Link>
            , at{" "}
            <Link isExternal href="https://www.jesus.ox.ac.uk">
              Jesus College
            </Link>
            . He started in September 2023, in the{" "}
            <Link isExternal href={siteConfig.links.oxfordProfile}>
              Department of Computer Science
            </Link>{" "}
            (Human-Centred Computing group). His supervisors are{" "}
            <Link
              isExternal
              href="https://www.cs.ox.ac.uk/people/nigel.shadbolt/"
            >
              Nigel Shadbolt
            </Link>{" "}
            and{" "}
            <Link isExternal href="https://www.cs.ox.ac.uk/people/jun.zhao/">
              Jun Zhao
            </Link>
            , and he is a{" "}
            <Link isExternal href={siteConfig.links.oxfordMartinProfile}>
              member
            </Link>{" "}
            of the Oxford Martin{" "}
            <Link
              isExternal
              href="https://www.oxfordmartin.ox.ac.uk/programmes/ethical-web-and-data-architectures"
            >
              EWADA
            </Link>{" "}
            programme. His research is on trustworthy AI for the Web,
            decentralized data, and query engines that prove their results with
            zero-knowledge proofs.
          </p>
          <p>
            Before Oxford he was a Software Engineer at{" "}
            <Link isExternal href="https://www.inrupt.com">
              Inrupt
            </Link>
            . He also worked at the Software Innovation Institute and the
            Australian National University, where he earned a Bachelor of
            Philosophy (Science) (Honours) in pure mathematics and computer
            science and won the university medal for his thesis.
          </p>
        </div>
      </section>

      {/* Experience — summarised from config/resume.ts (the CV's source of truth) */}
      <section className="scroll-mt-20" id="experience">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={title({ size: "sm" })}>Experience</h2>
          <div className="flex gap-4 text-sm">
            <Link href="/cv">Full CV →</Link>
            <Link download href={CV_PDF_PATH}>
              PDF
            </Link>
          </div>
        </div>
        <ol className="mt-6 relative border-l border-default-200 ml-1.5 flex flex-col gap-6">
          {resume.experience.slice(0, 6).map((role) => (
            <li key={`${role.org}-${role.start}`} className="relative pl-6">
              <span
                aria-hidden
                className={`absolute -left-[6px] top-1.5 h-2.5 w-2.5 rounded-full ${
                  role.end === "Present" ? "bg-primary" : "bg-default-300"
                }`}
              />
              <p className="text-xs font-medium uppercase tracking-wide text-default-500">
                {role.start} – {role.end}
              </p>
              <h3 className="mt-0.5 text-lg font-semibold">
                {role.title}
                <span className="font-normal text-default-500">
                  {" "}
                  · {role.org}
                </span>
              </h3>
              <p className="mt-1 text-default-600 max-w-3xl">
                {role.bullets[0]}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Projects */}
      <section className="scroll-mt-20" id="projects">
        <h2 className={title({ size: "sm" })}>Projects</h2>
        <p className="mt-2 text-default-600 max-w-3xl">
          A gallery of the apps and tools Jesse is building across the Solid
          suite and the Linked Data ecosystem.
        </p>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-default-500">
          Flagship
        </h3>
        <ul className="mt-4 grid gap-6 sm:grid-cols-2">
          {flagshipProjects.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </ul>

        <h3 className="mt-10 text-sm font-semibold uppercase tracking-wide text-default-500">
          More work
        </h3>
        <ul className="mt-4 grid gap-6 sm:grid-cols-2">
          {recommendedProjects.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </ul>
      </section>

      {/* Research / publications */}
      <section className="scroll-mt-20" id="research">
        <h2 className={title({ size: "sm" })}>Selected publications</h2>
        <p className="mt-2 text-default-600 max-w-3xl">
          Jesse&apos;s research covers trustworthy, neuro-symbolic AI for the
          Web and SPARQL query engines that produce zero-knowledge proofs of
          data provenance. The full list is on{" "}
          <Link isExternal href={siteConfig.links.scholar}>
            Google Scholar
          </Link>
          ,{" "}
          <Link isExternal href={siteConfig.links.orcid}>
            ORCID
          </Link>
          , and{" "}
          <Link isExternal href="https://dblp.org/pid/189/1514.html">
            DBLP
          </Link>
          .
        </p>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-default-500">
          First author
        </h3>
        <ul className="mt-4 flex flex-col gap-4">
          {firstAuthorPublications.map((pub) => (
            <PublicationCard key={pub.title} publication={pub} />
          ))}
        </ul>

        <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-default-500">
          Co-authored
        </h3>
        <ul className="mt-4 flex flex-col gap-4">
          {coAuthoredPublications.map((pub) => (
            <PublicationCard key={pub.title} publication={pub} />
          ))}
        </ul>
      </section>

      {/* Writing */}
      <section className="scroll-mt-20" id="writing">
        <h2 className={title({ size: "sm" })}>Writing</h2>
        <p className="mt-2 text-default-600 max-w-3xl">
          Jesse writes about Solid, decentralized data, and the Semantic Web on
          his blog.
        </p>
        <div className="mt-4">
          <Link
            isExternal
            className="font-medium"
            href={siteConfig.links.blog}
            size="lg"
          >
            Read the blog →
          </Link>
        </div>
      </section>

      {/* WebID profile metadata for <#me>. Rendered but visually hidden — these
          carry the Solid-OIDC issuer, storage, inbox, type index, and sameAs
          links that make this page a working WebID document under Turtle conneg.
          They are not user-facing chrome, hence aria-hidden + sr-only. */}
      <div aria-hidden className="sr-only">
        {/* IRI-valued WebID properties. We use <span rel=… resource=…> rather than
            <a href=…>: the `resource` attribute supplies the object IRI for RDFa
            (rel + resource → an object-IRI triple, NOT a literal) WITHOUT making
            the element focusable. An <a href> here would create invisible keyboard
            tab stops inside this aria-hidden block — a WCAG violation. Each span
            hangs off the about="#me" subject. */}
        {/* eslint-disable react/no-unknown-property */}
        <span rel="solid:oidcIssuer" resource={siteConfig.oidcIssuer} />
        <span rel="space:storage" resource={siteConfig.pod.storage} />
        <span rel="ldp:inbox" resource={siteConfig.pod.inbox} />
        <span
          rel="solid:publicTypeIndex"
          resource={siteConfig.pod.publicTypeIndex}
        />
        {/* The WebID→agent pointer (agentic-Solid M1: "the WebID points to an
            agent"). Links <#me> to the staged, self-describing ANP/RDF Agent
            Description on Jesse's pod. The co-located A2A JSON card points back
            to this exact description IRI through x-solid.agentDescription.
            interop:hasAuthorizationAgent ALONE — the SAI "agent that represents
            you" (discoverAgent's priority predicate). NOT schema:agent:
            schema.org defines `agent` on Action, not Person, so it is
            domain-incorrect on <#me> — and redundant once the correct
            Solid-interop predicate is present. A WebID-profile (RDFa) triple,
            like solid:oidcIssuer; deliberately NOT mirrored into the head
            JSON-LD. */}
        <span
          rel="interop:hasAuthorizationAgent"
          resource={siteConfig.pod.agentDescription}
        />
        {/* schema:sameAs + rdfs:seeAlso for the full identity set. These URLs are
            profile/account PAGES about Jesse (GitHub, Google Scholar, the ODI
            and Oxford people pages, the blog, …) — reference pages that
            unambiguously indicate the item's identity, NOT OWL-identical copies
            of the person resource. So we use schema:sameAs (exactly "the URL of
            a reference page that unambiguously indicates the item's identity")
            + rdfs:seeAlso ("see also"), NOT owl:sameAs — asserting owl:sameAs to
            a page would wrongly merge the person with those pages under OWL. */}
        {siteConfig.sameAs.map((url) => (
          <span key={url} rel="schema:sameAs rdfs:seeAlso" resource={url} />
        ))}
        {/* owl:sameAs is reserved for the ONE genuinely person-denoting IRI: the
            ORCID iD. https://orcid.org/0000-0002-5771-988X is, under ORCID's own
            linked-data model, an identifier for the RESEARCHER (it dereferences
            to RDF describing the Person), not a page about them — so it IS
            owl-identical to <#me>. Asserting owl:sameAs here strengthens the
            WebID as a scholarly identity hub and lets reasoners merge Jesse's
            ORCID-published works into the <#me> entity, WITHOUT the
            page-conflation hazard that blocks owl:sameAs for the URLs above. */}
        <span rel="owl:sameAs" resource={siteConfig.links.orcid} />
        {/* eslint-enable react/no-unknown-property */}
      </div>
    </div>
  );
}
