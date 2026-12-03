import type { Metadata } from "next";
import StickyChapterNav, { type Chapter } from "@/components/case-study/StickyChapterNav";
import ReadingProgressBar from "@/components/case-study/ReadingProgressBar";
import FlagshipOpener from "@/components/case-study/FlagshipOpener";
import TensionCards from "@/components/case-study/TensionCards";
import PhaseTimeline from "@/components/case-study/PhaseTimeline";
import { type Phase } from "@/components/case-study/PhaseTimeline";
import EvidenceModule from "@/components/case-study/EvidenceModule";
import AnnotatedFigure from "@/components/case-study/AnnotatedFigure";
import DecisionAccordion from "@/components/case-study/DecisionAccordion";
import SectionDivider from "@/components/case-study/SectionDivider";
import RailSection from "@/components/case-study/RailSection";
import OutcomeCards, { type OutcomeTier } from "@/components/case-study/OutcomeCards";
import UnlockPanel from "@/components/case-study/UnlockPanel";
import YouTubePosterPlayer from "@/components/case-study/YouTubePosterPlayer";
import PrevNextNav from "@/components/case-study/PrevNextNav";
import { getProject, getCaseStudyNeighbors } from "@/lib/projects";

export const metadata: Metadata = {
  title: "SeamlessHiring 2.0",
  description:
    "A phased redesign of an underperforming recruitment product that evolved " +
    "into a flagship enterprise module, added AI-assisted hiring workflows, " +
    "and made the case for Seamkit.",
  alternates: { canonical: "/work/seamless-hiring" },
};

const phases: Phase[] = [
  { id: "phase-I", number: "Phase I", name: "Stabilize", description: "Job creation foundations" },
  { id: "phase-II", number: "Phase II", name: "Streamline", description: "Application flow redesign" },
  { id: "phase-III", number: "Phase III", name: "Structure", description: "ATS + evaluation redesign" },
  { id: "phase-IV", number: "Phase IV", name: "Scale", description: "RBAC + enterprise permissions" },
  { id: "phase-V", number: "Phase V", name: "Augment", description: "AI-powered ATS" },
];

const chapters: Chapter[] = [
  { id: "brief", label: "01 Brief" },
  { id: "tensions", label: "02 Tensions" },
  { id: "evidence", label: "03 Evidence" },
  { id: "strategic-decisions", label: "04 Decisions" },
  { id: "outcomes", label: "05 Outcomes" },
  { id: "unlocks", label: "06 Unlocks" },
];

const outcomeTiers: OutcomeTier[] = [
  {
    category: "PRODUCT",
    items: [
      "↓24%   Application drop-offs",
      "↑40%   User satisfaction",
      "↑20%   Job-post engagement",
      "27→74  NPS",
    ],
  },
  {
    category: "OPERATIONAL",
    items: [
      "45→11%    Recruiter churn",
      "↓50%      Support volume",
      "3.8m→1.6m Time-to-value (job creation)",
    ],
  },
  {
    category: "STRATEGIC",
    items: [
      "Seeded the case for Seamkit, the design system now used across the suite",
      "Became PLG reference product across SeamlessHR",
      "Established phased redesign model applied to subsequent enterprise products",
    ],
    caption:
      "RMS transitioned from a ₦150k one-time add-on into a recurring product (~₦200k/month), while international pricing increased from $200 to up to $500/month depending on enterprise scale.",
  },
  {
    category: "INTELLIGENCE",
    items: [
      "AI-assisted CV parsing introduced",
      "Smart candidate ranking active",
      "Manual screening effort reduced",
      "Structured evaluation improved decision consistency",
    ],
  },
];

export default function SeamlessHiringFlagshipCaseStudy() {
  const project = getProject("seamless-hiring");
  if (!project?.brief) return null;

  const { prev, next } = getCaseStudyNeighbors("seamless-hiring");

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
        microLabel="SeamlessHR · Mar 2022 – Mar 2025"
        title="SeamlessHiring 2.0"
        subtitle="Recruitment Management System (RMS)"
        thesis="Rebuilding fragmented recruiting workflows into a scalable hiring operating system."
        abstract={
          "SeamlessHiring began as a fragmented recruitment add-on that broke " +
          "under scale during a high-volume graduate hiring programme. The redesign " +
          "focused on restoring workflow trust, restructuring the hiring lifecycle, and " +
          "repositioning RMS from a low-cost add-on into a scalable, enterprise-priced " +
          "product across local and international markets."
        }
        impact={[
          { value: "↓24%", label: "Application drop-offs" },
          { value: "↑40%", label: "User satisfaction" },
          { value: "↑20%", label: "Job-post engagement" },
          { value: "↓50%", label: "Support volume" },
        ]}
        heroImage={{
          src: "/assets/work/seamless-hiring/preview-hero-media.png",
          alt: "SeamlessHiring 2.0 product overview",
          embedChrome: "evidence",
          chromeSize: "hero",
        }}
        executiveBrief={project.brief}
      />

      <RailSection id="tensions" eyebrow="02 Core Tensions" title="What was broken">
        <p style={{ margin: 0, fontSize: 15, color: "var(--fg-muted)", lineHeight: 1.6, maxWidth: 640 }}>
          These weren&apos;t isolated interface issues. They were structural breakdowns that stopped the product from
          supporting enterprise hiring at scale.
        </p>
        <TensionCards
        embedded
        cards={[
          {
            number: "01",
            title: "Workflow collapse under scale",
            body:
              "Recruiters abandoned core tasks mid-flow and coordinated outside the system, creating invisible work and audit gaps that grew with every new hire.",
          },
          {
            number: "02",
            title: "Evaluation without structure",
            body:
              "Interview scoring was informal and undocumented, so hiring decisions had no defensible trail. At enterprise scale that is both a consistency risk and a legal one.",
          },
          {
            number: "03",
            title: "Enterprise complexity exceeding the permission model",
            body:
              "Legacy RBAC could not support multi-entity client realities, forcing manual CS workarounds and capping how large the platform could sell.",
          },
        ]}
        />
      </RailSection>

      <RailSection title="The system before redesign" ariaLabel="The system before redesign">
        <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
        <AnnotatedFigure
          figure="B"
          label="The experience before redesign"
          imageSrc="/assets/work/seamless-hiring/block-before-state.png"
          imageAlt="SeamlessHiring before the redesign: broken application flow and navigation"
          caption="Navigation misrouted core tasks, evaluation had no system surface, and permission models blocked enterprise use cases."
          decisionNotes={[
            "01 Workflow collapse: the 'Requests' button opened application history instead of the application form, burying the primary recruiter action behind the wrong entry point",
            "02 Evaluation without structure: the system had no scoring or assessment surface, so evaluation happened in spreadsheets and email threads outside SeamlessHiring",
            "03 Permission model: rigid access control couldn't handle multi-entity enterprise clients, so every new onboarding needed manual CS intervention",
          ]}
        />
        <AnnotatedFigure
          figure="C"
          label="Information Architecture Restructure"
          imageSrc="/assets/work/seamless-hiring/block-ia-restructure.png"
          imageAlt="Information architecture restructure: legacy PHP platform mapped to a scalable hiring workflow model"
          caption="The product was restructured around recruiter and applicant journeys before any interface work, separating legacy constraints from the target hiring lifecycle."
          hideDecisionNotes
        />
        <AnnotatedFigure
          figure="D"
          label="Phased Redesign Roadmap"
          imageSrc="/assets/work/seamless-hiring/block-redesign-phases.png"
          imageAlt="Five-phase SeamlessHiring redesign roadmap spanning stabilization through AI augmentation"
          caption="Five phases over three years. The AI layer came last, only after workflow trust was restored."
          hideDecisionNotes
        />
        </div>
      </RailSection>

      <RailSection id="evidence" eyebrow="03 Evidence in Practice">
        <PhaseTimeline phases={phases} />
      </RailSection>

      <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 96 }}>
        <EvidenceModule
          id="phase-I"
          phase="Phase I · Stabilize"
          layout="rail"
          challengeLabel=""
          interventionLabel="Intervention"
          challenge={
            "Job creation was inconsistent across hiring managers. With no shared templates or structured input model, errors compounded downstream before a role even reached applicants."
          }
          intervention={
            "Guided job creation templates standardizing inputs and enforcing required fields before a role was published to the applicant-facing system."
          }
          figure={{
            figure: 1,
            label: "Workflow Artifact",
            imageSrc: "/assets/work/seamless-hiring/block-pain-points.png",
            imageAlt: "Phase I: job creation workflow redesign",
            caption:
              "Standardized job creation through guided templates that reduced setup friction and improved consistency across hiring teams before a role enters the pipeline.",
            decisionNotes: [
              "Templates first, not form validation alone: structure at entry prevents reconciliation work downstream",
              "Required fields enforced at creation rather than mid-application, removing a class of errors that only surfaced after applicants submitted",
            ],
          }}
          pairFigures
          secondaryFigure={{
            figure: 1,
            label: "ATS Application Management",
            imageSrc: "/assets/work/seamless-hiring/block-phase-i-cover-slide.png",
            imageAlt: "Phase I: ATS application management cover slide",
            caption: "",
            imageOnly: true,
            reviewable: true,
          }}
        />

        <SectionDivider />

        <EvidenceModule
          id="phase-II"
          phase="Phase II · Streamline"
          layout="rail"
          challengeLabel=""
          interventionLabel="Intervention"
          challenge={
            "Applicants were abandoning mid-flow with no recovery path and no visibility into what would be required of them until they were already partially through the application."
          }
          intervention={
            "The application journey was reframed around completion confidence: required documents up front, and progress visible throughout."
          }
          figure={{
            figure: 2,
            label: "Application Flow",
            imageSrc: "/assets/work/seamless-hiring/thumb-2.png",
            imageAlt: "Phase II: application flow redesign",
            caption:
              "Reframed the application journey to eliminate abandonment and support higher-volume candidate processing without recruiter intervention.",
            decisionNotes: [
              "Progress indicator at the top of the flow instead of a sidebar, reducing cognitive load without adding navigation",
              "Required documents shown at the start, removing the surprise-abandonment pattern visible in FullStory session recordings",
            ],
          }}
        />

        <SectionDivider />

        <EvidenceModule
          id="phase-III"
          phase="Phase III · Structure"
          layout="rail"
          challengeLabel=""
          interventionLabel="Intervention"
          challenge={
            "Interview scoring was informal and undocumented. Evaluation lived in spreadsheets and email threads outside the system, leaving hiring decisions without a defensible trail."
          }
          intervention={
            "Structured evaluation workflows with a shared scoring rubric, documentation trail, and consolidated recruiter action surface."
          }
          figure={{
            figure: 3,
            label: "Evaluation System",
            imageSrc: "/assets/work/seamless-hiring/block-gallery-1.png",
            imageAlt: "Phase III: ATS and evaluation redesign",
            embedChrome: "evidence",
            chromeSize: "evidence",
            caption:
              "Introduced structured evaluation workflows that improved decision quality, reduced recruiter context switching, and brought hiring decisions back inside the system.",
            decisionNotes: [
              "Fragmented recruiter actions consolidated into one decision surface, in response to the context switching behind mid-task abandonment in FullStory sessions",
              "Scoring rubric co-written with HR SMEs rather than imposed by design, because adoption depended on co-authorship",
            ],
          }}
        />

        <SectionDivider />

        <EvidenceModule
          id="phase-IV"
          phase="Phase IV · Scale"
          layout="rail"
          challengeLabel=""
          interventionLabel="Intervention"
          challenge={
            "RBAC configuration was too rigid for multi-entity enterprise clients. Every new onboarding required CS workarounds, creating a ceiling on how large the platform could sell."
          }
          intervention={
            "Permission model redesigned to support role inheritance, entity-level overrides, and self-service admin assignment."
          }
          figure={{
            figure: 4,
            label: "Permission Architecture",
            imageSrc: "/assets/work/seamless-hiring/block-journey.png",
            imageAlt: "Phase IV: RBAC and permission model redesign",
            caption:
              "Permission patterns turned access control from operational friction into self-serve enterprise administration, removing the CS dependency from every new client onboarding.",
            decisionNotes: [
              "Role inheritance over flat permissions, so multi-entity clients don't cause a permission explosion",
              "Self-service admin assignment eliminated a recurring CS ticket category that scaled with every new enterprise onboarding",
            ],
          }}
        />

        <SectionDivider />

        <EvidenceModule
          id="phase-V"
          phase="Phase V · Augment"
          layout="rail"
          challengeLabel=""
          interventionLabel="Intervention"
          accent
          pullQuote="AI was designed as decision support, not decision authority."
          challenge={
            "Recruiters spent disproportionate time on manual CV screening, a high-volume, low-judgment task the redesigned system was now stable enough to augment."
          }
          intervention={
            "AI-assisted recommendations arrived in the final phase to support evaluation and shortlisting, augmenting structured recruiter decisions rather than replacing them."
          }
          figure={{
            figure: 5,
            label: "Pilot review: AI in RMS",
            imageSrc: "/assets/work/seamless-hiring/pilot-review-ai.png",
            imageAlt: "Pilot review: AI-assisted candidate ranking and explainable evaluation within recruitment workflows",
            caption:
              "Pilot of AI-assisted candidate ranking inside live recruitment workflows. The Smart Assessment Summary shows structured scoring rationale and sentiment signals for the recruiter to review.",
            decisionNotes: [
              "AI came in Phase V deliberately, once trust in the core system was re-established. AI layered on a broken process inherits that process's failure modes",
              "Ranking logic calibrated against client hiring criteria rather than generic resume heuristics",
              "Ranking surfaces signal; shortlisting stays with the recruiter. That boundary was designed, not defaulted",
              "AI outputs appear as explainable recommendations rather than opaque scores, so recruiters see the reasoning and keep the decision",
            ],
          }}
        />

      </div>

      <p
        style={{
          fontSize: 15,
          color: "var(--fg-muted)",
          lineHeight: 1.75,
          maxWidth: 640,
          margin: "32px auto 0",
          textAlign: "center",
          padding: "0 24px",
        }}
      >
        Those structural fixes restored workflow trust first. The decisions below explain what we traded to get there.
      </p>

      <RailSection id="strategic-decisions" eyebrow="04 Strategic Decisions" title="Judgment, trade-offs, and outcomes">
        <p
          style={{
            margin: 0,
            fontSize: 15,
            color: "var(--fg-muted)",
            lineHeight: 1.7,
            maxWidth: 640,
          }}
        >
          Five choices that shaped the programme: the alternatives, the costs we accepted, and what each unlocked.
        </p>
        <div style={{ marginTop: 28, maxWidth: 760 }}>
          <DecisionAccordion entries={project.brief.strategicDecisions ?? []} />
        </div>
      </RailSection>

      <RailSection id="outcomes" eyebrow="05 Outcomes" title="Results across four dimensions">
        <OutcomeCards tiers={outcomeTiers} />
      </RailSection>

      <div style={{ maxWidth: 1240, margin: "48px auto 0", padding: "0 24px" }}>
        <p style={{ fontSize: 15, color: "var(--fg-muted)", fontStyle: "italic", lineHeight: 1.7, maxWidth: 760, margin: 0 }}>
          &quot;The redesign transformed SeamlessHiring from a functional but frustrating tool into a scalable enterprise product.&quot;
        </p>
        <p style={{ marginTop: 10, fontSize: 12, color: "var(--fg-subtle)", maxWidth: 760 }}>
          Femisayo Olofintila, Head of Product Management, SeamlessHR
        </p>
      </div>

      <div style={{ maxWidth: 1240, margin: "80px auto 0", padding: "0 24px" }}>
        <YouTubePosterPlayer
          videoId="uHZ1-KpyJyo"
          posterSrc="/assets/work/seamless-hiring/promo-video-poster.png"
          title="SeamlessHiring promotional video"
        />
        <p style={{ marginTop: 16, fontSize: 13, lineHeight: 1.6, color: "var(--fg-muted)" }}>
          Promotional overview of SeamlessHiring 2.0.
        </p>
      </div>

      <UnlockPanel
        items={[
          "The phased redesign model became my default for enterprise products, including IBEDC and FetsProza.",
          "Seeded the organizational case for Seamkit. SeamlessHiring was the first product migrated to the unified design system, and the proof-of-concept that made cross-team adoption credible.",
          "Helped reposition design from delivery support to a pricing and retention lever, which changed how sales framed the product category.",
          "Defined how I approach AI integration: as a Phase V decision, not a Phase I feature.",
        ]}
      />

      <PrevNextNav prev={prev} next={next} />
    </div>
  );
}

