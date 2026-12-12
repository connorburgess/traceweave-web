---
title: What it covers
description: >-
  What Traceweave compares today: code in Go, Rust, TypeScript and Python,
  and plain-text writing. Rules for JavaScript, JSX and TSX are published.
  It also defines signed records and review notes.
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
          Finds copied code, including copies where names were changed.
        sourcePath: profiles/code.md
      - kind: TypeScript code
        profiles: ts-tokens
        status: Supported
        statusTone: active
        summary: >-
          Finds copied code in `.ts`, `.mts` and `.cts` files.
        sourcePath: profiles/typescript.md
      - kind: JavaScript, JSX and TSX code
        profiles: tsx-tokens
        status: Specified
        statusTone: specified
        summary: >-
          The rules and their tests are published, including for JSX
          (React-style markup). The tools that apply them are not released
          yet, so these files can't be compared today.
        sourcePath: profiles/typescript.md
      - kind: Python code
        profiles: py-tokens
        status: Supported
        statusTone: active
        summary: >-
          Finds copied Python code, including copies where names were changed.
        sourcePath: profiles/python.md
      - kind: Plain text
        profiles: text-plain
        status: Supported
        statusTone: active
        summary: >-
          Finds passages copied word for word, even with changed letter case or
          look-alike characters. It does not find paraphrased or translated
          text, or very short fragments.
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
        status: Specified; in Shelf
        summary: >-
          A signed record names the exact file you registered, with optional
          independent proof of when. Anyone you share it with can check it
          offline. Each check (signature, whose key, which file, when) is
          reported on its own. Try it in
          [Shelf](https://shelf.traceweave.org).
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
      - label: Technical documentation
        href: "docs:"
        variant: secondary
---
