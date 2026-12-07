---
title: How it works
description: >-
  How Traceweave fingerprints your code or text, compares fingerprints to find
  shared passages, and lets anyone re-run the check, with a real example.
canonical: /how-it-works
sections:
  - type: page-header
    eyebrow: How it works
    heading: Fingerprint, compare, and let anyone re-check
    lead: >-
      Traceweave makes a fingerprint of your code or text on your own machine.
      It compares fingerprints to find the passages two files share. Anyone
      with the same inputs can re-run the comparison and get exactly the same
      answer.
    body: >-
      You can try each step in [Shelf](https://shelf.traceweave.org), in your
      browser: fingerprint files, compare them, replay a report to check it,
      register a work and verify a registration. Replaying a report re-runs
      the comparison; to look at the matching text itself, you also need the
      original files. The technical details are in the
      [documentation](docs:).

  - type: worked-example
    id: example-heading
    eyebrow: A real example
    heading: Finding a small function inside a larger file
    intro: >-
      This example comes from the
      {{source:test-vectors/matching/example-report.json|published tests}}.
      The file on the left is a short Go function. The file on the right
      contains the same function, with other code around it.
    referenceTitle: "Your work: `{{fact:we.ref.id}}`"
    referenceMeta: >-
      {{fact:we.ref.tokenCount}} tokens (words and symbols)
    candidateTitle: "The file you are checking: `{{fact:we.cand.id}}`"
    candidateMeta: >-
      {{fact:we.cand.tokenCount}} tokens (words and symbols)
    calloutParagraphs:
      - >-
        **What Traceweave found:** {{fact:we.exact.referenceInCandidate}} of
        the small file's fingerprints appear in the larger file. Across both
        whole files the overlap is only {{fact:we.exact.jaccard}}, because the
        larger file has other code around it. Traceweave reports both numbers,
        so a small copied part is not lost inside a large file.
      - >-
        **The same answer for everyone:** the Go and Rust implementations
        produce the identical report for this example, down to its digest
        {{code:we.bodySha256}}.
    companionsHeading: Two more cases from the same tests
    companions:
      - title: Names changed
        badge: Still matched
        badgeTone: active
        paragraphs:
          - >-
            The variables and the function are renamed. An exact comparison
            finds nothing ({{fact:we.renamed.exact}}), but a second comparison
            that ignores names still matches ({{fact:we.renamed.norm}}).
            {{source:test-vectors/matching/matching.json|Source}}
      - title: Written separately
        badge: No match
        badgeTone: default
        paragraphs:
          - >-
            Someone writes their own solution to the same task. The exact
            comparison finds nothing ({{fact:we.indep.exact}}), and the
            name-ignoring comparison finds too little to report
            ({{fact:we.indep.norm}}, in scattered single pieces).
            {{source:test-vectors/matching/matching.json|Source}}

  - type: layers
    id: separation-heading
    eyebrow: Kept apart
    heading: Each kind of evidence is recorded separately
    intro: >-
      Which file it is, what matches, which key signed and when, and what a person
      concluded are kept in separate places. Each can be checked on its own,
      and none is folded into a single verdict.
      ({{source:spec/core.md#interpretation|Specification}})
    tableHeaders:
      - What
      - What it records
      - Status
    rows:
      - layer: Which file
        records: A digest that identifies the exact file
        status: Specified, with tests
        statusTone: active
      - layer: What matches
        records: Fingerprints, private catalogues and comparison reports
        status: Works for code and text
        statusTone: active
      - layer: Which key signed, and when
        records: >-
          A signed record of the file, with optional independent proof of
          time, checked under a trust policy you choose
        status: Specified; in Shelf
        statusTone: active
      - layer: What a person concluded
        records: Origin and licence notes, in their own record
        status: Specified
        statusTone: active
    actions:
      - label: What it covers
        href: /coverage
        variant: primary
      - label: Evidence & limits
        href: /evidence
        variant: secondary
      - label: Technical documentation
        href: "docs:"
        variant: secondary
---
