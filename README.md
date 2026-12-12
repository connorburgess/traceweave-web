# Traceweave website (`traceweave.org`)

The source for [traceweave.org](https://traceweave.org), the website of Traceweave.

Traceweave is an open, non-commercial specification with free verification tools for recognising your own work when it turns up somewhere else, and for producing evidence of the match that anyone can re-run and check. The website explains what Traceweave does, how its local comparison workflow works, what a comparison records and where it stops, and who it is for.

- **Specification:** [traceweave-spec](https://github.com/connorburgess/traceweave-spec/tree/roadmap-v2)
- **Reference documentation:** [docs.traceweave.org](https://docs.traceweave.org)
- **Roadmap and progress:** [ROADMAP.md](https://github.com/connorburgess/traceweave-spec/blob/roadmap-v2/ROADMAP.md) in the specification repository, and the site's [Roadmap page](https://traceweave.org/roadmap)

Traceweave is experimental. A match shows shared material; it does not establish ownership, authorship or copying. Every factual claim and figure on the site links to its source file in the published specification, and CI checks those sources and figures against it.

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

`npm run check:content` checks every cited specification path and registered numerical claim against a local checkout of the specification (passed via `--spec-dir`, `TRACEWEAVE_SPEC_DIR`, or a sibling `../traceweave-spec-public-wt` directory), and rejects forbidden claims, home-directory paths, and stray attribution markers. CI checks against a fixed `roadmap-v2` commit, set as `ref` in `.github/workflows/ci.yml`; to move to a newer specification, change that SHA, run the check locally against the same commit, and update any affected copy in the same pull request.

## Editing content

Page copy lives in `content/pages/*.md` and site navigation and footer copy in `content/site/*.md`, configured in `galley.config.json`. To edit content locally with [Galley](https://galley.fictiontribe.com/), run the following in this folder:

```sh
npx galley-cms
```

Galley is not a site dependency and adds no routes or build plugins. Edits stay in your working tree until reviewed in Proof, and **Publish** opens a pull request.

## Static export and analytics

`npm run build` outputs a static site to `out/`. Fonts are self-hosted. Open Graph and Twitter card images, `sitemap.xml`, and `robots.txt` are generated at build time.

The root layout configures Vercel Analytics (`@vercel/analytics/next`) and Speed Insights (`@vercel/speed-insights/next`). In production builds it also configures Google Analytics, Microsoft Clarity and the Cloudflare Web Analytics beacon. This describes the source configuration, not verified runtime network, cookie or privacy behaviour.

## Licences

Prose, page copy, diagrams, and Markdown documentation are licensed under [CC BY 4.0](LICENSES/CC-BY-4.0.txt). Source code, stylesheets, scripts, and configuration files are licensed under [Apache-2.0](LICENSES/Apache-2.0.txt). See [LICENSE.md](LICENSE.md).
