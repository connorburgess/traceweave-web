---
title: Compare code and plain text
description: >-
  Compare code or plain text on your device. See where passages match,
  replay a comparison or check a signed record for an exact file.
canonical: /
sections:
  - type: hero
    heading: Check whether your work was reused, and get evidence others can re-check.
    leads:
      - >-
        Compare two files on your device. A report shows where they share
        code or text. You can also sign a record of an exact file.
      - >-
        **Try a comparison.** Open [Shelf](https://shelf.traceweave.org#compare)
        and paste your work and the passage you want to check. You supply
        both inputs. Traceweave does not search the web.
    actions:
      - label: Compare in Shelf
        href: https://shelf.traceweave.org#compare
        variant: primary
      - label: See an example
        href: /how-it-works#example-heading
        variant: secondary
      - label: Start with the docs
        href: https://docs.traceweave.org/docs/concepts
        variant: secondary
    statusLabel: "Where it stands today:"
    statusBody: >-
      You can compare plain text and code. Go and Rust matching has been
      tested on public projects. Matching for TypeScript and Python is
      also available, though experimental and not yet evaluated on
      real-world data. The rules for JavaScript, JSX and TSX are
      published, but the tools are unreleased.
    statusSources: >-
      {{source:docs/index.md#what-has-been-measured|What has been measured}} ·
      [Supported files](/coverage) · [Roadmap](/roadmap).

  - type: try-shelf
    id: shelf-heading
    heading: Try it in your browser
    intro: >-
      [Shelf](https://shelf.traceweave.org) is a free browser tool.
      Fingerprinting and comparison run locally.
    items:
      - >-
        **Compare code or text.** Inspect matching passages in both files.
      - >-
        **Register a file.** Get a signed record that names its exact bytes.
      - >-
        **Back up your records.** Download a copy of the records stored
        in your browser.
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
      Your device turns short runs of code or text into fingerprints. A
      private catalogue stores these fingerprints and their locations.
      Anyone with the same catalogues and settings can replay a comparison.
    linkText: See a real example
    linkHref: /how-it-works#example-heading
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
            **Shared passages.** Review runs of matching words or code.
            A comparison that ignores names can catch some renamed code.
          - >-
            **Location.** See the byte ranges in both files.
          - >-
            **Extent.** See how much of your file matches, even when the
            two files have little in common overall.
          - >-
            **Replay.** The same catalogues and settings reproduce the
            report body. Run details can differ.
      - title: Where it stops
        badge: Limits
        badgeTone: default
        items:
          - >-
            **Timing.** A match cannot tell you which version came first.
          - >-
            **Missed matches.** Edits, reordering and paraphrasing can hide
            shared material. A comparison can miss reuse.
    provenance:
      heading: How to review a match
      lead: >-
        Traceweave reports what matches. It does not decide ownership,
        authorship, copying or permission.
      items:
        - >-
          **Keep catalogues private.** Someone with a catalogue can test
          guesses against its fingerprints. Reports can reveal file
          digests and match locations. [Check what sharing reveals](https://docs.traceweave.org/docs/limits-and-threat-model#privacy-limits-of-catalogues-and-reports).
        - >-
          **Check a signature offline.** It identifies the key that signed
          a statement about a file. It cannot establish who created the
          work or when.
        - >-
          **Keep review notes separate.** Record origin and licence
          information apart from the comparison.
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
          Compare passages locally and keep a separate signed record of your work.
      - role: Licence and origin reviewers
        summary: >-
          Get the matching passages, then add your own origin and licence notes
          in a separate record.
      - role: Anyone who receives a report
        summary: >-
          Replay the comparison with the same catalogues and settings.
          Use the original files to inspect the text.
      - role: Tool builders
        summary: >-
          Build your own implementation from the open specification and check
          it against the published tests.
---
