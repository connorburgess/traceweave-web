import type { CitedFact } from "@/lib/sources";

export const SPEC_DRAFT_VERSION = "0.1.0-draft.1";

export const WORKED_EXAMPLE = {
  vectorId: "go-function-in-host",
  profile: "go-tokens",
  profileVersion: "draft-1",
  k: 5,
  window: 4,
  minRegionDistinctHashes: 2,
  mergeGap: 4,
  bodySha256:
    "081d860084af229d77137e32dedd9f40f7d0bbeca6b18424b6d51cc1d89ed3be",
  reference: {
    id: "sum.go",
    vectorId: "mv-go-sum",
    tokenCount: 40,
    exactFingerprints: 14,
    normalizedFingerprints: 17,
    code: `func sumPositive(values []int) int {
\ttotal := 0
\tfor _, v := range values {
\t\tif v > 0 {
\t\t\ttotal += v
\t\t}
\t}
\treturn total
}`,
  },
  candidate: {
    id: "host.go",
    vectorId: "mv-go-host",
    tokenCount: 100,
    exactFingerprints: 39,
    normalizedFingerprints: 42,
    code: `package stats

type Point struct {
\tX, Y float64
}

func (p Point) String() string {
\treturn fmt.Sprintf("(%g, %g)", p.X, p.Y)
}

func sumPositive(values []int) int {
\ttotal := 0
\tfor _, v := range values {
\t\tif v > 0 {
\t\t\ttotal += v
\t\t}
\t}
\treturn total
}

var names = map[string]bool{"a": true, "b": false}`,
  },
  exact: {
    outcome: "match",
    referenceInCandidate: "14/14",
    candidateInReference: "14/39",
    jaccard: "14/39",
    referenceSpan: "[16, 124]",
    candidateSpan: "[146, 254]",
    distinctHashes: 14,
  },
  normalized: {
    outcome: "match",
    referenceInCandidate: "17/17",
    candidateInReference: "17/42",
    jaccard: "17/42",
    referenceSpan: "[0, 126]",
    candidateSpan: "[130, 256]",
    distinctHashes: 17,
  },
} as const;

/**
 * Single-sourced registry of every specification-backed figure referenced by
 * Markdown content files via {{fact:key}} or {{code:key}}.
 */
export const FACT_VALUES: Record<string, string> = {
  // Draft version
  draftVersion: SPEC_DRAFT_VERSION,

  // Worked example (test-vectors/matching/)
  "we.vectorId": WORKED_EXAMPLE.vectorId,
  "we.profile": WORKED_EXAMPLE.profile,
  "we.profileVersion": WORKED_EXAMPLE.profileVersion,
  "we.k": String(WORKED_EXAMPLE.k),
  "we.window": String(WORKED_EXAMPLE.window),
  "we.minRegionDistinctHashes": String(WORKED_EXAMPLE.minRegionDistinctHashes),
  "we.mergeGap": String(WORKED_EXAMPLE.mergeGap),
  "we.bodySha256": WORKED_EXAMPLE.bodySha256,
  "we.ref.id": WORKED_EXAMPLE.reference.id,
  "we.ref.tokenCount": String(WORKED_EXAMPLE.reference.tokenCount),
  "we.ref.exactFingerprints": String(WORKED_EXAMPLE.reference.exactFingerprints),
  "we.ref.normalizedFingerprints": String(WORKED_EXAMPLE.reference.normalizedFingerprints),
  "we.cand.id": WORKED_EXAMPLE.candidate.id,
  "we.cand.tokenCount": String(WORKED_EXAMPLE.candidate.tokenCount),
  "we.cand.exactFingerprints": String(WORKED_EXAMPLE.candidate.exactFingerprints),
  "we.cand.normalizedFingerprints": String(WORKED_EXAMPLE.candidate.normalizedFingerprints),
  "we.exact.referenceInCandidate": WORKED_EXAMPLE.exact.referenceInCandidate,
  "we.exact.jaccard": WORKED_EXAMPLE.exact.jaccard,
  "we.renamed.exact": "0/4",
  "we.renamed.norm": "4/4",
  "we.indep.exact": "0/14",
  "we.indep.norm": "2/17",

  // Extraction & core parameters
  "spec.unicodeVersion": "17.0.0",
  "spec.hashBits": "64-bit",
  "spec.nonceBytes": "32-byte",

  // Python profile draft
  "py.refVersion": "3.14.6",

  // I1 / I2 independent implementation agreement
  "i1.cases": "9,887,008",
  "i1.divergences": "0",
  "i1.vectors": "163/163",
  "i1.determinism": "60,000",
  "i2.reports": "76 / 76",
  "i2.cases": "10,311",
  "i2.cleanRoom": "5,000/5,000",
  "i2.faultChecks": "3/3",

  // Winnowing prior art & bounds
  "winnow.year": "2003",
  "winnow.run": "8",
  "winnow.min": "6",
  "winnow.merged": "12",

  // Signing interop (M4.1-M4.2) & draft-5 registration contract (spec/registration-record.md)
  "m4.dsseOutcomes": "66",
  "m4.stmtBytes": "762-byte",
  "m4.commitOutcomes": "50",
  "m4.totalOutcomes": "126",
  "reg.rfc5280": "5280",
  "reg.rfc4998": "4998",
  "reg.rsaMinBits": "2,048",
  "reg.rsaMaxBits": "8,192",
  "reg.certListMax": "32",
  "reg.pathMaxBelowRoot": "11",
  "reg.maxDepth": "64",
  "reg.otsMarginSeconds": "7,200",
  "reg.otsMaxOpsPerPath": "256",
  "reg.otsMaxMsgBytes": "4,096",
  "reg.otsMaxSteps": "4,096",
  "reg.otsMaxProofBytes": "1 MiB",
  "reg.maxBundleMib": "16",
  "reg.maxPolicyMib": "1",
  "reg.maxRootCertKib": "256",
  "reg.maxHeaderMib": "256",
  "reg.maxSubjects": "64",
  "reg.maxSigs": "64",
  "reg.maxWitnesses": "64",
  "reg.maxEvidences": "256",
};

/**
 * Registry of every numerical claim rendered on the website, paired with the
 * exact specification checkout file that verifies it. scripts/check-content.mjs
 * reads this registry and checks every path and every number against the
 * read-only specification checkout.
 */
export const CITED_FACTS: readonly CitedFact[] = [
  {
    id: "draft-version",
    sourcePath: "ROADMAP.md",
    label: "Experimental specification draft identifier",
    numbers: ["0.1.0-draft.1"],
  },
  {
    id: "python-profile-draft",
    sourcePath: "profiles/python.md",
    label: "Promoted Python draft-1 profile vector count and reference version",
    numbers: ["98", "3.14.6"],
  },
  {
    id: "i1-extraction-agreement",
    sourcePath: "research/reviews/implementation-merge-i1-review.md",
    label: "I1 Rust and Go extraction differential agreement",
    numbers: ["9,887,008", "163/163", "60,000", "0"],
  },
  {
    id: "i2-comparison-agreement",
    sourcePath: "research/reviews/implementation-merge-i2-review.md",
    label: "I2 Rust and Go comparison and storage boundary review",
    numbers: ["76/76", "5,000/5,000", "10,311/10,311", "3/3", "0"],
  },
  {
    id: "worked-example-extraction",
    sourcePath: "test-vectors/matching/extraction-go.json",
    label: "Worked example mv-go-sum and mv-go-host token counts and config",
    numbers: [
      { value: "k = 5", sourceMatch: '"k": 5' },
      { value: "window = 4", sourceMatch: '"window": 4' },
      { value: "40", sourceMatch: '"tokenCount": 40' },
      { value: "100", sourceMatch: '"tokenCount": 100' },
    ],
  },
  {
    id: "worked-example-report",
    sourcePath: "test-vectors/matching/example-report.json",
    label: "Worked example go-function-in-host report counts and spans",
    numbers: [
      { value: "14", sourceMatch: '"numerator": 14' },
      { value: "39", sourceMatch: '"denominator": 39' },
      { value: "17", sourceMatch: '"numerator": 17' },
      { value: "42", sourceMatch: '"denominator": 42' },
      { value: "16", sourceMatch: "16," },
      { value: "124", sourceMatch: "124" },
      { value: "146", sourceMatch: "146," },
      { value: "254", sourceMatch: "254" },
      { value: "130", sourceMatch: "130," },
      { value: "256", sourceMatch: "256" },
      { value: "126", sourceMatch: "126" },
      { value: "2", sourceMatch: '"minRegionDistinctHashes": 2' },
      { value: "4", sourceMatch: '"mergeGap": 4' },
    ],
  },
  {
    id: "worked-example-companions",
    sourcePath: "test-vectors/matching/matching.json",
    label: "Companion published vectors go-renamed and go-independent-same-task",
    numbers: [
      { value: "go-renamed", sourceMatch: '"id": "go-renamed"' },
      { value: "go-independent-same-task", sourceMatch: '"id": "go-independent-same-task"' },
    ],
  },
  {
    id: "extraction-contract-params",
    sourcePath: "spec/extraction.md",
    label: "Extraction contract hashing and Unicode version",
    numbers: ["64-bit", "17.0.0", "16"],
  },
  {
    id: "catalogue-contract-bounds",
    sourcePath: "spec/catalogue-report.md",
    label: "Catalogue and comparison bounds",
    numbers: ["16", "128", "8,388,608", "64"],
  },
  {
    id: "core-commitment",
    sourcePath: "spec/core.md",
    label: "Private catalogue commitment parameters",
    numbers: ["32-byte", "64"],
  },
  {
    id: "prior-art-winnowing",
    sourcePath: "research/lanes/11-report-audit.md",
    label: "Winnowing prior art and token bounds",
    numbers: ["2003", "8", "6", "12"],
  },
  {
    id: "signing-policy",
    sourcePath: "research/fragment-policy-checkpoint.md",
    label: "Signing policy and independent commitment outcomes",
    numbers: ["126", "50"],
  },
  {
    id: "registration-design",
    sourcePath: "ROADMAP.md",
    label: "M4 registration record design draft-5 and confirmed sections §4.7 and §9.1",
    numbers: [
      { value: "4.7", sourceMatch: "§4.7" },
      { value: "9.1", sourceMatch: "§9.1" },
    ],
  },
  {
    id: "registration-offline-hardening",
    sourcePath: "spec/registration-record.md",
    label: "Hardened draft-5 offline RFC 3161, OpenTimestamps, witness, and input limits",
    numbers: [
      "5280",
      "4998",
      "2,048",
      "8,192",
      "32",
      "11",
      "64",
      "7,200",
      "256",
      "4,096",
      "1 MiB",
      "16",
      "1",
    ],
  },
  {
    id: "m4-5-intoto",
    sourcePath: "ROADMAP.md",
    label: "M4.5 in-toto adapter accept/reject fixture counts",
    numbers: ["4", "26"],
  },
];

export interface SpecimenAsset {
  base: string;
  alt: string;
}

export const HOME_HERO_SPECIMEN = {
  light: {
    base: "hero-light",
    alt: "Macro archival specimen of pale stone-grey woven linen on unbleached off-white cotton rag board with debossed corner crop marks and a single horizontal deep-green thread.",
  },
  dark: {
    base: "hero-dark",
    alt: "Macro archival specimen of dark charcoal woven linen on matte black board with blind-debossed corner registration marks and a single horizontal mint-green thread.",
  },
} as const;

export const PROVENANCE_SPECIMEN: SpecimenAsset = {
  base: "provenance",
  alt: "Overhead archival specimen plate with parallel pinned monochrome linen threads on the left interlacing into a plain-weave cloth on the right, with a single emerald-green thread traced continuously from its origin pin through the weave.",
};

export interface MediumPlate extends SpecimenAsset {
  label: string;
}

export const MEDIUM_PLATES: readonly MediumPlate[] = [
  {
    label: "Source code",
    base: "medium-code",
    alt: "Macro view of a dark monochrome stepped-twill woven cloth flanked by three matte-black perforated card strips, threaded with a single stepped mint-green thread.",
  },
  {
    label: "Writing",
    base: "medium-writing",
    alt: "Stacked blank cotton rag paper folios with fibrous deckle edges on dark archival board, bound down the folded spine by a single emerald-green linen stitch.",
  },
] as const;
