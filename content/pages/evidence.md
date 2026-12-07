---
title: Evidence and limits
description: >-
  Measured results and documented boundaries for Traceweave's independent
  implementations, its token-winnowing matching and its signed registration
  records.
canonical: /evidence
sections:
  - type: page-header
    eyebrow: Evidence and limits
    heading: Measured results and documented boundaries
    lead: >-
      Every figure on this page links directly to its committed record in the
      published specification repository. A match is a lead for human review,
      not a verdict: it does not show ownership, authorship or copying, and
      finding no match does not show that reuse did not happen.

  - type: stat-section
    id: determinism-heading
    tight: true
    eyebrow: 1 · Independent implementations
    heading: Two independent implementations agree across test suites
    intro: >-
      As evidence that the specification can be implemented independently,
      separate Rust and Go implementations with hand-written lexers were built
      and cross-checked offline across synthetic and differential test suites.
      The implementations are not yet public.
    columns: 4
    stats:
      - value: "{{fact:i1.cases}}"
        label: >-
          Differential extraction cases agreeing ({{fact:i1.divergences}}
          divergence classes, {{fact:i1.vectors}} vectors,
          {{fact:i1.determinism}} determinism checks)
      - value: "{{fact:i2.reports}}"
        label: >-
          Canonical report bodies byte-identical across Rust, Go, and a
          clean-room re-implementation
      - value: "{{fact:i2.cases}}"
        label: >-
          Differential comparison cases agreeing (plus {{fact:i2.cleanRoom}}
          clean-room generated pairs)
      - value: 0 files
        label: >-
          Written inside git checkouts by default
          ({{fact:i2.faultChecks}} atomic fault-injection checks per
          implementation)
    outro: >-
      **Scope of this check:** implementation agreement measures determinism
      and conformance to the specification. It does not measure how often
      matching finds real reuse or raises false alarms, and no such rates are
      claimed.
      {{source:research/reviews/implementation-merge-i1-review.md|Extraction agreement review}} ·
      {{source:research/reviews/implementation-merge-i2-review.md|Comparison agreement review}}

  - type: prose-section
    id: prior-art-heading
    eyebrow: 2 · Matching baseline
    heading: "Token winnowing: locality and edit boundaries"
    paragraphs:
      - >-
        The baseline comparison builds on winnowing (Schleimer, Wilkerson, and
        Aiken, SIGMOD {{fact:winnow.year}}), pairing established fingerprinting
        prior art with a deterministic, cross-implementation evidence contract.
      - >-
        At the current experimental parameters (`k = {{fact:we.k}}`, `window =
        {{fact:we.window}}`, `minRegionDistinctHashes =
        {{fact:we.minRegionDistinctHashes}}`), locality covers any unchanged run
        of at least {{fact:winnow.run}} tokens (`k + w − 1`), the smallest
        reportable match is {{fact:winnow.min}} tokens, and a merged match
        across two windows needs {{fact:winnow.merged}} unchanged tokens.
        Inserting a single token every `k − 1` tokens breaks every
        {{fact:we.k}}-token window, so light rewriting, statement reordering,
        refactoring, paraphrasing, and cross-language ports fall outside k-gram
        matching. {{source:research/lanes/11-report-audit.md|Report audit}} ·
        {{source:spec/extraction.md#8-winnowing-selection}}

  - type: prose-section
    id: signing-heading
    eyebrow: 3 · Signed registration records
    heading: Signatures, commitments and offline verification
    paragraphs:
      - >-
        Offline interoperability harnesses passed **{{fact:m4.dsseOutcomes}}**
        DSSE outcomes across all four Go/Rust producer/consumer pairs on the
        {{fact:m4.stmtBytes}} example statement and
        **{{fact:m4.commitOutcomes}}** native commitment outcomes across
        independent Go and Rust implementations ({{fact:m4.totalOutcomes}} total
        signing-policy outcomes).
      - >-
        The registration and trust-policy specifications
        (`spec/registration-record.md`, `spec/trust-policy.md`) come with
        published fixtures in `test-vectors/registration/` and
        `test-vectors/intoto-adapter/` (4 accept / 26 reject), checked by the
        specification's validator. Independent Rust and Go offline registration
        passes the registration fixture suite with zero divergences.
        {{source:docs/release/conformance-matrix.md}}
      - >-
        The registration format specifies offline verification for both RFC
        3161 tokens (strict DER up to {{fact:reg.maxDepth}} nesting levels, RSA
        PKCS #1 v1.5 + SHA-256 over
        {{fact:reg.rsaMinBits}}–{{fact:reg.rsaMaxBits}}-bit keys, `ESSCertID` /
        `ESSCertIDv2` signer binding, critical `id-kp-timeStamping` EKU, RFC
        {{fact:reg.rfc5280}} path validation across up to
        {{fact:reg.certListMax}} `certificates` entries and at most
        {{fact:reg.pathMaxBelowRoot}} below root, exact fractional-second
        `ceil(genTime + accuracy)` bounds with missing accuracy checked before
        expiry, and cycle-safe RFC {{fact:reg.rfc4998}} renewal chains) and
        Bitcoin OpenTimestamps proofs (header-chain PoW linkage to a pinned
        genesis anchor and verifier checkpoint under the one-deep-attestation
        rule, taking the earliest qualifying `blockTime` plus
        {{fact:reg.otsMarginSeconds}} s within {{fact:reg.otsMaxOpsPerPath}}
        ops/path, {{fact:reg.otsMaxMsgBytes}}-byte messages,
        {{fact:reg.otsMaxSteps}} ops plus attestations, and
        {{fact:reg.otsMaxProofBytes}} proof size). Witness bundles carry 1
        signature with `root.anchorSha256` checked before signature
        verification; key events (`retired`, `rotated`, `compromised`) evaluate
        in two non-oscillating passes with stripped copies lending no proved
        time; and verification enforces deterministic refusal ordering plus
        input/safety caps ({{fact:reg.maxBundleMib}} MiB bundles,
        {{fact:reg.maxPolicyMib}} MiB policies, {{fact:reg.maxRootCertKib}} KiB
        root certificates, {{fact:reg.maxHeaderMib}} MiB header files,
        1–{{fact:reg.maxSubjects}} subjects, 1–{{fact:reg.maxSigs}} signatures,
        and up to {{fact:reg.maxWitnesses}} witnesses /
        {{fact:reg.maxEvidences}} time evidences). Real-format tokens and
        regtest header chains in `test-vectors/registration/` are local
        test-only vectors; no external TSA, calendar, log, or witness was
        contacted.
        {{source:spec/registration-record.md}} ·
        {{source:test-vectors/registration/README.md}} ·
        {{source:spec/trust-policy.md}} ·
        {{source:spec/attestations.md}}
      - >-
        A signature authenticates a record; it does not make a similarity claim
        true. A registration shows that the named bytes existed and that a key
        signed a statement naming them. Only valid time evidence accepted under
        your trust policy bounds when that happened, and anyone who obtains a
        copy can register it, so first to register is not first to create.
    actions:
      - label: Read the specification on docs.traceweave.org
        href: "docs:"
        variant: primary
      - label: Roadmap
        href: /roadmap
        variant: secondary
---
