# Traceweave website (`traceweave.org`)

[Traceweave](https://traceweave.org) is an open, non-commercial specification with free tools for comparing code and plain text locally. This repository contains the website.

- [Compare two samples in Shelf](https://shelf.traceweave.org#compare) or [follow a worked example](https://traceweave.org/how-it-works#example-heading).
- [Read the reference](https://docs.traceweave.org) for supported files, signed records and how to replay a report. The [public specification](https://github.com/connorburgess/traceweave-spec/tree/main) defines the formats and tests.
- See [what has been tested](https://traceweave.org/evidence), [what comes next](https://traceweave.org/roadmap) and the [full roadmap](https://github.com/connorburgess/traceweave-spec/blob/main/ROADMAP.md).

Traceweave is experimental. A match shows shared material. It cannot establish ownership, authorship, copying or permission. A comparison can miss reuse.

## Local development and checks

Requires Node.js 22+ and npm.

```sh
npm install
npm run dev
```

Run all verification checks:

```sh
npm run lint
npm run typecheck
npm run check:content -- --spec-dir /path/to/traceweave-spec
npm run build
```

`npm run check:content` checks cited specification paths, inline Markdown heading links and registered numerical claims against a local checkout of the specification (passed via `--spec-dir`, `TRACEWEAVE_SPEC_DIR`, or a sibling `../traceweave-spec-public-wt` directory), and rejects forbidden claims, home-directory paths, and stray attribution markers. CI checks against a fixed `main` commit, set as `ref` in `.github/workflows/ci.yml`; to move to a newer specification, change that SHA, run the check locally against the same commit, and update any affected copy in the same pull request.

## Editing content

Page copy lives in `content/pages/*.md` and site navigation and footer copy in `content/site/*.md`, configured in `galley.config.json`. To edit content locally with [Galley](https://galley.fictiontribe.com/), run the following in this folder:

```sh
npx galley-cms
```

Galley is not a site dependency and adds no routes or build plugins. Edits stay in your working tree until reviewed in Proof, and **Publish** opens a pull request.

## Static export and analytics

`npm run build` outputs a static site to `out/`. Fonts are self-hosted. Open Graph and Twitter card images, `sitemap.xml`, and `robots.txt` are generated at build time.

The website uses analytics. See the [privacy policy](https://seatbeltlabs.com/privacy).

## Licences

Prose, page copy, diagrams, and Markdown documentation are licensed under [CC BY 4.0](LICENSES/CC-BY-4.0.txt). Source code, stylesheets, scripts, and configuration files are licensed under [Apache-2.0](LICENSES/Apache-2.0.txt). See [LICENSE.md](LICENSE.md).

## Reading formats

The static export generates Markdown and simplified HTML from the same six pages listed in the sitemap. The guide at `/llms.txt` links to the canonical URLs. Reader formats omit navigation controls, scripts and email addresses. No changes to a separate copy of the product text are needed.

Vercel routes run before the filesystem match. An explicit request for Markdown selects the Markdown file. Recognised reading tools receive the lightweight HTML version. Browser and general search requests keep the original files. Identifiers select a format only.

Reviewed on 2026-12-15 using the Cloudflare Radar entries for [apifywebsitecontentcrawler](https://radar.cloudflare.com/bots/directory/apify-website-content-crawler), [atlassian-bot](https://radar.cloudflare.com/bots/directory/atlassian-bot), [chatgpt-user](https://radar.cloudflare.com/bots/directory/chatgpt-user), [claude-searchbot](https://radar.cloudflare.com/bots/directory/claude-searchbot), [claude-user](https://radar.cloudflare.com/bots/directory/claude-user), [duckassistbot](https://radar.cloudflare.com/bots/directory/duckassistbot), [enivei-user](https://radar.cloudflare.com/bots/directory/enivei-user), [haiku-searchbot](https://radar.cloudflare.com/bots/directory/haiku-searchbot), [karlacrawler](https://radar.cloudflare.com/bots/directory/karla-crawler), [keenable-user](https://radar.cloudflare.com/bots/directory/keenable-user), [linkup-user](https://radar.cloudflare.com/bots/directory/linkup-user), [meta-externalfetcher](https://radar.cloudflare.com/bots/directory/meta-externalfetcher), [oai-searchbot](https://radar.cloudflare.com/bots/directory/oai-searchbot), along with the operator lists for [MistralAI-Index and MistralAI-User](https://docs.mistral.ai/robots/) and [PerplexityBot and Perplexity-User](https://docs.perplexity.ai/docs/resources/perplexity-crawlers).

Run `npm run check:readers` after the build. It applies the configured header rules to local HTTP requests and checks every guide link and the order and level of each heading. Hosted routing and cache behaviour require separate verification.
