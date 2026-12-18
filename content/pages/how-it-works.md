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
      Open [Compare in Shelf](https://shelf.traceweave.org#compare)
      and paste two samples of code or plain text. Traceweave compares
      their fingerprints on your device. Registration is optional.
    body: >-
      To replay a report, use the same catalogues and comparison settings.
      You also need the original files to read the matching passages.
      The [Shelf guide](https://docs.traceweave.org/docs/embedding-and-shelf)
      covers replay and signed records.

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
        **Containment.** {{fact:we.exact.referenceInCandidate}} of the small
        file's distinct fingerprints appear in the larger file. The extra
        code brings whole-file similarity down to {{fact:we.exact.jaccard}}.
      - >-
        **Replay.** Both implementations produce the same report body
        with digest {{code:we.bodySha256}}. [Read the report field by field](https://docs.traceweave.org/docs/how-it-works#worked-comparison-example-go-function-in-host).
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
      - layer: Signing key and time evidence
        records: >-
          A signature over a record naming the file. A time bound needs
          separate evidence accepted under your trust policy.
        status: Signing in Shelf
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
      - label: Technical walkthrough
        href: https://docs.traceweave.org/docs/how-it-works
        variant: secondary
---
