---
title: Traceweave — Open specification for checkable content reuse evidence
description: >-
  Traceweave is an open specification for recognising your own work when it
  turns up somewhere else, and for producing evidence of the match that anyone
  can re-run and check.
canonical: /
sections:
  - type: hero
    heading: Recognise your own work when it turns up somewhere.
    leads:
      - >-
        Traceweave is an open specification for recognising your own work when
        it turns up somewhere else, and for producing evidence of the match that
        anyone can re-run and check.
      - >-
        Today it works on source code and plain-text writing. One shared
        evidence format sits underneath, with a profile for each content type.
        Fingerprinting and comparison run on your own machine, and
        [Shelf](https://shelf.traceweave.org) lets you register, verify,
        fingerprint and compare in your browser.
    actions:
      - label: How it works
        href: /how-it-works
        variant: primary
      - label: Read the docs
        href: "docs:"
        variant: secondary
      - label: Specification repository
        href: "spec-repo:"
        variant: secondary
      - label: Open Shelf
        href: https://shelf.traceweave.org
        variant: secondary
    statusLabel: "Where it stands today:"
    statusBody: >-
      Traceweave compares source code in Go, Rust, TypeScript, JavaScript and
      Python, and plain-text writing. Two independent implementations, in Go
      and Rust, reproduce the published test vectors byte for byte; they are
      not yet public. It can also create and check signed registration records
      offline.
      It is experimental and not yet evaluated on real-world data.
    statusSources: >-
      Source: {{source:README.md}} · Planned work is on the
      [roadmap](/roadmap).


  - type: workflow
    id: workflow-heading
    eyebrow: How it works
    heading: Three steps in the default local workflow
    intro: >-
      A profile for each content type extracts fingerprints on your machine into a
      private catalogue that holds no raw content. Comparing catalogues
      produces a report that anyone with the same inputs can reproduce.
    linkText: Walk through a real published example
    linkHref: /how-it-works
  - type: evidence-scope
    id: scope-heading
    eyebrow: Evidence and scope
    heading: What a comparison records
    intro: >-
      Traceweave records technical similarity separately from timestamps,
      signatures, and human origin review so each piece of evidence can be
      checked on its own terms.
    cards:
      - title: What it records
        badge: Checkable output
        badgeTone: active
        items:
          - >-
            **Shared fingerprints:** exact and normalized token matches between
            a candidate and your private reference catalogue.
          - >-
            **Exact byte coordinates:** half-open UTF-8 byte spans in both the
            reference and candidate where matching regions sit.
          - >-
            **Fragment and whole-file counts:** directional fragment containment
            reported alongside whole-file Jaccard similarity so a small matching
            region stays visible inside a larger file.
          - >-
            **Reproducible reports:** canonical report bytes and a SHA-256
            digest that another party holding the same catalogues and
            configuration can re-run and verify.
      - title: Where matching stops
        badge: Scope boundary
        badgeTone: default
        items:
          - >-
            **Shared content, not chronology:** a match shows overlapping
            material; a fingerprint made today says nothing about when a version
            existed.
          - >-
            **Rewriting and edits:** token matching builds on established prior
            art and light rewriting defeats it; no match means insufficient
            matching evidence rather than absence of reuse.
    provenance:
      heading: Built for provenance
      lead: >-
        Traceweave records profile-specific similarity in checkable reports; it
        does not establish an original, authorship, ownership or copying. It
        records facts. It leaves the judgments to people.
      items:
        - >-
          **Compare on your own machine:** fingerprint your work, keep a private
          catalogue that holds no source text, and produce comparison reports
          anyone can re-run.
        - >-
          **Sign a record of your work:** create a signed registration record
          offline and verify it later, including any timestamp proofs attached
          to it, without publishing an identity.
        - >-
          **Keep origin notes separate:** a review record links origin and
          licence notes to a report, so facts stay apart from human judgment.
        - >-
          **What you do with it is up to you.** Traceweave produces checkable
          facts about your work. It does not lock content, and it does not make
          the call on ownership or permission.
      footer: >-
        [See what has been measured](/evidence) · {{source:spec/core.md}} ·
        {{source:spec/threat-model.md}}

  - type: audience
    id: audience-heading
    eyebrow: Use cases
    heading: Who Traceweave is built for
    intro: >-
      The specification's use cases are documented in
      {{source:docs/use-cases.md}}.
    cards:
      - role: Software maintainers
        summary: >-
          Locate fragments of reference source code inside a local candidate
          project, with exact byte spans and fragment containment reported
          separately from whole-file similarity.
      - role: Origin & licence reviewers
        summary: >-
          Pair technical match regions with separate origin records and archived
          licence notices so provenance facts stay distinct from human review.
      - role: Creators keeping private records
        summary: >-
          Keep local fingerprint catalogues and exact-byte commitments on your
          own machine without uploading work or publishing an identity.
      - role: Auditors & recipients
        summary: >-
          Re-run the report computation from the same catalogues and pinned
          configuration bytes. Checking spans against the original content
          also requires those original bytes.
      - role: Researchers & implementers
        summary: >-
          Check an implementation against the published schemas and test
          vectors, each with an independent checker, and build your own from
          the open specification.
---
