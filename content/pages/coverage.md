---
title: What it covers
description: >-
  Traceweave compares Go, Rust, TypeScript, Python and plain text. The
  rules for JavaScript, JSX and TSX are published, but tools for those
  files are unreleased.
canonical: /coverage
sections:
  - type: page-header
    eyebrow: What it covers
    heading: What Traceweave covers
    lead: >-
      Traceweave compares code and plain-text writing. Each type has its own
      rules, published tests and documented limits.

  - type: coverage-matrix
    id: matrix-heading
    heading: What you can compare today
    tableHeaders:
      - Content
      - Profile ID
      - Status
      - What to know
    rows:
      - kind: Go and Rust code
        profiles: go-tokens, rust2024-tokens
        status: Supported
        statusTone: active
        summary: >-
          Compares tokens with and without names. Renaming can still hide a match.
        sourcePath: profiles/code.md
      - kind: TypeScript code
        profiles: ts-tokens
        status: Supported
        statusTone: active
        summary: >-
          Compares `.ts`, `.mts` and `.cts` files.
        sourcePath: profiles/typescript.md
      - kind: JavaScript, JSX and TSX code
        profiles: tsx-tokens
        status: Specified
        statusTone: specified
        summary: >-
          The rules and tests cover `.js`, `.mjs`, `.cjs`, `.jsx` and
          `.tsx`. Implementations are not yet released.
        sourcePath: profiles/typescript.md
      - kind: Python code
        profiles: py-tokens
        status: Supported
        statusTone: active
        summary: >-
          Compares Python tokens. Matching accuracy has yet to be measured.
        sourcePath: profiles/python.md
      - kind: Plain text
        profiles: text-plain
        status: Supported
        statusTone: active
        summary: >-
          Compares words and can ignore case and some look-alike characters.
          Short passages, paraphrases, translations and writing without
          spaces can be missed.
        sourcePath: profiles/text.md
        anchor: 13-limits-what-the-profile-cannot-detect-or-claim
    noteHeading: Other content types
    noteBody: >-
      Other formats can't be compared, but you can register any file with
      a signed record. Planned work is on the [roadmap](/roadmap).

  - type: planned-extensions
    id: records-heading
    eyebrow: Beyond comparison
    heading: Signed records and review notes
    intro: >-
      Besides comparing files, Traceweave defines two kinds of record.
    cards:
      - title: Signed records
        status: In Shelf
        summary: >-
          [Shelf](https://shelf.traceweave.org) signs a statement identifying the exact file. You can
          verify it offline. A time bound requires separate time evidence
          you trust. [Check a record](https://docs.traceweave.org/docs/embedding-and-shelf).
        sourcePath: spec/registration-record.md
      - title: Origin and licence notes
        status: Specified
        summary: >-
          A separate record for notes about where material came from and
          which licence applies. It stays apart from the comparison, so facts
          and judgments don't mix.
        sourcePath: schemas/review-packet.schema.json
    actions:
      - label: Evidence & limits
        href: /evidence
        variant: primary
      - label: Profile details
        href: https://docs.traceweave.org/docs/profiles
        variant: secondary
---
