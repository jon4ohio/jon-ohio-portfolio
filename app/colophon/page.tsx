import type { Metadata } from "next";
import PageCrumbHeader from "@/components/PageCrumbHeader";
import { Link } from "@/components/ui/Link";

export const metadata: Metadata = {
  title: "Colophon",
  description: "How this portfolio is built: stack, type, colour tokens, and the decision records behind it.",
  alternates: { canonical: "/colophon" },
  openGraph: {
    title: "Colophon — John Ohio",
    description: "How this portfolio is built.",
    url: "/colophon",
    type: "website",
  },
};

type Row = { term: string; detail: React.ReactNode };

const sections: { title: string; rows: Row[] }[] = [
  {
    title: "Stack",
    rows: [
      { term: "Framework", detail: "Next.js 16 (App Router), React 19, TypeScript" },
      { term: "Styling", detail: "CSS custom properties with inline styles. Tailwind is used only for animation utilities." },
      { term: "Content", detail: "Typed, in-repo content modules. No CMS." },
      { term: "Quality", detail: "Playwright + axe accessibility suite; spacing-grid and SEO surface checks run in scripts." },
      { term: "Hosting", detail: "Vercel" },
    ],
  },
  {
    title: "Type",
    rows: [
      { term: "Typeface", detail: "Inter (variable), self-hosted. Tabular figures for numbers and the footer clock." },
      { term: "Scale", detail: "Fluid display sizes with clamp(); body at 16px / 1.6." },
    ],
  },
  {
    title: "Colour",
    rows: [
      {
        term: "Palette",
        detail:
          "Monochrome ink scale for every surface and text role. One blue, reserved for interaction: links, focus, primary actions, progress.",
      },
      {
        term: "Tokens",
        detail: (
          <>
            Two tiers: primitives (<code>--jop-color-*</code>) and decision tokens (<code>--jop-text-*</code>,{" "}
            <code>--jop-bg-*</code>, <code>--jop-accent-*</code>). Components consume decisions only, so a reskin is a
            value change, not a refactor.
          </>
        ),
      },
      { term: "Contrast", detail: "Every text and interactive pair is checked against WCAG AA in both themes." },
      {
        term: "Themes",
        detail: (
          <>
            Light and dark. Press <kbd className="kbd">D</kbd> anywhere to switch.
          </>
        ),
      },
    ],
  },
  {
    title: "Process",
    rows: [
      {
        term: "Decisions",
        detail:
          "Structural and visual changes are recorded as Architecture Decision Records in the repo, gated in CI. The site has accumulated close to a hundred.",
      },
      {
        term: "AI sessions",
        detail: (
          <>
            Work with AI coding agents is coordinated through{" "}
            <Link href="/anchor" style={{ color: "var(--accent)" }}>
              Anchor
            </Link>
            : a handoff file, a project entry document, and named ADRs instead of reconstructing context from git.
          </>
        ),
      },
      { term: "Design", detail: "Figma, with variables that mirror the CSS token paths." },
    ],
  },
];

export default function ColophonPage() {
  return (
    <div style={{ paddingTop: 56 }}>
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "96px 24px" }}>
        <div style={{ maxWidth: 760 }}>
          <PageCrumbHeader backHref="/" crumbs={[{ href: "/", label: "Home" }, { label: "Colophon" }]} />
          <h1
            style={{
              fontSize: "clamp(32px, 4.4vw, 52px)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.12,
              marginBottom: 24,
            }}
          >
            Colophon
          </h1>
          <p style={{ fontSize: 17, color: "var(--fg-muted)", lineHeight: 1.7, marginBottom: 64 }}>
            How this site is built. It runs on the same token architecture and decision discipline I bring to design
            systems at work.
          </p>

          {sections.map((section) => (
            <section key={section.title} aria-labelledby={`colophon-${section.title}`} style={{ marginBottom: 56 }}>
              <h2
                id={`colophon-${section.title}`}
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "var(--fg-subtle)",
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {section.title}
              </h2>
              <dl style={{ margin: 0 }}>
                {section.rows.map((row) => (
                  <div
                    key={row.term}
                    className="colophon-row"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(120px, 1fr) 3fr",
                      gap: 24,
                      padding: "16px 0",
                      borderBottom: "1px solid var(--border-subtle)",
                    }}
                  >
                    <dt style={{ fontSize: 15, fontWeight: 500 }}>{row.term}</dt>
                    <dd style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: "var(--fg-body)" }}>{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
