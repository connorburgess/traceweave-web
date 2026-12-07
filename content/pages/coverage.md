---
title: What it covers
description: >-
  The content Traceweave covers today: source code in Go, Rust,
  TypeScript/JavaScript and Python, and plain-text writing, plus signed
  registration records and review packets.
canonical: /coverage
sections:
  - type: page-header
    eyebrow: Content profiles
    heading: What Traceweave covers
    lead: >-
      One shared evidence format sits underneath profile-specific extractors.
      Each content type has its own extraction rules, published test vectors
      and documented limits.

  - type: coverage-matrix
    id: matrix-heading
    heading: Content types covered today
    tableHeaders:
      - Content type
      - Profile
      - Status
      - Scope and limits
    rows:
      - kind: Source code — Go and Rust
        profiles: go-tokens, rust2024-tokens
        status: Specified & implemented
        statusTone: active
        summary: >-
          Exact and normalized channels, private local catalogues and
          byte-identical comparison reports. Two independent implementations
          (Go and Rust, with hand-written lexers) reproduce the published test
          vectors byte for byte.
        sourcePath: profiles/code.md
      - kind: TypeScript and JavaScript
        profiles: ts-tokens
        status: Specified & implemented
        statusTone: active
        summary: >-
          Covers TypeScript (`.ts`, `.mts`, `.cts`) and plain JavaScript (`.js`,
          `.mjs`, `.cjs`) without JSX; `.tsx` and `.jsx` files are not covered.
          Both implementations reproduce the published vectors.
        sourcePath: profiles/typescript.md
      - kind: Python
        profiles: py-tokens
        status: Specified & implemented
        statusTone: active
        summary: >-
          Follows Python {{fact:py.refVersion}} lexical rules, including
          zero-width NEWLINE, INDENT and DEDENT tokens. Both implementations
          reproduce the published vectors.
        sourcePath: profiles/python.md
      - kind: Plain text
        profiles: text-plain
        status: Specified & implemented
        statusTone: active
        summary: >-
          Three channels (exact, folded and confusable skeleton) pinned to
          Unicode {{fact:spec.unicodeVersion}}. It does not find paraphrased or
          translated passages or very short fragments, and its one test so far
          of how matching survives edits to prose ended in a negative result.
        sourcePath: profiles/text.md
        anchor: 13-limits-what-the-profile-cannot-detect-or-claim
    noteHeading: Other content types
    noteBody: >-
      Images, audio and other formats are not covered. Planned work is on the
      [roadmap](/roadmap).

  - type: planned-extensions
    id: records-heading
    eyebrow: Beyond comparison
    heading: Signed registration records and review packets
    intro: >-
      Two record types sit alongside comparison reports. Each is specified in
      {{source:spec/core.md}} and its companion documents, with schemas and
      fixtures.
    cards:
      - title: Signed registration records
        status: Specified; in Shelf
        summary: >-
          A signed statement naming the exact bytes of your work, with optional
          time evidence (RFC 3161 timestamp tokens or Bitcoin OpenTimestamps
          proofs). Anyone you give it to can check it offline under their own
          trust policy; signature, signer trust, subject match and time are
          reported separately. Both implementations pass the published
          registration fixtures, and
          [Shelf](https://shelf.traceweave.org) can register a work and verify
          a registration in your browser.
        sourcePath: spec/registration-record.md
      - title: Review packets for licence and origin notes
        status: Specified
        summary: >-
          A separate record keyed by the report's `bodySha256` and region key,
          so origin notes and archived licence texts stay out of the technical
          comparison report.
        sourcePath: schemas/review-packet.schema.json
    actions:
      - label: Evidence & limits
        href: /evidence
        variant: primary
      - label: Profile documents on docs.traceweave.org
        href: "docs:"
        variant: secondary
---
