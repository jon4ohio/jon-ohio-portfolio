/**
 * Single source for headline metrics shown on listing surfaces (homepage Selected Work,
 * homepage Results band, `/work`). Values must match the case-study pages they summarise.
 * Before changing a value here, change it on the case study first.
 */

export type HighlightMetric = { value: string; label: string };

export const caseStudyHighlights = {
  seamkit: [
    { value: "12", label: "product teams onboarded" },
    { value: "2.49M", label: "token insertions (2025)" },
    { value: "88.9", label: "adoption score" },
  ],
  "seamless-hiring": [
    { value: "27→74", label: "NPS" },
    { value: "↓50%", label: "support volume" },
    { value: "↓24%", label: "application drop-offs" },
  ],
  fetsproza: [
    { value: "$1M+", label: "annual savings" },
    { value: "2×", label: "transaction capacity" },
    { value: "", label: "external vendor retired" },
  ],
  ibedc: [
    { value: "↓80%", label: "fraud reduction" },
    { value: "4.6★", label: "Play Store (2,800+ reviews)" },
  ],
  rivva: [
    { value: "#4", label: "Product Hunt on release day" },
    { value: "30+", label: "paying customers" },
  ],
  anchor: [],
} as const satisfies Record<string, readonly HighlightMetric[]>;

export type HighlightSlug = keyof typeof caseStudyHighlights;

export function getHighlights(slug: HighlightSlug): HighlightMetric[] {
  return [...caseStudyHighlights[slug]];
}

/** Homepage Results band: one proof point per value category. */
export const resultGroups = [
  { category: "Business", value: "$1M+", label: "annual savings · FetsProza" },
  { category: "Customer", value: "27→74", label: "NPS · SeamlessHiring" },
  { category: "Organization", value: "12", label: "product teams on Seamkit" },
  { category: "Risk", value: "↓80%", label: "fraud reduction · IBEDC" },
] as const;
