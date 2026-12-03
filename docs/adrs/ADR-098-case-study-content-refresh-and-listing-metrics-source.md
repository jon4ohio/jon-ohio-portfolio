# ADR-098: Case-Study Content Refresh and Single Source for Listing Metrics

## Status
**Status:** Proposed  
**Date:** 2026-12-03  
**Decision Maker(s):** John Ohio (Owner/Maintainer)  
**Supersedes:** None  
**Amends:** ADR-084 (homepage and `/work` listing metrics), ADR-083 (prose kept verbatim, now edited)

## Context

Headline metrics were hand-copied into three places (homepage Selected Work, homepage Results band, `/work`) and had drifted from the case studies. The homepage and `/work` showed SeamlessHiring as "75% higher satisfaction (27→74 NPS)". The case study reports ↑40% satisfaction and NPS 27→74 as separate metrics, and 27→74 is a 47-point move, not 75%. The Results band filed IBEDC's fraud reduction under "Recognition". Rivva's launch metrics appeared on neither listing.

Case-study prose also carried a high density of AI-default patterns (5–8.5 em dashes per 200 words, repeated "not X, it was Y" constructions), a mixed product spelling (SeamKit / Seamkit), and some claims that overreached the evidence. IBEDC was marked in progress, with no context section or reflection, while its context copy existed only in unrendered `lib/projects.ts` fields.

**In scope:** Listing metrics source, editorial pass on live case studies, Seamkit 2026 chapter, IBEDC completion.  
**Out of scope:** Hidden placeholder case studies, visual design (ADR-097), new metrics not stated by the owner.

## Decision Drivers

- A number shown on a listing must match the case study it summarises.
- Hiring reviewers check numbers; one inconsistent metric costs credibility across the site.
- Prose should read as the author's, not as model output.

## Options Considered

### Option A: Fix the drifted values in place
- **Pros:** Smallest diff. **Cons:** The same drift returns on the next edit.
- **Notes:** Rejected.

### Option B: Single source module for listing metrics *(chosen)*
- **Description:** `lib/caseStudyHighlights.ts` owns per-study headline metrics and the Results band. Homepage and `/work` read from it.
- **Pros:** One place to change; the file header states that case studies lead and listings follow.
- **Cons:** Case-study pages still hardcode their own hero metrics; the module documents the rule rather than enforcing it.
- **Notes:** Chosen.

### Option C: Derive listing metrics from `lib/projects.ts` `metrics`
- **Pros:** No new module. **Cons:** Listing labels are deliberately shorter than brief labels; would force one wording on both.
- **Notes:** Rejected.

## Decision

**We will use Option B**, together with these content changes:

- SeamlessHiring headline metric becomes **27→74 NPS**. The Results band becomes Business $1M+ (FetsProza), Customer 27→74 NPS (SeamlessHiring), Organization 12 teams (Seamkit), Risk ↓80% (IBEDC). Rivva shows #4 Product Hunt and 30+ paying customers on listings.
- Seamkit team count reads **12** everywhere, matching the case study ("12+" removed).
- Product name spelled **Seamkit** in all rendered copy.
- Em dashes removed from rendered case-study prose. Repeated negation-assertion pairs reduced, keeping the pivotal ones.
- Seamkit gains chapter 06 "Brand Layer (2026)": the 17-client brand layer audit, the semantic token fixes, the `@seamkit/brand` pipeline, and what was deliberately not built.
- IBEDC gains 02 Context and 07 Reflection; its system timeline is realigned to the three parts it actually shows; `workInProgress` set to false.
- `[CONFIRM: …]` markers flag owner-only facts. They must be resolved before merge.

## Consequences

### Positive
- Listings and case studies agree; the most visible metric on the homepage is now defensible.
- IBEDC reads as a complete flagship.

### Negative / Trade-offs
- The long-form `context/problem/action/impact` fields for the five live studies in `lib/projects.ts` still don't render (the dedicated routes override `[slug]`) and remain a second copy that can drift. A follow-up should delete or wire them.

### Operational Impact
- Change a listing metric in `lib/caseStudyHighlights.ts`, after changing it on the case study.
- **Rollback:** Revert the commit; no data migrations.

### Risks

| Risk | Likelihood | Impact | Mitigation | Owner/Role | Review Trigger |
|------|-----------|--------|------------|------------|----------------|
| `[CONFIRM]` marker ships to production | Med | High | PR checklist; `grep -rn "\[CONFIRM" app lib` must be empty before merge | Owner | Merge |
| Drafted IBEDC reflection doesn't match the owner's voice | Med | Low | Marked for rewrite | Owner | Merge |

## Review Schedule

- **Next review:** When the next case study is added or a metric changes  
- **Review owner:** John Ohio (Owner/Maintainer)

## Related ADRs

- ADR-084: amended (listing metrics source)
- ADR-083: amended (prose now edited for clarity)
- ADR-097: independent (visual reskin, separate PR)

## References

- Implementation: `lib/caseStudyHighlights.ts`, `app/page.tsx`, `app/work/page.tsx`, `app/work/{seamkit,seamless-hiring,fetsproza,ibedc}/page.tsx`, `lib/projects.ts`, `lib/rivvaContent.ts`, `lib/seamlessHiringStrategicDecisions.ts`
