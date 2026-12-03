import type { Metadata } from "next";
import ReadingProgressBar from "@/components/case-study/ReadingProgressBar";
import StickyChapterNav, { type Chapter } from "@/components/case-study/StickyChapterNav";
import FlagshipOpener from "@/components/case-study/FlagshipOpener";
import TensionCards from "@/components/case-study/TensionCards";
import PhaseTimeline from "@/components/case-study/PhaseTimeline";
import { type Phase } from "@/components/case-study/PhaseTimeline";
import EvidenceModule from "@/components/case-study/EvidenceModule";
import OutcomeCards, { type OutcomeTier } from "@/components/case-study/OutcomeCards";
import UnlockPanel from "@/components/case-study/UnlockPanel";
import SectionDivider from "@/components/case-study/SectionDivider";
import RailSection from "@/components/case-study/RailSection";
import PrevNextNav from "@/components/case-study/PrevNextNav";
import { getProject, getCaseStudyNeighbors } from "@/lib/projects";

export const metadata: Metadata = {
  title: "IBEDC: Unified Billing System",
  description:
    "A unified billing system for Nigeria's largest electricity distributor by geographic coverage, with shared transaction logic across digital and walk-in channels.",
  alternates: { canonical: "/work/ibedc" },
};

const chapters: Chapter[] = [
  { id: "brief", label: "01 Brief" },
  { id: "context", label: "02 Context" },
  { id: "tensions", label: "03 Tensions" },
  { id: "evidence", label: "04 The System" },
  { id: "outcomes", label: "05 Outcomes" },
  { id: "unlocks", label: "06 Foundations" },
  { id: "reflection", label: "07 Reflection" },
];

const model: Phase[] = [
  {
    id: "model-1",
    number: "Part 1",
    name: "Care App",
    description: "Self-service payments on one transaction structure",
  },
  {
    id: "model-2",
    number: "Part 2",
    name: "Agent POS",
    description: "Agent-assisted payments on the same structure",
  },
  {
    id: "model-3",
    number: "Part 3",
    name: "Operational visibility",
    description: "Transactions visible to staff; reconciliation becomes auditable",
  },
];

const outcomeTiers: OutcomeTier[] = [
  {
    category: "PRODUCT",
    items: [
      "4.6★   Play Store rating (2,800+ reviews)",
      "↓30%   Call-centre volume",
      "10k+   App downloads in the first 6 months",
    ],
  },
  {
    category: "OPERATIONAL",
    items: [
      "↓80%   Fraud reduction through unified records",
      "Immediate   Token delivery (was 24–48h)",
      "Real-time   Transaction visibility across all channels",
    ],
  },
  {
    category: "SYSTEM",
    items: [
      "3   External utilities adopted the POS template",
      "2.4M   Customers on the unified billing system",
      "1   Shared transaction architecture across all touchpoints",
    ],
  },
  {
    category: "WHAT CHANGED",
    items: [
      "Fragmented third-party portals → one billing model",
      "Handwritten ledgers → real-time operational records",
      "Client-specific tool → transferable sector infrastructure",
    ],
  },
];

export default function IbedcFlagshipCaseStudy() {
  const project = getProject("ibedc");
  if (!project) return null;
  if (!project.brief) return null;

  const { prev, next } = getCaseStudyNeighbors("ibedc");

  return (
    <div style={{ paddingTop: 56 }}>
      <ReadingProgressBar />
      <StickyChapterNav chapters={chapters} />

      <style>{`
        @media (max-width: 768px) {
          .case-study-chapter-nav { display: none !important; }
        }
        @media (max-width: 900px) {
          .case-study-phase-desktop { display: none !important; }
          .case-study-evidence-row--text-left { flex-direction: column !important; }
          .case-study-evidence-row--text-right { flex-direction: column !important; }
        }
        @media (max-width: 640px) {
          .case-study-tension-grid { flex-direction: column !important; }
          .case-study-nextread { flex-direction: column !important; }
          .case-study-nextread-media { width: 100% !important; }
        }
        @media (min-width: 901px) {
          .case-study-phase-mobile { display: none !important; }
        }
      `}</style>

      <FlagshipOpener
        microLabel={`${project.company} · ${project.period}`}
        title={project.title.replace(": Unified Billing System", "")}
        subtitle={project.subtitle}
        thesis="Replaced fragmented third-party portals and handwritten ledgers with one billing system across digital and walk-in channels."
        abstract="I designed the consumer app, the agent POS workflow, and the transaction model underneath both, so a payment behaves the same wherever it starts."
        impact={project.metrics}
        heroImage={{
          src: project.assets?.hero?.src ?? project.assets?.thumbnails?.[0]?.src,
          alt: project.assets?.hero?.alt ?? project.assets?.thumbnails?.[0]?.alt,
        }}
        executiveBrief={project.brief}
        workInProgress={project.workInProgress}
      />

      <RailSection id="context" eyebrow="02 Context" title="Manual billing at utility scale">
        <p style={{ margin: 0, fontSize: 17, color: "var(--fg-body)", lineHeight: 1.75, maxWidth: 640 }}>
          IBEDC is Nigeria&apos;s largest electricity distributor by geographic coverage, serving more than 2.4 million
          customers across five states. Despite that scale, billing was almost entirely manual. Walk-in centres ran on
          handwritten ledgers, and customers were routed through a fragmented set of third-party portals (FETSwallet,
          Bypower, bank USSD) with no consistent experience across any of them.
        </p>
        <p style={{ ...{ margin: 0, fontSize: 17, color: "var(--fg-body)", lineHeight: 1.75, maxWidth: 640 }, marginTop: 18 }}>
          Token SMS often arrived 24–48 hours after payment, revenue leaked through unreconciled transactions, and support
          tickets doubled year on year.
        </p>
        <p style={{ ...{ margin: 0, fontSize: 17, color: "var(--fg-body)", lineHeight: 1.75, maxWidth: 640 }, marginTop: 18 }}>
          I worked with the Fets engineering team to map the existing billing and token workflows before redesigning them
          end to end, then validated the designs with IBEDC field staff before rollout. The bar was that customers could
          pay on their own and staff could resolve any issue without escalating to a supervisor.
        </p>
      </RailSection>

      <RailSection id="tensions" eyebrow="03 Core Tensions" title="What made this hard">
        <p style={{ margin: 0, fontSize: 15, color: "var(--fg-muted)", lineHeight: 1.6, maxWidth: 640 }}>
          Three failures that made fragmentation dangerous rather than merely inconvenient.
        </p>
        <TensionCards
        embedded
        cards={[
          {
            number: "01",
            title: "Fragmentation across channels",
            body:
              "Digital and physical payment channels operated independently with no shared transaction logic. A payment started in one channel couldn't be verified or continued in the other.",
          },
          {
            number: "02",
            title: "Delay in a prepaid system",
            body:
              "Token delivery lagged 24–48 hours via SMS. In communities where power is managed by prepaid token, every hour of delay meant a household sitting in the dark after having paid.",
          },
          {
            number: "03",
            title: "No operational visibility",
            body:
              "Staff at walk-in centres had no real-time view of transactions. With no unified record of what had been paid, by whom, and through which channel, fraud went undetected, disputes stayed unresolved, and revenue leaked by design.",
          },
        ]}
        />
        <p style={{ marginTop: 32, fontSize: 17, color: "var(--fg-body)", lineHeight: 1.75, maxWidth: 640 }}>
          Digitising payments wasn&apos;t enough. Payments had to behave the same way across channels, wherever a
          transaction started.
        </p>
      </RailSection>

      <RailSection id="evidence" eyebrow="04 The System">
        <PhaseTimeline phases={model} />
      </RailSection>

      <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 96 }}>
        <EvidenceModule
          id="model-1"
          phase="Part 1 · IBEDC Care App"
          layout="rail"
          challenge="Customers needed to choose a payment channel (bank transfer, Quickteller, Fets), get a token, and confirm payment without an agent's help."
          intervention="One multi-channel payment flow on a single billing model: customers pick the method, and the system resolves every method the same way."
          figure={{
            figure: 1,
            label: "Care App payment flow",
            imageSrc: "/assets/work/ibedc/block-care-app-ui.png",
            imageAlt: "IBEDC Care App: multi-channel payment flow and success state",
            caption:
              "IBEDC Care App: bank transfer, Quickteller, Fets, and payment success. Several channels, one system.",
            decisionNotes: [
              "Two surfaces instead of digital-only, because walk-in customers are the majority of IBEDC's 2.4M customer base",
              "Shared transaction logic made the model transferable; three external utilities now run the same architecture",
              "Field validation with IBEDC staff before rollout confirmed that design assumptions matched operational reality",
            ],
          }}
        />

        <SectionDivider />

        <EvidenceModule
          id="model-2"
          phase="Part 2 · Agent POS workflow"
          layout="rail"
          challenge="Walk-in centres needed agent login, bill lookup, payment, and receipt printing, with agents able to pick up any transaction without switching systems or reprocessing it."
          intervention="A POS terminal workflow on the same transaction logic as the app, so agents and customers work from one shared record."
          figure={{
            figure: 2,
            label: "POS terminal interface",
            imageSrc: "/assets/work/ibedc/block-pos-ui.png",
            imageAlt: "POS terminal interface for in-person payments",
            caption: "POS terminal interface: same transaction logic, different surface.",
            decisionNotes: [
              "Agent-assisted workflows were designed to continue transactions, not restart them",
              "Receipt and verification surfaces anchored to the same transaction record as the consumer app",
            ],
          }}
        />

        <SectionDivider />

        <EvidenceModule
          id="model-3"
          phase="Part 3 · Real-time visibility"
          layout="rail"
          challenge="Staff couldn't see transactions as they happened, so token delays turned into support calls and disputes had no record to check against."
          intervention="One transaction record visible at the point of interaction, making reconciliation auditable across channels, fraud detectable, and token delivery immediate."
          figure={{
            figure: 3,
            label: "Customer journey across touchpoints",
            imageSrc: "/assets/work/ibedc/block-customer-journey.png",
            imageAlt: "Customer journey: self-service and agent-assisted flows sharing the same transaction logic",
            caption:
              "Customer journey: self-service and agent-assisted flows sharing the same underlying transaction logic.",
            decisionNotes: [
              "Real-time states reduced call-centre load by making token delivery and payment confirmation visible immediately",
              "Unified record closed reconciliation gaps that enabled fraud and revenue leakage",
            ],
          }}
        />
      </div>

      <RailSection id="outcomes" eyebrow="05 Outcomes" title="What the system delivered">
        <OutcomeCards tiers={outcomeTiers} />
      </RailSection>

      <UnlockPanel
        label="06 Foundations"
        items={[
          "The dual-surface model, proven at 2.4 million customers, became the template three external utilities adopted without rebuilding from scratch.",
          "Shared transaction logic showed that digital and physical payment channels don't need separate systems, and every operator on the POS template inherits that.",
          "IBEDC was the first implementation. The template is the operating model underneath it: shared logic, two surfaces, real-time visibility.",
        ]}
      />

      <RailSection id="reflection" eyebrow="07 Reflection" title="What IBEDC taught me">
        <div style={{ maxWidth: 640, paddingBottom: 48 }}>
          <p style={{ margin: 0, fontSize: 17, color: "var(--fg-body)", lineHeight: 1.75, maxWidth: 640 }}>
            In a prepaid system, latency is a product decision. A token that arrives a day late isn&apos;t a backend detail
            when a household has paid and is still sitting in the dark. Designing the transaction record first and the
            screens second is what let the same model move to three other utilities without a rebuild.
          </p>
          <p style={{ ...{ margin: 0, fontSize: 17, color: "var(--fg-body)", lineHeight: 1.75, maxWidth: 640 }, marginTop: 18, color: "var(--fg-muted)" }}>
            [CONFIRM: reflection drafted from the case study; rewrite in your own words or approve]
          </p>
        </div>
      </RailSection>

      <PrevNextNav prev={prev} next={next} />
    </div>
  );
}

