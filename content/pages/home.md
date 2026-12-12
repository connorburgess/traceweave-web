---
title: Traceweave — Check whether your work was reused
description: >-
  Check whether your work was reused, and get evidence anyone can verify.
  Register any file with a signed record, compare code or plain text to see
  the passages they share, and re-run any check to get the same result.
canonical: /
sections:
  - type: hero
    heading: Check whether your work was reused, and get evidence anyone can verify.
    leads:
      - >-
        Register any file with a signed record. Compare code or plain text to
        see the passages they share. Anyone can re-run the check and get the
        same result.
      - >-
        **Start in three steps:** open [Shelf](https://shelf.traceweave.org)
        in your browser, register a work, then compare it with a file you
        think reused it. Traceweave does not search the web for copies; you
        bring the file you want to check.
    actions:
      - label: Open Shelf
        href: https://shelf.traceweave.org
        variant: primary
      - label: How it works
        href: /how-it-works
        variant: secondary
      - label: Read the docs
        href: "docs:"
        variant: secondary
    statusLabel: "Where it stands today:"
    statusBody: >-
      Comparison works on code in Go, Rust, TypeScript and Python, and on
      plain-text writing; rules for JavaScript, JSX and TSX are published, and
      the tools for them are not released yet. Traceweave has two separately written
      implementations, in Go and Rust, that give exactly the same results on
      the published tests; they are not yet public.
      It is experimental and not yet evaluated on real-world data.
    statusSources: >-
      Source: {{source:README.md}} · Planned work is on the
      [roadmap](/roadmap).

  - type: try-shelf
    id: shelf-heading
    heading: Try it in your browser
    intro: >-
      [Shelf](https://shelf.traceweave.org) is a free tool that runs in your
      browser; your files stay on your device.
    items:
      - >-
        **Register your work:** get a signed record that names the exact file.
      - >-
        **Keep your records on your shelf:** your records are stored in your
        browser, and you can download backups.
      - >-
        **Compare code or text:** see the passages two sets of files share.
    actions:
      - label: Open Shelf
        href: https://shelf.traceweave.org
        variant: primary
    image:
      base: shelf-records
      alt: >-
        A box of blank index cards with green tabs beside two cream pages laid
        side by side. A single green thread runs across both pages under a
        hand magnifier.

  - type: workflow
    id: workflow-heading
    eyebrow: How it works
    heading: Fingerprint, keep it private, compare
    intro: >-
      Traceweave turns your files into fingerprints on your own machine. It
      keeps them in a private catalogue that holds none of your actual
      content. Comparing two catalogues gives a report of where they match,
      and anyone with the same inputs can re-run it.
    linkText: See a real example
    linkHref: /how-it-works
  - type: evidence-scope
    id: scope-heading
    eyebrow: What you get
    heading: What a result shows, and what it doesn't
    intro: >-
      Each kind of evidence is kept separate, so you can check each one on its
      own.
    cards:
      - title: What a report tells you
        badge: Can be re-checked
        badgeTone: active
        items:
          - >-
            **Shared passages:** which parts of another file match your work,
            even when names in code were changed.
          - >-
            **Exactly where:** the position of each match in both files.
          - >-
            **How much:** how much of your work appears in the other file,
            shown apart from how alike the two files are overall, so a small
            copied part is not lost inside a large file.
          - >-
            **The same answer for everyone:** anyone with the same inputs can
            re-run the comparison and get an identical report.
      - title: Where it stops
        badge: Limits
        badgeTone: default
        items:
          - >-
            **Not who was first:** a match shows shared material. It says
            nothing about when either version was made.
          - >-
            **Not rewrites:** light rewriting, reordering or paraphrasing can
            hide a copy. No match does not mean nothing was reused.
    provenance:
      heading: Facts, not verdicts
      lead: >-
        Traceweave reports what matches. It does not decide ownership,
        authorship, copying or permission. That is left to people.
      items:
        - >-
          **Compare on your own machine:** your work is not uploaded. The
          catalogue holds fingerprints, not your text, but someone holding it
          could test guesses against it, so keep it as private as the work.
        - >-
          **Sign a record of your work:** create a signed record of a file and
          check it later, offline, without publishing who you are. A
          signature shows which key signed; on its own it does not prove who
          made the work or when.
        - >-
          **Keep review notes separate:** notes about origin and licences
          live in their own record, apart from the comparison.
        - >-
          **What you do with it is up to you.** Traceweave does not lock your
          content or decide who may use it.
      footer: >-
        [What has been tested](/evidence) ·
        {{source:spec/threat-model.md|What can go wrong (threat model)}}

  - type: audience
    id: audience-heading
    eyebrow: Who it's for
    heading: Who Traceweave is for
    intro: >-
      More examples are in the {{source:docs/use-cases.md|use-case guide}}.
    cards:
      - role: Developers and maintainers
        summary: >-
          Check whether parts of your code appear inside another project, and
          see exactly where.
      - role: Writers and creators
        summary: >-
          Keep a signed record of your work, and compare text against it,
          without uploading it anywhere.
      - role: Licence and origin reviewers
        summary: >-
          Get the matching passages, then add your own origin and licence notes
          in a separate record.
      - role: Anyone who receives a report
        summary: >-
          Re-run the comparison yourself and get the same result. To look at
          the matching text itself, you also need the original files.
      - role: Tool builders
        summary: >-
          Build your own implementation from the open specification and check
          it against the published tests.
---
