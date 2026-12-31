// Single source of truth for Jesse's publications. Used by both the homepage
// (app/page.tsx) and the CV (app/cv/page.tsx), so the two can never drift.

export type Publication = {
  title: string;
  venue: string;
  note?: string;
  href?: string;
};

// First-author papers first, then co-authored — each group newest-first.
export const firstAuthorPublications: Publication[] = [
  {
    title:
      "Towards Provable Provenance and Privacy-Preserving Queries in Decentralised Data Architectures",
    venue: "ISWC 2025 (Doctoral Consortium)",
    note: "Sole author",
    href: "https://ceur-ws.org/Vol-4085/paper19.pdf",
  },
  {
    title: "N3.js Reasoner: Implementing reasoning in N3.js",
    venue: "ISWC 2024 (Posters/Demos)",
    note: "Sole author",
    href: "https://ceur-ws.org/Vol-3828/paper23.pdf",
  },
  {
    title:
      "Here's Charlie! Realising the Semantic Web vision of Agents in the age of LLMs",
    venue: "ISWC 2024 (Posters/Demos)",
    note: "Sole author",
    href: "https://ceur-ws.org/Vol-3828/paper38.pdf",
  },
  {
    title:
      "EYE JS: A client-side reasoning engine supporting Notation3 and RDF Surfaces",
    venue: "ISWC 2024 (Posters/Demos)",
    note: "1st of 3 authors",
    href: "https://ceur-ws.org/Vol-3828/paper8.pdf",
  },
  {
    title:
      "Me want cookie! Towards automated and transparent data governance on the Web",
    venue: "NXDG@SEMANTiCS 2024",
    note: "1st of 3 authors",
    href: "https://ceur-ws.org/Vol-3891/paper4.pdf",
  },
  {
    title:
      "Schímatos: A SHACL-Based Web-Form Generator for Knowledge Graph Editing",
    venue: "ISWC 2020",
    note: "1st of 5 authors",
    href: "https://doi.org/10.1007/978-3-030-62466-8_5",
  },
  {
    title: "on2ts: TypeScript generation from OWL ontologies and SHACL",
    venue: "ISWC 2020 (Demos)",
    note: "1st of 5 authors",
    href: "https://ceur-ws.org/Vol-2721/paper590.pdf",
  },
];

export const coAuthoredPublications: Publication[] = [
  {
    title:
      "Proving Soundness of SPARQL Query Results Using Selective Disclosure of RDF Datasets and Zero-Knowledge Proofs",
    venue: "ESWC 2026",
    note: "2nd of 3 authors",
    href: "https://doi.org/10.1007/978-3-032-25156-5_16",
  },
  {
    title: "Permission Manifests for Web Agents",
    venue: "arXiv 2026",
    note: "5th of 15 authors",
    href: "https://doi.org/10.48550/arXiv.2601.02371",
  },
  {
    title: "Addressing vulnerability in customer experience with AI-agents",
    venue: "Journal of Service Management (Emerald), Vol. 37(3), pp. 418–450",
    note: "2nd of 6 authors",
    href: "https://doi.org/10.1108/JOSM-04-2025-0182",
  },
  {
    title: "Introduce an Auditing Layer to Web Science",
    venue: "WebSci 2025 (Companion)",
    note: "2nd of 2 authors",
    href: "https://doi.org/10.1145/3720554.3736184",
  },
  {
    title:
      "Let's Measure the Elephant in the Room: Facilitating Personalized Automated Analysis of Privacy Policies at Scale",
    venue: "arXiv 2025",
    note: "4th of 5 authors",
    href: "https://doi.org/10.48550/arXiv.2507.14214",
  },
  {
    title:
      "An LLM-enabled semantic-centric framework to consume privacy policies",
    venue: "arXiv 2025",
    note: "4th of 5 authors",
    href: "https://doi.org/10.48550/arXiv.2509.01716",
  },
  {
    title: "Towards Computer-Using Personal Agents",
    venue: "arXiv 2025",
    note: "12th of 12 authors",
    href: "https://doi.org/10.48550/arXiv.2503.15515",
  },
  {
    title:
      "A Scalable Communication Protocol for Networks of Large Language Models",
    venue: "arXiv 2024",
    note: "3rd of 7 authors",
    href: "https://doi.org/10.48550/arXiv.2410.11905",
  },
  {
    title:
      "What's in a Pod? A Knowledge Graph Interpretation For The Solid Ecosystem",
    venue: "QuWeDa@ISWC 2022",
    note: "3rd of 6 authors",
    href: "https://ceur-ws.org/Vol-3279/paper6.pdf",
  },
  {
    title: "J2RM: An ontology-based JSON-to-RDF Mapping tool",
    venue: "ISWC 2020 (Demos)",
    note: "4th of 5 authors",
    href: "https://ceur-ws.org/Vol-2721/paper593.pdf",
  },
];
