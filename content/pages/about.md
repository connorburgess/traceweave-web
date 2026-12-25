---
title: About
description: >-
  Traceweave is an open, non-commercial, independent specification for
  checking whether your work was reused, with evidence that anyone
  with the same inputs can re-run and check.
canonical: /about
sections:
  - type: page-header
    eyebrow: About Traceweave
    heading: An open, non-commercial, independent specification
    lead: >-
      Traceweave is an open specification for checking whether your work was
      reused, with evidence that anyone with the same inputs can re-run
      and check.
    body: >-
      It is an open, non-commercial, independent project, not a company,
      standards body or legal entity. Go and Rust implementations exist to
      show that the specification can be built independently; they are not
      yet public. [Shelf](https://shelf.traceweave.org) is a browser tool
      built on the specification.
    maintainedByLabel: Maintained by
    maintainedByName: SEATBELT LABS
    maintainedByHref: https://seatbeltlabs.com

  - type: governance-grid
    id: governance-heading
    cards:
      - title: How work is checked
        paragraphs:
          - >-
            Changes happen in the open, in the specification repository. Work
            counts as done only when someone who didn't do it can check it
            again. Reviews and their findings are published.
        footer: >-
          {{source:ROADMAP.md#how-work-is-accepted|How work is accepted}} ·
          {{source:spec/conformance.md|Conformance}}
      - title: Contributing and reporting problems
        paragraphs:
          - >-
            Open an issue or pull request in the specification repository; see
            {{source:CONTRIBUTING.md}}.
        items:
          - >-
            **Keep private material private:** don't post private keys, real
            catalogues or unpublished content in public issues. Use made-up
            examples you are allowed to share.
          - >-
            **Security problems:** follow {{source:SECURITY.md}} and report
            privately.
          - "**Contact:** [connor@seatbeltlabs.com](mailto:connor@seatbeltlabs.com)."
        actions:
          - label: Open an issue
            href: "spec-issues:"
            variant: primary
          - label: Specification repo
            href: "spec-repo:"
            variant: secondary

  - type: licensing
    id: licences-heading
    eyebrow: Licensing
    heading: Open licences for prose and code
    intro: >-
      This website and the specification repository use the same open
      licences ({{source:LICENSE.md}}):
    items:
      - >-
        **Prose and documentation:** [Creative Commons Attribution 4.0
        International (CC BY 4.0)](spec:LICENSES/CC-BY-4.0.txt).
      - >-
        **Source code, schemas, test vectors, and scripts:** [Apache License,
        Version 2.0 (Apache-2.0)](spec:LICENSES/Apache-2.0.txt).
    notes:
      - >-
        These licences govern Traceweave's own specification, website, and
        tooling. They do not change the copyright or licence status of any
        external content processed by an implementation, and no claim of patent
        clearance or standards-body endorsement is made.
      - >-
        Illustrations on this site are generated images, not photographs or
        results.
    actions:
      - label: Documentation site (docs.traceweave.org)
        href: "docs:"
        variant: secondary
      - label: Read CONTRIBUTING.md
        href: spec:CONTRIBUTING.md
        variant: secondary
      - label: Read SECURITY.md
        href: spec:SECURITY.md
        variant: secondary
---
