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
      Start with the [worked example](/how-it-works#example-heading)
      to see how to read a match, then check the tests and their limits.

  - type: prose-section
    id: summary-heading
    eyebrow: In short
    heading: What the results mean for you
    paragraphs:
      - >-
        **Review the passages.** A match shows shared material. It does
        not establish ownership, authorship, copying or permission.
        A comparison can miss reuse.
      - >-
        **Check the scope of the tests.** The
        {{source:docs/index.md#what-has-been-measured|Go and Rust study}}
        used separate projects for tuning and testing. Its results apply
        to those projects and settings. Traceweave claims no general
        detection or false-alarm rate.
      - >-
        **Expect misses.** Renaming identifiers made copies harder to find
        in that study. The {{source:profiles/text.md#13-limits-what-the-profile-cannot-detect-or-claim|edited prose test}}
        also found misses. Reordering, paraphrasing and translation can
        hide shared material.
      - >-
        **Check the signing key.** A signature identifies the key that signed
        a statement about a file. Anyone with a copy can register it.
        A signature alone cannot tell you who holds the key or when
        the work was made.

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
    heading: How a shared passage can go unreported
    paragraphs:
      - >-
        Traceweave selects fingerprints with a method called winnowing
        (Schleimer, Wilkerson and Aiken, {{fact:winnow.year}}).
        In the [Go example](/how-it-works#example-heading), an unchanged run of {{fact:winnow.run}} tokens
        shares at least one fingerprint. A token is a word or symbol in the code.
      - >-
        One fingerprint alone cannot trigger a match in that example.
        The report needs two distinct fingerprints in the same region
        after common ones are excluded. The shortest possible match spans
        {{fact:winnow.min}} tokens. Edits can break up longer runs.
        {{source:research/lanes/11-report-audit.md|Report audit}} ·
        {{source:spec/extraction.md#8-winnowing-selection|Technical details}}

  - type: prose-section
    id: signing-heading
    eyebrow: Figures · Signed records
    heading: Signed records check out across implementations
    paragraphs:
      - >-
        Go and Rust verified each other's signatures in the
        {{source:research/lanes/signing-interop-results.md|signing experiment}}.
        All **{{fact:m4.dsseOutcomes}}** checks passed.
        A {{source:research/lanes/signing-policy-results.md|separate study}}
        passed **{{fact:m4.totalOutcomes}}** checks of signing rules,
        message framing and catalogue commitments. Of those,
        **{{fact:m4.commitOutcomes}}** checked how to bind a catalogue to
        a digest without revealing its contents.
      - >-
        Both implementations pass the published registration tests with no
        differences. Time evidence from a timestamp authority or from Bitcoin
        (OpenTimestamps) can be checked offline. The exact rules and limits are
        in the {{source:spec/registration-record.md|registration specification}}.
        {{source:docs/release/conformance-matrix.md|Conformance matrix}}
    actions:
      - label: Evidence and provenance
        href: https://docs.traceweave.org/docs/evidence-and-provenance
        variant: primary
      - label: Roadmap
        href: /roadmap
        variant: secondary
---
