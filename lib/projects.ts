import type { MetadataBriefProps } from "@/components/case-study/MetadataBrief";
import { seamlessHiringStrategicDecisions } from "@/lib/seamlessHiringStrategicDecisions";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  company: string;
  period: string;
  summary: string;
  role: string;
  scope: string;
  metrics: { value: string; label: string }[];
  brief?: MetadataBriefProps;
  sectionLabels?: { context?: string; problem?: string; action?: string; impact?: string };
  context: string;
  problem: string;
  action: string;
  impact: string;
  // Optional system-level case study sections
  systemEvolution?: string;
  systemImpact?: string;
  keyInsight?: string;
  tags: string[];
  featured: boolean;
  /** When true, listings and case study heroes show a Case study in progress status badge. */
  workInProgress?: boolean;
  assets?: ProjectAssets;
}

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Solid fill behind the image (e.g. #fff for screenshots). */
  backdropColor?: string;
};

export type CaseStudyBlock =
  | {
      kind: "image";
      image: ImageAsset;
      layout?: "inline" | "wide";
      treatment?: "plain" | "device";
    }
  | {
      kind: "gallery";
      images: ImageAsset[];
      columns?: 2 | 3;
      layout?: "inline" | "wide";
      treatment?: "plain" | "device";
    }
  | {
      kind: "callout";
      title: string;
      body: string;
    };

/** Card + case study lead art. When both `hero` and `thumbnails` exist, keep `thumbnails[0]` identical to `hero` (see IBEDC). Use {@link getPrimaryPreviewImage} in UI. */
export type ProjectAssets = {
  thumbnails?: [ImageAsset, ImageAsset?];
  hero?: ImageAsset;
  blocks?: CaseStudyBlock[];
  /** Optional lavender/neutral inset on `/work` and homepage listing thumbnails. */
  previewChrome?: "evidence" | "neutral";
  previewChromeSize?: "card" | "hero" | "evidence" | "neutral";
  /** Baked Figma composite (shader + media in PNG). Listing renders flat — no CSS chrome wrapper. */
  previewFlat?: boolean;
};

const placeholderThumbA: ImageAsset = {
  src: "/assets/work/_placeholders/thumb-a.svg",
  alt: "Project thumbnail placeholder",
  width: 1200,
  height: 900,
};

const placeholderThumbB: ImageAsset = {
  src: "/assets/work/_placeholders/thumb-b.svg",
  alt: "Project thumbnail placeholder (alt)",
  width: 1200,
  height: 900,
};

const placeholderHero: ImageAsset = {
  src: "/assets/work/_placeholders/hero.svg",
  alt: "Case study hero placeholder",
  width: 2400,
  height: 1350,
};

export const projects: Project[] = [
  {
    slug: "seamkit",
    title: "Seamkit",
    subtitle: "Enterprise Design System Architecture",
    category: "Design Systems",
    company: "SeamlessHR",
    period: "Dec 2023 – Present",
    summary:
      "Designed the operating foundation that enabled a growing enterprise product suite to scale without fragmenting design and engineering decisions.",
    role: "Design Systems Lead · DesignOps",
    scope:
      "Token architecture, component foundations, governance model, documentation, adoption strategy, and system health across the product organisation.",
    metrics: [
      { value: "2.49M", label: "Token insertions (2025)" },
      { value: "443K", label: "Component insertions" },
      { value: "88.9", label: "Adoption score /100" },
      { value: "91.1", label: "Trust score /100" },
    ],
    brief: {
      blocks: [
        { label: "Role", value: "Design Systems Lead · DesignOps" },
        {
          label: "Team",
          value: "2 Product Designers · 8 Engineers · 2 Product Managers · 12 product teams onboarded",
        },
        {
          label: "Responsibility",
          value: "Design Direction · Design Governance · Stakeholder Alignment · Adoption Strategy",
        },
        { label: "Timeline", value: "Dec 2023 – Present" },
        { label: "Domain", value: "Enterprise SaaS / Design Systems" },
      ],
      productImpact: [
        { value: "2.49M", label: "Token insertions (2025)" },
        { value: "443K", label: "Component insertions" },
        { value: "70%+", label: "Teams using Seamkit as new-work baseline" },
      ],
      commercialShiftTop: "Fragmented, team-owned component libraries",
      commercialShiftBottom: "→ Governed, shared enterprise design system",
      strategicDecisions: [
        {
          title: "Token architecture before components",
          body:
            "Introduced layered token architecture (primitives → semantic → component) before shipping a shared component library, trading six weeks of visible output for a system where brand updates propagate in one release cycle.",
        },
        {
          title: "Lifecycle and contribution governance",
          body:
            "Standardized component lifecycle with contribution SOP and review cadences so teams could see how decisions were made and trust the process, not just the Figma file.",
        },
        {
          title: "Co-created adoption",
          body:
            "Established shared design–development workflows through audits and working sessions before any mandate, so adoption came through influence rather than top-down enforcement.",
        },
      ],
      led: [
        "Token architecture and taxonomy",
        "Governance model and contribution SOP",
        "System health instrumentation and adoption tracking",
        "Documentation platform (Seamkit Internal Toolkit)",
        "Multi-client brand layer audit and @seamkit/brand onboarding pipeline (2026)",
      ],
      partneredOn: ["Vue component library implementation", "Figma token sync and engineering integration"],
    },
    sectionLabels: {
      context: "02  Opportunity",
      problem: "03  Evidence That Shaped the System",
      action: "04  Strategic Thesis",
      impact: "05  Outcomes and Organisational Leverage",
    },
    context:
      "SeamlessHR scaled from a single product into a multi-module HR platform — recruitment, payroll, performance management, leave, time management, and more — each built by a different product team, each with its own component library, naming conventions, and visual patterns.\n\n" +
      "Fragmentation was no longer a visual inconsistency problem. It had become operational drag. Pushing a platform-wide change — a rebrand, a compliance update, a new product line — required coordinating separately with every team. Duplicated patterns meant duplicated effort. There was no single source of truth and no one responsible for building one.\n\n" +
      "The opportunity was not to build another component library. It was to establish a governed design system that teams could build on independently without diverging from each other — and to solve the organisational problem that had made every previous attempt fail.",
    problem:
      "Three things became clear before a single token was defined.\n\n" +
      "Fragmentation had become measurable drag. Design audits across the product suite surfaced duplicated patterns: multiple button variants solving the same problem differently, inconsistent spacing systems, colour values defined and redefined per product. The cost wasn't aesthetic — it was delivery. Every time a shared pattern needed updating, it required separate coordination with each product team. Not a scaling inefficiency. A structural ceiling.\n\n" +
      "A component library without governance becomes the same problem. Shared libraries had been attempted before. They accumulated, diverged, and were abandoned. Components without lifecycle management become difficult to trust, and components teams don't trust get replaced with local alternatives. The root cause was never the library — it was the absence of a model for how things enter the system, evolve, and retire. Building another library without solving that would replicate the problem at a different layer.\n\n" +
      "Teams would not adopt what they didn't help shape. Cross-team interviews showed a consistent posture: product teams were protective of their local patterns for legitimate reasons — delivery commitments, muscle memory, and genuine investment in decisions they'd made carefully. Top-down mandates had a track record of generating surface compliance and quiet workarounds. The adoption model would have to treat contribution as influence. That changed everything about how the system was built.",
    action:
      "The governing decision: architecture before components. The faster path was to ship components immediately — visible deliverables, early wins, teams see something working. The right path was to establish the token layer first, then the governance model, then components on foundations that could scale. That decision cost roughly six weeks of visible output. The payoff was a system where a brand update touches one layer and propagates across every product in a single release cycle. Without that decision, Seamkit would have become the same problem it was built to replace.\n\n" +
      "Three structural decisions defined what Seamkit became.\n\n" +
      "Layered token architecture. Tokens are organised in three tiers: primitive values (the raw design decisions — colour, spacing, typography, radius), semantic tokens (purpose-driven mappings that give primitives meaning in context), and component-level tokens (overrides scoped to specific components). This separation determines whether a design system can scale or collapses into exceptions. The final taxonomy: 581 primitives, 488 component tokens, 349 colour tokens, consumed by design and engineering through a Figma token sync and a Vue component library.\n\n" +
      "Distributed governance. A design system without governance is a shared folder. Seamkit introduced a five-stage component lifecycle — proposal, draft, review, stable, deprecated — and three governance cadences: Token Council (bi-weekly), Component Review Board (monthly), Pattern Steering Group (quarterly). Every designer and engineer had a defined path to influence the system. The Seamkit Internal Toolkit — documentation covering tokens, components, patterns, and visual language guidelines — made governance self-serve. The 91.1/100 trust score did not come from a well-organised Figma library. It came from teams who could see how decisions were made and trusted the process.\n\n" +
      "Adoption through co-creation. Rather than distribute standards and enforce them, each product team received a design audit of their existing patterns and a working session to surface real constraints before Seamkit's contribution model was finalised. Those constraints shaped the system. Each of the 12 teams received structured onboarding with Seamkit embedded as the default starting point for new work. Rollout was deliberately incremental — a forced migration at platform scale would have generated resentment rather than adoption. System health was tracked through Figma analytics: insertion volumes, component usage frequency, and detach behaviour. Detach rate remained low throughout, indicating the system held under real product pressure.\n\n" +
      "Key tradeoffs. Every decision cost something. Prioritising token architecture over early component delivery delayed visible progress by six weeks — stakeholder pressure to show output was real, and the cost was carried. Choosing incremental rollout over full migration extended the coexistence period between Seamkit and legacy patterns; the benefit was a team that chose the system rather than one that was forced onto it. Running design audits per team before finalising contribution rules added months to the definition phase; the result was governance shaped by the people who would live with it. Standardisation versus product autonomy was never fully resolved, by design — the boundary between what belongs in shared infrastructure and what stays product-specific is an ongoing governance decision, not a fixed rule.",
    impact:
      "Established the foundation for enterprise-wide product consistency and product-led growth initiatives across the SeamlessHR suite — unified design and development, with governance as operating infrastructure, not a Figma file.\n\n" +
      "In 2025, Seamkit recorded 2,491,422 token insertions and 443,967 component insertions across 12 product teams — demonstrating sustained organisational reliance, not periodic usage. 80% of designers and engineers report Seamkit plays a role in their daily work. 70%+ of teams now begin new product work using Seamkit as their baseline, which means product consistency is no longer a coordination problem. It is a default.\n\n" +
      "Before Seamkit, shipping a UI change to a shared pattern required coordinating separately with each product team — if it happened at all. Now a token update propagates across every product in a single release cycle. Engineers implement components without design involvement at each step, compressing the design-to-production handoff across the suite. The top adopting teams — Design System, Talent Management, Leave, RECO, Time Management — are among SeamlessHR's highest-volume delivery teams. Seamkit adoption reinforced delivery speed rather than slowing it. The mandate to lead the design system was confirmed at 100% by Head of Product Femisayo Olofintila in the 2024 annual performance cycle — an organisational signal that design infrastructure was treated as product infrastructure.\n\n" +
      "Seamkit is not a concluded project. It is the layer the rest of the product is built on.\n\n" +
      "The 2025 expansion into AI-native features required interaction patterns that didn't exist in the original system — AI disclosure states, confidence indicators, progressive disclosure for ML outputs. The layered token architecture absorbed these as new semantic categories rather than exceptions. A system built around token primitives can evolve without breaking what is already running.\n\n" +
      "Consistent UI across the entire suite resolved a compounding risk: enterprise buyers associate visual inconsistency with system instability. Seamkit made the product feel like one product. The governance cadences, contribution workflow, and health monitoring became the operating model for how design and engineering collaborate at SeamlessHR — institutional knowledge, not personal knowledge.\n\n" +
      "A design system that only designers trust is a Figma file. Seamkit became infrastructure.",
    tags: ["Design Systems", "Token Architecture", "Design Governance", "Vue", "Figma", "DesignOps"],
    featured: true,
    workInProgress: false,
    assets: {
      thumbnails: [
        {
          src: "/assets/work/seamkit/preview-hero.png",
          alt: "Seamkit enterprise design system case study header",
          width: 1024,
          height: 608,
        },
        {
          src: "/assets/work/seamkit/block-token-hierarchy.png",
          alt: "Seamkit three-tier token hierarchy: Core, Decision, Component",
          width: 1472,
          height: 778,
        },
      ],
      hero: {
        src: "/assets/work/seamkit/preview-hero.png",
        alt: "Seamkit enterprise design system case study header",
        width: 1024,
        height: 608,
      },
      blocks: [
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/seamkit/block-research-figjam.png",
            alt: "Collaborative workshop UI audit session on FigJam",
            width: 2384,
            height: 1397,
            caption: "Evidence behind the decision: workshop audit of fragmented libraries.",
          },
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/seamkit/block-token-hierarchy.png",
            alt: "Three-tier token hierarchy: primitives, semantic tokens, component tokens",
            width: 1472,
            height: 778,
            caption:
              "Three-tier token hierarchy: Core → Decision → Component. 581 primitives · 488 component tokens · 349 colour tokens.",
          },
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/seamkit/block-token-studio.png",
            alt: "Seamkit token taxonomy in Token Studio",
            width: 1464,
            height: 930,
            caption: "Token Studio variables panel consumed by design and engineering.",
          },
        },
        {
          kind: "gallery",
          layout: "inline",
          columns: 2,
          treatment: "plain",
          images: [
            {
              src: "/assets/work/seamkit/block-governance.png",
              alt: "Seamkit governance workflow and contribution model",
              width: 1464,
              height: 986,
              caption: "Governance workflow: lifecycle, review, and contribution cadences.",
            },
            {
              src: "/assets/work/seamkit/block-adoption-analytics.png",
              alt: "Seamkit adoption vs SHR Product v2",
              width: 1464,
              height: 1172,
              caption: "Adoption analytics vs legacy fragmented library baseline.",
            },
          ],
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/seamkit/block-component-library.png",
            alt: "Seamkit component library snapshot",
            width: 1464,
            height: 930,
            caption: "Component foundations built on the token taxonomy.",
          },
        },
      ],
    },
  },
  {
    slug: "seamless-hiring",
    title: "SeamlessHiring 2.0",
    subtitle: "Recruitment Management System (RMS)",
    category: "Structured Systems",
    company: "SeamlessHR",
    period: "Mar 2022 – Mar 2025",
    summary:
      "Led a phased rebuild of SeamlessHR's recruitment product, coordinating PM, engineering, CX, and sales to restore workflow trust and reposition RMS as a flagship enterprise module.",
    role: "Lead Product Designer",
    scope:
      "Applicant and recruiter workflows, research synthesis, roadmap definition, and cross-functional delivery with PM, engineering, CX, and sales.",
    metrics: [
      { value: "↓50%", label: "Support volume" },
      { value: "↓24%", label: "Application drop-offs" },
      { value: "↑40%", label: "User satisfaction" },
      { value: "27→74", label: "NPS" },
    ],
    brief: {
      blocks: [
        { label: "Role", value: "Lead Product Designer" },
        { label: "Team", value: "1 PM · 3 Engineers · CX · Sales · HR SMEs" },
        {
          label: "Responsibility",
          value: "UX Strategy · Workflow Architecture · Phased Rollout · AI-Assisted Decision Design",
        },
        { label: "Timeline", value: "Mar 2022 – Mar 2025" },
        { label: "Domain", value: "Enterprise SaaS / HR Tech / ATS" },
      ],
      productImpact: [
        { value: "↓24%", label: "Application drop-offs" },
        { value: "↑40%", label: "User satisfaction" },
        { value: "↓50%", label: "Support volume" },
      ],
      commercialShiftTop: "₦150k add-on",
      commercialShiftBottom: "$200–$500/month",
      strategicDecisions: seamlessHiringStrategicDecisions,
      led: ["Research synthesis", "UX strategy", "Workflow architecture", "AI-layered experience design"],
      partneredOn: ["Engineering architecture", "Delivery implementation"],
    },
    context:
      "SeamlessHiring is SeamlessHR’s Recruitment Management System (RMS). Over time, the legacy foundation and accumulated workflow debt turned it into a fragile add-on experience that eroded perceived value and stalled commercial momentum.",
    problem:
      "The platform couldn’t scale: user churn rose, applicants dropped mid‑flow, and revenue drag compounded. Research showed repetitive errors, broken links, mis‑sequenced steps, and reconciliation busywork that ate recruiter time and eroded trust in the hiring process.",
    action:
      "Led a phased, user‑centred rebuild anchored on restoring trust and eliminating systemic failure points. Partnered cross‑functionally (PM, engineering, CX, sales) to synthesize FullStory analytics, stakeholder interviews, and ticket audits into a five‑phase roadmap that delivered zero‑downtime improvements while modernising the end‑to‑end experience.",
    impact:
      "Became the blueprint for subsequent legacy product modernization efforts across the SeamlessHR product ecosystem — not only improved satisfaction, but a repeatable model for enterprise redesign at scale.\n\n" +
      "In two years, SeamlessHiring moved from a discounted add‑on to a recurring flagship module and PLG reference product. Support tickets dropped 50%, application drop‑offs fell 24%, and NPS rose from 27 to 74 as workflow trust and enterprise readiness improved. The programme generated Seamkit — the enterprise design system now serving multiple products.",
    tags: ["Design Systems", "ATS", "Enterprise SaaS", "AI/ML", "DesignOps"],
    featured: true,
    workInProgress: false,
    assets: {
      previewChrome: "evidence",
      previewChromeSize: "card",
      thumbnails: [
        {
          src: "/assets/work/seamless-hiring/preview-hero-media.png",
          alt: "SeamlessHiring 2.0 product overview",
          width: 2384,
          height: 1390,
        },
        {
          src: "/assets/work/seamless-hiring/thumb-2.png",
          alt: "Product screenshots from the SeamlessHiring case study",
          width: 1464,
          height: 871,
        },
      ],
      hero: {
        src: "/assets/work/seamless-hiring/preview-hero-media.png",
        alt: "SeamlessHiring 2.0 product overview",
        width: 2384,
        height: 1390,
      },
      blocks: [
        {
          kind: "image",
          layout: "wide",
          treatment: "device",
          image: {
            src: "/assets/work/seamless-hiring/block-cover.png",
            alt: "Slide from the SeamlessHiring portfolio presentation",
            width: 2384,
            height: 990,
            caption: "Portfolio narrative slide from the SeamlessHiring rebuild.",
          },
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/seamless-hiring/block-pain-points.png",
            alt: "Pain point discovery: interviews, synthesis, and key insights",
            width: 1464,
            height: 1651,
            caption: "Research-led problem framing: what broke down for recruiters and applicants.",
          },
        },
        {
          kind: "gallery",
          layout: "inline",
          columns: 2,
          treatment: "plain",
          images: [
            {
              src: "/assets/work/seamless-hiring/block-gallery-1.png",
              alt: "TL;DR metrics table: SeamlessHiring measurable impact",
              width: 1464,
              height: 647,
              caption: "Impact snapshot (TL;DR section).",
            },
            {
              src: "/assets/work/seamless-hiring/thumb-2.png",
              alt: "Overlapping mobile and desktop UI from the case study",
              width: 1464,
              height: 871,
              caption: "Key UI explorations from the phased rollout.",
            },
          ],
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/seamless-hiring/block-journey.png",
            alt: "Revisiting the customer journey map after research and phased delivery",
            width: 1464,
            height: 528,
            caption: "Journey alignment as roadmap phases and governance landed.",
          },
        },
      ],
    },
  },
  {
    slug: "fetsproza",
    title: "FetsProza",
    subtitle: "Enterprise operating platform for FETS",
    category: "Scalable Systems",
    company: "Funds and Electronic Transfer Solutions (Fets) · Nigeria",
    period: "2024 · 8 months",
    summary:
      "Designed the operating platform that unified a fragmented payment ecosystem, replacing vendor dependency with an owned financial operating model at production scale.",
    role: "Product Design Lead: workflow prioritization, operating model, CTO alignment (0→1, no dedicated PM).",
    scope:
      "Eleven operational workflows; four decisions that changed how the business ran.",
    metrics: [
      { value: "↓50%", label: "Transaction processing time" },
      { value: "2×", label: "Scalability (10k→20k tpm)" },
      { value: "$1M+", label: "Annual cost savings" },
      { value: "₦89.7B+", label: "Production volume processed" },
    ],
    brief: {
      blocks: [
        { label: "Role", value: "Product Design Lead · 0→1, no PM" },
        { label: "Team", value: "Engineering squad · CTO · Financial domain experts" },
        {
          label: "Responsibility",
          value: "Workflow Prioritization · Operating Model · Engineering Trade-off Alignment",
        },
        { label: "Timeline", value: "2024 · 8 months" },
        { label: "Scope", value: "11 operational workflows across financial operations" },
      ],
      strategicDecisions: [
        {
          title: "Configuration over engineering",
          body: "Business-team ownership of product setup over engineering throughput.",
        },
        {
          title: "Visibility over investigation",
          body: "Real-time transaction health at the point of work over simplified dashboards.",
        },
        {
          title: "Dense doesn't mean difficult",
          body: "Scan-friendly density over stripped-down views that hide daily operator work.",
        },
        {
          title: "Consistency across roles",
          body: "One operating model across workflows instead of eleven disconnected modules.",
        },
      ],
      productImpact: [
        { value: "↓50%", label: "Transaction processing time" },
        { value: "2×", label: "Scalability improvement" },
        { value: "$1M+", label: "Annual cost savings" },
      ],
      commercialShiftTop: "Third-party mobile money vendor dependency",
      commercialShiftBottom: "→ Owned operational platform for operational teams",
      led: [
        "Product definition and workflow prioritization (no PM)",
        "Operating model and engineering trade-off alignment with CTO",
        "Transaction monitoring and reconciliation flow design",
      ],
      partneredOn: [
        "Engineering implementation and delivery",
        "CTO-level product and infrastructure decisions",
        "Domain expert validation (financial compliance)",
      ],
    },
    sectionLabels: {
      context: "02  Business Challenge",
      problem: "03  Design Strategy",
      action: "04  How We Redesigned Operations",
      impact: "05  Business Impact",
    },
    context:
      "FETS approached a vendor throughput ceiling that constrained margins and blocked customization as the agent network scaled.",
    problem:
      "Operational overhead grew linearly on tooling not built for how the business ran. Configuration, visibility, and reconciliation all depended on workarounds.",
    action:
      "Owned product definition for FetsProza 0→1 — mapping workflows, prioritizing trade-offs, and aligning engineering before interface design.",
    impact:
      "FETS replaced vendor dependency with owned operating capability at production volume — $1M+ annual savings, 2× throughput, and daily reconciliation.",
    tags: ["Fintech", "Mobile Money", "Financial Operations", "0→1"],
    featured: true,
    workInProgress: false,
    assets: {
      previewChrome: "evidence",
      previewChromeSize: "card",
      thumbnails: [
        {
          src: "/assets/work/fetsproza/preview-hero.gif",
          alt: "FetsProza operating platform: product overview and operator workflows at production scale",
          width: 1920,
          height: 1147,
        },
        {
          src: "/assets/work/fetsproza/thumb-2.png",
          alt: "Transaction monitoring: operator visibility into transaction health without engineering escalation",
          width: 1920,
          height: 1034,
        },
      ],
      hero: {
        src: "/assets/work/fetsproza/preview-hero.gif",
        alt: "FetsProza operating platform: product overview and operator workflows at production scale",
        width: 1920,
        height: 1147,
      },
      blocks: [
        {
          kind: "gallery",
          layout: "wide",
          columns: 2,
          treatment: "plain",
          images: [
            {
              src: "/assets/work/fetsproza/block-module-payment.png",
              alt: "Evidence: business teams configure products with validation: no engineering queue",
              width: 1920,
              height: 1034,
              caption: "Product configuration: governed self-service setup with validation and guardrails.",
            },
            {
              src: "/assets/work/fetsproza/block-module-merchant.png",
              alt: "Evidence: partners onboard through role clarity and guided workflows",
              width: 1920,
              height: 1034,
              caption: "Team administration: roles, onboarding, and network-scale partner management.",
            },
          ],
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/fetsproza/block-outcome.png",
            alt: "Verified production metrics: cost, throughput, and volume at scale",
            width: 2384,
            height: 1778,
            caption: "Measurable impact: cost savings, throughput, and white-label positioning.",
          },
        },
      ],
    },
  },
  {
    slug: "orchestrated-portfolio",
    title: "Agentic Portfolio",
    subtitle: "Designing the system that built the system",
    category: "Intelligent Systems",
    company: "Self-directed",
    period: "2026",
    summary:
      "An orchestration system for AI-assisted design execution.\n\nInstead of using AI as a tool, this project treats it as a system —\nwith defined roles, shared state, and governed decision boundaries.",
    role: "System designer, orchestrator, and decision-maker throughout. Every judgment call — what to build, in what order, and which tool to trust — was mine.",
    scope:
      "Workflow design, input synthesis, Figma integration, decision logging, multi-tool coordination, and live deployment.",
    metrics: [
      { value: "Solo", label: "Team" },
      { value: "4", label: "Agents" },
      { value: "4", label: "System layers" },
      { value: "Deployed", label: "Status" },
    ],
    context:
      "A partially abandoned Figma prototype, a CV, case study documents, presentation decks, and years of work across enterprise SaaS, fintech, and DesignOps had never been pulled into a single deployable portfolio. No production codebase experience. The missing piece was not a developer — it was orchestration.",
    problem:
      "Years of work scattered across a dozen files with no single through-line. No engineering background. And mid-build, the tools themselves started working against the project — burning through compute limits, losing context between sessions, repeating decisions that were already made.",
    action:
      "The first decision was to share everything upfront — prototype, CV, case study docs, presentations — before asking any tool to produce anything. When compute limits surfaced mid-build, the response wasn't to lower the ambition. It was to redesign who did what: one tool for strategy and judgment calls, another for volume output, a third for independent review — Codex flagged a real asset encoding error on a merged PR without being asked — a fourth for voice. A shared repository became the project's memory — the one place where decisions survived past any single session. Deployments went live continuously, not at the end. Late in the build, the design file and the codebase started feeding each other: changes in one reflected in the other. The loop closed — design and code stopped waiting on each other.",
    impact:
      "The site shipped across four sections with a full decision log and a live design-to-code feedback loop. The more transferable result was a shift in how execution worked — something to direct rather than absorb. The judgment that mattered most throughout: knowing which decisions needed a human and which could be handed off to a well-structured system. That's the same instinct behind every DesignOps problem.",
    systemEvolution:
      "Mid-build, compute limits surfaced before the work was done. Pushing through with the same setup would have meant lower quality or lower ambition. Instead, I treated it as a system design problem — redistributed responsibility across tools, reserved the most capable one for decisions that actually needed it. The constraint produced better role clarity than a clean start would have. The constraint was the architecture.",
    systemImpact:
      "The deeper problem wasn't compute — it was memory. Each tool session started fresh. Decisions made in one session had no way of reaching the next. The fix was to document every significant decision in the repository itself, with the reasoning attached. Any tool, in any session, could read the history and continue without repeating what had already been resolved. Writing decisions down as they were made is what held the system together. ADR-008 formalised the gate: major pushes must update the decision log so rationale never lives only in a chat session. It blocked a PR mid-build when the rule wasn't followed — no human needed to catch it.",
    keyInsight:
      "Keeping the design file in sync with the codebase changed what design feedback felt like. Changes didn't have to wait for a developer to interpret them — they moved directly into the build. The gap between design and engineering didn't close — but it became something you could cross in either direction. That changes what design is allowed to do.",
    tags: ["DesignOps", "AI/ML", "Systems", "Workflow", "0→1"],
    featured: false,
    workInProgress: true,
    assets: {
      thumbnails: [
        {
          src: "/assets/work/orchestrated-portfolio/preview-16x9.png",
          alt: "Agentic Portfolio: homepage hero with nav, headline, CTAs, and metrics strip",
          width: 1024,
          height: 576,
        },
        {
          src: "/assets/work/orchestrated-portfolio/system-diagram.png",
          alt: "Multi-agent portfolio system diagram: roles, infrastructure layers, and bidirectional Figma–code loop",
          width: 1024,
          height: 768,
        },
      ],
      hero: {
        src: "/assets/work/orchestrated-portfolio/preview-16x9.png",
        alt: "Agentic Portfolio: homepage hero with nav, headline, CTAs, and metrics strip",
        width: 1024,
        height: 576,
      },
      blocks: [
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/orchestrated-portfolio/system-diagram.png",
            alt: "Multi-agent portfolio system: orchestrator, reasoning tools, infrastructure layers, and bidirectional Figma–code loop.",
            width: 1024,
            height: 768,
            caption: "Orchestrator, tools, shared state, ADRs, deploy: and the Figma MCP loop.",
          },
        },
        {
          kind: "callout",
          title: "System proof",
          body:
            "Independent review and governance ran continuously. Codex reviewed PRs without being asked, and ADR-008 blocked merges when major changes landed without an ADR update — no human needed to enforce it.",
        },
        {
          kind: "gallery",
          layout: "wide",
          columns: 2,
          treatment: "plain",
          images: [
            {
              src: "/assets/work/orchestrated-portfolio/codex-review.png",
              alt: "Codex bot leaving a review comment on a PR flagging JPEG bytes committed as hero.png",
              width: 1024,
              height: 768,
              caption: "Codex: JPEG bytes committed as hero.png.",
            },
            {
              src: "/assets/work/orchestrated-portfolio/adr-gate.png",
              alt: "GitHub checks showing ADR gate failing on a pull request",
              width: 1024,
              height: 768,
              caption: "ADR gate: major change without an ADR update.",
            },
          ],
        },
        {
          kind: "callout",
          title: "Design loop",
          body:
            "The Figma file stayed current with the codebase throughout the build — pages for each case study, synced with what shipped.",
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/orchestrated-portfolio/figma-export.png",
            alt: "Figma workspace with portfolio case study artboards: About, BluAlliance, SeamlessHiring, Seamkit, FetsProza",
            width: 1024,
            height: 768,
            caption: "Figma case study pages kept in sync with what shipped.",
          },
        },
        {
          kind: "callout",
          title: "Implementation surface",
          body:
            "Cursor handled implementation volume — edits, builds, and ADR logging — while the agent panel ran merge checks and conflict resolution in the same session.",
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/orchestrated-portfolio/cursor-proof.png",
            alt: "Cursor IDE showing the portfolio codebase, dev server, docs/adrs, and AI agent completing ADR log work",
            width: 1024,
            height: 768,
            caption: "Cursor: dev server, ADR log, and merge checks in one session.",
          },
        },
      ],
    },
  },
  {
    slug: "ibedc",
    title: "IBEDC: Unified Billing System",
    subtitle: "Care App + POS System",
    category: "Scalable Systems",
    company: "Fets × IBEDC",
    period: "2022 – 2024",
    summary:
      "IBEDC moved from fragmented third-party portals and manual walk-in workflows to a unified billing system with shared transaction logic across every touchpoint.",
    role: "Lead Product Designer for customer and operational experiences.",
    scope:
      "Consumer app design (IBEDC Care: B2C and customer relations), POS terminal workflow for walk-in centres, unified transaction architecture across channels, and operational visibility/reconciliation model.",
    metrics: [
      { value: "4.6★", label: "Play Store (2,800+ reviews)" },
      { value: "↓30%", label: "Call-centre volume" },
      { value: "↓80%", label: "Fraud reduction" },
      { value: "3", label: "Utilities on POS template" },
    ],
    brief: {
      blocks: [
        { label: "Role", value: "Lead Product Designer" },
        { label: "Team", value: "Fets Engineering · IBEDC Operations · Field staff" },
        {
          label: "Responsibility",
          value: "Consumer + Field UX · Unified Transaction Model · Operational Reconciliation",
        },
        { label: "Timeline", value: "2022 – 2024" },
        { label: "Domain", value: "Utility / FinTech / Public Sector" },
      ],
      strategicDecisions: [
        {
          title: "One billing system across channels",
          body:
            "Unified transaction logic across the consumer app and walk-in POS: one billing system instead of channel silos.",
        },
        {
          title: "Operations visibility before scale",
          body:
            "Designed reconciliation and visibility for operations before scaling field rollout.",
        },
        {
          title: "Field-ready workflows",
          body:
            "Translated utility infrastructure constraints into workflows field staff could run without engineering support.",
        },
      ],
      productImpact: [
        { value: "4.6★", label: "Play Store rating (2,800+ reviews)" },
        { value: "↓30%", label: "Call-centre volume" },
        { value: "10k+", label: "App downloads in first 6 months" },
      ],
      commercialShiftTop: "Fragmented third-party portals, handwritten ledgers, 24–48h token delays",
      commercialShiftBottom: "→ Unified billing system with shared transaction logic across all touchpoints",
      led: [
        "Consumer app design (IBEDC Care: B2C and customer relations)",
        "POS terminal workflow for walk-in centres",
        "Unified transaction architecture across digital and in-person channels",
        "Operational visibility and reconciliation model",
      ],
      partneredOn: ["Engineering implementation (Fets)", "IBEDC operations validation and field staff testing"],
    },
    sectionLabels: {
      context: "02  Opportunity",
      problem: "03  Evidence That Shaped the System",
      action: "04  System Architecture",
      impact: "05  Outcomes and Organisational Leverage",
    },
    context:
      "IBEDC is Nigeria's largest electricity distributor by geographic coverage, serving over 2.4 million customers across five states. Despite that scale, billing and payment remained almost entirely manual: walk-in centres ran on handwritten ledgers, and customers were routed through a fragmented stack of third-party portals — FETSwallet, Bypower, bank USSD — with no consistent experience across any of them.",
    problem:
      "Customers bounced between third-party portals or queued at walk-in centres using handwritten ledgers. Token SMS often lagged 24–48 hours; revenue leaked through unreconciled transactions; and support tickets doubled year-on-year. IBEDC had no unified channel — digital or in-person — that staff or customers could rely on.",
    action:
      "Designed IBEDC Care App (B2C) and a bespoke POS terminal workflow for walk-in centres — two surfaces sharing a single design language, covering consumer self-service and agent-assisted payments. Worked with the Fets engineering team to map existing billing and token workflows before redesigning them end-to-end. Validated with field staff pre-rollout to ensure field assumptions matched the design. The goal was a system where customers could transact independently and staff could resolve any issue without escalating to a supervisor.",
    impact:
      "IBEDC's billing and payments moved from paper and third-party fragmentation to a unified digital system. In the first year, payment times dropped 30% and customer satisfaction increased 40%. The Care App earned a 4.6-star Play Store rating across 2,800+ reviews. Call-centre volume fell 30% as token delays vanished. The POS workflow, validated at IBEDC scale, was adopted by three external utilities — proving the template transferred beyond a single client.",
    tags: ["FinTech", "Utilities", "Mobile App", "POS", "Public Sector", "Service Design", "0→1"],
    featured: true,
    workInProgress: false,
    assets: {
      thumbnails: [
        {
          src: "/assets/work/ibedc/preview-16x9.png",
          alt: "IBEDC: unified billing system preview",
          width: 2752,
          height: 1548,
        },
        {
          src: "/assets/work/ibedc/thumb-2.png",
          alt: "Overview: unified billing model objective for IBEDC",
          width: 2196,
          height: 770,
        },
      ],
      hero: {
        src: "/assets/work/ibedc/preview-16x9.png",
        alt: "IBEDC: unified billing system case study header",
        width: 2752,
        height: 1548,
      },
      blocks: [
        {
          kind: "callout",
          title: "Impact: first year in production",
          body:
            "4.6★ Play Store rating across 2,800+ reviews · ↓30% call-centre volume · ↓80% fraud reduction · POS template adopted by 3 external utilities.",
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/ibedc/block-customer-journey.png",
            alt: "Customer journey user flow: IBEDC digital touchpoints across app and walk-in",
            width: 2197,
            height: 1487,
            caption: "Customer journey: self-service and agent-assisted flows sharing the same underlying transaction logic.",
          },
        },
        {
          kind: "gallery",
          layout: "inline",
          columns: 2,
          treatment: "plain",
          images: [
            {
              src: "/assets/work/ibedc/block-pos-payment-flow.png",
              alt: "POS payment user flow for walk-in centres",
              width: 3024,
              height: 1330,
              caption: "POS payment flow: agent-assisted transactions in walk-in centres.",
            },
            {
              src: "/assets/work/ibedc/block-pos-ui.png",
              alt: "POS terminal interface for in-person payments",
              width: 3024,
              height: 2071,
              caption: "POS terminal interface: same transaction logic, different surface.",
            },
          ],
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/ibedc/block-care-app-ui.png",
            alt: "IBEDC Care App: multi-channel payment flow",
            width: 1024,
            height: 526,
            caption:
              "IBEDC Care App: bank transfer, Quickteller, Fets, and payment success, with every channel on the same billing model.",
            backdropColor: "#ffffff",
          },
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/ibedc/block-additional-wins.png",
            alt: "IBEDC additional outcomes: feedback, POS template adoption",
            width: 2432,
            height: 1883,
            caption:
              "The POS template, proven at IBEDC scale and adopted by three external utilities.",
          },
        },
        {
          kind: "callout",
          title: "IBEDC was the first implementation",
          body: "The model is the lasting output.",
        },
      ],
    },
  },
  {
    slug: "rivva",
    title: "Rivva",
    subtitle: "AI Scheduling Platform",
    category: "Intelligent Systems",
    company: "Rivva · Nigeria",
    period: "Jul 2025 – Jan 2026",
    summary:
      "Rivva used AI and wearable health data to recommend when to focus, recover, or reschedule based on energy rather than availability. I led day-to-day product design through launch.",
    role: "Lead Product Designer · Founding Product Team (Contract)",
    scope:
      "Product experience, AI interaction design, Nia conversational UX, cross-platform interaction rules, and engineering collaboration across web, iOS, and Android.",
    metrics: [
      { value: "#4", label: "Product Hunt on release day" },
      { value: "500+", label: "Downloads following launch" },
      { value: "30+", label: "Paying customers" },
      { value: "~10%", label: "Conversion rate" },
    ],
    context:
      "Most productivity tools schedule around calendars. Rivva scheduled around people — using AI and wearable signals to understand cognitive energy and recommend when someone should focus, recover, or reschedule. By the time I joined, the idea had validated through beta and the company was preparing to launch.",
    problem:
      "The vision wasn't the problem — trust was. AI scheduling recommendations weren't always easy to understand, behaviour differed across web, mobile, and Nia, and inconsistent experiences kept users from trusting the product. None of this was a modelling problem; it was a communication problem.",
    action:
      "Led day-to-day product design through launch: built an explanation layer for every scheduling suggestion, defined shared interaction rules across web, mobile, and Nia, and rebuilt the planner around energy signals rather than open calendar slots.",
    impact:
      "Rivva reached public release across web, iOS, and Android — #4 on Product Hunt on release day, 500+ downloads and 30+ paying customers in the weeks following launch, with a ~10% conversion rate and average sessions above six minutes.",
    tags: ["Product Design", "AI Interaction Design", "Cross-platform UX", "Consumer", "Health Tech"],
    featured: true,
    workInProgress: false,
    assets: {
      thumbnails: [
        {
          src: "/assets/work/rivva/rivva-hero.png",
          alt: "Rivva: desktop calendar and Nia mobile scheduling with Product Hunt badge",
          width: 1024,
          height: 491,
        },
      ],
      hero: {
        src: "/assets/work/rivva/rivva-hero.png",
        alt: "Rivva: desktop calendar and Nia mobile scheduling with Product Hunt badge",
        width: 1024,
        height: 491,
      },
    },
  },
  {
    slug: "anchor",
    title: "Anchor",
    subtitle: "Continue instead of reconstruct",
    category: "Design Engineering",
    company: "Open Source",
    period: "2026 – Present",
    summary:
      "A case study in designing a coordination architecture so humans and AI continue from durable project context instead of reconstructing it.",
    role: "Creator · Design Engineer",
    scope:
      "Systems judgment across responsibility contracts, product narrative, Capability API, and a thin runtime, with a separate product website for adoption.",
    metrics: [
      { value: "5", label: "architectural shifts" },
      { value: "0.1.0", label: "runtime on npm" },
    ],
    context:
      "Software projects lose reasoning between sessions. Repositories preserve code more reliably than intent, so returning collaborators — human or AI — reconstruct context by hand.",
    problem:
      "Coordination fails when many truths exist and none are routed by responsibility. Generation is plentiful; continuity is scarce.",
    action:
      "Designed Anchor through cumulative shifts — responsibilities over files, product over framework, coordination over raw context, capabilities over directory layout, runtime as consequence — and published a portfolio case study with a separate product site for adoption.",
    impact:
      "Hiring managers can evaluate systems judgment on /work/anchor; adopters can install and evaluate the product on /anchor without reading the design history.",
    tags: [
      "Design Engineering",
      "AI Collaboration",
      "Documentation Systems",
      "Open Source",
      "Evidence-First",
    ],
    featured: true,
    workInProgress: false,
    assets: {
      thumbnails: [
        {
          src: "/assets/work/anchor/preview-16x9.png",
          alt: "Anchor case study: systems judgment narrative with product website link",
          width: 1024,
          height: 533,
        },
      ],
      hero: {
        src: "/assets/work/anchor/preview-16x9.png",
        alt: "Anchor case study: systems judgment narrative with product website link",
        width: 1024,
        height: 533,
      },
    },
  },
  {
    slug: "seamless-ai",
    title: "SeamlessAI",
    subtitle: "AI-Native Enterprise Layer",
    category: "Intelligent Systems",
    company: "SeamlessHR",
    period: "Jan 2025 – Present",
    summary:
      "Established reusable AI interaction patterns for enterprise workflows so teams could ship AI features as a system instead of one-offs.",
    role: "Lead, DesignOps & AI-UX.",
    scope:
      "AI pattern design, prompt frameworks, workflow definition, agent behaviours, reporting concepts, and rollout guidance across product teams.",
    metrics: [
      { value: "Faster", label: "Candidate shortlisting" },
      { value: "Reduced", label: "Screening bias" },
      { value: "Reusable", label: "AI interaction patterns" },
    ],
    context:
      "In early 2025, SeamlessHR moved from traditional SaaS toward an AI-enabled platform — embedding intelligence into existing enterprise workflows across recruitment, HR, and operations rather than shipping AI as a standalone product. With multiple product teams building AI features independently, the company needed a shared design foundation for how AI would surface decisions, handle errors, and earn trust in high-stakes enterprise contexts.",
    problem:
      "AI capability without a design language to support it. Teams were building AI features independently — different patterns for surfacing recommendations, different error states, different levels of explainability. Users encountered AI behaviour that varied across the suite, which created unpredictability in high-trust workflows like recruitment and payroll. The inconsistency didn't just look wrong; it eroded user confidence in the features themselves.",
    action:
      "Partnered with AI/ML, product, and engineering to define an AI-native UX layer across the SeamlessHR suite. Started with recruitment — where AI impact was most measurable — and worked backwards to a reusable pattern library. Defined prompt frameworks, agent behaviours, and interaction models that all product teams could implement consistently. Scoped analytics and reporting with the ML team to ensure the interface reflected what the model could actually deliver, not aspirational states the pipeline couldn't support. Designed Smart CV Parsing, Smart Ranking, and Smart Assessment flows as the first system-native AI features.",
    impact:
      "AI features across SeamlessHR moved from individually designed one-offs to a governed system of reusable interaction patterns. Smart CV Parsing, Smart Ranking, and Smart Assessment — each built on the shared layer — reduced screening time while making the system's reasoning visible to recruiters. The pattern library became the foundation other product teams adopted when building their own AI features, compressing design time for each subsequent release. SeamlessHR now has an AI design system, not just AI features.",
    tags: ["AI/ML", "Enterprise SaaS", "Design Systems", "Recruitment", "UX Patterns"],
    featured: false,
    workInProgress: true,
    assets: {
      thumbnails: [placeholderHero, placeholderThumbA],
      hero: placeholderHero,
    },
  },
  {
    slug: "clearprice",
    title: "ClearPrice",
    subtitle: "Quote-to-Cash RevOps",
    category: "0→1 Systems",
    company: "Founding Team · African SaaS",
    period: "Oct 2024 – Jul 2025",
    summary:
      "Defined a localised quote-to-cash product for African SaaS operators where global billing tools were a poor fit.",
    role: "Product Designer (Founding Member) leading MVP definition and product UX.",
    scope:
      "Pricing configuration, billing workflows, subscription dashboards, validation with founders and CFOs, and delivery with engineering.",
    metrics: [
      { value: "0→1", label: "Validated MVP" },
      { value: "Pilot", label: "Soft launch with SaaS businesses" },
      { value: "First", label: "Localised RevOps platform for Africa" },
    ],
    context:
      "African SaaS founders were managing revenue operations in a structural gap: global billing tools like Stripe and Chargebee weren't built for local currencies, Nigerian tax requirements, or the pricing norms of early-stage African SaaS. The alternative was manual — invoicing in spreadsheets, tracking renewals in Notion, handling quotes over WhatsApp. ClearPrice was founded to close that gap with a localised, quote-to-cash system built for Africa.",
    problem:
      "No validated product definition existed to start from — the gap was real but uncharted. Early conversations with SaaS founders confirmed their workflows varied significantly from business to business. The design challenge was to define a system flexible enough to handle that variation without becoming too complex for a founder who was also managing sales, engineering, and customer success simultaneously.",
    action:
      "Led product design from 0 → validated MVP, anchoring every decision in founder validation before building. Ran MVP definition workshops with African SaaS founders and CFOs — testing workflow assumptions before designing for them. Designed pricing configuration, quote generation, subscription management, and billing dashboards with compliance requirements (tax, FX, local currencies) embedded in the workflow rather than bolted on. Partnered with engineering on the data model and audit trail requirements for multi-currency operations.",
    impact:
      "ClearPrice launched a soft pilot with African SaaS businesses within nine months of product definition. The MVP validated a market position with no direct competitor: a quote-to-cash system built specifically for African SaaS operators, compliant with local tax and currency requirements, and scoped for founders without a dedicated RevOps function. Pilot feedback confirmed the validation-first approach — the product fit was high because the users who would buy it had shaped the design from the start.",
    tags: ["Fintech", "SaaS", "0→1", "Africa", "Billing Infrastructure"],
    featured: false,
    workInProgress: true,
    assets: {
      thumbnails: [placeholderHero, placeholderThumbB],
      hero: placeholderHero,
    },
  },
  {
    slug: "abms",
    title: "ABMS",
    subtitle: "Agency Banking Management System",
    category: "Scalable Systems",
    company: "Funds and Electronic Transfer Solutions (Fets)",
    period: "2022 – 2024",
    summary:
      "Designed the operational backbone for an agency banking network — onboarding, transaction monitoring, and reconciliation across thousands of agents.",
    role: "Lead Product Designer for operations and field workflows.",
    scope:
      "Agent onboarding, transaction monitoring, reconciliation tooling, dispute workflows, and compliance reporting.",
    metrics: [
      { value: "Multi-tier", label: "Agent hierarchy" },
      { value: "Real-time", label: "Transaction monitoring" },
      { value: "Unified", label: "Reconciliation across channels" },
    ],
    context:
      "Fets operates an agency banking network — field-based payment infrastructure that extends financial services into communities without direct bank access. As the network grew, operations hit a structural ceiling: agent onboarding ran through manual approval chains, cash position monitoring required supervisor intervention, and reconciliation happened once a day from exported spreadsheets rather than in real time.",
    problem:
      "Compliance was the critical risk. An agent network without real-time monitoring creates exposure: fraud goes undetected, float positions drift, and disputed transactions take days to resolve. The operational team was managing a growing network using tools not designed for it — the bottlenecks weren't a temporary scaling problem, they were structural. The network couldn't expand safely without a system built for it.",
    action:
      "Led product design for an end-to-end agency banking management system across the full operational lifecycle. Worked with operations and engineering to map the existing agent workflow before designing the replacement: tiered agent hierarchy, KYC-integrated onboarding, real-time transaction monitoring, float position management, dispute resolution workflow, and reconciliation reporting. Audit trail design was a core requirement — every action needed to be traceable for both compliance review and operational accountability.",
    impact:
      "Reconciliation moved from a daily batch process to a real-time operation, compressing multi-day resolution timelines significantly. Agent onboarding became a single guided flow with embedded KYC — removing the manual approval chains that had slowed network expansion. The system became the operational backbone of the Fets agency banking unit, providing the compliance infrastructure and monitoring capability required to scale the agent network with confidence.",
    tags: ["Fintech", "Agency Banking", "Operations", "Compliance"],
    featured: false,
    workInProgress: true,
    assets: {
      thumbnails: [placeholderHero, placeholderThumbA],
      hero: placeholderHero,
    },
  },
  {
    slug: "workforce-ecosystem",
    title: "Workforce Ecosystem",
    subtitle: "Designing for Africa's Frontline Workforce",
    category: "Structured Systems",
    company: "Gates Foundation × SeamlessHR",
    period: "2025 – Present",
    summary:
      "Led multi-country research and service design to map Africa's frontline workforce ecosystem — from field insights through lifecycle frameworks, service blueprints, and capability architecture.",
    role:
      "Design Lead — Research Leadership, Service Design, Systems Mapping, Experience Architecture, Workshop Facilitation, Stakeholder Alignment, Strategic Synthesis",
    scope:
      "Multi-country research (Nigeria, Kenya), ecosystem modelling, lifecycle framework design, service blueprinting, capability architecture, and cross-functional synthesis workshops.",
    metrics: [
      { value: "150+", label: "Research participants" },
      { value: "2", label: "Markets (Nigeria, Kenya)" },
      { value: "7", label: "Lifecycle stages" },
      { value: "8", label: "Capability areas" },
    ],
    brief: {
      blocks: [
        { label: "Role", value: "Design Lead — Research & Service Design" },
        {
          label: "Team",
          value: "Gates Foundation programme · SeamlessHR product & research · Field research partners · Employer & worker participants",
        },
        {
          label: "Responsibility",
          value:
            "Research Leadership · Service Design · Systems Mapping · Experience Architecture · Workshop Facilitation · Stakeholder Alignment · Strategic Synthesis",
        },
        { label: "Timeline", value: "2025 – Present" },
        { label: "Domain", value: "Frontline Workforce / HRTech / Service Design" },
      ],
      productImpact: [
        { value: "150+", label: "Research participants" },
        { value: "7", label: "Lifecycle stages defined" },
        { value: "8", label: "Capability areas mapped" },
      ],
      commercialShiftTop: "Assumption-led HR product thinking",
      commercialShiftBottom: "→ Evidence-based workforce ecosystem model",
      strategicDecisions: [
        {
          title: "Research before product definition",
          body:
            "Committed to multi-country field research across Nigeria and Kenya before scoping product surfaces — trading speed-to-MVP for a defensible ecosystem model that could survive cross-market variation.",
        },
        {
          title: "Lifecycle as the organising spine",
          body:
            "Structured findings around a seven-stage workforce lifecycle (Discover → Thrive) rather than feature categories — so service design, platform strategy, and employer/worker experiences shared one narrative frame.",
        },
        {
          title: "Capability architecture as the handoff layer",
          body:
            "Ended the research programme at capability architecture — eight interconnected domains — deliberately stopping before UI so platform teams could prioritise opportunities without re-litigating the research foundation.",
        },
      ],
      led: [
        "Multi-country research design and synthesis",
        "Workforce Ecosystem Blueprint and lifecycle framework",
        "Service blueprinting (high-level and detailed)",
        "Capability architecture across eight domains",
        "Cross-functional workshop facilitation",
      ],
      partneredOn: [
        "Gates Foundation programme strategy",
        "SeamlessHR product and engineering discovery",
        "Field research execution in Nigeria and Kenya",
      ],
    },
    context:
      "Africa's frontline workforce — field-based, shift-based, and informal — operates inside ecosystems that standard HR software was never designed for. Employers, supervisors, workers, and informal intermediaries coordinate through channels, tools, and trust relationships that don't appear in white-collar HR analogues.\n\n" +
      "In partnership with the Gates Foundation, SeamlessHR initiated a programme to understand and design for this workforce at ecosystem scale — not as a single product brief, but as a multi-country research and service design effort spanning Nigeria and Kenya.",
    problem:
      "The team lacked a shared model of how frontline work actually happens: who coordinates whom, where employment visibility breaks down, and how prosperity extends beyond the paycheck. Without that model, any product scope risked importing assumptions from enterprise HR tools that don't fit frontline operational reality.",
    action:
      "Led research and service design from multi-country fieldwork through strategic artefacts. Synthesised 150+ participant conversations into key insights, mapped the Workforce Ecosystem Blueprint, defined a seven-stage lifecycle framework, produced high-level and detailed service blueprints, and established a capability architecture across eight domains — stopping at architecture so platform work could proceed on a shared foundation.",
    impact:
      "Established the research-backed models, shared language, and capability map that enabled platform exploration — giving product teams a defensible foundation without expensive course correction. The lifecycle framework and service blueprints created alignment across Gates Foundation stakeholders, SeamlessHR product leadership, and field partners before any product UI was scoped.",
    tags: ["HRTech", "Service Design", "Field Research", "Africa", "Gates Foundation", "Systems Mapping"],
    featured: false,
    workInProgress: true,
    assets: {
      thumbnails: [
        {
          ...placeholderHero,
          alt: "[Replace] Workforce Ecosystem case study hero",
        },
        placeholderThumbB,
      ],
      hero: {
        ...placeholderHero,
        alt: "[Replace] Workforce Ecosystem case study hero: research and service design artefacts",
      },
      blocks: [
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/_placeholders/hero.svg",
            alt: "[Replace] Research Overview Board: multi-country synthesis",
            width: 2400,
            height: 1350,
            caption:
              "[Replace: /assets/work/workforce-ecosystem/research-overview-board.png] Research overview board synthesising findings across Nigeria and Kenya.",
          },
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/_placeholders/hero.svg",
            alt: "[Replace] Workforce Ecosystem Blueprint",
            width: 2400,
            height: 1350,
            caption:
              "[Replace: /assets/work/workforce-ecosystem/ecosystem-blueprint.png] Workforce Ecosystem Blueprint — actors, channels, and coordination layers.",
          },
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/_placeholders/hero.svg",
            alt: "[Replace] Lifecycle Framework: Discover through Thrive",
            width: 2400,
            height: 1350,
            caption:
              "[Replace: /assets/work/workforce-ecosystem/lifecycle-framework.png] Seven-stage lifecycle: Discover, Join, Show Up, Do Work, Get Rewarded, Grow, Thrive.",
          },
        },
      ],
    },
  },
  {
    slug: "blualliance",
    title: "BluAlliance",
    subtitle: "Building for Africa's Frontline Workforce",
    category: "0→1 Systems",
    company: "Gates Foundation × SeamlessHR",
    period: "2025 – Present",
    summary:
      "Translating workforce ecosystem research into platform strategy and experience design — prioritising opportunities across Breeze, WhatsApp ESS, frontline productivity, and financial wellbeing.",
    role:
      "Design Lead — Product Strategy, Platform Design, Experience Architecture, Information Architecture, Opportunity Prioritization, Cross-functional Alignment",
    scope:
      "Platform vision, opportunity prioritisation, experience portfolio design (Breeze IA, WhatsApp ESS, supervisor workflows, benefits & financial wellbeing), and future-state architecture.",
    metrics: [
      { value: "6", label: "Opportunity areas" },
      { value: "2", label: "Markets (Nigeria, Kenya)" },
      { value: "4+", label: "Experience streams" },
      { value: "8", label: "Capability domains" },
    ],
    brief: {
      blocks: [
        { label: "Role", value: "Design Lead — Product Strategy & Platform Design" },
        {
          label: "Team",
          value: "Gates Foundation programme · SeamlessHR product, engineering & CX · Cross-functional squad leads",
        },
        {
          label: "Responsibility",
          value:
            "Product Strategy · Platform Design · Experience Architecture · Information Architecture · Opportunity Prioritization · Cross-functional Alignment",
        },
        { label: "Timeline", value: "2025 – Present" },
        { label: "Domain", value: "Frontline Workforce Platform / 0→1 HRTech" },
      ],
      productImpact: [
        { value: "6", label: "Opportunity areas prioritised" },
        { value: "4+", label: "Experience streams in portfolio" },
        { value: "2", label: "Markets in scope" },
      ],
      commercialShiftTop: "Research artefacts without product direction",
      commercialShiftBottom: "→ Prioritised platform portfolio with shared architecture",
      strategicDecisions: [
        {
          title: "Platform over isolated products",
          body:
            "Framed BluAlliance as a platform portfolio sharing capability domains — not a single MVP feature set — so Breeze, WhatsApp ESS, and supervisor workflows could evolve independently while staying architecturally coherent.",
        },
        {
          title: "Channel-native experiences",
          body:
            "Prioritised WhatsApp as a first-class ESS channel alongside web (Breeze) — accepting dual interaction models rather than forcing frontline workers through desktop-first HR patterns.",
        },
        {
          title: "Honest maturity framing",
          body:
            "Documented experience streams by delivery state (in development, UAT, roadmap) — trading polished launch narrative for stakeholder trust and realistic cross-functional prioritisation.",
        },
      ],
      led: [
        "Platform vision and opportunity prioritisation",
        "Breeze information architecture",
        "WhatsApp ESS experience flows",
        "Frontline productivity and supervisor workflow frameworks",
        "Workforce prosperity and benefits experience design",
        "Future-state platform architecture",
      ],
      partneredOn: [
        "Engineering platform architecture",
        "Product management roadmap prioritisation",
        "Gates Foundation programme alignment",
        "CX and field rollout planning",
      ],
    },
    context:
      "BluAlliance is SeamlessHR's frontline workforce platform initiative, co-developed with the Gates Foundation. It builds directly on the Workforce Ecosystem research programme — translating capability architecture into prioritised product experiences across web, mobile, and messaging channels.",
    problem:
      "Research identified eight capability domains and dozens of opportunity areas, but the team faced hard prioritisation questions: which opportunities to pursue first, which channels to invest in, and whether to build a unified platform or isolated products. Without clear platform vision and experience architecture, parallel workstreams risked diverging before anything reached frontline users.",
    action:
      "Led product strategy and platform design from capability map through experience portfolio. Defined platform vision, prioritised six opportunity areas, designed Breeze information architecture, WhatsApp ESS flows, frontline productivity frameworks, and workforce prosperity models — with honest framing of what is in development, in UAT, or on the roadmap.",
    impact:
      "Established a prioritised platform portfolio with shared architecture — enabling parallel experience streams (Breeze, WhatsApp ESS, supervisor workflows, benefits & financial wellbeing) to progress without re-litigating research foundations. Cross-functional teams gained a common platform vision and maturity-aware roadmap for Africa's frontline workforce.",
    tags: ["HRTech", "0→1", "Platform Design", "Africa", "Gates Foundation", "Frontline Workforce"],
    featured: false,
    workInProgress: true,
    assets: {
      thumbnails: [
        {
          ...placeholderHero,
          alt: "[Replace] BluAlliance platform case study hero",
        },
        placeholderThumbA,
      ],
      hero: {
        ...placeholderHero,
        alt: "[Replace] BluAlliance platform case study hero: experience portfolio overview",
      },
      blocks: [
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/_placeholders/hero.svg",
            alt: "[Replace] Opportunity & Capability Map",
            width: 2400,
            height: 1350,
            caption:
              "[Replace: /assets/work/blualliance/opportunity-capability-map.png] Opportunity map aligned to eight capability domains from ecosystem research.",
          },
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/_placeholders/hero.svg",
            alt: "[Replace] Platform Vision",
            width: 2400,
            height: 1350,
            caption:
              "[Replace: /assets/work/blualliance/platform-vision.png] BluAlliance platform vision — shared services across experience streams.",
          },
        },
        {
          kind: "image",
          layout: "wide",
          treatment: "plain",
          image: {
            src: "/assets/work/_placeholders/hero.svg",
            alt: "[Replace] Breeze Information Architecture",
            width: 2400,
            height: 1350,
            caption: "[Replace: /assets/work/blualliance/breeze-ia.png] Breeze web platform information architecture.",
          },
        },
      ],
    },
  },
];

const PLACEHOLDER_ASSET_PREFIX = "/assets/work/_placeholders/";

/** Same image as the case study hero when `hero` is set; otherwise first listing thumbnail. Keeps listing thumbs in sync across home, `/work`, and case-study routes. */
export function getPrimaryPreviewImage(assets?: ProjectAssets): ImageAsset | undefined {
  return assets?.hero ?? assets?.thumbnails?.[0];
}

export function isPlaceholderPreviewImage(image?: ImageAsset): boolean {
  if (!image) return true;
  return image.src.includes(PLACEHOLDER_ASSET_PREFIX);
}

/** True when the project has a real preview image for public listings and search. */
export function hasListablePreview(assets?: ProjectAssets): boolean {
  const primary = getPrimaryPreviewImage(assets);
  return primary !== undefined && !isPlaceholderPreviewImage(primary);
}

/** Projects safe to show on `/work`, homepage ownership rows, search, and sitemap. */
export function getListableProjects(): Project[] {
  return projects.filter((p) => hasListablePreview(p.assets));
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Public href for a project slug. Anchor’s canonical portfolio entry is `/work/anchor` (ADR-091). */
export function getProjectHref(slug: string): string {
  // ADR-091: Anchor’s canonical portfolio entry is the case study.
  return `/work/${slug}`;
}

/** True when the project is a portfolio case-study route under `/work/`. */
export function isCaseStudyRoute(slug: string): boolean {
  return getProjectHref(slug).startsWith("/work/");
}

type CaseStudyNavItem = Pick<Project, "slug" | "title" | "subtitle">;

/** Prev/next neighbors for case-study chrome — `/work/*` only (ADR-091). */
export function getCaseStudyNeighbors(slug: string): {
  prev?: CaseStudyNavItem;
  next?: CaseStudyNavItem;
} {
  const caseStudies = projects.filter((p) => isCaseStudyRoute(p.slug));
  const currentIndex = caseStudies.findIndex((p) => p.slug === slug);
  if (currentIndex < 0) return {};

  const toNav = (p: Project): CaseStudyNavItem => ({
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle,
  });

  return {
    prev: currentIndex > 0 ? toNav(caseStudies[currentIndex - 1]!) : undefined,
    next:
      currentIndex >= 0 && currentIndex < caseStudies.length - 1
        ? toNav(caseStudies[currentIndex + 1]!)
        : undefined,
  };
}

export function getFeaturedProjects() {
  return getListableProjects().filter((p) => p.featured);
}
