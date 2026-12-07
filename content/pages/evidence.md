---
title: Evidence and limits
description: >-
  What a Traceweave result does and does not show, what has been tested, and
  the figures behind it.
canonical: /evidence
sections:
  - type: page-header
    eyebrow: Evidence and limits
    heading: What a result means, and what has been tested
    lead: >-
      Plain answers first, then the figures. Every figure links to its record
      in the published specification.

  - type: prose-section
    id: summary-heading
    eyebrow: In short
    heading: What the results mean for you
    paragraphs:
      - >-
        **A match is a lead, not a verdict.** It shows that two files share
        material. It does not show who owns it, who wrote it, or that anyone
        copied it. Finding no match does not prove that nothing was reused.
      - >-
        **What has been tested.** Traceweave's Go and Rust implementations
        were written separately, and they give exactly the same results across
        millions of test cases. That shows the specification is precise enough
        to build twice. It does not show how often matching finds real reuse:
        Traceweave has not been evaluated on real-world data.
      - >-
        **What hides a copy.** Light rewriting, reordering, restructuring,
        paraphrasing and translating into another language can all stop a
        match.
      - >-
        **What a signed record shows.** It shows which key signed a statement
        about which exact file. It does not prove who holds the key. On its
        own it does not prove when the work was made, and anyone who has a copy
        can register it, so registering first is not the same as creating
        first.

  - type: stat-section
    id: determinism-heading
    tight: true
    eyebrow: Figures · Two implementations
    heading: The two implementations agree
    intro: >-
      Traceweave has two implementations, one in Go and one in Rust, written
      separately and checked against each other offline. They are not yet
      public.
    columns: 4
    stats:
      - value: "{{fact:i1.cases}}"
        label: >-
          Test inputs turned into fingerprints with identical results in both
          ({{fact:i1.divergences}} differences, {{fact:i1.vectors}} published
          tests passed, {{fact:i1.determinism}} repeat runs)
      - value: "{{fact:i2.reports}}"
        label: >-
          Comparison reports identical, byte for byte, across Go, Rust and a
          third, independent rewrite
      - value: "{{fact:i2.cases}}"
        label: >-
          Comparison cases with matching results (plus {{fact:i2.cleanRoom}}
          generated pairs checked against the independent rewrite)
      - value: 0 files
        label: >-
          Written inside your project folders by default
          ({{fact:i2.faultChecks}} crash-safety checks per implementation)
    outro: >-
      These figures show that the two implementations agree. They don't show
      how often matching finds real reuse.
      {{source:research/reviews/implementation-merge-i1-review.md|Fingerprint agreement review}} ·
      {{source:research/reviews/implementation-merge-i2-review.md|Comparison agreement review}}

  - type: prose-section
    id: prior-art-heading
    eyebrow: Figures · Matching limits
    heading: How much unchanged text a match needs
    paragraphs:
      - >-
        Matching builds on a well-known technique called winnowing (Schleimer,
        Wilkerson and Aiken, {{fact:winnow.year}}). With the current settings,
        the smallest match Traceweave reports is {{fact:winnow.min}} tokens
        (words or symbols) in a row, and any unchanged stretch of
        {{fact:winnow.run}} tokens is always picked up.
      - >-
        Inserting one extra token every few tokens is enough to break
        matching. That is why light rewriting, reordering, restructuring,
        paraphrasing and translation are not found.
        {{source:research/lanes/11-report-audit.md|Report audit}} ·
        {{source:spec/extraction.md#8-winnowing-selection|Technical details}}

  - type: prose-section
    id: signing-heading
    eyebrow: Figures · Signed records
    heading: Signed records check out across implementations
    paragraphs:
      - >-
        Records signed by the Go implementation verify in the Rust one, and the
        other way round: **{{fact:m4.dsseOutcomes}}** signing checks passed
        across all four pairings. **{{fact:m4.commitOutcomes}}** checks of
        catalogue commitments (a way to lock in a catalogue without revealing
        it) also agreed, {{fact:m4.totalOutcomes}} checks in total.
      - >-
        Both implementations pass the published registration tests with no
        differences. Time evidence from a timestamp authority or from Bitcoin
        (OpenTimestamps) can be checked offline. The exact rules and limits are
        in the {{source:spec/registration-record.md|registration specification}}.
        {{source:docs/release/conformance-matrix.md|Conformance matrix}}
    actions:
      - label: Technical documentation
        href: "docs:"
        variant: primary
      - label: Roadmap
        href: /roadmap
        variant: secondary
---
