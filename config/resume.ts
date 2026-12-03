// Single source of truth for Jesse's CV / resume. Rendered at /cv (app/cv/page.tsx),
// summarised in the homepage "Experience" section, and printed to
// public/jesse-wright-cv.pdf by `npm run cv:pdf` (scripts/cv-pdf.mjs).
//
// Edit facts HERE, then regenerate the PDF. Publications live in
// config/publications.ts and are shared with the homepage.

// Path of the pre-built PDF in public/ (regenerate with `npm run cv:pdf`).
export const CV_PDF_PATH = "/jesse-wright-cv.pdf";

export type Role = {
  title: string;
  org: string;
  orgHref?: string;
  location?: string;
  // Free-text dates so partial dates ("2024") and ranges read naturally.
  start: string;
  end: string; // "Present" for current roles
  bullets: string[];
};

export type Degree = {
  degree: string;
  institution: string;
  institutionHref?: string;
  start: string;
  end: string;
  details: string[];
};

export type Talk = {
  title: string;
  event: string;
  year: string;
  href?: string;
};

export const resume = {
  headline:
    "Solid Project Lead, Open Data Institute · DPhil candidate, University of Oxford",
  location: "Oxford, United Kingdom",
  summary:
    "Researcher and engineer working on trustworthy AI for a decentralized Web. I lead the Solid Project at the Open Data Institute, edit the W3C Linked Web Storage Protocol, and maintain widely used open-source Linked Data tooling (N3.js, EYE JS, Comunica). My DPhil at Oxford builds query engines that prove, with zero-knowledge proofs, that their results were derived from trusted sources.",

  experience: [
    {
      title: "Solid Project Lead",
      org: "Open Data Institute (ODI)",
      orgHref: "https://theodi.org/",
      location: "London, UK",
      start: "2024",
      end: "Present",
      bullets: [
        "Lead the Solid Project, the suite of Web standards initiated by Sir Tim Berners-Lee for decentralized data storage, verifiable identity and interoperable data sharing.",
        "Coordinate Solid's technical architecture, specification development and open-source ecosystem, and its community and governance.",
        "Represent Solid in policy and industry settings, including ODI analysis of the UK Data (Use and Access) Bill and the Solid Symposium 2026.",
      ],
    },
    {
      title: "DPhil Researcher, Computer Science",
      org: "University of Oxford, Human-Centred Computing group",
      orgHref: "https://www.cs.ox.ac.uk/people/jesse.wright/",
      location: "Oxford, UK",
      start: "Sep 2023",
      end: "Present",
      bullets: [
        "Research on trusted neuro-symbolic AI for the Web within the Oxford Martin Ethical Web and Data Architectures (EWADA) programme, supervised by Sir Nigel Shadbolt and Prof. Jun Zhao.",
        "Building SPARQL query engines that produce zero-knowledge proofs of data provenance over RDF and Verifiable Credentials (SPARQ, in Rust).",
        "Designing architectures that let decentralized personal agents negotiate and act on users' behalf over Solid.",
      ],
    },
    {
      title: "Teaching (casual)",
      org: "Department of Computer Science, University of Oxford",
      orgHref: "https://www.cs.ox.ac.uk/",
      location: "Oxford, UK",
      start: "Feb 2026",
      end: "Jun 2026",
      bullets: [
        "Taught for the Department of Computer Science across Hilary and Trinity terms 2026.",
      ],
    },
    {
      title: "Software Engineer",
      org: "Inrupt",
      orgHref: "https://www.inrupt.com/",
      location: "Remote",
      start: "Jun 2022",
      end: "2023",
      bullets: [
        "Prototyped components of the Solid data stack, and developed software and standards for Solid and the Semantic Web.",
      ],
    },
    {
      title: "Software Developer",
      org: "Software Innovation Institute, Australian National University",
      location: "Canberra, Australia",
      start: "Jan 2022",
      end: "Jun 2022",
      bullets: [
        "Developed and deployed Solid technologies to support the security and sovereignty of health data in Indigenous communities.",
      ],
    },
    {
      title: "Analyst & Software Developer",
      org: "Australian Government",
      location: "Canberra, Australia",
      start: "Jul 2021",
      end: "Apr 2022",
      bullets: [
        "Analysis work, including developing and deploying software to production systems.",
      ],
    },
    {
      title: "Research Assistant",
      org: "Australian National University",
      location: "Canberra, Australia",
      start: "Nov 2019",
      end: "Dec 2020",
      bullets: [
        "Research and development of Semantic Web technologies, including the Schímatos SHACL-based form generator and on2ts (both published at ISWC 2020).",
      ],
    },
    {
      title: "Sessional Academic (Tutor)",
      org: "ANU College of Engineering and Computer Science",
      location: "Canberra, Australia",
      start: "Jul 2019",
      end: "Dec 2021",
      bullets: [
        "Taught programming labs for COMP1730 (Programming for Scientists) and COMP1130 (Advanced Programming as Problem Solving) across five semesters.",
      ],
    },
    {
      title: "Textbook & Examination Writer / Reviewer",
      org: "Cambridge University Press",
      location: "Remote",
      start: "Nov 2018",
      end: "Jan 2020",
      bullets: [
        "Wrote, reviewed and corrected senior-secondary mathematics textbooks and assessments for the Australian curriculum.",
      ],
    },
  ] satisfies Role[],

  education: [
    {
      degree: "DPhil in Computer Science",
      institution: "University of Oxford (Jesus College)",
      institutionHref: "https://www.ox.ac.uk/",
      start: "2023",
      end: "Present",
      details: [
        "Thesis area: provable provenance and privacy-preserving queries in decentralised data architectures.",
      ],
    },
    {
      degree: "Bachelor of Philosophy (Science) (Honours)",
      institution: "Australian National University",
      institutionHref: "https://www.anu.edu.au/",
      start: "2019",
      end: "2022",
      details: [
        "Majors in pure mathematics and computer science.",
        "University Medal for the honours thesis “Performant Interoperable Reasoning on a Decentralised Semantic Web”.",
      ],
    },
  ] satisfies Degree[],

  standards: [
    {
      label: "Editor, W3C Linked Web Storage Protocol 1.0",
      detail: "Linked Web Storage Working Group (with Erich Bremer)",
      href: "https://www.w3.org/TR/lws10-core/",
    },
    {
      label: "Core maintainer, N3.js",
      detail:
        "Streaming RDF parser/serializer for JavaScript (800+ GitHub stars)",
      href: "https://github.com/rdfjs/N3.js",
    },
    {
      label: "Lead developer, EYE JS",
      detail: "The EYE Notation3 reasoner compiled to WebAssembly",
      href: "https://github.com/eyereasoner/eye-js",
    },
    {
      label: "Maintainer and contributor, Comunica and LDflex",
      detail: "Knowledge-graph query engine and Linked Data DSL for JavaScript",
      href: "https://github.com/comunica/comunica",
    },
  ],

  talks: [
    {
      title:
        "Are current standards enough? Towards Verifiable Credentials with expressive zero knowledge query",
      event: "FOSDEM, Digital Wallets and Verifiable Credentials track",
      year: "2025",
      href: "https://archive.fosdem.org/2025/schedule/speaker/jesse_wright/",
    },
    {
      title: "Solid & Better Deal for Data: Communities for data empowerment",
      event: "MyData Conference",
      year: "2025",
      href: "https://conference.mydata.org/2025/speaker/1918432/jesse-wright",
    },
    {
      title:
        "DSSC, Data Spaces and Solid: Stacks and Building Blocks for a Connected Ecosystem",
      event: "MyData Conference",
      year: "2025",
      href: "https://conference.mydata.org/2025/speaker/1918432/jesse-wright",
    },
  ] satisfies Talk[],

  skills: [
    {
      group: "Languages",
      items: ["TypeScript / JavaScript", "Rust", "Python", "SQL"],
    },
    {
      group: "Semantic Web",
      items: [
        "RDF",
        "SPARQL",
        "SHACL",
        "OWL",
        "Notation3",
        "JSON-LD",
        "Reasoning",
      ],
    },
    {
      group: "Decentralized data & trust",
      items: [
        "Solid",
        "Verifiable Credentials",
        "Zero-knowledge proofs",
        "WebID / Solid-OIDC",
        "ODRL",
      ],
    },
    {
      group: "Platforms",
      items: ["Node.js", "WebAssembly", "React / Next.js", "Docker", "CI/CD"],
    },
  ],
};
